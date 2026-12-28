
from datetime import datetime
from typing import Optional

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field,
    StringConstraints,
)
from typing_extensions import Annotated


# ============================================================
# COMMON TYPES
# ============================================================

Password = Annotated[
    str,
    StringConstraints(min_length=8, max_length=128),
]

UserName = Annotated[
    str,
    StringConstraints(min_length=2, max_length=120, strip_whitespace=True),
]


# ============================================================
# REGISTRATION
# ============================================================

class RegisterRequest(BaseModel):
    name: UserName
    email: EmailStr
    password: Password


# ============================================================
# LOGIN
# ============================================================

class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


# ============================================================
# EMAIL VERIFICATION
# ============================================================

class VerifyEmailRequest(BaseModel):
    token: str = Field(min_length=20, max_length=512)


class ResendVerificationRequest(BaseModel):
    email: EmailStr


# ============================================================
# PASSWORD RESET
# ============================================================

class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    token: str = Field(min_length=20, max_length=512)
    new_password: Password


# ============================================================
# TOKEN REFRESH
# ============================================================

class RefreshTokenRequest(BaseModel):
    # Refresh token is normally sent through an HttpOnly cookie.
    # This field is optional for non-browser clients if required.
    refresh_token: Optional[str] = Field(
        default=None,
        min_length=20,
        max_length=512,
    )


# ============================================================
# GOOGLE OAUTH
# ============================================================

class GoogleAuthorizationRequest(BaseModel):
    # Optional frontend hint; OAuth state and nonce are generated
    # and validated by the backend.
    prompt: Optional[str] = Field(default="select_account", max_length=50)


# ============================================================
# USER PROFILE
# ============================================================

class UserProfileResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    is_verified: bool
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


# ============================================================
# AUTHENTICATION RESPONSE
# ============================================================

class AuthResponse(BaseModel):
    message: str
    user: UserProfileResponse
    access_token: str
    token_type: str = "bearer"


class MessageResponse(BaseModel):
    message: str


class GoogleAuthStatusResponse(BaseModel):
    enabled: bool
    message: str
