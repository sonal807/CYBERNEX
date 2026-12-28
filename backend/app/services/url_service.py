
from sqlalchemy.orm import Session

from app.database.models import Scan
from app.ml.url_predictor import predict_url


def scan_url(
    db: Session,
    url: str,
    user_id: int,
):
    # Validate URL input
    if not url or not url.strip():
        raise ValueError("URL cannot be empty.")

    if not isinstance(user_id, int) or user_id <= 0:
        raise ValueError("A valid user ID is required.")

    url = url.strip()

    # Get prediction from trained URL model
    result = predict_url(url)

    # Create user-specific scan record
    scan = Scan(
        user_id=user_id,
        scan_type="URL",
        input_data=url,
        prediction=result["prediction"],
        risk_level=result["risk_level"],
        confidence=float(result["confidence"]),
        result_details=result.get("details", {}),
    )

    try:
        db.add(scan)
        db.commit()
        db.refresh(scan)

        return scan

    except Exception:
        db.rollback()
        raise
