
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from app.routes import (
    health,
    url_routes,
    email_routes,
    history_routes,
    dashboard_routes,
    insights_routes,
    report_routes,
    auth_routes,
)


# ============================================================
# ENVIRONMENT CONFIGURATION
# ============================================================

load_dotenv(
    os.path.join(os.path.dirname(__file__), "..", ".env"),
    override=False,
)

FRONTEND_URLS = os.getenv(
    "FRONTEND_URLS",
    "http://localhost:5173,http://127.0.0.1:5173",
)

ALLOWED_ORIGINS = [
    origin.strip().rstrip("/")
    for origin in FRONTEND_URLS.split(",")
    if origin.strip()
]


# ============================================================
# FASTAPI APPLICATION
# ============================================================

app = FastAPI(
    title="CYBERNEX API",
    description=(
        "AI-Powered Cyber Threat Detection & Intelligence Platform. "
        "Provides URL threat scanning, email analysis, scan history, "
        "dashboard analytics, model insights, authentication and reports."
    ),
    version="1.0.0",
    contact={
        "name": "CYBERNEX",
    },
    docs_url="/docs",
    redoc_url="/redoc",
)


# ============================================================
# CORS CONFIGURATION
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "Accept"],
)


# ============================================================
# REGISTER API ROUTES
# ============================================================

# General health
app.include_router(health.router)

# Authentication
app.include_router(auth_routes.router)

# Threat scanning
app.include_router(url_routes.router)
app.include_router(email_routes.router)

# User dashboard and scan records
app.include_router(history_routes.router)
app.include_router(dashboard_routes.router)

# Shared model insights
app.include_router(insights_routes.router)

# Reports
app.include_router(report_routes.router)


# ============================================================
# ROOT ENDPOINT
# ============================================================

@app.get("/", tags=["General"])
def home():
    return {
        "platform": "CYBERNEX",
        "message": "Welcome to CYBERNEX API",
        "description": (
            "AI-Powered Cyber Threat Detection & Intelligence Platform"
        ),
        "status": "Running",
        "version": "1.0.0",
        "documentation": "/docs",
    }
