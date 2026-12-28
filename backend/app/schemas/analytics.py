
from typing import Optional

from pydantic import BaseModel, ConfigDict


class DashboardResponse(BaseModel):
    total_scans: int
    phishing_detected: int
    legitimate_scans: int
    url_scans: int
    email_scans: int
    high_risk_scans: int
    suspicious_scans: int = 0


class ModelMetricResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    model_name: str
    model_type: str
    accuracy: float
    precision: float
    recall: float
    f1_score: float
    confusion_matrix: Optional[list[list[int]]] = None
    dataset_name: Optional[str] = None
