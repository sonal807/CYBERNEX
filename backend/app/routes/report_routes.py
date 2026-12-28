
from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.database.models import User
from app.core.dependencies import get_verified_user
from app.services.report_service import get_report_data
from app.services.pdf_report_service import generate_pdf_report


router = APIRouter(
    prefix="/api/reports",
    tags=["Reports"],
)


@router.get("/summary")
def report_summary(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_verified_user),
):
    report_data = get_report_data(
        db=db,
        user_id=current_user.id,
    )

    return report_data


@router.get("/pdf")
def download_pdf_report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_verified_user),
):
    pdf_buffer = generate_pdf_report(
        db=db,
        user_id=current_user.id,
    )

    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={
            "Content-Disposition": 'attachment; filename="cybernex_report.pdf"'
        },
    )
