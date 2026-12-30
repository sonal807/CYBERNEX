# CYBERNEX — Testing and Verification Guide

## 1. Introduction

Testing and verification are important stages in the development of CYBERNEX. The purpose of testing was to verify that the machine learning models, backend services, APIs, database operations, authentication system, frontend application, and their integration work as expected.

CYBERNEX was tested locally before preparing the project for GitHub submission.

The testing process covered the following major components:

1. Dataset preparation and machine learning model training.
2. Machine learning model evaluation.
3. Backend application verification.
4. Database connectivity and migration verification.
5. REST API testing.
6. Authentication and authorization testing.
7. Frontend functionality testing.
8. Frontend-backend integration testing.
9. End-to-end application verification.

## 2. Testing Environment

The project was developed and tested in a local Windows environment.

The following technologies were used during development and verification:

| Component | Technology |
|---|---|
| Operating System | Windows |
| Programming Language | Python |
| Backend Framework | FastAPI |
| Frontend Framework | React.js |
| Frontend Build Tool | Vite |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Database Migrations | Alembic |
| Machine Learning Library | Scikit-learn |
| API Testing Interface | FastAPI Swagger UI |
| Version Control | Git |

The backend was executed through a Python virtual environment, while the frontend was run using the Vite development server.

## 3. Machine Learning Model Testing

CYBERNEX contains two separate machine learning classification systems:

- Phishing URL Detection.
- Suspicious Email Detection.

Both model pipelines were trained and evaluated as part of the project development process.

### 3.1 Email Classification Model Testing

The email classification model uses Logistic Regression with TF-IDF feature extraction.

The training process involved:

1. Loading the available email datasets.
2. Preparing usable email records.
3. Processing classification labels.
4. Preparing email text for feature extraction.
5. Transforming text using TF-IDF.
6. Training the Logistic Regression classifier.
7. Evaluating the trained model.
8. Saving the trained model and vectorizer.

#### Datasets Used

| No. | Dataset |
|---|---|
| 1 | CEAS_08.csv |
| 2 | Enron.csv |
| 3 | Ling.csv |
| 4 | Nazario.csv |
| 5 | Nigerian_Fraud.csv |
| 6 | phishing_email.csv |
| 7 | SpamAssasin.csv |

#### Training Results

The recorded training process produced the following results:

| Parameter | Result |
|---|---:|
| Total usable records | 77,543 |
| Label 0 | 39,595 |
| Label 1 | 37,948 |
| Accuracy | Approximately 98.73% |
| Precision | Approximately 0.99 |
| Recall | Approximately 0.99 |
| F1-score | Approximately 0.99 |

<badge color="success">Model training and evaluation completed</badge>

These values represent the recorded model evaluation results. They should not be interpreted as a guarantee of performance on every unseen email.

#### Generated Model Files

The following trained artifacts were generated:

```text
backend/trained_models/
├── email_model.joblib
├── email_vectorizer.joblib
├── email_matrix.json
└── email_metrics.json
```

The trained model and vectorizer were integrated into the backend email prediction functionality.

### 3.2 URL Classification Model Testing

The URL classification system uses the Random Forest algorithm.

The training process uses:

```text
PhiUSIIL_Phishing_URL_Dataset.csv
```

The URL model development and verification process covered:

1. Loading the URL dataset.
2. Preparing the data for model training.
3. Using URL feature extraction.
4. Training the Random Forest classifier.
5. Evaluating the trained model.
6. Saving the trained model artifact.
7. Integrating the model with the backend URL prediction functionality.

#### Generated Model Files

```text
backend/trained_models/
├── url_model.joblib
├── url_features.joblib
└── url_metrics.json
```

The trained URL model was integrated into the backend and its scanning functionality was included in application verification.

The exact numerical URL evaluation metrics are maintained in the project's evaluation artifact and are not reproduced here without verification.

<badge color="success">Model training and integration completed</badge>

## 4. Backend Testing

The backend was developed using Python and FastAPI.

Backend testing focused on application startup, Python code verification, database connectivity, authentication services, machine learning integration, and API functionality.

### 4.1 Python Code Verification

Python source files were checked during backend verification to identify syntax-related problems.

The backend application files and supporting modules were reviewed as part of the verification process.

### 4.2 Backend Server Testing

The FastAPI application was started locally using Uvicorn.

Command used:

```powershell
uvicorn app.main:app --reload
```

The backend started successfully.

Local backend address:

```text
http://127.0.0.1:8000
```

The application startup process was verified successfully.

### 4.3 Health Check Testing

The backend health endpoint was accessed to verify application availability.

**Endpoint:**

```http
GET /health
```

**Observed response:**

```json
{
  "status": "Healthy",
  "project": "CYBERNEX"
}
```

The successful response confirmed that the backend health endpoint was functioning.

### 4.4 Database Connectivity Testing

PostgreSQL connectivity was checked during backend verification.

The database connection module and SQLAlchemy configuration were examined to ensure that the backend could establish database sessions.

The database initialization and connection checks were completed successfully.

### 4.5 Database Migration Testing

Alembic was used to verify the database migration state.

The migration head was confirmed as:

```text
857a5bfdabc0 (head)
```

The migration check also reported:

```text
No new upgrade operations detected.
```

This confirmed that the inspected SQLAlchemy models and the current migration state did not report additional schema operations at that verification point.

## 5. API Testing

The backend exposes REST API endpoints for different application operations.

FastAPI Swagger UI was used to access and test the available API documentation interface.

**Swagger URL:**

```text
http://127.0.0.1:8000/docs
```

The Swagger interface opened successfully and displayed the available API route groups.

### 5.1 API Modules Verified

| No. | API Module | Base Path | Testing Coverage |
|---|---|---|---|
| 1 | General | `/` | Application endpoint verification |
| 2 | Health | `/health` | Backend availability |
| 3 | Authentication | `/api/auth` | Authentication and account operations |
| 4 | URL Analysis | `/api/url` | URL scanning API |
| 5 | Email Analysis | `/api/email` | Email scanning API |
| 6 | Dashboard | `/api/dashboard` | Dashboard data operations |
| 7 | Scan History | `/api/history` | Scan history retrieval |
| 8 | Model Insights | `/api/insights` | Model metrics retrieval |
| 9 | Reports | `/api/reports` | Report summary and PDF generation |

The API functionality was verified as part of backend and frontend integration testing.

### 5.2 URL Scanning API

**Endpoint:**

```http
POST /api/url/scan
```

The URL scanning API was included in functional verification.

The endpoint connects the submitted URL with the backend URL classification functionality and returns the prediction response.

### 5.3 Email Scanning API

**Endpoint:**

```http
POST /api/email/scan
```

The email scanning API was included in functional verification.

The endpoint connects submitted email content with the preprocessing, TF-IDF transformation, and Logistic Regression prediction pipeline.

### 5.4 Dashboard and History APIs

The following endpoints were included in application API verification:

```http
GET /api/dashboard/stats
GET /api/dashboard/recent-scans
GET /api/history
GET /api/history/{scan_id}
```

These APIs support dashboard statistics, recent scan information, and scan history retrieval.

### 5.5 Model Insights and Reports APIs

The following endpoints were included in backend functionality verification:

```http
GET /api/insights/models
GET /api/reports/summary
GET /api/reports/pdf
```

These endpoints support model metrics, report summaries, and PDF report generation.

## 6. Authentication and Authorization Testing

Authentication and authorization are important parts of CYBERNEX because several application features require an authenticated and verified user.

The backend implements JWT-based authentication, refresh-token management, email verification, password recovery, and Google OAuth functionality.

### 6.1 User Registration Testing

**Endpoint:**

```http
POST /api/auth/register
```

Registration functionality was tested.

**Observed result:**

```text
HTTP 201 Created
```

The registration request completed successfully, and the verification email was received.

### 6.2 Email Verification Testing

**Endpoint:**

```http
POST /api/auth/verify-email
```

The email verification functionality was tested.

**Observed result:**

```text
HTTP 200 OK
```

The backend returned the following success message:

```text
Email verified successfully. You can now log in.
```

This confirmed successful email verification.

### 6.3 Login and Session Management

The authentication system includes the following operations:

| Operation | Endpoint |
|---|---|
| Login | `POST /api/auth/login` |
| Refresh Session | `POST /api/auth/refresh` |
| Logout | `POST /api/auth/logout` |
| Current User | `GET /api/auth/me` |

These operations form the authentication and session-management functionality of the application.

### 6.4 Password Recovery

The password recovery functionality includes:

| Operation | Endpoint |
|---|---|
| Forgot Password | `POST /api/auth/forgot-password` |
| Reset Password | `POST /api/auth/reset-password` |
| Resend Verification | `POST /api/auth/resend-verification` |

### 6.5 Google OAuth

The backend includes Google OAuth integration with the following endpoints:

```http
GET /api/auth/google/login
GET /api/auth/google/callback
GET /api/auth/google/status
```

These endpoints support the Google OAuth authentication flow and its configuration status.

### 6.6 Authorization and Protected Routes

The backend uses authentication dependencies to restrict access to protected operations.

The following dependencies are implemented:

- `get_current_user`: Retrieves the authenticated user.
- `get_verified_user`: Checks whether the authenticated user has completed email verification.

Dashboard, scan history, and report operations use verified-user access control.

The frontend authentication flow and protected application access were included in the overall application verification.

## 7. Frontend Testing

The frontend of CYBERNEX is developed using React.js and Vite.

Frontend verification focused on application accessibility, interface functionality, navigation, authentication-related screens, and communication with backend services.

### 7.1 Landing Page Testing

The public landing page was checked for its presentation and navigation.

The landing page includes:

- Home section.
- About CYBERNEX section.
- How It Works section.
- Call-to-action section.

### 7.2 Authentication Interface Testing

The authentication interface was verified as part of the frontend application testing.

The relevant application functionality includes:

- User registration.
- User login.
- Email verification.
- Password recovery.
- Google OAuth integration.

### 7.3 Dashboard Testing

The authenticated application dashboard was included in frontend verification.

The dashboard provides access to the application's security analysis functionality and related information.

Both dark and light dashboard appearances were included in the interface verification.

### 7.4 URL Scanner Testing

The URL Scanner interface was tested as part of application functionality verification.

The interface allows users to submit URLs for backend analysis and view the returned classification information.

### 7.5 Email Analyzer Testing

The Email Analyzer interface was included in frontend functional verification.

It allows users to submit email content for analysis through the backend email scanning API.

### 7.6 Scan History Testing

The Scan History section was verified as part of application functionality testing.

It is connected with the backend scan history functionality.

### 7.7 Model Insights Testing

The Model Insights section was included in frontend verification.

It presents machine learning model-related information retrieved through the backend functionality.

### 7.8 Reports Testing

The Reports section was included in frontend verification.

It provides access to report-related application functionality, including PDF report generation.

### 7.9 Settings Testing

The Settings interface was checked as part of frontend verification.

The available interface options include:

- Appearance and theme selection.
- Sidebar expanded or collapsed layout.
- Dashboard density preferences.

## 8. Frontend and Backend Integration Testing

Integration testing was performed to verify communication between the React frontend and FastAPI backend.

The purpose was to ensure that frontend operations could communicate with their corresponding backend services.

The integration verification covered:

1. Frontend-to-backend API communication.
2. Authentication-related requests.
3. URL scanning requests.
4. Email scanning requests.
5. Dashboard data retrieval.
6. Scan history retrieval.
7. Model insights retrieval.
8. Report-related operations.

The integrated application was tested locally using the frontend and backend development servers.

## 9. End-to-End Testing

End-to-end verification focused on the complete application workflow rather than checking individual components in isolation.

The major application workflows included:

- Accessing the public landing page.
- Using authentication-related interfaces.
- Accessing the application dashboard.
- Submitting URLs for analysis.
- Submitting email content for analysis.
- Accessing scan history.
- Viewing model insights.
- Accessing reports.
- Using application settings.

This verification helped confirm that the major application components were integrated into the complete CYBERNEX application.

## 10. Testing Summary

The following table summarizes the testing and verification activities completed during project development.

| No. | Component | Testing Activity | Status |
|---|---|---|---|
| 1 | Email ML Model | Dataset preparation, training and evaluation | Completed |
| 2 | URL ML Model | Training, evaluation and backend integration | Completed |
| 3 | Python Backend | Source code and startup verification | Completed |
| 4 | FastAPI Server | Local server startup | Completed |
| 5 | PostgreSQL | Database connectivity verification | Completed |
| 6 | Alembic | Migration state verification | Completed |
| 7 | Health API | Health endpoint verification | Completed |
| 8 | REST APIs | Backend API functionality verification | Completed |
| 9 | Authentication | Registration and email verification testing | Completed |
| 10 | Authorization | Protected application access verification | Completed |
| 11 | Frontend | Interface and feature verification | Completed |
| 12 | Integration | Frontend-backend communication verification | Completed |
| 13 | End-to-End | Complete application workflow verification | Completed |

## 11. Testing Conclusion

The testing and verification process covered the major components of CYBERNEX, including machine learning model training and evaluation, backend functionality, database connectivity, REST APIs, authentication, authorization, frontend functionality, and system integration.

The email classification model achieved an approximately 98.73% recorded accuracy during its evaluation.

The backend server, database connection, Alembic migration state, health endpoint, and Swagger interface were also verified during development.

The registration and email verification workflows were tested successfully.

The completed testing process helped establish that the major components of CYBERNEX were integrated and ready for project documentation and GitHub submission.

## 12. Related Documentation

- [System Architecture](architecture.md)
- [API Documentation](api_documentation.md)
- [Database Documentation](database_documentation.md)
- [Machine Learning Documentation](machine_learning.md)
- [Installation Guide](installation_guide.md)
- [Future Scope](future_scope.md)

## Maintainer

**Maintained by:** Sonal Rai

**Project:** CYBERNEX — AI-Powered Cyber Threat Detection

**GitHub Repository:** [sonal807/CYBERNEX](https://github.com/sonal807/CYBERNEX)

---

*CYBERNEX — AI-Powered Cyber Threat Detection*