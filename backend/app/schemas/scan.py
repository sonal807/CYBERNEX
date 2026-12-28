
from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ScanResponse(BaseModel):
    id: int
    scan_type: str
    input_data: str
    prediction: str
    risk_level: str
    confidence: float
    result_details: Optional[dict] = None
    created_at: datetime

    model_config = {"from_attributes": True}


class ScanListResponse(BaseModel):
    total: int
    scans: list[ScanResponse]
