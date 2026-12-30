 <div align="center">

<img src="frontend/public/logo.svg" alt="CYBERNEX Logo" width="112" />

# CYBERNEX

### Intelligent Detection. Stronger Digital Security.

**An AI-Powered Cyber Threat Detection Platform for Phishing URL and Suspicious Email Analysis**

<p>
<img src="https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
<img src="https://img.shields.io/badge/Vite-8.4.5-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
<img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
<img src="https://img.shields.io/badge/FastAPI-Python-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI"/>
<img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
<img src="https://img.shields.io/badge/Scikit--learn-Machine_Learning-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white" alt="Scikit-learn"/>
</p>

[Repository](https://github.com/sonal807/CYBERNEX) • [Frontend](frontend/README.md) • [Backend](backend/README.md) • [Documentation](docs/README.md)

</div>

---

## 📑 Table of Contents

1. [Project Overview](#-project-overview)
2. [Problem Statement](#-problem-statement)
3. [Application Preview](#-application-preview)
4. [Project Objectives](#-project-objectives)
5. [Key Features](#-key-features)
6. [Technology Stack](#-technology-stack)
7. [Technology Selection](#-technology-selection)
8. [System Architecture](#-system-architecture)
9. [Application Workflow](#-application-workflow)
10. [Project Structure](#-project-structure)
11. [Frontend Architecture](#-frontend-architecture)
12. [Backend Architecture](#-backend-architecture)
13. [Authentication and Security](#-authentication-and-security)
14. [Database and Data Handling](#-database-and-data-handling)
15. [Machine Learning Implementation](#-machine-learning-implementation)
16. [Model Performance](#-model-performance)
17. [API Overview](#-api-overview)
18. [Installation and Setup](#-installation-and-setup)
19. [Environment Configuration](#-environment-configuration)
20. [Running the Application](#-running-the-application)
21. [Testing and Verification](#-testing-and-verification)
22. [Current Scope and Limitations](#-current-scope-and-limitations)
23. [Future Scope](#-future-scope)
24. [Documentation](#-documentation)
25. [Acknowledgement](#-acknowledgement)
26. [Author](#-author)

---

## 🔍 Project Overview

**CYBERNEX** is an AI-powered cybersecurity web application developed to help users analyze potentially malicious URLs and suspicious email content through machine-learning-based detection workflows.

The platform brings two important cybersecurity analysis capabilities into one organized workspace:

- **URL Threat Detection:** examines submitted web addresses and returns a classification result.
- **Email Security Analysis:** analyzes submitted email subject and body content to identify potentially suspicious messages.

CYBERNEX integrates a React-based frontend, a Python FastAPI backend, a PostgreSQL database, and machine-learning models developed using Scikit-learn.

The application is designed to provide more than a basic prediction interface. It also provides authentication workflows, a dashboard, scan history, model insights, report generation, and user interface preferences.

### Core concept

The project follows three primary principles:

| Principle | Description |
|---|---|
| Detection | Analyze submitted URLs and email content using the corresponding backend model workflow. |
| Interpretation | Present prediction, risk level, confidence, and available result details in a readable format. |
| Review | Make scan activity, dashboard statistics, model metrics, and reports accessible through a unified interface. |

### Project at a glance

| Attribute | Details |
|---|---|
| Project Name | CYBERNEX |
| Project Category | Cybersecurity / Machine Learning |
| Primary Objective | Phishing URL and suspicious email detection |
| Frontend | React, JavaScript, Vite |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Database Migrations | Alembic |
| Machine Learning | Scikit-learn |
| URL Classification | Random Forest |
| Email Classification | Logistic Regression with TF-IDF |
| Authentication | JWT and Google OAuth integration |
| Repository | [sonal807/CYBERNEX](https://github.com/sonal807/CYBERNEX) |
| Development Focus | Local implementation, integration, testing, and documentation |

---

## 🎯 Problem Statement

Phishing is one of the common techniques used in cyber attacks to deceive individuals into revealing sensitive information, accessing fraudulent websites, or trusting malicious communication.

Attackers may create URLs that resemble legitimate websites, use misleading domain structures, or distribute deceptive links through emails and messages. Similarly, suspicious emails may contain impersonation, misleading requests, urgent language, or other patterns intended to manipulate recipients.

For ordinary users, recognizing these threats manually can be difficult. A URL may appear trustworthy at first glance, while an email may look professionally written despite containing suspicious content.

There is therefore a need for an accessible system that allows users to submit potentially suspicious digital content and receive a structured analysis result.

CYBERNEX addresses this problem by providing a unified web application where users can submit URLs and email content for machine-learning-based classification.

### Problem-to-solution mapping

| Identified Problem | CYBERNEX Approach |
|---|---|
| Suspicious URLs can imitate legitimate websites. | Dedicated URL Scanner |
| Deceptive emails can be difficult to recognize manually. | Email Security Analyzer |
| Model predictions can be difficult for users to interpret. | Prediction, risk level, and confidence presentation |
| Users may need to revisit previous analysis. | Scan History |
| Users need an overview of their scanning activity. | Dashboard statistics and recent scans |
| Model evaluation information may be difficult to access. | Model Insights |
| Users may need a downloadable summary. | Reports and PDF download functionality |

---

## 🖥️ Application Preview

The following screenshots show the actual CYBERNEX interface captured during local application use. They are arranged to introduce the public-facing website first, followed by authentication and the authenticated application workspace.

> **Note:** Counts, scan IDs, predictions, confidence values, and model metrics visible in these screenshots represent the captured application state. They are example values and may change as the database and application are used.

## 🌐 Landing Page — Public Website

### Landing Page — Home

The CYBERNEX landing page introduces the platform and highlights its
AI-powered cybersecurity approach for detecting suspicious URLs and emails.

![CYBERNEX Landing Page](docs/assets/screenshots/landing-page-home.png)

### About CYBERNEX

The About section introduces the purpose of CYBERNEX and explains
its focus on identifying suspicious URLs and potentially harmful
email content using machine learning models.

![CYBERNEX About Section](docs/assets/screenshots/landing-page-about.png)

### How CYBERNEX Works

This section presents the four-step workflow of CYBERNEX,
from account creation and submission of suspicious content
to AI-based analysis and viewing the results.

![CYBERNEX How It Works](docs/assets/screenshots/landing-page-how-it-works.png)

### Get Started — Call to Action

The closing section encourages visitors to create a CYBERNEX
account and explore the platform's cybersecurity analysis features.

![CYBERNEX Get Started Section](docs/assets/screenshots/landing-page-cta.png)

## 🔐 Authentication

### Login — Sign In

The CYBERNEX login page provides users with access to the security
dashboard through email and password authentication, with an option
to continue using Google.

![CYBERNEX Login Page](docs/assets/screenshots/authentication-login.png)

## 📊 Application Dashboard

### Security Overview Dashboard

The CYBERNEX dashboard provides an overview of security activity,
including total scans, phishing detections, suspicious activity,
legitimate scans and high-risk detections. It also provides
navigation to the platform's analysis and reporting sections.

![CYBERNEX Security Overview Dashboard](docs/assets/screenshots/dashboard-security-overview.png)

### Security Overview Dashboard — Light Theme

The dashboard is also shown in a light appearance, presenting
the same security overview and navigation in an alternative
visual theme.

![CYBERNEX Dashboard — Light Theme](docs/assets/screenshots/dashboard-security-overview-light.png)

## 🛡️ Threat Analysis

### URL Threat Scanner

The URL Scanner allows users to submit a website address for
analysis by the CYBERNEX machine learning detection model.
The interface is designed to identify potentially phishing
and malicious URLs.

![CYBERNEX URL Scanner](docs/assets/screenshots/url-scanner.png)

### Email Security Analyzer

The Email Analyzer allows users to submit an email subject
and message body for analysis by the CYBERNEX machine learning
model to identify potential phishing and spam indicators.

![CYBERNEX Email Analyzer](docs/assets/screenshots/email-analyzer.png)

## 📜 Scan History

### Scan History and Activity Records

The Scan History page provides a searchable and filterable
view of previously performed scans. Users can review scan
inputs, predictions, risk levels, confidence scores and dates.

![CYBERNEX Scan History](docs/assets/screenshots/scan-history.png)

## 🧠 Model Insights

### Machine Learning Model Performance

The Model Insights page displays the performance metrics of the
machine learning models used by CYBERNEX. It includes the URL
detection model based on Random Forest and the email detection
model based on Logistic Regression with TF-IDF.

![CYBERNEX Model Insights](docs/assets/screenshots/model-insights.png)

### URL Detection Model – Random Forest

Displays the performance metrics of the Random Forest model used for phishing URL detection, including Accuracy (96.68%), Precision (97.87%), Recall (94.28%), and F1 Score (96.05%).

![CYBERNEX URL Detection Model Insights](docs/assets/screenshots/model-insights-url-random-forest.png)

### Email Detection Model – Logistic Regression with TF-IDF

Displays the performance metrics of the Logistic Regression model used for suspicious email detection with TF-IDF feature extraction, including Accuracy (98.73%), Precision (98.57%), Recall (98.84%), and F1 Score (98.70%).

![CYBERNEX Email Detection Model Insights](docs/assets/screenshots/model-insights-email-logistic-regression.png)

## 📑 Reports and Analytics

### Reports and Analytics

The Reports page provides an overview of security scan activity
and includes an option to download a CYBERNEX security report
in PDF format. It also displays scan statistics and detection
categories.

![CYBERNEX Reports and Analytics](docs/assets/screenshots/reports-analytics.png)

## ⚙️ Settings

### Account Preferences and Settings

The Settings page provides workspace customization options,
including color theme selection, sidebar layout preferences
and dashboard density.

![CYBERNEX Account Settings](docs/assets/screenshots/setting-page.png)

## 🎯 Project Objectives

The primary objectives of CYBERNEX are:

1. Develop a unified web application for suspicious URL and email analysis.
2. Integrate machine-learning classification workflows into a practical cybersecurity application.
3. Provide an intuitive interface for submitting suspicious content.
4. Present predictions and risk-related information in an understandable format.
5. Implement user authentication and account-related workflows.
6. Maintain scan records for subsequent review.
7. Provide dashboard statistics and recent scanning activity.
8. Display model evaluation metrics through a dedicated interface.
9. Provide report summary and PDF download functionality.
10. Maintain a modular architecture that supports testing, maintenance, and future enhancements.

---

## ✨ Key Features

### 🔐 1. Authentication and Account Management

CYBERNEX includes a collection of authentication-related pages and backend integrations.

**Registration**
- Collects full name, email, password, and password confirmation.
- Validates that the password and confirmation match.
- Checks a minimum password length of eight characters.
- Sends registration information to the backend.

**Login**
- Supports email-and-password authentication.
- Provides password visibility control.
- Displays loading and error states.
- Redirects users to the intended protected route or dashboard after successful login.

**Google OAuth**
- Provides a Google sign-in entry point.
- Initiates the backend Google OAuth flow through browser navigation.
- Depends on valid backend OAuth configuration.

**Email Verification**
- Supports verification using a token received through the URL.
- Provides a resend-verification action.
- Displays verification status and feedback.

**Password Recovery**
- Provides a forgot-password screen.
- Accepts a password-reset token.
- Validates new password length and confirmation before submission.

**Session Management**
- Retrieves the authenticated user's profile.
- Uses an access token for authenticated API requests.
- Attempts token refresh for eligible unauthorized responses.
- Handles session-expiration events.
- Clears the local access token on logout or refresh failure.

### 🔗 2. URL Threat Detection

The URL Scanner allows users to submit a web address for classification.

Frontend functionality includes:

- URL input and whitespace trimming.
- URL parsing and validation.
- HTTP and HTTPS protocol validation.
- API submission.
- Loading and error feedback.
- Result presentation.
- Reset functionality.

The result interface can display:

| Result Field | Description |
|---|---|
| Prediction | Backend classification |
| Risk Level | Risk category returned by the backend |
| Confidence | Confidence value returned by the backend |
| Scan ID | Identifier associated with the scan |
| Submitted URL | URL submitted for analysis |
| Additional Details | Optional result information |

**API:** `POST /api/url/scan`

### ✉️ 3. Email Security Analysis

The Email Analyzer accepts email content for classification.

Frontend functionality includes:

- Optional email subject.
- Required email body.
- Empty-body validation.
- Input trimming.
- API submission.
- Loading and error states.
- Result display.
- Reset functionality.

The result can display prediction, risk level, confidence, scan identifier, subject, and optional additional details.

**API:** `POST /api/email/scan`

The reviewed frontend workflow submits the subject and body text supplied by the user. It does not claim to scan a user's mailbox or inspect email attachments.

### 📊 4. Security Dashboard

The dashboard provides an overview of scanning activity.

It includes:

- Total scans.
- Phishing detections.
- Suspicious detections.
- Legitimate scans.
- High-risk scans.
- Recent scan confidence chart.
- Quick actions.
- Recent scans table.
- Manual refresh.
- Loading, error, retry, and empty states.

Dashboard data is retrieved from backend endpoints:

| Endpoint | Purpose |
|---|---|
| `GET /api/dashboard/stats` | Retrieve scan statistics |
| `GET /api/dashboard/recent-scans?limit=8` | Retrieve recent scan records |

### 🕘 5. Scan History

The Scan History module provides access to previously stored scan records.

Features include:

- Server-side pagination.
- Scan-type filters for URL and email.
- Prediction filters for Phishing, Suspicious, and Legitimate.
- Search within the currently loaded page.
- Individual scan detail retrieval.
- Detailed result modal.
- Refresh, loading, error, and empty states.

| Endpoint | Purpose |
|---|---|
| `GET /api/history` | Retrieve scan records |
| `GET /api/history/{scan_id}` | Retrieve one scan's details |

**Search behaviour:** the text search is performed locally against the currently loaded page's input data and prediction. It is not a full-database search. Scan-type and prediction filters are sent with the history request.

### 🧠 6. Model Insights

The Model Insights page presents model information supplied by the backend.

It displays:

- Available model count.
- Detection-type summary.
- Model name and type.
- Accuracy.
- Precision.
- Recall.
- F1 score.
- Optional dataset name.
- Loading, error, refresh, and empty states.

**API:** `GET /api/insights/models`

The frontend formats and displays the metrics. It does not independently train or evaluate the models.

### 📄 7. Reports and PDF Download

The Reports module provides:

- Total scan count.
- Phishing scan count.
- Suspicious scan count.
- Legitimate scan count.
- High-risk scan count.
- Report summary refresh.
- PDF report download.
- Download validation and error feedback.

| Endpoint | Purpose |
|---|---|
| `GET /api/reports/summary` | Retrieve report summary |
| `GET /api/reports/pdf` | Download PDF report |

The frontend receives the PDF as a Blob and initiates a browser download using a date-based filename.

### ⚙️ 8. Settings and Preferences

The Settings page displays profile information and allows users to customize interface preferences.

| Preference | Available values |
|---|---|
| Theme | Dark / Light |
| Sidebar | Expanded / Collapsed |
| Density | Comfortable / Compact |
| Chart Animations | Enabled / Disabled |
| Default Scan Filter | None / URL / Email |
| Time Format | 12-hour / 24-hour |

Preferences are stored in browser `localStorage` using the user-specific key:

`cybernex_preferences_<userId>`

The application also dispatches a `cybernex:preferences-updated` event so other frontend components can respond to changes.

These preferences are browser-local; they are not synchronized with the backend database by the reviewed implementation.

### 🧩 9. Shared UI Components

Reusable common components include:

- `PageLoader`
- `ErrorMessage`
- `SuccessMessage`
- `InfoMessage`
- `EmptyState`
- `StatusBadge`
- `StatCard`

These components provide consistent loading indicators, feedback messages, classification badges, and summary cards throughout the application.

---

## 🧰 Technology Stack

### Frontend Technologies

| Technology | Version | Purpose |
|---|---:|---|
| React | `^19.3.1` | Component-based interface |
| React DOM | `^19.3.1` | Browser rendering |
| Vite | `^8.4.5` | Development server and production build |
| JavaScript | ES modules | Application logic |
| React Router DOM | `^7.18.8` | Client-side navigation and route handling |
| Axios | `^1.23.0` | HTTP communication |
| Recharts | `^3.11.3` | Dashboard charts |
| Lucide React | `^1.96.0` | Icons |

### Backend and Database Technologies

| Technology | Purpose |
|---|---|
| Python | Backend language |
| FastAPI | REST API framework |
| Uvicorn | ASGI server |
| PostgreSQL | Relational database |
| SQLAlchemy | ORM |
| Alembic | Database migrations |
| JWT | Token-based authentication |
| Google OAuth | Google authentication integration |
| SMTP | Email-related account workflows, subject to configuration |

### Machine Learning Technologies

| Technology | Purpose |
|---|---|
| Scikit-learn | Model training and inference |
| Random Forest | URL classification |
| Logistic Regression | Email classification |
| TF-IDF | Email text vectorization |
| NumPy | Numerical processing |
| Pandas | Dataset preparation |
| Joblib | Model artifact serialization |

---

## ⚖️ Technology Selection

The selected technologies provide a separation between the user interface, API layer, database, and machine-learning workflows.

| Selected Technology | Reason for Selection | Alternative |
|---|---|---|
| React | Component-based UI and reusable frontend modules | Vue, Angular |
| Vite | Integrated development and build workflow | Webpack-based setup |
| FastAPI | Python-native API framework suitable for ML integration | Flask, Django REST Framework |
| PostgreSQL | Relational data storage | MySQL, MongoDB |
| SQLAlchemy | ORM-based database interaction | Raw SQL, other ORMs |
| Scikit-learn | Suitable tools for the selected traditional ML algorithms | TensorFlow, PyTorch |
| Axios | Centralized HTTP client with interceptors | Fetch API |
| Recharts | React-oriented chart components | Chart.js, D3.js |

The alternatives listed are valid technologies. The selected stack reflects the actual implementation and the project's requirements rather than a claim that the alternatives are unsuitable.

---

## 🏗️ System Architecture

CYBERNEX follows a frontend–backend architecture. The frontend manages user interaction and presentation, while the backend handles API operations, authentication, database communication, and model workflows.

### High-Level Architecture

```mermaid
flowchart TB
    USER["User"]

    subgraph FRONTEND["Frontend — React + Vite"]
        UI["Pages and UI Components"]
        ROUTER["React Router"]
        AUTH["Auth Context and Services"]
        API["Axios API Client"]
        PREF["Browser Preferences"]
    end

    subgraph BACKEND["Backend — FastAPI"]
        AUTHAPI["Authentication APIs"]
        URLAPI["URL Scan API"]
        EMAILAPI["Email Scan API"]
        DATAAPI["History / Dashboard / Reports"]
        INSIGHTAPI["Model Insights API"]
        PROCESS["Backend Processing"]
    end

    subgraph ML["Machine Learning"]
        URLMODEL["URL Random Forest Workflow"]
        EMAILMODEL["Email TF-IDF + Logistic Regression"]
        ARTIFACTS["Trained Model Artifacts"]
    end

    DB[("PostgreSQL Database")]

    USER --> UI
    UI --> ROUTER
    ROUTER --> AUTH
    UI --> PREF
    UI --> API
    AUTH --> API

    API --> AUTHAPI
    API --> URLAPI
    API --> EMAILAPI
    API --> DATAAPI
    API --> INSIGHTAPI

    AUTHAPI --> PROCESS
    URLAPI --> PROCESS
    EMAILAPI --> PROCESS
    DATAAPI --> PROCESS
    INSIGHTAPI --> PROCESS

    PROCESS --> URLMODEL
    PROCESS --> EMAILMODEL
    URLMODEL --> ARTIFACTS
    EMAILMODEL --> ARTIFACTS
    PROCESS <--> DB
```

*The diagram represents the main application layers and their responsibilities. It is a conceptual architecture view, not a complete internal module dependency diagram.*

### Architectural Responsibilities

| Layer | Responsibility |
|---|---|
| Presentation Layer | Pages, forms, charts, tables, modals, and feedback |
| Routing Layer | Public, guest-only, and protected routes |
| Authentication Layer | Shared authentication state and account operations |
| API Client Layer | HTTP requests, access-token header, refresh handling, and error formatting |
| API Layer | Authentication, scanning, history, dashboard, insights, and reports |
| Processing Layer | Backend validation and coordination of application operations |
| ML Layer | URL and email classification workflows |
| Persistence Layer | Relational data storage through PostgreSQL |

---

## 🔄 Application Workflow

### Overall Application Flow

```mermaid
flowchart TD
    A["Open CYBERNEX"] --> B["Register / Sign In"]
    B --> C{"Authenticated?"}
    C -- "No" --> B
    C -- "Yes" --> D["Dashboard"]
    D --> E{"Select Module"}

    E --> F["URL Scanner"]
    E --> G["Email Analyzer"]
    E --> H["History / Insights / Reports"]

    F --> I["POST /api/url/scan"]
    G --> J["POST /api/email/scan"]

    I --> K["URL Detection Workflow"]
    J --> L["Email Detection Workflow"]

    K --> M["Structured Result"]
    L --> M

    M --> N["Display Prediction, Risk and Confidence"]
    N --> O["Review Scan Activity"]
    H --> D
```

### URL Analysis Workflow

1. The user enters a URL in the URL Scanner.
2. The frontend trims whitespace and validates the URL.
3. Only HTTP and HTTPS protocols are accepted by the frontend validation.
4. The frontend sends the request to `POST /api/url/scan`.
5. The backend processes the URL through the URL detection workflow.
6. The backend returns a structured result.
7. The frontend displays the prediction, risk level, confidence, scan ID, and available details.

### Email Analysis Workflow

1. The user enters an optional subject and required email body.
2. The frontend validates the body.
3. The frontend sends the request to `POST /api/email/scan`.
4. The backend processes the email content through the email classification workflow.
5. The backend returns a structured result.
6. The frontend displays the prediction, risk level, confidence, scan ID, and available details.

---

## 📁 Project Structure

The following tree represents the reviewed project organization. The frontend source structure is expanded using the files reviewed during development.

```text
CYBERNEX/
│
├── backend/
│   ├── app/
│   ├── trained_models/
│   ├── requirements.txt
│   └── README.md
│
├── dataset/
│   ├── email/
│   └── URL dataset files
│
├── docs/
│   ├── assets/
│   │   └── screenshots/
│   ├── README.md
│   └── technical documentation
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── common/
│   │   │       └── UI.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── layouts/
│   │   │   ├── AuthLayout.jsx
│   │   │   └── DashboardLayout.jsx
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── ForgotPassword.jsx
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── Register.jsx
│   │   │   │   ├── ResetPassword.jsx
│   │   │   │   └── VerifyEmail.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EmailAnalyzer.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LandingPage.css
│   │   │   ├── LegalPage.css
│   │   │   ├── ModelInsights.jsx
│   │   │   ├── PrivacyPage.jsx
│   │   │   ├── Reports.jsx
│   │   │   ├── ScanHistory.jsx
│   │   │   ├── Settings.jsx
│   │   │   ├── TermsPage.jsx
│   │   │   └── URLScanner.jsx
│   │   ├── routes/
│   │   │   └── AppRoutes.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── dashboardService.js
│   │   │   ├── modelService.js
│   │   │   ├── reportService.js
│   │   │   └── scanService.js
│   │   ├── utils/
│   │   │   └── formatters.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── README.md
│
├── notebooks/
├── .gitignore
└── README.md
```

**Structure note:** This is a documentation-oriented view of the reviewed folders and files. It intentionally does not list dependency folders, local virtual environments, generated build output, or secret files.

---

## 🎨 Frontend Architecture

The frontend is organized into pages, layouts, context, hooks, routes, API services, shared components, and utilities.

### Application Entry Flow

```mermaid
flowchart TD
    MAIN["main.jsx"] --> APP["App.jsx"]
    APP --> ROUTER["BrowserRouter"]
    ROUTER --> PROVIDER["AuthProvider"]
    PROVIDER --> ROUTES["AppRoutes"]
    ROUTES --> GUARDS["GuestRoute / ProtectedRoute"]
    GUARDS --> LAYOUT["AuthLayout / DashboardLayout"]
    LAYOUT --> PAGE["Selected Page"]
    PAGE --> SERVICE["API Service"]
    SERVICE --> CLIENT["Axios Client"]
    CLIENT --> BACKEND["FastAPI Backend"]
```

### Important Frontend Modules

| File / Directory | Responsibility |
|---|---|
| `main.jsx` | Mounts the React application using StrictMode |
| `App.jsx` | Sets up BrowserRouter, AuthProvider, and AppRoutes |
| `routes/AppRoutes.jsx` | Defines public, guest-only, protected, and fallback routes |
| `context/AuthContext.jsx` | Shares authentication state and actions |
| `hooks/useAuth.js` | Provides access to AuthContext |
| `layouts/AuthLayout.jsx` | Shared authentication page layout |
| `layouts/DashboardLayout.jsx` | Sidebar, header, navigation, preferences, and nested page outlet |
| `services/api.js` | Axios instance, token header, refresh handling, and error formatting |
| `services/authService.js` | Authentication API operations |
| `services/scanService.js` | URL scanning, email scanning, and history API methods |
| `services/dashboardService.js` | Dashboard statistics and recent scans |
| `services/modelService.js` | Model Insights API |
| `services/reportService.js` | Report summary and PDF download |
| `utils/formatters.js` | Date, number, percentage, confidence, scan-type, prediction, and risk formatting |
| `components/common/UI.jsx` | Shared loaders, messages, badges, statistic cards, and empty states |

### Frontend Route Map

| Route | Access | Page |
|---|---|---|
| `/` | Public | Landing Page |
| `/terms` | Public | Terms |
| `/privacy` | Public | Privacy Policy |
| `/login` | Guest-only | Login |
| `/register` | Guest-only | Registration |
| `/verify-email` | Guest-only | Email Verification |
| `/forgot-password` | Guest-only | Forgot Password |
| `/reset-password` | Guest-only | Reset Password |
| `/dashboard` | Protected | Dashboard |
| `/url-scanner` | Protected | URL Scanner |
| `/email-analyzer` | Protected | Email Analyzer |
| `/scan-history` | Protected | Scan History |
| `/model-insights` | Protected | Model Insights |
| `/reports` | Protected | Reports |
| `/settings` | Protected | Settings |
| `*` | Fallback | Redirect to `/` |

### Frontend Design and User Experience

The interface uses a dark cybersecurity-oriented visual system with navy backgrounds, blue and cyan accents, status colors, reusable cards, and responsive layouts.

The frontend includes:

- Shared authentication and dashboard layouts.
- Responsive sidebar navigation.
- Reusable forms, buttons, cards, tables, and status badges.
- Loading, error, success, and empty states.
- Dashboard chart rendering through Recharts.
- Iconography through Lucide React.
- Dark and light dashboard theme preferences.
- Compact and comfortable density preferences.
- Reduced-motion CSS support.

---

## ⚙️ Backend Architecture

The backend is implemented using Python and FastAPI. It provides API endpoints for authentication, scanning, history, dashboard statistics, model insights, and reports.

### Main Backend Responsibilities

| Area | Responsibility |
|---|---|
| Authentication | Registration, login, token refresh, logout, verification, recovery, and Google OAuth routes |
| URL Analysis | Accept URL input and coordinate URL classification |
| Email Analysis | Accept email subject/body and coordinate email classification |
| History | Retrieve paginated scan records and individual scan details |
| Dashboard | Provide scan statistics and recent scans |
| Model Insights | Provide model evaluation information |
| Reports | Provide summary data and PDF report |
| Health | Expose a health-check endpoint |
| Persistence | Interact with PostgreSQL through SQLAlchemy |
| Migrations | Manage database schema changes through Alembic |

### Backend Processing Flow

```mermaid
flowchart TD
    CLIENT["React Frontend"] --> API["FastAPI Application"]
    API --> ROUTES["API Routes"]
    ROUTES --> VALIDATE["Request Validation"]
    VALIDATE --> LOGIC["Application Processing"]

    LOGIC --> URL["URL Detection"]
    LOGIC --> EMAIL["Email Detection"]
    LOGIC --> AUTH["Authentication Operations"]
    LOGIC --> DATA["Data and Reporting Operations"]

    URL --> RESULT["Structured Result"]
    EMAIL --> RESULT
    DATA <--> DB[("PostgreSQL")]
    AUTH <--> DB
    RESULT --> CLIENT
```

---

## 🔐 Authentication and Security

Authentication is implemented across the frontend and backend.

### Frontend Session Handling

The shared Axios client:

- Uses `VITE_API_BASE_URL` as the backend base URL.
- Uses `http://127.0.0.1:8000` as the local fallback.
- Enables `withCredentials`.
- Reads the access token from `localStorage` using `cybernex_access_token`.
- Adds a Bearer token to authenticated requests.
- Handles eligible `401 Unauthorized` responses through a refresh request.
- Uses a shared refresh promise for concurrent refresh attempts.
- Retries the original request when a refreshed access token is returned.
- Removes the local token and dispatches `cybernex:session-expired` when refresh fails.

Authentication endpoints are excluded from the generic refresh retry path to avoid refresh loops.

### Security Considerations

- Keep `.env` files, API keys, database credentials, OAuth secrets, SMTP credentials, and access tokens out of Git.
- Use strong and unique secrets.
- Enforce backend authorization independently of frontend route guards.
- Use HTTPS and secure cookie configuration for production deployment.
- Review CORS and token-expiry settings before public deployment.
- Treat model output as decision-support information, not an absolute safety guarantee.
- Avoid submitting confidential or sensitive email content in public demonstrations.
- Review retention and deletion behaviour against the actual backend and database configuration.

---

## 🗄️ Database and Data Handling

CYBERNEX uses PostgreSQL as its relational database, SQLAlchemy for ORM operations, and Alembic for database migrations.

Scan records support the application's history, dashboard, and reporting workflows. Model-related records support the Model Insights functionality.

### Data Flow

```mermaid
flowchart TD
    INPUT["URL / Email Input"] --> API["FastAPI Endpoint"]
    API --> PROCESS["Validation and Processing"]
    PROCESS --> MODEL["Machine Learning Workflow"]
    MODEL --> RESULT["Prediction and Result"]
    RESULT --> STORE["Scan Persistence"]
    STORE --> DB[("PostgreSQL")]
    DB --> HISTORY["History"]
    DB --> DASHBOARD["Dashboard"]
    DB --> REPORTS["Reports"]
```

### Data Handling Notes

- Scan history is retrieved from backend endpoints.
- Dashboard statistics and recent scans are backend-provided.
- Report summaries are backend-provided.
- Model metrics are retrieved through the Model Insights endpoint.
- Interface preferences are stored separately in browser local storage.
- Exact retention and deletion behaviour depends on the configured backend and database.

Refer to `docs/database_documentation.md` for the detailed database design.

---

## 🤖 Machine Learning Implementation

CYBERNEX uses separate machine-learning workflows for URL and email classification. The reviewed implementation uses Scikit-learn and traditional machine-learning algorithms.

### 1. URL Detection — Random Forest

The URL detection workflow uses a **Random Forest classifier**. The project includes the `PhiUSIIL_Phishing_URL_Dataset.csv` dataset and a URL feature-extraction module identified as `url_features.py`.

The general workflow is:

1. Receive a submitted URL.
2. Extract URL-related features through the feature-extraction workflow.
3. Prepare the feature representation expected by the model.
4. Run the trained Random Forest classifier.
5. Return the classification and associated result information through the API.

The frontend presents the backend-provided prediction, risk level, confidence, scan identifier, and optional details.

### 2. Email Detection — TF-IDF and Logistic Regression

The email detection workflow uses **TF-IDF vectorization with Logistic Regression**.

The reviewed email training process combines multiple datasets and prepares usable records for model training.

Datasets identified in `dataset/email/`:

- `CEAS_08.csv`
- `Enron.csv`
- `Ling.csv`
- `Nazario.csv`
- `Nigerian_Fraud.csv`
- `phishing_email.csv`
- `SpamAssasin.csv`

The training workflow includes:

1. Loading email datasets.
2. Preparing usable records.
3. Preparing text and labels.
4. Transforming email text into TF-IDF features.
5. Training Logistic Regression.
6. Evaluating the trained classifier.
7. Saving model and vectorizer artifacts.

The reviewed training run reported **77,543 usable records**.

Generated email model artifacts:

```text
email_model.joblib
email_vectorizer.joblib
email_matrix.json
```

These artifacts are stored in the backend trained-model directory.

### Machine Learning Workflow Diagram

```mermaid
flowchart TB
    subgraph URL["URL Classification"]
        UDATA["PhiUSIIL URL Dataset"]
        UFEATURE["URL Feature Extraction"]
        URF["Random Forest"]
        UDATA --> UFEATURE --> URF
    end

    subgraph EMAIL["Email Classification"]
        EDATA["Email Datasets"]
        CLEAN["Text Preparation"]
        TFIDF["TF-IDF Vectorization"]
        LR["Logistic Regression"]
        EDATA --> CLEAN --> TFIDF --> LR
    end

    URF --> PRED["Prediction Workflow"]
    LR --> PRED
    PRED --> OUTPUT["Structured API Result"]
```

---

## 📈 Model Performance

Model metrics must be interpreted with the corresponding dataset, evaluation procedure, and model configuration. Accuracy alone does not describe every type of classification error.

### Email Model Training Run

The reviewed email training output reported:

| Metric / Property | Reported Value |
|---|---:|
| Usable records | 77,543 |
| Class `0` records | 39,595 |
| Class `1` records | 37,948 |
| Accuracy | Approximately 98.73% |
| Precision / Recall / F1 | Approximately 0.99 |

These values describe the reviewed training run. They are not a guarantee of performance on every future dataset or real-world email.

### URL Model Metrics Displayed in the Application

The supplied Model Insights screenshot shows the following Random Forest URL model metrics:

| Metric | Displayed Value |
|---|---:|
| Accuracy | 96.68% |
| Precision | 97.87% |
| Recall | 94.28% |
| F1 Score | 96.05% |
| Dataset | `PhiUSIIL_Phishing_URL_Dataset.csv` |

These values are reproduced from the captured application screen. They have not been independently recalculated in this README.

### Understanding Evaluation Metrics

| Metric | Explanation |
|---|---|
| Accuracy | Proportion of all evaluated predictions that were correct |
| Precision | Proportion of positive predictions that were correct |
| Recall | Proportion of actual positive cases identified |
| F1 Score | Harmonic mean of precision and recall |

A model may achieve high accuracy while still producing false positives or false negatives. Evaluation should therefore consider class distribution, confusion matrices, precision, recall, F1 score, and performance on data not used during training.

---

## 🔌 API Overview

The frontend communicates with the backend through the Axios client in `frontend/src/services/api.js`.

### Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register an account |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/logout` | End the session |
| POST | `/api/auth/verify-email` | Verify email token |
| POST | `/api/auth/resend-verification` | Resend verification email |
| POST | `/api/auth/forgot-password` | Start password recovery |
| POST | `/api/auth/reset-password` | Reset password |
| GET | `/api/auth/me` | Retrieve current user |
| GET | `/api/auth/google/login` | Start Google OAuth login |
| GET | `/api/auth/google/callback` | Google OAuth callback |
| GET | `/api/auth/google/status` | Retrieve Google OAuth status |

### Scanning and Application APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/url/scan` | Submit URL for analysis |
| POST | `/api/email/scan` | Submit email content for analysis |
| GET | `/api/history` | Retrieve scan history |
| GET | `/api/history/{scan_id}` | Retrieve individual scan |
| GET | `/api/dashboard/stats` | Retrieve dashboard statistics |
| GET | `/api/dashboard/recent-scans` | Retrieve recent scans |
| GET | `/api/insights/models` | Retrieve model information |
| GET | `/api/reports/summary` | Retrieve report summary |
| GET | `/api/reports/pdf` | Download PDF report |
| GET | `/health` | Backend health endpoint |

**API notes:**

- History supports pagination and optional scan-type and prediction filters.
- Recent scans supports a limit parameter.
- PDF download is requested as a Blob by the frontend.
- Backend route and dependency configuration determines access requirements; not every endpoint should be assumed to have identical authorization rules.
- Detailed request and response contracts should be documented in `docs/api_documentation.md`.

---

## 🚀 Installation and Setup

The following instructions describe local development setup.

### Prerequisites

| Requirement | Purpose |
|---|---|
| Python | Run the backend and ML workflows |
| Node.js and npm | Install and run the frontend |
| PostgreSQL | Store application data |
| Git | Clone and manage the repository |

Use versions compatible with the project's installed dependencies and backend requirements.

### 1. Clone the Repository

```bash
git clone https://github.com/sonal807/CYBERNEX.git
cd CYBERNEX
```

### 2. Backend Setup

Open a terminal in the backend directory:

```bash
cd backend
```

Create a virtual environment:

```powershell
python -m venv venv
```

Activate it in Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the dependencies:

```powershell
pip install -r requirements.txt
```

Configure the backend `.env` file using the actual variable names required by the backend configuration.

Ensure PostgreSQL is running and the configured database is accessible.

### 3. Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
```

Create a frontend `.env` file:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

The frontend uses this variable as its API base URL. If it is not defined, the Axios client falls back to `http://127.0.0.1:8000`.

### 4. Verify Model Artifacts

Confirm that the model files expected by the backend are available in the configured trained-model directory.

Reviewed email model artifacts:

```text
email_model.joblib
email_vectorizer.joblib
email_matrix.json
```

The URL model workflow also requires its corresponding trained model artifact and compatible feature-extraction implementation. Refer to the backend README and ML documentation for the exact artifact names and loading configuration.

---

## 🔐 Environment Configuration

### Frontend Environment Variable

| Variable | Purpose | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Backend API base URL | `http://127.0.0.1:8000` |

Vite exposes variables prefixed with `VITE_` to frontend code. Do not store private credentials or secrets in frontend environment variables.

### Backend Environment Configuration

The reviewed backend configuration includes environment values such as:

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Gemini API configuration where used by the backend |
| `SUPABASE_URL` | Supabase URL configuration identified in the backend environment |

The backend also requires database and authentication-related configuration. Use the backend `.env.example`, backend configuration source, and `backend/README.md` as the authoritative source for the complete variable list.

**Never commit real `.env` files, API keys, database passwords, OAuth secrets, SMTP credentials, or tokens.**

---

## ▶️ Running the Application

Run the backend and frontend in separate terminals.

### Terminal 1 — Backend

From the backend directory, activate the virtual environment and run:

```powershell
uvicorn app.main:app --reload
```

The local backend API is expected at:

```text
http://127.0.0.1:8000
```

Health endpoint:

```text
http://127.0.0.1:8000/health
```

### Terminal 2 — Frontend

From the frontend directory:

```bash
npm run dev
```

The reviewed local development setup used:

```text
http://localhost:5173
```

Open the URL displayed by Vite in your browser.

### Frontend Scripts

The scripts defined in `frontend/package.json` are:

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Create production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

Run frontend quality checks:

```bash
npm run lint
npm run build
```

---

## 🧪 Testing and Verification

Testing should cover the frontend, backend, machine-learning workflows, and end-to-end integration.

### Functional Verification Checklist

| Area | Verification |
|---|---|
| Landing Page | Public page and navigation load correctly |
| Registration | Required fields and password confirmation |
| Login | Valid and invalid credentials |
| Email Verification | Token verification and resend workflow |
| Password Recovery | Forgot-password and reset-password workflow |
| Google OAuth | OAuth flow with valid backend configuration |
| Protected Routes | Unauthenticated access redirects to login |
| URL Scanner | Valid HTTP/HTTPS input and invalid URL handling |
| Email Analyzer | Empty body validation and valid email submission |
| Scan History | Pagination, filters, search, and details modal |
| Dashboard | Statistics and recent scans load from API |
| Model Insights | Backend model metrics render correctly |
| Reports | Summary and PDF download |
| Settings | Profile and local preferences |
| Session Refresh | Expired access token and refresh failure handling |
| Responsive UI | Desktop and smaller viewport inspection |

### Frontend Quality Checks

```bash
npm run lint
npm run build
```

A successful frontend build confirms that Vite can compile the frontend. It does not independently prove that PostgreSQL, authentication providers, SMTP, model artifacts, or every backend API workflow is correctly configured. Those require integration testing.

Refer to `docs/testing_guide.md` for detailed test procedures.

---

## 📍 Current Scope and Limitations

### Implemented Scope

The reviewed application includes:

- React-based public and authenticated interfaces.
- Registration and login workflows.
- Email verification and password recovery screens and API integration.
- Google OAuth login initiation.
- URL scanning interface and backend integration.
- Email analysis interface and backend integration.
- Dashboard statistics and recent scans.
- Scan history with filters, pagination, local page search, and details.
- Model Insights page.
- Report summary and PDF download interface.
- Profile information and browser-local interface preferences.
- FastAPI backend integration.
- PostgreSQL-backed data workflows.
- URL and email machine-learning workflows.
- Backend-provided model evaluation information.

### Current Limitations

- The current scope focuses on URL and email text analysis.
- The email input workflow accepts subject and body text; it does not provide mailbox monitoring or attachment scanning.
- Scan History text search operates on the currently loaded page.
- Interface preferences are stored in browser local storage rather than synchronized with the backend.
- Email delivery and Google OAuth depend on correct external-service configuration.
- Static interface status labels should not be interpreted as live infrastructure monitoring.
- Model predictions are not guarantees that content is safe or malicious.
- Deployment and production hardening are outside the current local-development focus.

---

## 🔮 Future Scope

Future development is separated from the currently implemented project scope. The following items are proposals or previously identified plans, not completed features.

### A. Previously Decided Post-Exam Modules

Five advanced modules have already been identified for reconsideration after exams. They are intentionally outside the current implementation scope.

| Planned Module | Proposed Functionality |
|---|---|
| Explainable AI | Provide more understandable explanations of model predictions and the factors contributing to a classification. |
| Advanced NLP | Explore richer language-based analysis for suspicious email content. |
| Threat Intelligence | Enrich analysis using trusted threat-intelligence sources and contextual indicators. |
| Threat Campaign Detection | Explore relationships among suspicious URLs, emails, and repeated threat patterns. |
| AI Security Assistant | Consider a conversational assistant for explaining scan results and general cybersecurity awareness. |

These modules should be revisited only after the existing project scope, integration, testing, documentation, and repository readiness are complete.

### B. Improvements to Existing Modules

**URL Detection**
- Evaluate additional datasets and carefully separated test data.
- Review false positives and false negatives.
- Improve result explanations where supported by validated model evidence.
- Evaluate performance on newer and more varied URL samples.

**Email Analysis**
- Explore additional text preprocessing and feature engineering.
- Evaluate generalization across different email datasets.
- Compare suitable classification algorithms using consistent evaluation methods.
- Improve presentation of suspicious text indicators where technically justified.

**Dashboard and Reporting**
- Add more detailed trend visualizations.
- Explore date-range filtering.
- Provide additional report customization.
- Add export formats after their implementation and validation.

**Application Experience**
- Continue accessibility and responsive-layout testing.
- Improve form feedback and error explanations.
- Add automated frontend and backend integration tests.
- Review session and preference behaviour across browsers.

### C. Long-Term Possibilities

Depending on project requirements and available infrastructure, future versions could explore:

- Integration with external threat-intelligence feeds.
- More advanced URL and email feature analysis.
- Correlation of related indicators across multiple scans.
- Role-based administration and operational monitoring.
- Background processing for larger workloads.
- Containerized deployment and CI/CD automation.
- Centralized logging, monitoring, and audit trails.
- Production deployment with secure secret management, HTTPS, backups, and recovery procedures.

All future additions should be prioritized according to measurable user value, data quality, security implications, and maintainability.

---

## 📚 Documentation

The repository documentation is organized into focused guides for the frontend, backend, and technical areas.

| Document | Description |
|---|---|
| [Frontend README](frontend/README.md) | Frontend setup, routes, components, services, UI, and behaviour |
| [Backend README](backend/README.md) | Backend setup, API application, configuration, and implementation |
| [Documentation Index](docs/README.md) | Navigation for project technical documentation |
| [Architecture](docs/architecture.md) | System components and architecture |
| [API Documentation](docs/api_documentation.md) | Endpoints, request/response contracts, and API behaviour |
| [Database Documentation](docs/database_documentation.md) | Database entities, structure, and relationships |
| [Machine Learning](docs/machine_learning.md) | Datasets, preprocessing, training, artifacts, and evaluation |
| [Installation Guide](docs/installation_guide.md) | Detailed local installation instructions |
| [Testing Guide](docs/testing_guide.md) | Functional and integration testing procedures |
| [Future Scope](docs/future_scope.md) | Proposed enhancements and future development directions |

Keep endpoint contracts, environment-variable names, database definitions, and model metrics synchronized with the actual implementation and test outputs.

---

## 🙏 Acknowledgement

The development of CYBERNEX involved learning, experimentation, implementation, and integration across frontend development, backend engineering, database management, and machine learning.

Sincere acknowledgement is given to:

- The open-source communities behind React, Vite, FastAPI, PostgreSQL, SQLAlchemy, Scikit-learn, and the other technologies used in this project.
- The maintainers and contributors who provide technical documentation, examples, and learning resources.
- The creators and maintainers of the datasets used during model experimentation and training, subject to their respective licenses and usage terms.
- The learning platforms, technical references, and development tools that supported implementation, debugging, and testing.

---

## 👩‍💻 Author

<div align="center">

### **Sonal Rai**

**CYBERNEX — AI-Powered Cyber Threat Detection Platform**

[![GitHub](https://img.shields.io/badge/GitHub-sonal807-181717?style=for-the-badge&logo=github)](https://github.com/sonal807)

[**View CYBERNEX Repository**](https://github.com/sonal807/CYBERNEX)

</div>

---

<div align="center">

# CYBERNEX

*Intelligent Detection. Stronger Digital Security.*

</div>