# 🛡️ CYBERNEX — Backend

<p align="center">

  **AI-Powered Cyber Threat Detection Platform**

  Intelligent detection of phishing URLs and suspicious emails using Machine Learning.

</p>

<p align="center">

  ![Python](https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white)
  ![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
  ![Scikit Learn](https://img.shields.io/badge/Scikit--Learn-Machine%20Learning-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)
  ![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-ORM-D71F00?style=for-the-badge)
  ![Alembic](https://img.shields.io/badge/Alembic-Migrations-6BA81E?style=for-the-badge)

</p>

<p align="center">

  <strong>Developed by Sonal Rai</strong>

</p>

---

## 📌 Table of Contents

- [About the Backend](#-about-the-backend)
- [Backend Responsibilities](#-backend-responsibilities)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Backend Architecture](#-backend-architecture)
- [Project Structure](#-project-structure)
- [Machine Learning Implementation](#-machine-learning-implementation)
- [Authentication and Security](#-authentication-and-security)
- [Database Design](#-database-design)
- [API Documentation](#-api-documentation)
- [Model Artifacts](#-model-artifacts)
- [Installation and Setup](#-installation-and-setup)
- [Environment Configuration](#-environment-configuration)
- [Database Migration](#-database-migration)
- [Running the Backend](#-running-the-backend)
- [API Testing](#-api-testing)
- [Training Utilities](#-training-utilities)
- [Error Handling and Security Practices](#-error-handling-and-security-practices)
- [Important Notes](#-important-notes)
- [Planned Enhancements](#-planned-enhancements)
- [Related Documentation](#-related-documentation)
- [Author](#-author)

---

## 🧩 About the Backend

The CYBERNEX backend is the core processing and intelligence layer of the CYBERNEX Cyber Threat Detection Platform.

It is developed using **Python and FastAPI** and provides RESTful APIs for authentication, URL scanning, email analysis, dashboard statistics, scan history, model insights, and report generation.

The backend integrates Machine Learning models with a PostgreSQL database to analyze potentially malicious URLs and suspicious email content.

It also manages user authentication, email verification, session management, Google OAuth integration, database operations, and security-related workflows.

### 🎯 Primary Objectives

- Detect potentially malicious and phishing URLs.
- Identify suspicious email content.
- Provide Machine Learning-based predictions.
- Maintain user-specific scan records.
- Securely manage user authentication and sessions.
- Provide dashboard statistics and model performance insights.
- Generate downloadable PDF security reports.

---

## ⚙️ Backend Responsibilities

The backend acts as the communication layer between the CYBERNEX frontend, Machine Learning models, and PostgreSQL database.

| Component | Responsibility |
|---|---|
| FastAPI Application | Handles HTTP requests and API routing. |
| Authentication System | Manages registration, login, verification, and sessions. |
| Machine Learning Layer | Performs URL and email predictions. |
| Database Layer | Stores users, scans, authentication records, and model metrics. |
| Analytics Services | Calculates dashboard statistics and model insights. |
| Report Services | Generates security summaries and PDF reports. |
| SMTP Service | Sends account verification and password reset emails. |
| Alembic | Manages database schema migrations. |

---

## ✨ Key Features

### 🔐 1. Authentication and User Management

The backend implements a complete authentication workflow.

- User registration.
- Email verification.
- Resending verification emails.
- Secure login.
- Access token generation.
- Refresh token rotation.
- Logout and session revocation.
- Forgot password.
- Password reset.
- Google OAuth authentication.
- Authenticated user profile retrieval.

### 🌐 2. Phishing URL Detection

The URL detection module analyzes submitted URLs using a trained Random Forest classifier.

It extracts lexical and structural URL features and predicts whether a URL is:

- **Phishing**
- **Legitimate**

Additional prediction details include:

- Prediction confidence.
- Risk level.
- HTTPS information.
- IP address presence.
- URL length.
- Subdomain count.

### 📧 3. Suspicious Email Detection

The email detection module analyzes email subject and body content using a trained Logistic Regression classifier with TF-IDF text vectorization.

The implemented classification categories include:

- **Suspicious**
- **Legitimate**

The system also provides confidence information and prediction details.

> Note: Suspicious email classification and phishing URL classification are separate prediction workflows. Their prediction labels should not be treated as interchangeable.

### 📊 4. Dashboard Analytics

The analytics module provides user-specific security statistics.

It includes:

- Total scans.
- Phishing detections.
- Suspicious email detections.
- Legitimate scans.
- URL scans.
- Email scans.
- High-risk scans.
- Recent scan information.

Suspicious detections are maintained as a separate statistic rather than being merged into phishing or legitimate counts.

### 🕘 5. Scan History

Authenticated users can:

- Retrieve their scan history.
- Filter scans by URL or Email.
- Filter records by prediction.
- Control pagination through skip and limit parameters.
- Retrieve an individual scan record.

### 🧠 6. Machine Learning Model Insights

The backend provides model performance information, including:

- Model name.
- Model type.
- Accuracy.
- Precision.
- Recall.
- F1-score.
- Confusion matrix.
- Dataset name.

### 📄 7. Security Reports

The reporting module provides:

- Dashboard security summaries.
- Recent scan information.
- Downloadable PDF reports.
- Model performance information.
- Separate suspicious detection statistics.

### ✉️ 8. Email Notification Service

The SMTP service supports transactional emails for:

- Account verification.
- Password reset.

It supports SMTP authentication and STARTTLS-based secure email delivery.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| FastAPI | REST API framework |
| Uvicorn | ASGI application server |
| PostgreSQL | Relational database |
| SQLAlchemy | Database ORM |
| Alembic | Database migrations |
| Pydantic | Request and response validation |
| Scikit-learn | Machine Learning algorithms |
| Pandas | Dataset processing |
| NumPy | Numerical operations |
| NLTK | Natural language processing utilities |
| Joblib | Saving and loading trained ML artifacts |
| PyJWT | JWT authentication |
| pwdlib with Argon2 | Secure password hashing |
| Google Auth | Google OAuth and ID token verification |
| HTTPX | HTTP requests and OAuth communication |
| Python-dotenv | Environment variable management |
| ReportLab | PDF report generation |
| SMTP / smtplib | Email delivery |
| SlowAPI | API rate-limiting support |
| Matplotlib / Seaborn | Data visualization utilities |

---

## 🏗️ Backend Architecture

The CYBERNEX backend follows a modular architecture that separates API routes, business logic, Machine Learning operations, database access, and authentication responsibilities.

### High-Level Architecture

```mermaid
flowchart TD
    A["CYBERNEX React Frontend"] --> B["FastAPI Application"]
    B --> C["API Routes"]

    C --> D["Authentication"]
    C --> E["URL Scanning"]
    C --> F["Email Scanning"]
    C --> G["Dashboard & History"]
    C --> H["Insights & Reports"]

    D --> I["Authentication Services"]
    E --> J["URL Prediction Service"]
    F --> K["Email Prediction Service"]
    G --> L["Analytics Services"]
    H --> M["Report Services"]

    J --> N["Random Forest Model"]
    K --> O["TF-IDF + Logistic Regression"]

    I --> P["PostgreSQL"]
    J --> P
    K --> P
    L --> P
    M --> P

    I --> Q["SMTP / Google OAuth"]
    H --> R["PDF Report Generator"]
```

### Request Processing Workflow

1. The frontend sends an HTTP request to the FastAPI backend.
2. FastAPI routes the request to the corresponding API module.
3. Pydantic validates incoming request data.
4. Authentication dependencies validate protected requests.
5. The appropriate service executes the business logic.
6. Machine Learning modules perform predictions when required.
7. Scan results and relevant information are stored in PostgreSQL.
8. The backend returns a structured response to the frontend.

---

## 📁 Project Structure

The following structure represents the verified backend organization.

```text
backend/
│
├── .env
├── alembic.ini
├── README.md
├── requirements.txt
├── test_smtp.py
│
├── alembic/
│   ├── env.py
│   ├── README
│   ├── script.py.mako
│   │
│   └── versions/
│       └── 857a5bfdabc0_add_authentication_tables_and_scan_user_.py
│
├── app/
│   ├── __init__.py
│   ├── main.py
│   │
│   ├── core/
│   │   ├── dependencies.py
│   │   └── security.py
│   │
│   ├── database/
│   │   ├── connection.py
│   │   ├── init_db.py
│   │   ├── models.py
│   │   └── test_connection.py
│   │
│   ├── ml/
│   │   ├── email_predictor.py
│   │   ├── email_preprocessing.py
│   │   ├── url_features.py
│   │   └── url_predictor.py
│   │
│   ├── routes/
│   │   ├── auth_routes.py
│   │   ├── dashboard_routes.py
│   │   ├── email_routes.py
│   │   ├── health.py
│   │   ├── history_routes.py
│   │   ├── insights_routes.py
│   │   ├── report_routes.py
│   │   └── url_routes.py
│   │
│   ├── schemas/
│   │   ├── analytics.py
│   │   ├── auth.py
│   │   ├── prediction.py
│   │   └── scan.py
│   │
│   └── services/
│       ├── analytics_service.py
│       ├── auth_service.py
│       ├── email_service.py
│       ├── pdf_report_service.py
│       ├── report_service.py
│       ├── smtp_service.py
│       └── url_service.py
│
├── trained_models/
│   ├── README.md
│   ├── email_metrics.json
│   ├── email_model.joblib
│   ├── email_vectorizer.joblib
│   ├── url_features.joblib
│   ├── url_metrics.json
│   ├── url_model.joblib
│   │
│   └── backup_before_url_fix/
│       ├── url_features.joblib
│       ├── url_metrics.json
│       └── url_model.joblib
│
└── training/
    ├── audit_labels.py
    ├── evaluate_models.py
    ├── inspect_datasets.py
    ├── save_model_metrics.py
    ├── train_email_model.py
    └── train_url_model.py
```

### 📂 Directory Responsibilities

| Directory / File | Description |
|---|---|
| `app/main.py` | Creates and configures the FastAPI application. |
| `app/core/` | Authentication security and request dependencies. |
| `app/database/` | Database connection, ORM models, and database utilities. |
| `app/ml/` | Prediction models, preprocessing, and feature extraction. |
| `app/routes/` | REST API endpoint definitions. |
| `app/schemas/` | Pydantic request and response schemas. |
| `app/services/` | Business logic, analytics, email, and reporting services. |
| `trained_models/` | Trained Machine Learning artifacts and evaluation metrics. |
| `training/` | Model training, dataset inspection, and evaluation utilities. |
| `alembic/` | Database migration environment and revision scripts. |
| `requirements.txt` | Python dependency list. |
| `alembic.ini` | Alembic configuration. |
| `test_smtp.py` | Standalone SMTP configuration test. |

> **Important:** The `init_db.py` file currently contains a database connection check. It does not independently create database tables.

---

## 🤖 Machine Learning Implementation

CYBERNEX currently uses two independent Machine Learning pipelines.

### 1. URL Detection Model

**Algorithm:** Random Forest Classifier

The URL model identifies phishing and legitimate URLs using extracted URL characteristics.

#### Feature Extraction

The `url_features.py` module extracts 30 lexical and structural features.

These include:

- URL length.
- Host and domain information.
- Path and query information.
- Number of subdomains.
- Digit and alphabet counts.
- Special character counts.
- HTTPS information.
- IP address presence.
- Suspicious keyword occurrences.

#### Model Training Configuration

| Parameter | Configuration |
|---|---|
| Algorithm | Random Forest |
| Number of Estimators | 150 |
| Maximum Depth | 18 |
| Minimum Samples Split | 5 |
| Class Weight | Balanced |
| Train-Test Split | 80:20 |
| Random State | 42 |

#### Prediction Workflow

```mermaid
flowchart TD
    A["Input URL"] --> B["URL Validation"]
    B --> C["URL Feature Extraction"]
    C --> D["30 Feature Values"]
    D --> E["Random Forest Classifier"]
    E --> F["Prediction and Probability"]
    F --> G["Phishing / Legitimate"]
    G --> H["Risk Level and Confidence"]
    H --> I["Store Scan Result"]
```

The URL model uses the following internal label mapping:

| Model Label | Prediction |
|---|---|
| 1 | Phishing |
| 0 | Legitimate |

Risk levels are determined using the model prediction and confidence:

- High risk for phishing predictions with confidence of at least 75%.
- Medium risk for other phishing predictions.
- Low risk for legitimate predictions.

### 2. Email Detection Model

**Algorithm:** Logistic Regression with TF-IDF

The email model analyzes subject and body content to identify suspicious messages.

#### Text Preprocessing

The `email_preprocessing.py` module performs:

- Lowercase conversion.
- URL replacement with a URL placeholder.
- Email address replacement with an EMAIL placeholder.
- Removal of unwanted non-alphanumeric characters.
- Whitespace normalization.

#### Model Training Configuration

| Parameter | Configuration |
|---|---|
| Algorithm | Logistic Regression |
| Feature Extraction | TF-IDF |
| Maximum Features | 30,000 |
| N-gram Range | (1, 2) |
| Minimum Document Frequency | 2 |
| Class Weight | Balanced |
| Maximum Iterations | 1,000 |
| Train-Test Split | 80:20 |
| Random State | 42 |

#### Prediction Workflow

```mermaid
flowchart TD
    A["Email Subject and Body"] --> B["Text Preprocessing"]
    B --> C["TF-IDF Vectorization"]
    C --> D["Logistic Regression"]
    D --> E["Prediction and Probability"]
    E --> F["Suspicious / Legitimate"]
    F --> G["Confidence and Risk Information"]
    G --> H["Store Scan Result"]
```

The email model uses the following internal label mapping:

| Model Label | Prediction |
|---|---|
| 1 | Suspicious |
| 0 | Legitimate |

### 3. Model Evaluation

The training scripts calculate:

- Accuracy.
- Precision.
- Recall.
- F1-score.
- Confusion matrix.
- Classification report.

Evaluation results are saved in JSON files inside `trained_models/`.

The backend also supports storing model performance information in the PostgreSQL `model_metrics` table.

> Actual model performance values should be read from the corresponding evaluation JSON files. This documentation intentionally does not hardcode performance figures that may change after retraining.

---

## 🔐 Authentication and Security

CYBERNEX uses a token-based authentication architecture.

### Authentication Components

| Component | Implementation |
|---|---|
| Password Hashing | Argon2 |
| Access Token | JWT |
| JWT Algorithm | HS256 |
| Refresh Token | Secure opaque token |
| Token Hashing | SHA-256 |
| Email Verification | Time-limited verification token |
| Password Reset | Time-limited reset token |
| Google Login | Google OAuth |
| Protected APIs | FastAPI authentication dependencies |

### Token Configuration

| Token | Default Validity |
|---|---|
| Access Token | 15 minutes |
| Refresh Token | 7 days |
| Email Verification Token | 24 hours |
| Password Reset Token | 30 minutes |

### Security Measures

- Passwords are hashed using Argon2.
- Raw refresh tokens and verification tokens are not stored as database token values; their hashes are stored.
- JWT tokens use issuer and audience validation.
- Access tokens include expiration and unique token identifiers.
- Refresh tokens support rotation and revocation.
- Password reset revokes existing refresh sessions.
- Inactive users cannot access protected resources.
- Verified-user dependencies protect scanning and other applicable user-specific endpoints.
- OAuth state validation is used during Google authentication.
- Google authentication does not silently link an existing password-based account by email.
- Sensitive refresh token and OAuth state values use HttpOnly cookies in the implemented browser flow.

### Authentication Dependencies

The `app/core/dependencies.py` module provides:

- `get_current_user` — validates the access token and retrieves the current user.
- `get_verified_user` — additionally checks that the user's email is verified.

---

## 🗄️ Database Design

CYBERNEX uses PostgreSQL as its primary relational database.

SQLAlchemy manages database models, sessions, and queries.

### Database Tables

#### 1. Users

Stores registered user account information.

| Field | Description |
|---|---|
| `id` | Primary key |
| `name` | User name |
| `email` | Unique email address |
| `password_hash` | Hashed password; nullable for applicable OAuth accounts |
| `is_verified` | Email verification status |
| `is_active` | Account activity status |
| `created_at` | Account creation timestamp |
| `updated_at` | Last update timestamp |

#### 2. OAuth Accounts

Stores external authentication account information.

Important fields include:

- `user_id`
- `provider`
- `provider_user_id`
- `email`
- `created_at`

The provider and provider user ID combination has a unique constraint.

#### 3. Refresh Tokens

Stores hashed refresh token information and session status.

Important fields include:

- `user_id`
- `token_hash`
- `expires_at`
- `revoked_at`
- `created_at`

#### 4. Email Verification Tokens

Stores email verification token hashes and their validity information.

Important fields include:

- `user_id`
- `token_hash`
- `expires_at`
- `used_at`
- `created_at`

#### 5. Password Reset Tokens

Stores password reset token hashes and their validity information.

Important fields include:

- `user_id`
- `token_hash`
- `expires_at`
- `used_at`
- `created_at`

#### 6. Scans

Stores URL and email scanning results.

| Field | Description |
|---|---|
| `id` | Scan primary key |
| `user_id` | Nullable user reference |
| `scan_type` | URL or EMAIL |
| `input_data` | Submitted scan input |
| `prediction` | Model prediction |
| `risk_level` | Calculated risk level |
| `confidence` | Prediction confidence |
| `result_details` | Additional JSON result information |
| `created_at` | Scan timestamp |

The `user_id` column uses a nullable relationship with `ON DELETE SET NULL`.

Existing scans can therefore remain preserved when their associated user is deleted.

The database also includes indexes to support scan type, creation time, and user-specific history queries.

#### 7. Model Metrics

Stores evaluated Machine Learning model performance.

| Field | Description |
|---|---|
| `id` | Primary key |
| `model_name` | Model name |
| `model_type` | Model category |
| `accuracy` | Accuracy score |
| `precision` | Precision score |
| `recall` | Recall score |
| `f1_score` | F1-score |
| `confusion_matrix` | Optional JSON confusion matrix |
| `dataset_name` | Optional evaluation dataset name |
| `evaluated_at` | Evaluation timestamp |

### Database Relationship Overview

```mermaid
erDiagram
    USERS ||--o{ OAUTH_ACCOUNTS : has
    USERS ||--o{ REFRESH_TOKENS : owns
    USERS ||--o{ EMAIL_VERIFICATION_TOKENS : receives
    USERS ||--o{ PASSWORD_RESET_TOKENS : requests
    USERS o|--o{ SCANS : performs

    USERS {
        int id PK
        string name
        string email UK
        string password_hash
        boolean is_verified
        boolean is_active
    }

    OAUTH_ACCOUNTS {
        int id PK
        int user_id FK
        string provider
        string provider_user_id
    }

    REFRESH_TOKENS {
        int id PK
        int user_id FK
        string token_hash UK
        datetime expires_at
        datetime revoked_at
    }

    EMAIL_VERIFICATION_TOKENS {
        int id PK
        int user_id FK
        string token_hash UK
        datetime expires_at
    }

    PASSWORD_RESET_TOKENS {
        int id PK
        int user_id FK
        string token_hash UK
        datetime expires_at
    }

    SCANS {
        int id PK
        int user_id FK
        string scan_type
        string prediction
        string risk_level
        float confidence
    }

    MODEL_METRICS {
        int id PK
        string model_name
        string model_type
        float accuracy
        float precision
        float recall
        float f1_score
    }
```

---

## 🔗 API Documentation

The backend exposes RESTful endpoints through FastAPI.

### Base URL

Local development:

```text
http://127.0.0.1:8000
```

### Interactive API Documentation

Once the backend server is running, access:

| Documentation | URL |
|---|---|
| Swagger UI | `http://127.0.0.1:8000/docs` |
| ReDoc | `http://127.0.0.1:8000/redoc` |
| Root Endpoint | `http://127.0.0.1:8000/` |
| Health Check | `http://127.0.0.1:8000/health` |

### 1. Health and Application

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns application information and status. |
| GET | `/health` | Checks backend health. |

### 2. Authentication APIs

Base path: `/api/auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user. |
| POST | `/api/auth/verify-email` | Verify user email. |
| POST | `/api/auth/resend-verification` | Resend verification email. |
| POST | `/api/auth/login` | Authenticate a user. |
| POST | `/api/auth/refresh` | Refresh the access session. |
| POST | `/api/auth/logout` | Logout and revoke the refresh session. |
| POST | `/api/auth/forgot-password` | Request a password reset. |
| POST | `/api/auth/reset-password` | Reset the account password. |
| GET | `/api/auth/me` | Retrieve authenticated user information. |
| GET | `/api/auth/google/login` | Start Google OAuth login. |
| GET | `/api/auth/google/callback` | Handle Google OAuth callback. |
| GET | `/api/auth/google/status` | Retrieve Google OAuth configuration status. |

### 3. URL Scanning APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/url/scan` | Analyze a submitted URL for phishing indicators. |

This endpoint requires a verified user.

### 4. Email Scanning APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/email/scan` | Analyze email subject and body for suspicious content. |

This endpoint requires a verified user.

### 5. Scan History APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/history` | Retrieve scan history. |
| GET | `/api/history/{scan_id}` | Retrieve a specific scan record. |

The history endpoint supports:

- `skip` — pagination offset.
- `limit` — number of records, between 1 and 100.
- `scan_type` — optional URL or EMAIL filter.
- `prediction` — optional prediction filter.

These endpoints require a verified user.

### 6. Dashboard APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/stats` | Retrieve dashboard statistics. |
| GET | `/api/dashboard/recent-scans` | Retrieve recent scan records. |

The recent-scans endpoint accepts a `limit` parameter, clamped between 1 and 20.

These endpoints require a verified user.

### 7. Model Insights APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/insights/models` | Retrieve Machine Learning model performance information. |

### 8. Report APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/reports/summary` | Retrieve security report summary. |
| GET | `/api/reports/pdf` | Generate and download a PDF security report. |

These endpoints require a verified user.

> **Authentication note:** Scanning, history, dashboard, and report endpoints use verified-user protection. The model insights endpoint does not have the same route-level verified-user dependency. Authentication requirements should always be checked against the individual endpoint implementation.

---

## 📦 Model Artifacts

The `trained_models/` directory contains the serialized Machine Learning models and their supporting artifacts.

| File | Purpose |
|---|---|
| `email_model.joblib` | Trained Logistic Regression email classifier. |
| `email_vectorizer.joblib` | Fitted TF-IDF vectorizer used by the email model. |
| `email_metrics.json` | Email model evaluation metrics. |
| `url_model.joblib` | Trained Random Forest URL classifier. |
| `url_features.joblib` | URL feature metadata/artifact. |
| `url_metrics.json` | URL model evaluation metrics. |

### Runtime Dependencies

The backend prediction modules require their corresponding trained artifacts.

- The email predictor loads the email model and fitted TF-IDF vectorizer.
- The URL predictor loads the URL model and uses the URL feature extraction implementation.

If required artifacts are missing or incompatible, the corresponding prediction workflow may fail.

### Backup Artifacts

The `backup_before_url_fix/` directory contains previous URL model artifacts.

These files are retained locally as backups and are not part of the normal runtime model-loading path.

---

## 🚀 Installation and Setup

Follow the steps below to configure and run the CYBERNEX backend locally.

### Prerequisites

Make sure the following software is installed:

- Python 3.x
- PostgreSQL
- Git
- Visual Studio Code or another Python-compatible editor

### Step 1: Clone the Repository

```bash
git clone https://github.com/sonal807/CYBERNEX.git
```

Navigate to the backend directory:

```bash
cd CYBERNEX/backend
```

### Step 2: Create a Virtual Environment

```bash
python -m venv venv
```

### Step 3: Activate the Virtual Environment

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

**Windows Command Prompt:**

```cmd
venv\Scripts\activate
```

### Step 4: Install Dependencies

Upgrade pip:

```bash
python -m pip install --upgrade pip
```

Install backend requirements:

```bash
pip install -r requirements.txt
```

### Step 5: Configure PostgreSQL

Create a PostgreSQL database for CYBERNEX.

Update the database connection string in the backend environment configuration.

### Step 6: Configure Environment Variables

Create a `.env` file inside the `backend/` directory.

Use the configuration section below as a reference.

### Step 7: Apply Database Migrations

After configuring the database and verifying that the existing `scans` table is available, run:

```bash
alembic upgrade head
```

### Step 8: Start the Backend

```bash
uvicorn app.main:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

---

## 🔑 Environment Configuration

The backend uses environment variables to manage database connectivity, authentication, frontend origins, and email delivery.

Create:

```text
backend/.env
```

### Example Configuration

```env
# ==========================================
# DATABASE CONFIGURATION
# ==========================================

DATABASE_URL=postgresql+psycopg://username:password@localhost:5432/cybernex_db


# ==========================================
# AUTHENTICATION SECURITY
# ==========================================

CYBERNEX_SECRET_KEY=replace_with_a_secure_random_secret_of_at_least_32_characters


# ==========================================
# FRONTEND CORS CONFIGURATION
# ==========================================

FRONTEND_URLS=http://localhost:5173,http://127.0.0.1:5173


# ==========================================
# SMTP EMAIL CONFIGURATION
# ==========================================

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your_email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM_EMAIL=your_email@gmail.com
SMTP_FROM_NAME=CYBERNEX Security


# ==========================================
# GOOGLE OAUTH
# ==========================================

# Configure the Google OAuth credentials
# using the environment variable names expected
# by the authentication implementation.
```

### Environment Variable Description

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL database connection string. |
| `CYBERNEX_SECRET_KEY` | Secret used for JWT signing and verification. |
| `FRONTEND_URLS` | Allowed frontend origins for CORS. |
| `SMTP_HOST` | SMTP server hostname. |
| `SMTP_PORT` | SMTP server port. |
| `SMTP_USERNAME` | SMTP authentication username. |
| `SMTP_PASSWORD` | SMTP authentication password or app password. |
| `SMTP_FROM_EMAIL` | Sender email address. |
| `SMTP_FROM_NAME` | Display name of the sender. |

### ⚠️ Important Security Instructions

- Never upload `.env` to GitHub.
- Never expose database passwords.
- Never publish the JWT secret key.
- Never share SMTP credentials or application passwords.
- Use a strong randomly generated authentication secret.
- Configure production credentials separately from development credentials.

Google OAuth must also be configured with valid Google credentials and matching callback settings.

---

## 🔄 Database Migration

CYBERNEX uses Alembic to manage PostgreSQL schema changes.

### Migration Components

| File | Purpose |
|---|---|
| `alembic.ini` | Main Alembic configuration. |
| `alembic/env.py` | Loads application database configuration and SQLAlchemy metadata. |
| `alembic/script.py.mako` | Template used to generate migration scripts. |
| `alembic/versions/` | Stores database migration revisions. |

### Common Commands

**Check current migration revision:**

```bash
alembic current
```

**View migration history:**

```bash
alembic history
```

**Apply all available migrations:**

```bash
alembic upgrade head
```

**Generate a new migration:**

```bash
alembic revision --autogenerate -m "describe_schema_change"
```

**Rollback one migration:**

```bash
alembic downgrade -1
```

> ⚠️ The current migration adds authentication tables and a nullable `user_id` relationship to the existing `scans` table. The required existing scan table must be available before applying this migration. Review migration operations and database state before applying migrations or performing a rollback, particularly on databases containing existing user or scan data.

---

## ▶️ Running the Backend

Activate the virtual environment and navigate to the backend directory.

Start the development server:

```bash
uvicorn app.main:app --reload
```

### Verify the Backend

Open the following URLs:

**Application Root**

```text
http://127.0.0.1:8000/
```

**Health Check**

```text
http://127.0.0.1:8000/health
```

**Swagger API Documentation**

```text
http://127.0.0.1:8000/docs
```

**ReDoc API Documentation**

```text
http://127.0.0.1:8000/redoc
```

---

## 🧪 API Testing

FastAPI provides interactive API testing through Swagger UI.

### Testing Procedure

1. Start the backend server.
2. Open `http://127.0.0.1:8000/docs`.
3. Expand the required API endpoint.
4. Review the request schema.
5. Provide the required input.
6. Execute the request.
7. Review the response and status code.

### Recommended Testing Areas

| Module | Testing Focus |
|---|---|
| Health | Backend availability. |
| Authentication | Registration, login, verification, refresh, logout, and password reset. |
| Google OAuth | OAuth login and callback handling. |
| URL Scanner | URL validation, prediction, confidence, and risk level. |
| Email Scanner | Subject/body validation and prediction. |
| History | User-specific records, filters, and pagination. |
| Dashboard | Scan statistics and recent scans. |
| Model Insights | Model performance information. |
| Reports | Summary and PDF generation. |
| SMTP | Email authentication and delivery. |
| Database | PostgreSQL connectivity and migrations. |

The repository also contains dedicated scripts for database connection checking and SMTP testing.

**Database connection test:**

```bash
python -m app.database.test_connection
```

**SMTP configuration test:**

```bash
python test_smtp.py
```

---

## 🔍 Training Utilities

The `training/` directory contains scripts for dataset inspection, label auditing, model training, and evaluation.

| Script | Purpose |
|---|---|
| `inspect_datasets.py` | Inspects dataset columns, sample rows, and data types. |
| `audit_labels.py` | Audits dataset labels, missing values, and sample text. |
| `train_email_model.py` | Trains the email classification model. |
| `train_url_model.py` | Trains the URL classification model. |
| `save_model_metrics.py` | Updates the existing URL model metrics record in PostgreSQL. |
| `evaluate_models.py` | Evaluation utility file; its implementation should be verified before use. |

### Training Email Model

From the backend directory:

```bash
python training/train_email_model.py
```

The script processes the configured email CSV datasets, preprocesses text, trains the Logistic Regression classifier, evaluates it, and saves the email model artifacts.

### Training URL Model

```bash
python training/train_url_model.py
```

The script processes the configured URL dataset, extracts URL features, trains the Random Forest classifier, evaluates it, and saves the URL model artifacts.

> **Important:** Training requires the corresponding datasets in the project-level `dataset/` directory. Dataset files are not assumed to be included in this backend directory.

---

## 🛡️ Error Handling and Security Practices

The backend incorporates several mechanisms to improve application reliability and security.

### Database Reliability

- SQLAlchemy connection pooling.
- Connection health checking through `pool_pre_ping`.
- Session cleanup through the database dependency.
- Transaction rollback when service operations fail.
- Foreign key relationships and database constraints.

### Authentication Security

- Argon2 password hashing.
- JWT issuer and audience validation.
- Short-lived access tokens.
- Refresh token rotation and revocation.
- Expiring verification and reset tokens.
- Verified-user authorization dependencies.

### Input Validation

- Pydantic request validation.
- URL input validation.
- Email subject and body validation.
- Password length restrictions.
- User name validation.

### Email Security

- SMTP STARTTLS.
- HTML escaping for dynamic email content.
- Error handling and logging.
- Secure environment-based credential configuration.

---

## 📌 Important Notes

1. CYBERNEX requires PostgreSQL and correctly configured environment variables.
2. The trained model artifacts are required for their respective prediction workflows.
3. Email classification and URL classification use separate Machine Learning pipelines.
4. The dashboard maintains suspicious detections separately from phishing and legitimate detections.
5. Scan history and dashboard statistics are user-specific.
6. The authentication migration expects an existing `scans` table.
7. Existing scan records are preserved through a nullable `user_id` relationship.
8. Google OAuth requires valid external Google configuration.
9. SMTP-based email functionality requires valid SMTP credentials.
10. Raw datasets and backup model artifacts should be managed separately from the essential runtime artifacts.
11. Database migration rollback can remove schema elements and should be performed carefully.
12. The backend is currently intended for local development and project verification; production deployment is outside the current project scope.

---

## 🚀 Planned Enhancements

The following advanced modules are proposed for future development. They are **not part of the currently implemented backend functionality**.

### 1. Explainable AI

Provide more interpretable explanations of Machine Learning predictions, helping users understand why a URL or email was classified as suspicious.

### 2. Advanced Natural Language Processing

Explore advanced NLP approaches to improve email content understanding and suspicious message detection.

### 3. Threat Intelligence Integration

Integrate external threat intelligence sources to enrich URL and email analysis.

### 4. Threat Campaign Detection

Explore relationships between suspicious URLs, emails, and coordinated cyber threat campaigns.

### 5. AI Security Assistant

Introduce an AI-powered security assistant to provide contextual cybersecurity guidance and explain detection results.

### Long-Term Possibilities

- Real-time threat monitoring.
- Browser extension integration.
- Multilingual suspicious email detection.
- Enterprise security dashboards.
- Advanced analytics and alerting.
- Integration with external security platforms.

These enhancements may be considered in future development phases after completion and evaluation of the existing project scope.

---

## 📚 Related Documentation

For additional project information, refer to the following documentation:

| Documentation | Description |
|---|---|
| [Main Project README](../README.md) | CYBERNEX project overview and introduction. |
| [Backend Documentation](README.md) | Backend architecture and implementation. |
| [Trained Models Documentation](trained_models/README.md) | Model artifacts and evaluation information. |
| [Frontend Documentation](../frontend/README.md) | Frontend setup and implementation. |
| [Architecture Documentation](../docs/architecture.md) | Overall project architecture. |
| [API Documentation](../docs/api_documentation.md) | Detailed API reference. |
| [Database Documentation](../docs/database_documentation.md) | Database structure and relationships. |
| [Machine Learning Documentation](../docs/machine_learning.md) | Machine Learning methodology. |
| [Installation Guide](../docs/installation_guide.md) | Project installation instructions. |
| [Testing Guide](../docs/testing_guide.md) | Testing procedures. |
| [Future Scope](../docs/future_scope.md) | Planned and long-term enhancements. |

*Some linked documentation files are part of the planned documentation structure and will be completed separately.*

---

## 👨‍💻 Author

**Sonal Rai**

Project: **CYBERNEX — AI-Powered Cyber Threat Detection Platform**

GitHub Repository:

[https://github.com/sonal807/CYBERNEX](https://github.com/sonal807/CYBERNEX)

---

<p align="center">

  **CYBERNEX — Detect Threats. Protect Digital Trust.**


</p>