
from sqlalchemy.orm import Session

from app.database.models import Scan
from app.ml.email_predictor import predict_email


def scan_email(
    db: Session,
    subject: str,
    body: str,
    user_id: int,
):
    subject = (subject or "").strip()
    body = (body or "").strip()

    if not subject and not body:
        raise ValueError("Email subject or body is required.")

    if not isinstance(user_id, int) or user_id <= 0:
        raise ValueError("A valid user ID is required.")

    # Get prediction from trained email model
    result = predict_email(subject, body)

    email_content = f"Subject: {subject}\n\n{body}"

    scan = Scan(
        user_id=user_id,
        scan_type="EMAIL",
        input_data=email_content,
        prediction=result["prediction"],
        risk_level=result["risk_level"],
        confidence=float(result["confidence"]),
        result_details={
            "model_prediction": result["prediction"],
            "classification_type": "Spam/Suspicious Email Detection",
        },
    )

    try:
        db.add(scan)
        db.commit()
        db.refresh(scan)

        return scan

    except Exception:
        db.rollback()
        raise
