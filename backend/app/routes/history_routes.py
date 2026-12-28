
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database.connection import get_db
from app.database.models import Scan, User
from app.core.dependencies import get_verified_user
from app.schemas.scan import ScanListResponse, ScanResponse


router = APIRouter(
    prefix="/api/history",
    tags=["Scan History"],
)


@router.get("", response_model=ScanListResponse)
def get_scan_history(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=20, ge=1, le=100),
    scan_type: str | None = Query(default=None),
    prediction: str | None = Query(default=None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_verified_user),
):
    query = db.query(Scan).filter(
        Scan.user_id == current_user.id
    )

    if scan_type:
        normalized_type = scan_type.strip().upper()

        if normalized_type not in {"URL", "EMAIL"}:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="scan_type must be URL or EMAIL.",
            )

        query = query.filter(
            func.upper(Scan.scan_type) == normalized_type
        )

    if prediction:
        query = query.filter(
            Scan.prediction.ilike(prediction.strip())
        )

    total = query.count()

    scans = (
        query.order_by(Scan.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )

    return {
        "total": total,
        "scans": scans,
    }


@router.get("/{scan_id}", response_model=ScanResponse)
def get_scan_details(
    scan_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_verified_user),
):
    scan = (
        db.query(Scan)
        .filter(
            Scan.id == scan_id,
            Scan.user_id == current_user.id,
        )
        .first()
    )

    if scan is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Scan not found.",
        )

    return scan
