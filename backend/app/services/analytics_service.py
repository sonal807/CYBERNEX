from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database.models import Scan, ModelMetric


def get_dashboard_stats(db: Session, user_id: int):
    user_scans = db.query(Scan).filter(Scan.user_id == user_id)

    total_scans = user_scans.count()

    phishing_count = user_scans.filter(
        func.lower(Scan.prediction) == "phishing"
    ).count()

    suspicious_count = user_scans.filter(
    func.lower(Scan.prediction) == "suspicious"
    ).count()

    legitimate_count = user_scans.filter(
        func.lower(Scan.prediction) == "legitimate"
    ).count()

    url_scans = user_scans.filter(
        func.upper(Scan.scan_type) == "URL"
    ).count()

    email_scans = user_scans.filter(
        func.upper(Scan.scan_type) == "EMAIL"
    ).count()

    high_risk_scans = user_scans.filter(
        func.lower(Scan.risk_level) == "high"
    ).count()

    return {
        "total_scans": total_scans,
        "phishing_detected": phishing_count,
        "legitimate_scans": legitimate_count,
        "url_scans": url_scans,
        "email_scans": email_scans,
        "high_risk_scans": high_risk_scans,
        "suspicious_scans": suspicious_count,
    }


def get_model_metrics(db: Session):
    return (
        db.query(ModelMetric)
        .order_by(ModelMetric.evaluated_at.desc())
        .all()
    )
