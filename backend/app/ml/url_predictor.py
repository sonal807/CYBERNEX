
from pathlib import Path
import joblib
import pandas as pd

from app.ml.url_features import (
    extract_url_features,
    URL_FEATURE_NAMES
)

MODEL_PATH = (
    Path(__file__).resolve().parents[2]
    / "trained_models"
    / "url_model.joblib"
)


def predict_url(url: str):
    if not MODEL_PATH.exists():
        raise RuntimeError("URL model is not trained yet.")

    model = joblib.load(MODEL_PATH)

    features = pd.DataFrame(
        [extract_url_features(url)],
        columns=URL_FEATURE_NAMES
    )

    prediction = int(model.predict(features)[0])
    probabilities = model.predict_proba(features)[0]

    confidence = float(max(probabilities)) * 100

    risk_level = (
        "High" if prediction == 1 and confidence >= 75
        else "Medium" if prediction == 1
        else "Low"
    )

    return {
        "prediction": "Phishing" if prediction == 1 else "Legitimate",
        "risk_level": risk_level,
        "confidence": round(confidence, 2),
        "details": {
            "https": url.lower().startswith("https://"),
            "contains_ip": bool(features.iloc[0]["ip_address"] == 1),
            "url_length": len(url),
            "subdomain_count": int(features.iloc[0]["subdomain_count"])
        }
    }
