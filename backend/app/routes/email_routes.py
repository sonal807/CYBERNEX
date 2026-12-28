
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.database.models import User
from app.core.dependencies import get_verified_user
from app.schemas.prediction import EmailScanRequest, PredictionResponse
from app.services.email_service import scan_email


router = APIRouter(
    prefix="/api/email",
    tags=["Email Scanning"],
)


@router.post(
    "/scan",
    response_model=PredictionResponse,
    status_code=status.HTTP_201_CREATED,
)
def scan_email_endpoint(
    request: EmailScanRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_verified_user),
):
    try:
        scan = scan_email(
            db=db,
            subject=request.subject,
            body=request.body,
            user_id=current_user.id,
        )

        return PredictionResponse(
            success=True,
            scan_id=scan.id,
            scan_type=scan.scan_type,
            prediction=scan.prediction,
            risk_level=scan.risk_level,
            confidence=scan.confidence,
            details=scan.result_details or {},
            created_at=scan.created_at,
            message="Email scan completed successfully.",
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(exc),
        )

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Email scan failed. Please try again.",
        )
