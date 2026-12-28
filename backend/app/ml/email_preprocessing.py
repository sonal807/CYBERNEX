
import re


def preprocess_email(subject: str, body: str) -> str:
    text = f"{subject or ''} {body or ''}".lower()

    text = re.sub(r"http\S+|www\.\S+", " URL ", text)
    text = re.sub(r"\S+@\S+", " EMAIL ", text)
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text)

    return text.strip()
