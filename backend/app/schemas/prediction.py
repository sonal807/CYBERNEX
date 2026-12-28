
from typing import Optional, Any

from pydantic import BaseModel, Field, field_validator, model_validator


class URLScanRequest(BaseModel):
    url: str = Field(
        ...,
        min_length=5,
        max_length=2048,
        description="URL to analyze for potential phishing threats."
    )

    @field_validator("url")
    @classmethod
    def validate_url(cls, value):
        value = value.strip()

        if not value:
            raise ValueError("URL cannot be empty.")

        if " " in value:
            raise ValueError("URL must not contain spaces.")

        return value


class EmailScanRequest(BaseModel):
    subject: str = Field(
        default="",
        max_length=500,
        description="Email subject."
    )

    body: str = Field(
        default="",
        max_length=20000,
        description="Email body content."
    )

    @model_validator(mode="after")
    def validate_email_content(self):
        if not self.subject.strip() and not self.body.strip():
            raise ValueError(
                "At least an email subject or body is required."
            )

        return self


class PredictionResponse(BaseModel):
    success: bool = True
    scan_id: int
    scan_type: str
    prediction: str
    risk_level: str
    confidence: float
    details: Optional[dict[str, Any]] = None
    created_at: Optional[Any] = None
    message: str
