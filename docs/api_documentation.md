# CYBERNEX — API Documentation

## 1. Introduction

This document describes the REST API structure of CYBERNEX, an AI-powered cybersecurity platform for phishing URL and suspicious email detection.

The backend is developed using Python and FastAPI. It provides endpoints for authentication, URL scanning, email analysis, dashboard statistics, scan history, model insights, and report generation.

## 2. Base URL

For local development:

```text
http://127.0.0.1:8000
```

The API is organized into different route groups according to application functionality.

## 3. API Overview

CYBERNEX provides the following API route groups:

| Module | Base Path | Purpose |
|---|---|---|
| General | `/` | General application information |
| Health | `/health` | Backend health status |
| Authentication | `/api/auth` | User authentication and account operations |
| URL Analysis | `/api/url` | URL scanning and classification |
| Email Analysis | `/api/email` | Email scanning and classification |
| Dashboard | `/api/dashboard` | Dashboard statistics and recent scans |
| Scan History | `/api/history` | Scan history and individual scan details |
| Model Insights | `/api/insights` | Machine learning model metrics |
| Reports | `/api/reports` | Report summary and PDF generation |

## 4. General and Health Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns general application information. |
| GET | `/health` | Checks backend health status. |

The health endpoint returns:

```json
{
  "status": "Healthy",
  "project": "CYBERNEX"
}
```

## 5. Authentication APIs

Base path: `/api/auth`

These endpoints handle user registration, email verification, login, session management, password recovery, user profile retrieval, and Google OAuth.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Registers a new user. |
| POST | `/api/auth/verify-email` | Verifies a user's email address. |
| POST | `/api/auth/resend-verification` | Resends the email verification message. |
| POST | `/api/auth/login` | Authenticates a user. |
| POST | `/api/auth/refresh` | Refreshes the authentication session. |
| POST | `/api/auth/logout` | Logs out the current session. |
| POST | `/api/auth/forgot-password` | Initiates password recovery. |
| POST | `/api/auth/reset-password` | Resets the user's password. |
| GET | `/api/auth/me` | Retrieves the current user's profile. |
| GET | `/api/auth/google/login` | Initiates Google OAuth authentication. |
| GET | `/api/auth/google/callback` | Handles the Google OAuth callback. |
| GET | `/api/auth/google/status` | Checks Google OAuth availability. |

### Authentication Mechanism

CYBERNEX uses JWT-based authentication for protected API operations.

The backend also implements refresh-token session management. Refresh-token handling uses an HTTP cookie.

Authentication-related functionality includes:

- User registration and login.
- Email verification.
- Access-token generation.
- Refresh-token rotation.
- Logout and token revocation.
- Password recovery.
- Google OAuth authentication.

Protected endpoints use backend authentication dependencies. Some application endpoints additionally require a verified user.

## 6. URL Scanning API

**Endpoint:** `/api/url/scan`

| Property | Value |
|---|---|
| HTTP Method | POST |
| Full Path | `/api/url/scan` |
| Response Model | `PredictionResponse` |
| Success Status | 201 Created |
| Purpose | Analyzes a submitted URL using the trained URL classification model. |

The backend processes the URL and returns a classification response.

The URL classification functionality uses a trained Random Forest model.

## 7. Email Scanning API

**Endpoint:** `/api/email/scan`

| Property | Value |
|---|---|
| HTTP Method | POST |
| Full Path | `/api/email/scan` |
| Response Model | `PredictionResponse` |
| Success Status | 201 Created |
| Purpose | Analyzes submitted email content. |

The email analysis process uses:

- Email preprocessing.
- TF-IDF feature extraction.
- Logistic Regression classification.

The backend returns the prediction response after processing the submitted email.

## 8. Dashboard APIs

Base path: `/api/dashboard`

| Method | Endpoint | Response Model | Description |
|---|---|---|---|
| GET | `/api/dashboard/stats` | `DashboardResponse` | Retrieves dashboard statistics. |
| GET | `/api/dashboard/recent-scans` | `list[ScanResponse]` | Retrieves recent scan records. |

The recent scans endpoint supports a `limit` query parameter with a default value of `5`.

Both endpoints require a verified authenticated user.

## 9. Scan History APIs

Base path: `/api/history`

| Method | Endpoint | Response Model | Description |
|---|---|---|---|
| GET | `/api/history` | `ScanListResponse` | Retrieves scan history. |
| GET | `/api/history/{scan_id}` | `ScanResponse` | Retrieves details of an individual scan. |

### Scan History Query Parameters

The scan history endpoint supports the following query parameters:

| Parameter | Type | Default | Validation / Description |
|---|---|---|---|
| `skip` | Integer | 0 | Number of records to skip; minimum 0. |
| `limit` | Integer | 20 | Number of records; minimum 1 and maximum 100. |
| `scan_type` | String | None | Optional scan type filter. |
| `prediction` | String | None | Optional prediction filter. |

The scan history and individual scan details endpoints require a verified authenticated user.

## 10. Model Insights API

**Endpoint:** `/api/insights/models`

| Property | Value |
|---|---|
| HTTP Method | GET |
| Response Model | `list[ModelMetricResponse]` |
| Purpose | Retrieves machine learning model metrics. |

This endpoint provides model-related information used by the Model Insights section of CYBERNEX.

## 11. Reports APIs

Base path: `/api/reports`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/reports/summary` | Retrieves report summary information. |
| GET | `/api/reports/pdf` | Generates and downloads a PDF report. |

Both endpoints require a verified authenticated user.

The PDF report endpoint generates a report using the backend PDF report service.

## 12. Authentication and Access Control

CYBERNEX uses authentication dependencies to protect application endpoints.

The backend includes:

- `get_current_user`: Retrieves the authenticated user.
- `get_verified_user`: Ensures that the authenticated user has completed email verification.

The verified-user dependency is used by dashboard, scan history, and report operations.

## 13. API Documentation Interface

FastAPI provides interactive API documentation interfaces.

| Interface | Local URL | Purpose |
|---|---|---|
| Swagger UI | `http://127.0.0.1:8000/docs` | Interactive API exploration and testing. |
| ReDoc | `http://127.0.0.1:8000/redoc` | Alternative API reference documentation. |

These interfaces provide access to the API specifications generated by FastAPI.

## 14. HTTP Methods Used

| HTTP Method | Purpose |
|---|---|
| GET | Retrieves information and resources. |
| POST | Submits data and performs operations such as authentication and scanning. |

## 15. API Implementation Summary

The CYBERNEX backend organizes its API endpoints into separate route modules.

The API supports the following major operations:

- User authentication and account management.
- Email verification and password recovery.
- Google OAuth authentication.
- Phishing URL classification.
- Suspicious email classification.
- Dashboard statistics and recent scans.
- Scan history retrieval.
- Machine learning model insights.
- Report summary and PDF generation.
- Backend health monitoring.

The API layer connects the React frontend with backend application services, database operations, and machine learning functionality.

## 16. Related Documentation

- [System Architecture](architecture.md)
- [Database Documentation](database_documentation.md)
- [Machine Learning Documentation](machine_learning.md)
- [Installation Guide](installation_guide.md)
- [Testing Guide](testing_guide.md)

## Maintainer

**Maintained by:** Sonal Rai

**Project:** CYBERNEX — AI-Powered Cyber Threat Detection

**GitHub Repository:** [sonal807/CYBERNEX](https://github.com/sonal807/CYBERNEX)

---

*CYBERNEX — AI-Powered Cyber Threat Detection*