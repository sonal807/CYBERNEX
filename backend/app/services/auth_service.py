
import logging
import os
import secrets

from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlencode

import httpx
import jwt

from dotenv import load_dotenv
from fastapi import HTTPException
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from google.auth.transport.requests import Request
from google.oauth2 import id_token

from app.database.models import (
    User,
    RefreshToken,
    EmailVerificationToken,
    PasswordResetToken,
    OAuthAccount,
)

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    generate_refresh_token,
    generate_email_token,
    hash_token,
    get_refresh_token_expiry,
    get_email_verification_expiry,
    get_password_reset_expiry,
    SECRET_KEY,
    JWT_ALGORITHM,
)

from app.services.smtp_service import (
    send_verification_email,
    send_password_reset_email,
)


# ============================================================
# CONFIGURATION
# ============================================================

BASE_DIR = Path(__file__).resolve().parents[2]
load_dotenv(BASE_DIR / ".env", override=False)

logger = logging.getLogger(__name__)

FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173",
).strip().rstrip("/")

GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID", "").strip()
GOOGLE_CLIENT_SECRET = os.getenv("GOOGLE_CLIENT_SECRET", "").strip()

GOOGLE_REDIRECT_URI = os.getenv(
    "GOOGLE_REDIRECT_URI",
    "http://localhost:8000/api/auth/google/callback",
).strip()

GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token"

GOOGLE_STATE_EXPIRE_MINUTES = 10


# ============================================================
# COMMON HELPERS
# ============================================================

def utc_now():
    return datetime.now(timezone.utc)


def normalize_email(email: str) -> str:
    return email.strip().lower()


def get_user_or_404(db: Session, user_id: int) -> User:
    user = db.query(User).filter(User.id == user_id).first()

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User account not found.",
        )

    return user


def create_token_record(
    db: Session,
    user_id: int,
    token: str,
    expiry: datetime,
    token_model,
):
    record = token_model(
        user_id=user_id,
        token_hash=hash_token(token),
        expires_at=expiry,
    )

    db.add(record)
    return record


def revoke_all_refresh_tokens(db: Session, user_id: int):
    db.query(RefreshToken).filter(
        RefreshToken.user_id == user_id,
        RefreshToken.revoked_at.is_(None),
    ).update(
        {"revoked_at": utc_now()},
        synchronize_session=False,
    )


def create_auth_session(db: Session, user: User) -> dict:
    """
    Create an access token and an opaque refresh token.
    Only the refresh token hash is stored in the database.
    """

    access_token = create_access_token(user.id)
    refresh_token = generate_refresh_token()

    create_token_record(
        db=db,
        user_id=user.id,
        token=refresh_token,
        expiry=get_refresh_token_expiry(),
        token_model=RefreshToken,
    )

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "user": user,
    }


def build_verification_url(token: str) -> str:
    return (
        f"{FRONTEND_URL}/verify-email?"
        + urlencode({"token": token})
    )


def build_password_reset_url(token: str) -> str:
    return (
        f"{FRONTEND_URL}/reset-password?"
        + urlencode({"token": token})
    )


# ============================================================
# REGISTRATION
# ============================================================

def register_user(
    db: Session,
    name: str,
    email: str,
    password: str,
):
    email = normalize_email(email)

    existing_user = (
        db.query(User)
        .filter(User.email == email)
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="An account with this email already exists.",
        )

    user = User(
        name=name.strip(),
        email=email,
        password_hash=hash_password(password),
        is_verified=False,
        is_active=True,
    )

    try:
        db.add(user)
        db.flush()

        raw_token = generate_email_token()

        create_token_record(
            db=db,
            user_id=user.id,
            token=raw_token,
            expiry=get_email_verification_expiry(),
            token_model=EmailVerificationToken,
        )

        # Commit account and token before attempting email delivery.
        db.commit()
        db.refresh(user)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="An account with this email already exists.",
        )

    except Exception:
        db.rollback()
        logger.exception("User registration failed.")

        raise HTTPException(
            status_code=500,
            detail="Unable to create your account. Please try again.",
        )

    # If email delivery fails, the account remains created.
    # The user can request another verification email.
    try:
        send_verification_email(
            recipient=user.email,
            user_name=user.name,
            verification_url=build_verification_url(raw_token),
        )

    except Exception:
        logger.exception(
            "Registration email delivery failed for user ID %s.",
            user.id,
        )

        raise HTTPException(
            status_code=503,
            detail=(
                "Your account was created, but the verification email "
                "could not be sent. Please request a new verification email."
            ),
        )

    return user


# ============================================================
# EMAIL VERIFICATION
# ============================================================

def verify_user_email(db: Session, raw_token: str):
    if not raw_token:
        raise HTTPException(
            status_code=400,
            detail="Verification token is required.",
        )

    token_record = (
        db.query(EmailVerificationToken)
        .filter(
            EmailVerificationToken.token_hash == hash_token(raw_token),
            EmailVerificationToken.used_at.is_(None),
        )
        .with_for_update()
        .first()
    )

    if token_record is None or token_record.expires_at <= utc_now():
        raise HTTPException(
            status_code=400,
            detail="Verification link is invalid or expired.",
        )

    user = get_user_or_404(db, token_record.user_id)

    if not user.is_active:
        raise HTTPException(
            status_code=403,
            detail="Your account is inactive.",
        )

    try:
        token_record.used_at = utc_now()
        user.is_verified = True
        user.updated_at = utc_now()

        db.commit()
        db.refresh(user)

        return user

    except Exception:
        db.rollback()
        logger.exception("Email verification failed.")

        raise HTTPException(
            status_code=500,
            detail="Unable to verify your email.",
        )


def resend_verification_email(db: Session, email: str):
    email = normalize_email(email)

    user = db.query(User).filter(User.email == email).first()

    # Do not reveal whether an account exists.
    if user is None or user.is_verified or not user.is_active:
        return

    raw_token = generate_email_token()

    try:
        db.query(EmailVerificationToken).filter(
            EmailVerificationToken.user_id == user.id,
            EmailVerificationToken.used_at.is_(None),
        ).update(
            {"used_at": utc_now()},
            synchronize_session=False,
        )

        create_token_record(
            db=db,
            user_id=user.id,
            token=raw_token,
            expiry=get_email_verification_expiry(),
            token_model=EmailVerificationToken,
        )

        db.commit()

    except Exception:
        db.rollback()
        logger.exception("Verification token creation failed.")

        raise HTTPException(
            status_code=500,
            detail="Unable to process verification request.",
        )

    try:
        send_verification_email(
            recipient=user.email,
            user_name=user.name,
            verification_url=build_verification_url(raw_token),
        )

    except Exception:
        logger.exception(
            "Verification email delivery failed for user ID %s.",
            user.id,
        )

        raise HTTPException(
            status_code=503,
            detail="Unable to send verification email.",
        )


# ============================================================
# LOGIN
# ============================================================

def authenticate_user(
    db: Session,
    email: str,
    password: str,
):
    email = normalize_email(email)

    user = db.query(User).filter(User.email == email).first()

    if (
        user is None
        or user.password_hash is None
        or not verify_password(password, user.password_hash)
    ):
        raise HTTPException(
            status_code=401,
            detail="Incorrect email or password.",
        )

    if not user.is_active:
        raise HTTPException(
            status_code=403,
            detail="Your account has been deactivated.",
        )

    if not user.is_verified:
        raise HTTPException(
            status_code=403,
            detail="Please verify your email before logging in.",
        )

    try:
        result = create_auth_session(db, user)

        # Important: persist the refresh-token record.
        db.commit()
        db.refresh(user)

        result["user"] = user
        return result

    except Exception:
        db.rollback()
        logger.exception("Login session creation failed.")

        raise HTTPException(
            status_code=500,
            detail="Unable to create login session.",
        )


# ============================================================
# REFRESH TOKEN ROTATION
# ============================================================

def rotate_refresh_token(db: Session, raw_token: str):
    if not raw_token:
        raise HTTPException(
            status_code=401,
            detail="Refresh token is required.",
        )

    token_hash = hash_token(raw_token)

    record = (
        db.query(RefreshToken)
        .filter(
            RefreshToken.token_hash == token_hash,
            RefreshToken.revoked_at.is_(None),
        )
        .with_for_update()
        .first()
    )

    if record is None or record.expires_at <= utc_now():
        raise HTTPException(
            status_code=401,
            detail="Refresh token is invalid or expired.",
        )

    user = get_user_or_404(db, record.user_id)

    if not user.is_active or not user.is_verified:
        try:
            record.revoked_at = utc_now()
            db.commit()
        except Exception:
            db.rollback()

        raise HTTPException(
            status_code=401,
            detail="Your account cannot refresh this session.",
        )

    try:
        # Revoke old token and create a new session atomically.
        record.revoked_at = utc_now()

        result = create_auth_session(db, user)

        db.commit()
        db.refresh(user)

        result["user"] = user
        return result

    except Exception:
        db.rollback()
        logger.exception("Refresh token rotation failed.")

        raise HTTPException(
            status_code=500,
            detail="Unable to refresh session.",
        )


# ============================================================
# LOGOUT
# ============================================================

def logout_user(db: Session, raw_token: str | None):
    if not raw_token:
        return

    try:
        record = (
            db.query(RefreshToken)
            .filter(
                RefreshToken.token_hash == hash_token(raw_token),
                RefreshToken.revoked_at.is_(None),
            )
            .first()
        )

        if record:
            record.revoked_at = utc_now()
            db.commit()

    except Exception:
        db.rollback()
        logger.exception("Logout token revocation failed.")

        raise HTTPException(
            status_code=500,
            detail="Unable to complete logout.",
        )


# ============================================================
# FORGOT PASSWORD
# ============================================================

def request_password_reset(db: Session, email: str):
    email = normalize_email(email)

    user = db.query(User).filter(User.email == email).first()

    # Same behavior for unknown or unsupported accounts.
    if user is None or not user.is_active or user.password_hash is None:
        return

    raw_token = generate_email_token()

    try:
        db.query(PasswordResetToken).filter(
            PasswordResetToken.user_id == user.id,
            PasswordResetToken.used_at.is_(None),
        ).update(
            {"used_at": utc_now()},
            synchronize_session=False,
        )

        create_token_record(
            db=db,
            user_id=user.id,
            token=raw_token,
            expiry=get_password_reset_expiry(),
            token_model=PasswordResetToken,
        )

        db.commit()

    except Exception:
        db.rollback()
        logger.exception("Password reset token creation failed.")

        raise HTTPException(
            status_code=500,
            detail="Unable to process password reset request.",
        )

    try:
        send_password_reset_email(
            recipient=user.email,
            user_name=user.name,
            reset_url=build_password_reset_url(raw_token),
        )

    except Exception:
        logger.exception(
            "Password reset email delivery failed for user ID %s.",
            user.id,
        )

        raise HTTPException(
            status_code=503,
            detail="Unable to send password reset email.",
        )


# ============================================================
# RESET PASSWORD
# ============================================================

def reset_user_password(
    db: Session,
    raw_token: str,
    new_password: str,
):
    if not raw_token:
        raise HTTPException(
            status_code=400,
            detail="Password reset token is required.",
        )

    record = (
        db.query(PasswordResetToken)
        .filter(
            PasswordResetToken.token_hash == hash_token(raw_token),
            PasswordResetToken.used_at.is_(None),
        )
        .with_for_update()
        .first()
    )

    if record is None or record.expires_at <= utc_now():
        raise HTTPException(
            status_code=400,
            detail="Password reset link is invalid or expired.",
        )

    user = get_user_or_404(db, record.user_id)

    if not user.is_active:
        raise HTTPException(
            status_code=403,
            detail="Your account is inactive.",
        )

    try:
        now = utc_now()

        user.password_hash = hash_password(new_password)
        user.updated_at = now
        record.used_at = now

        db.query(PasswordResetToken).filter(
            PasswordResetToken.user_id == user.id,
            PasswordResetToken.used_at.is_(None),
        ).update(
            {"used_at": now},
            synchronize_session=False,
        )

        # Invalidate all existing sessions after password reset.
        revoke_all_refresh_tokens(db, user.id)

        db.commit()
        db.refresh(user)

        return user

    except Exception:
        db.rollback()
        logger.exception("Password reset failed.")

        raise HTTPException(
            status_code=500,
            detail="Unable to reset password.",
        )


# ============================================================
# GOOGLE OAUTH CONFIGURATION
# ============================================================

def is_google_oauth_enabled() -> bool:
    return bool(
        GOOGLE_CLIENT_ID
        and GOOGLE_CLIENT_SECRET
        and GOOGLE_REDIRECT_URI
    )


def create_google_authorization_url():
    if not is_google_oauth_enabled():
        raise HTTPException(
            status_code=503,
            detail="Google Sign-In is not configured.",
        )

    state = secrets.token_urlsafe(32)
    nonce = secrets.token_urlsafe(32)

    now = utc_now()

    state_payload = {
        "state": state,
        "nonce": nonce,
        "type": "google_oauth_state",
        "iat": now,
        "exp": now + timedelta(minutes=GOOGLE_STATE_EXPIRE_MINUTES),
    }

    signed_state = jwt.encode(
        state_payload,
        SECRET_KEY,
        algorithm=JWT_ALGORITHM,
    )

    params = {
        "client_id": GOOGLE_CLIENT_ID,
        "redirect_uri": GOOGLE_REDIRECT_URI,
        "response_type": "code",
        "scope": "openid email profile",
        "state": signed_state,
        "nonce": nonce,
        "access_type": "online",
        "prompt": "select_account",
    }

    return {
        "authorization_url": (
            GOOGLE_AUTH_URL + "?" + urlencode(params)
        ),
        "state": signed_state,
    }


def verify_google_state(signed_state: str):
    try:
        payload = jwt.decode(
            signed_state,
            SECRET_KEY,
            algorithms=[JWT_ALGORITHM],
            options={
                "require": [
                    "state",
                    "nonce",
                    "type",
                    "exp",
                    "iat",
                ]
            },
            leeway=5,
        )

        if payload.get("type") != "google_oauth_state":
            raise ValueError("Invalid OAuth state type.")

        return payload

    except (jwt.InvalidTokenError, ValueError, TypeError):
        raise HTTPException(
            status_code=400,
            detail="Invalid or expired Google OAuth state.",
        )


# ============================================================
# GOOGLE AUTHORIZATION CODE EXCHANGE
# ============================================================

def exchange_google_code(code: str):
    if not is_google_oauth_enabled():
        raise HTTPException(
            status_code=503,
            detail="Google Sign-In is not configured.",
        )

    if not code:
        raise HTTPException(
            status_code=400,
            detail="Google authorization code is missing.",
        )

    try:
        with httpx.Client(timeout=15.0) as client:
            response = client.post(
                GOOGLE_TOKEN_URL,
                data={
                    "code": code,
                    "client_id": GOOGLE_CLIENT_ID,
                    "client_secret": GOOGLE_CLIENT_SECRET,
                    "redirect_uri": GOOGLE_REDIRECT_URI,
                    "grant_type": "authorization_code",
                },
                headers={"Accept": "application/json"},
            )

            response.raise_for_status()
            token_data = response.json()

        encoded_id_token = token_data.get("id_token")

        if not encoded_id_token:
            raise ValueError("Google did not return an ID token.")

        google_info = id_token.verify_oauth2_token(
            encoded_id_token,
            Request(),
            GOOGLE_CLIENT_ID,
        )

        if google_info.get("iss") not in (
            "accounts.google.com",
            "https://accounts.google.com",
        ):
            raise ValueError("Invalid Google token issuer.")

        if google_info.get("aud") != GOOGLE_CLIENT_ID:
            raise ValueError("Invalid Google token audience.")

        return google_info

    except HTTPException:
        raise

    except Exception:
        logger.exception("Google OAuth code exchange failed.")

        raise HTTPException(
            status_code=401,
            detail="Google authentication failed.",
        )


# ============================================================
# GOOGLE USER AUTHENTICATION
# ============================================================

def authenticate_google_user(
    db: Session,
    google_info: dict,
    expected_nonce: str,
):
    if not secrets.compare_digest(
        str(google_info.get("nonce", "")),
        str(expected_nonce),
    ):
        raise HTTPException(
            status_code=401,
            detail="Google OAuth nonce validation failed.",
        )

    if google_info.get("email_verified") is not True:
        raise HTTPException(
            status_code=403,
            detail="Google email address is not verified.",
        )

    google_id = google_info.get("sub")
    email = normalize_email(google_info.get("email", ""))
    name = google_info.get("name") or "CYBERNEX User"

    if not google_id or not email:
        raise HTTPException(
            status_code=401,
            detail="Google account information is incomplete.",
        )

    try:
        account = (
            db.query(OAuthAccount)
            .filter(
                OAuthAccount.provider == "google",
                OAuthAccount.provider_user_id == google_id,
            )
            .first()
        )

        if account:
            user = get_user_or_404(db, account.user_id)

        else:
            # Do not silently link an existing email/password account.
            existing_user = (
                db.query(User)
                .filter(User.email == email)
                .first()
            )

            if existing_user:
                raise HTTPException(
                    status_code=409,
                    detail=(
                        "An account with this email already exists. "
                        "Log in using your existing method."
                    ),
                )

            user = User(
                name=name[:120],
                email=email,
                password_hash=None,
                is_verified=True,
                is_active=True,
            )

            db.add(user)
            db.flush()

            account = OAuthAccount(
                user_id=user.id,
                provider="google",
                provider_user_id=google_id,
                email=email,
            )

            db.add(account)
            db.flush()

        if not user.is_active:
            raise HTTPException(
                status_code=403,
                detail="Your account has been deactivated.",
            )

        if not user.is_verified:
            raise HTTPException(
                status_code=403,
                detail="Your account email is not verified.",
            )

        result = create_auth_session(db, user)

        db.commit()
        db.refresh(user)

        result["user"] = user
        return result

    except HTTPException:
        db.rollback()
        raise

    except IntegrityError:
        db.rollback()
        logger.exception("Google account integrity error.")

        raise HTTPException(
            status_code=409,
            detail="Unable to create Google account. Please try again.",
        )

    except Exception:
        db.rollback()
        logger.exception("Google user authentication failed.")

        raise HTTPException(
            status_code=500,
            detail="Unable to complete Google login.",
        )


# ============================================================
# GOOGLE CALLBACK
# ============================================================

def complete_google_callback(
    db: Session,
    code: str,
    signed_state: str,
):
    state_data = verify_google_state(signed_state)

    google_info = exchange_google_code(code)

    return authenticate_google_user(
        db=db,
        google_info=google_info,
        expected_nonce=state_data["nonce"],
    )


# ============================================================
# USER PROFILE
# ============================================================

def get_user_profile(db: Session, user_id: int):
    return get_user_or_404(db, user_id)
