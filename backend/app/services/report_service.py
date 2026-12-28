
from sqlalchemy.orm import Session

from app.database.models import Scan
from app.services.analytics_service import get_dashboard_stats


def get_report_data(db: Session, user_id: int):
    stats = get_dashboard_stats(
        db=db,
        user_id=user_id,
    )

    recent_scans = (
        db.query(Scan)
        .filter(Scan.user_id == user_id)
        .order_by(Scan.created_at.desc())
        .limit(20)
        .all()
    )

    return {
        "summary": stats,
        "recent_scans": recent_scans,
    }
