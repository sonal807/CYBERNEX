
from pathlib import Path
import joblib

from app.ml.email_preprocessing import preprocess_email

MODEL_DIR = Path(__file__).resolve().parents[2] / "trained_models"

MODEL_PATH = MODEL_DIR / "email_model.joblib"
VECTORIZER_PATH = MODEL_DIR / "email_vectorizer.joblib"


def predict_email(subject: str, body: str):
    if not MODEL_PATH.exists() or not VECTORIZER_PATH.exists():
        raise RuntimeError("Email model is not trained yet.")

    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VECTORIZER_PATH)

    text = preprocess_email(subject, body)
    features = vectorizer.transform([text])

    prediction = int(model.predict(features)[0])

    probabilities = model.predict_proba(features)[0]
    confidence = float(max(probabilities)) * 100

    return {
        "prediction": "Suspicious" if prediction == 1 else "Legitimate",
        "confidence": round(confidence, 2),
        "risk_level": "High" if prediction == 1 else "Low"
    }
