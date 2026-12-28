
import os
import smtplib
import logging

from pathlib import Path
from email.message import EmailMessage
from html import escape

from dotenv import load_dotenv


# ============================================================
# ENVIRONMENT CONFIGURATION
# ============================================================

BASE_DIR = Path(__file__).resolve().parents[2]
ENV_FILE = BASE_DIR / ".env"

load_dotenv(ENV_FILE, override=False)

logger = logging.getLogger(__name__)


def get_smtp_settings():
    settings = {
        "host": os.getenv("SMTP_HOST", "").strip(),
        "port": os.getenv("SMTP_PORT", "587").strip(),
        "username": os.getenv("SMTP_USERNAME", "").strip(),
        "password": os.getenv("SMTP_PASSWORD", "").strip(),
        "from_email": os.getenv("SMTP_FROM_EMAIL", "").strip(),
        "from_name": os.getenv(
            "SMTP_FROM_NAME", "CYBERNEX Security"
        ).strip(),
    }

    missing = [
        key for key, value in settings.items()
        if not value
    ]

    if missing:
        raise RuntimeError(
            "Missing SMTP configuration: " + ", ".join(missing)
        )

    try:
        settings["port"] = int(settings["port"])
    except ValueError:
        raise RuntimeError("SMTP_PORT must be a valid integer.")

    return settings


# ============================================================
# EMAIL SENDER
# ============================================================

def send_email(
    recipient: str,
    subject: str,
    plain_body: str,
    html_body: str,
) -> None:
    """
    Send an email using Gmail SMTP with STARTTLS.
    """

    settings = get_smtp_settings()

    message = EmailMessage()
    message["Subject"] = subject
    message["From"] = (
        f'{settings["from_name"]} <{settings["from_email"]}>'
    )
    message["To"] = recipient

    message.set_content(plain_body)
    message.add_alternative(html_body, subtype="html")

    try:
        with smtplib.SMTP(
            settings["host"],
            settings["port"],
            timeout=20,
        ) as server:
            server.ehlo()
            server.starttls()
            server.ehlo()

            server.login(
                settings["username"],
                settings["password"],
            )

            server.send_message(message)

    except (smtplib.SMTPException, OSError):
        logger.exception("CYBERNEX email delivery failed.")
        raise RuntimeError(
            "Unable to send email. Please try again later."
        )


# ============================================================
# EMAIL VERIFICATION
# ============================================================

def send_verification_email(
    recipient: str,
    user_name: str,
    verification_url: str,
) -> None:

    safe_name = escape(user_name)
    safe_url = escape(verification_url, quote=True)

    subject = "Verify your CYBERNEX account"

    plain_body = f"""
Hello {user_name},

Welcome to CYBERNEX!

Please verify your email address using the link below:

{verification_url}

This verification link is valid for a limited time.

If you did not create this account, please ignore this email.

CYBERNEX Security Team
"""

    html_body = f"""
    <html>
    <body style="font-family:Arial,sans-serif;background:#091426;
                 color:#F1F5F9;padding:30px;">
        <div style="max-width:560px;margin:auto;background:#12243A;
                    padding:30px;border-radius:12px;">
            <h1 style="color:#38BDF8;">CYBERNEX</h1>
            <h2>Verify your email address</h2>
            <p>Hello {safe_name},</p>
            <p>Welcome to CYBERNEX. Confirm your email address
               using the button below.</p>
            <a href="{safe_url}"
               style="display:inline-block;background:#2563EB;
                      color:white;padding:12px 22px;
                      text-decoration:none;border-radius:7px;">
                Verify Email
            </a>
            <p style="margin-top:24px;font-size:13px;color:#94A3B8;">
                This verification link expires automatically.
            </p>
            <p style="color:#94A3B8;">CYBERNEX Security Team</p>
        </div>
    </body>
    </html>
    """

    send_email(
        recipient,
        subject,
        plain_body,
        html_body,
    )


# ============================================================
# PASSWORD RESET
# ============================================================

def send_password_reset_email(
    recipient: str,
    user_name: str,
    reset_url: str,
) -> None:

    safe_name = escape(user_name)
    safe_url = escape(reset_url, quote=True)

    subject = "Reset your CYBERNEX password"

    plain_body = f"""
Hello {user_name},

We received a request to reset your CYBERNEX password.

Use the following link to reset it:

{reset_url}

This link expires automatically.

If you did not request a password reset, ignore this email.

CYBERNEX Security Team
"""

    html_body = f"""
    <html>
    <body style="font-family:Arial,sans-serif;background:#091426;
                 color:#F1F5F9;padding:30px;">
        <div style="max-width:560px;margin:auto;background:#12243A;
                    padding:30px;border-radius:12px;">
            <h1 style="color:#38BDF8;">CYBERNEX</h1>
            <h2>Password reset request</h2>
            <p>Hello {safe_name},</p>
            <p>We received a request to reset your password.</p>
            <a href="{safe_url}"
               style="display:inline-block;background:#2563EB;
                      color:white;padding:12px 22px;
                      text-decoration:none;border-radius:7px;">
                Reset Password
            </a>
            <p style="margin-top:24px;font-size:13px;color:#94A3B8;">
                If you did not request this, you can ignore this email.
            </p>
            <p style="color:#94A3B8;">CYBERNEX Security Team</p>
        </div>
    </body>
    </html>
    """

    send_email(
        recipient,
        subject,
        plain_body,
        html_body,
    )
