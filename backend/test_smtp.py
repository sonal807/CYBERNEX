
import os
import ssl
import smtplib
from pathlib import Path
from email.message import EmailMessage
from dotenv import load_dotenv

# Load backend .env
BACKEND_DIR = Path(__file__).resolve().parent
load_dotenv(BACKEND_DIR / ".env")

SMTP_HOST = os.getenv("SMTP_HOST")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USERNAME = os.getenv("SMTP_USERNAME")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "").replace(" ", "")
SMTP_FROM_EMAIL = os.getenv("SMTP_FROM_EMAIL")
SMTP_FROM_NAME = os.getenv("SMTP_FROM_NAME", "CYBERNEX Security")


def test_smtp():
    required = [
        SMTP_HOST,
        SMTP_USERNAME,
        SMTP_PASSWORD,
        SMTP_FROM_EMAIL
    ]

    if not all(required):
        print("ERROR: SMTP configuration is incomplete.")
        return

    message = EmailMessage()
    message["Subject"] = "CYBERNEX SMTP Test"
    message["From"] = f"{SMTP_FROM_NAME} <{SMTP_FROM_EMAIL}>"
    message["To"] = SMTP_USERNAME
    message.set_content(
        "Congratulations!\n\n"
        "CYBERNEX SMTP configuration is working successfully.\n"
        "Your Gmail SMTP connection and email delivery test passed."
    )

    try:
        context = ssl.create_default_context()

        with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=20) as server:
            server.ehlo()
            server.starttls(context=context)
            server.ehlo()

            server.login(SMTP_USERNAME, SMTP_PASSWORD)
            server.send_message(message)

        print("SUCCESS: SMTP authentication passed.")
        print("SUCCESS: Test email sent.")
        print(f"Check inbox: {SMTP_USERNAME}")

    except Exception as error:
        print("SMTP TEST FAILED.")
        print("Error type:", type(error).__name__)
        print("Please verify your SMTP settings.")
        print("Do not share your App Password.")
        

if __name__ == "__main__":
    test_smtp()
