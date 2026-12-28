
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.database.models import Scan, User
from app.core.dependencies import get_verified_user
from app.schemas.analytics import DashboardResponse
from app.schemas.scan import ScanResponse
from app.services.analytics_service import get_dashboard_stats


router = APIRouter(
    prefix="/api/dashboard",
    tags=["Dashboard"],
)


@router.get("/stats", response_model=DashboardResponse)
def dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_verified_user),
):
    return get_dashboard_stats(
        db=db,
        user_id=current_user.id,
    )


@router.get("/recent-scans", response_model=list[ScanResponse])
def recent_scans(
    limit: int = 5,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_verified_user),
):
    limit = max(1, min(limit, 20))

    return (
        db.query(Scan)
        .filter(Scan.user_id == current_user.id)
        .order_by(Scan.created_at.desc())
        .limit(limit)
        .all()
    )
