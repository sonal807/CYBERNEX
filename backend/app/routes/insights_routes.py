
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.schemas.analytics import ModelMetricResponse
from app.services.analytics_service import get_model_metrics


router = APIRouter(
    prefix="/api/insights",
    tags=["Model Insights"],
)


@router.get(
    "/models",
    response_model=list[ModelMetricResponse],
)
def model_insights(
    db: Session = Depends(get_db),
):
    return get_model_metrics(db)
