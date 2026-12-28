
import os
import secrets
import hashlib

from pathlib import Path
from datetime import datetime, timedelta, timezone
from typing import Any, Optional

import jwt

from dotenv import load_dotenv
from pwdlib import PasswordHash


# ============================================================
# ENVIRONMENT CONFIGURATION
# ============================================================

BASE_DIR = Path(__file__).resolve().parents[2]
ENV_FILE = BASE_DIR / ".env"

load_dotenv(ENV_FILE, override=False)


def get_required_env(name: str) -> str:
    value = os.getenv(name)

    if not value or not value.strip():
        raise RuntimeError(f"Required environment variable is missing: {name}")

    return value.strip()


def get_positive_int(name: str, default: int) -> int:
    value = os.getenv(name, str(default))

    try:
        result = int(value)
    except (TypeError, ValueError):
        raise RuntimeError(f"{name} must be a valid integer.")

    if result <= 0:
        raise RuntimeError(f"{name} must be greater than zero.")

    return result


# ============================================================
# JWT SETTINGS
# ============================================================

SECRET_KEY = get_required_env("CYBERNEX_SECRET_KEY")

if len(SECRET_KEY) < 32:
    raise RuntimeError(
        "CYBERNEX_SECRET_KEY must contain at least 32 characters."
    )

JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256").strip()

if JWT_ALGORITHM != "HS256":
    raise RuntimeError("Only HS256 is supported by CYBERNEX.")

JWT_ISSUER = "cybernex-api"
JWT_AUDIENCE = "cybernex-client"

ACCESS_TOKEN_EXPIRE_MINUTES = get_positive_int(
    "ACCESS_TOKEN_EXPIRE_MINUTES", 15
)

REFRESH_TOKEN_EXPIRE_DAYS = get_positive_int(
    "REFRESH_TOKEN_EXPIRE_DAYS", 7
)

EMAIL_VERIFICATION_EXPIRE_HOURS = get_positive_int(
    "EMAIL_VERIFICATION_EXPIRE_HOURS", 24
)

PASSWORD_RESET_EXPIRE_MINUTES = get_positive_int(
    "PASSWORD_RESET_EXPIRE_MINUTES", 30
)


# ============================================================
# PASSWORD HASHING - ARGON2
# ============================================================

password_hasher = PasswordHash.recommended()


def hash_password(password: str) -> str:
    """
    Hash a plain-text password using Argon2.
    """

    if not isinstance(password, str):
        raise ValueError("Password must be a string.")

    if not password:
        raise ValueError("Password cannot be empty.")

    if len(password) > 1024:
        raise ValueError("Password is too long.")

    return password_hasher.hash(password)


def verify_password(
    plain_password: str,
    hashed_password: str,
) -> bool:
    """
    Verify a plain-text password against its stored hash.
    """

    if not isinstance(plain_password, str):
        return False

    if not isinstance(hashed_password, str) or not hashed_password:
        return False

    try:
        return password_hasher.verify(
            plain_password,
            hashed_password,
        )
    except Exception:
        return False


# ============================================================
# JWT ACCESS TOKEN
# ============================================================

def create_access_token(
    user_id: int,
    expires_delta: Optional[timedelta] = None,
) -> str:
    """
    Generate a signed JWT access token for a user.
    """

    if not isinstance(user_id, int) or isinstance(user_id, bool) or user_id <= 0:
        raise ValueError("A valid positive user ID is required.")

    now = datetime.now(timezone.utc)

    if expires_delta is None:
        expires_delta = timedelta(
            minutes=ACCESS_TOKEN_EXPIRE_MINUTES
        )

    if expires_delta.total_seconds() <= 0:
        raise ValueError("Token expiry must be in the future.")

    expires_at = now + expires_delta

    payload = {
        "sub": str(user_id),
        "type": "access",
        "iss": JWT_ISSUER,
        "aud": JWT_AUDIENCE,
        "iat": now,
        "exp": expires_at,
        "jti": secrets.token_urlsafe(16),
    }

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=JWT_ALGORITHM,
    )


def decode_access_token(token: str) -> dict[str, Any]:
    """
    Decode and validate a JWT access token.
    Raises jwt.InvalidTokenError for invalid tokens.
    """

    if not isinstance(token, str) or not token.strip():
        raise jwt.InvalidTokenError("Missing access token.")

    payload = jwt.decode(
        token,
        SECRET_KEY,
        algorithms=[JWT_ALGORITHM],
        issuer=JWT_ISSUER,
        audience=JWT_AUDIENCE,
        options={
            "require": [
                "sub",
                "type",
                "iss",
                "aud",
                "iat",
                "exp",
                "jti",
            ]
        },
    )

    if payload.get("type") != "access":
        raise jwt.InvalidTokenError("Invalid token type.")

    try:
        user_id = int(payload["sub"])
    except (TypeError, ValueError):
        raise jwt.InvalidTokenError("Invalid user ID in token.")

    if user_id <= 0:
        raise jwt.InvalidTokenError("Invalid user ID in token.")

    return payload


# ============================================================
# SECURE RANDOM TOKENS
# ============================================================

def generate_refresh_token() -> str:
    """
    Generate a cryptographically secure refresh token.
    """

    return secrets.token_urlsafe(48)


def generate_email_token() -> str:
    """
    Generate a secure token for email verification
    and password reset operations.
    """

    return secrets.token_urlsafe(48)


# ============================================================
# TOKEN HASHING
# ============================================================

def hash_token(token: str) -> str:
    """
    Store only the SHA-256 hash of opaque tokens in the database.
    """

    if not isinstance(token, str) or not token:
        raise ValueError("A valid token is required.")

    return hashlib.sha256(
        token.encode("utf-8")
    ).hexdigest()


# ============================================================
# TOKEN EXPIRY HELPERS
# ============================================================

def get_refresh_token_expiry() -> datetime:
    return datetime.now(timezone.utc) + timedelta(
        days=REFRESH_TOKEN_EXPIRE_DAYS
    )


def get_email_verification_expiry() -> datetime:
    return datetime.now(timezone.utc) + timedelta(
        hours=EMAIL_VERIFICATION_EXPIRE_HOURS
    )


def get_password_reset_expiry() -> datetime:
    return datetime.now(timezone.utc) + timedelta(
        minutes=PASSWORD_RESET_EXPIRE_MINUTES
    )
