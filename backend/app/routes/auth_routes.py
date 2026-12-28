
import json
import os
import secrets
import logging

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Request,
    Response,
    Cookie,
    status,
)

from fastapi.responses import HTMLResponse, RedirectResponse
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.core.dependencies import get_current_user
from app.database.models import User

from app.schemas.auth import (
    RegisterRequest,
    LoginRequest,
    VerifyEmailRequest,
    ResendVerificationRequest,
    ForgotPasswordRequest,
    ResetPasswordRequest,
    UserProfileResponse,
    MessageResponse,
)

from app.core.security import REFRESH_TOKEN_EXPIRE_DAYS
from app.services import auth_service


logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/api/auth",
    tags=["Authentication"],
)


# ============================================================
# CONFIGURATION
# ============================================================

FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173",
).strip().rstrip("/")

COOKIE_SECURE = (
    os.getenv("COOKIE_SECURE", "false").strip().lower() == "true"
)

REFRESH_COOKIE_NAME = "cybernex_refresh_token"
OAUTH_STATE_COOKIE_NAME = "cybernex_google_oauth_state"

REFRESH_COOKIE_PATH = "/api/auth"
OAUTH_COOKIE_PATH = "/api/auth/google"

REFRESH_COOKIE_MAX_AGE = REFRESH_TOKEN_EXPIRE_DAYS * 24 * 60 * 60
OAUTH_COOKIE_MAX_AGE = 10 * 60


# ============================================================
# COOKIE HELPERS
# ============================================================

def set_refresh_cookie(
    response: Response,
    refresh_token: str,
):
    response.set_cookie(
        key=REFRESH_COOKIE_NAME,
        value=refresh_token,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite="lax",
        path=REFRESH_COOKIE_PATH,
        max_age=REFRESH_COOKIE_MAX_AGE,
    )


def clear_refresh_cookie(response: Response):
    response.delete_cookie(
        key=REFRESH_COOKIE_NAME,
        path=REFRESH_COOKIE_PATH,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite="lax",
    )


def set_oauth_state_cookie(
    response: Response,
    state: str,
):
    response.set_cookie(
        key=OAUTH_STATE_COOKIE_NAME,
        value=state,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite="lax",
        path=OAUTH_COOKIE_PATH,
        max_age=OAUTH_COOKIE_MAX_AGE,
    )


def clear_oauth_state_cookie(response: Response):
    response.delete_cookie(
        key=OAUTH_STATE_COOKIE_NAME,
        path=OAUTH_COOKIE_PATH,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite="lax",
    )


# ============================================================
# ORIGIN VALIDATION
# ============================================================

def verify_same_origin(request: Request):
    """
    Validate browser Origin for cookie-based state-changing requests.
    """

    origin = request.headers.get("origin")

    if not origin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Request origin is missing.",
        )

    allowed_origins = {
        item.strip().rstrip("/")
        for item in os.getenv(
            "FRONTEND_URLS",
            FRONTEND_URL,
        ).split(",")
        if item.strip()
    }

    if origin.rstrip("/") not in allowed_origins:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Request origin is not allowed.",
        )


# ============================================================
# GOOGLE POPUP RESPONSE HELPERS
# ============================================================

def create_google_callback_html(result: dict) -> str:
    """
    Transfer Google login result securely to the frontend popup opener.
    Access token is sent through postMessage, not URL parameters.
    """

    user_data = UserProfileResponse.model_validate(
        result["user"]
    ).model_dump(mode="json")

    payload = {
        "type": "CYBERNEX_GOOGLE_AUTH_SUCCESS",
        "access_token": result["access_token"],
        "token_type": "bearer",
        "user": user_data,
    }

    payload_json = json.dumps(payload)

    # Prevent HTML/script injection through JSON content.
    payload_json = (
        payload_json
        .replace("<", "\\u003c")
        .replace(">", "\\u003e")
        .replace("&", "\\u0026")
        .replace("\u2028", "\\u2028")
        .replace("\u2029", "\\u2029")
    )

    target_origin = json.dumps(FRONTEND_URL)

    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>CYBERNEX Google Login</title>
    </head>
    <body>
        <p>Google login successful. Returning to CYBERNEX...</p>

        <script>
            (function() {{
                const payload = {payload_json};
                const targetOrigin = {target_origin};

                if (window.opener && !window.opener.closed) {{
                    window.opener.postMessage(payload, targetOrigin);
                    window.close();
                }} else {{
                    document.body.textContent =
                        "Login completed. You may close this window.";
                }}
            }})();
        </script>
    </body>
    </html>
    """


def create_google_error_html(message: str) -> str:
    """
    Send a Google authentication error to the frontend popup.
    """

    payload_json = json.dumps({
        "type": "CYBERNEX_GOOGLE_AUTH_ERROR",
        "message": message,
    })

    # Prevent HTML/script injection through JSON content.
    payload_json = (
        payload_json
        .replace("<", "\\u003c")
        .replace(">", "\\u003e")
        .replace("&", "\\u0026")
        .replace("\\u2028", "\\u2028")
        .replace("\\u2029", "\\u2029")
    )

    target_origin = json.dumps(FRONTEND_URL)

    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>CYBERNEX Google Login</title>
    </head>
    <body>
        <p>Google Sign-In could not be completed.</p>

        <script>
            (function() {{
                const payload = {payload_json};
                const targetOrigin = {target_origin};

                if (window.opener && !window.opener.closed) {{
                    window.opener.postMessage(payload, targetOrigin);
                    window.close();
                }}
            }})();
        </script>
    </body>
    </html>
    """


# ============================================================
# REGISTRATION
# ============================================================

@router.post(
    "/register",
    response_model=MessageResponse,
    status_code=status.HTTP_201_CREATED,
)
def register(
    payload: RegisterRequest,
    db: Session = Depends(get_db),
):
    auth_service.register_user(
        db=db,
        name=payload.name,
        email=str(payload.email),
        password=payload.password,
    )

    return {
        "message": (
            "Registration successful. "
            "Please check your email to verify your account."
        )
    }


# ============================================================
# EMAIL VERIFICATION
# ============================================================

@router.post(
    "/verify-email",
    response_model=MessageResponse,
)
def verify_email(
    payload: VerifyEmailRequest,
    db: Session = Depends(get_db),
):
    auth_service.verify_user_email(
        db=db,
        raw_token=payload.token,
    )

    return {
        "message": "Email verified successfully. You can now log in."
    }


@router.post(
    "/resend-verification",
    response_model=MessageResponse,
)
def resend_verification(
    payload: ResendVerificationRequest,
    db: Session = Depends(get_db),
):
    auth_service.resend_verification_email(
        db=db,
        email=str(payload.email),
    )

    return {
        "message": (
            "If the account requires verification, "
            "a verification email has been sent."
        )
    }


# ============================================================
# LOGIN
# ============================================================

@router.post("/login")
def login(
    payload: LoginRequest,
    response: Response,
    db: Session = Depends(get_db),
):
    result = auth_service.authenticate_user(
        db=db,
        email=str(payload.email),
        password=payload.password,
    )

    set_refresh_cookie(
        response,
        result["refresh_token"],
    )

    return {
        "message": "Login successful.",
        "access_token": result["access_token"],
        "token_type": "bearer",
        "user": UserProfileResponse.model_validate(
            result["user"]
        ),
    }


# ============================================================
# REFRESH ACCESS TOKEN
# ============================================================

@router.post("/refresh")
def refresh_session(
    request: Request,
    response: Response,
    refresh_token: str | None = Cookie(
        default=None,
        alias=REFRESH_COOKIE_NAME,
    ),
    db: Session = Depends(get_db),
):
    verify_same_origin(request)

    if not refresh_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh session is missing.",
        )

    result = auth_service.rotate_refresh_token(
        db=db,
        raw_token=refresh_token,
    )

    set_refresh_cookie(
        response,
        result["refresh_token"],
    )

    return {
        "message": "Session refreshed successfully.",
        "access_token": result["access_token"],
        "token_type": "bearer",
        "user": UserProfileResponse.model_validate(
            result["user"]
        ),
    }


# ============================================================
# LOGOUT
# ============================================================

@router.post(
    "/logout",
    response_model=MessageResponse,
)
def logout(
    request: Request,
    response: Response,
    refresh_token: str | None = Cookie(
        default=None,
        alias=REFRESH_COOKIE_NAME,
    ),
    db: Session = Depends(get_db),
):
    verify_same_origin(request)

    auth_service.logout_user(
        db=db,
        raw_token=refresh_token,
    )

    clear_refresh_cookie(response)

    return {
        "message": "Logged out successfully."
    }


# ============================================================
# FORGOT PASSWORD
# ============================================================

@router.post(
    "/forgot-password",
    response_model=MessageResponse,
)
def forgot_password(
    payload: ForgotPasswordRequest,
    db: Session = Depends(get_db),
):
    auth_service.request_password_reset(
        db=db,
        email=str(payload.email),
    )

    return {
        "message": (
            "If an account exists with this email, "
            "password reset instructions have been sent."
        )
    }


# ============================================================
# RESET PASSWORD
# ============================================================

@router.post(
    "/reset-password",
    response_model=MessageResponse,
)
def reset_password(
    payload: ResetPasswordRequest,
    db: Session = Depends(get_db),
):
    auth_service.reset_user_password(
        db=db,
        raw_token=payload.token,
        new_password=payload.new_password,
    )

    return {
        "message": (
            "Password reset successfully. "
            "Please log in with your new password."
        )
    }


# ============================================================
# CURRENT USER
# ============================================================

@router.get(
    "/me",
    response_model=UserProfileResponse,
)
def current_user(
    current_user: User = Depends(get_current_user),
):
    return current_user


# ============================================================
# GOOGLE OAUTH START
# ============================================================

@router.get("/google/login")
def google_login():
    result = auth_service.create_google_authorization_url()

    response = RedirectResponse(
        url=result["authorization_url"],
        status_code=status.HTTP_302_FOUND,
    )

    set_oauth_state_cookie(
        response,
        result["state"],
    )

    return response


# ============================================================
# GOOGLE OAUTH CALLBACK
# ============================================================

@router.get("/google/callback")
def google_callback(
    code: str | None = None,
    state: str | None = None,
    error: str | None = None,
    oauth_state_cookie: str | None = Cookie(
        default=None,
        alias=OAUTH_STATE_COOKIE_NAME,
    ),
    db: Session = Depends(get_db),
):
    if error:
        response = HTMLResponse(
            content=create_google_error_html(
                "Google Sign-In was cancelled or failed."
            ),
            status_code=400,
        )

        clear_oauth_state_cookie(response)
        return response

    if not code or not state:
        response = HTMLResponse(
            content=create_google_error_html(
                "Google authorization response is incomplete."
            ),
            status_code=400,
        )

        clear_oauth_state_cookie(response)
        return response

    if (
        not oauth_state_cookie
        or not secrets.compare_digest(
            state,
            oauth_state_cookie,
        )
    ):
        response = HTMLResponse(
            content=create_google_error_html(
                "Google OAuth state validation failed."
            ),
            status_code=400,
        )

        clear_oauth_state_cookie(response)
        return response

    try:
        result = auth_service.complete_google_callback(
            db=db,
            code=code,
            signed_state=state,
        )

        response = HTMLResponse(
            content=create_google_callback_html(result)
        )

        set_refresh_cookie(
            response,
            result["refresh_token"],
        )

        clear_oauth_state_cookie(response)

        return response

    except HTTPException as error:
        logger.warning(
            "Google authentication rejected: %s",
            error.detail,
        )

        response = HTMLResponse(
            content=create_google_error_html(
                str(error.detail)
            ),
            status_code=error.status_code,
        )

        clear_oauth_state_cookie(response)
        return response

    except Exception:
        logger.exception("Google OAuth callback failed.")

        response = HTMLResponse(
            content=create_google_error_html(
                "Unable to complete Google Sign-In."
            ),
            status_code=500,
        )

        clear_oauth_state_cookie(response)
        return response


# ============================================================
# GOOGLE OAUTH STATUS
# ============================================================

@router.get("/google/status")
def google_status():
    enabled = auth_service.is_google_oauth_enabled()

    return {
        "enabled": enabled,
        "message": (
            "Google Sign-In is available."
            if enabled
            else "Google Sign-In is not configured."
        ),
    }
