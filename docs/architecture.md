# CYBERNEX — System Architecture

## 1. Introduction

CYBERNEX is an AI-powered cybersecurity platform developed to identify potential phishing URLs and suspicious emails using machine learning techniques.

The system follows a frontend-backend architecture in which the frontend provides the user interface, the backend handles application logic and API requests, the database manages application data, and machine learning models perform threat classification.

This document describes the major architectural components and their interactions.

## 2. High-Level System Architecture

CYBERNEX consists of the following major layers:

1. **Frontend Layer:** Provides the user interface and allows users to interact with the platform.
2. **Backend Layer:** Handles API requests, application logic, authentication, and communication with other system components.
3. **Database Layer:** Uses PostgreSQL to manage application data.
4. **Machine Learning Layer:** Uses trained machine learning models to classify submitted URLs and email content.

### Architecture Diagram

```mermaid
flowchart TB
    U[User]
    F[Frontend Layer<br/>React + Vite]
    B[Backend Layer<br/>Python + FastAPI]
    A[Application Logic]
    AUTH[Authentication]
    DB[(PostgreSQL Database)]
    ML[Machine Learning Layer]
    URL[URL Classification<br/>Random Forest]
    EMAIL[Email Classification<br/>TF-IDF + Logistic Regression]

    U --> F
    F --> B
    B --> A
    A --> AUTH
    A --> DB
    A --> ML
    ML --> URL
    ML --> EMAIL
    URL --> A
    EMAIL --> A
    A --> B
    B --> F
    F --> U
```

## 3. Frontend Architecture

The frontend of CYBERNEX is developed using **React.js and Vite**.

It provides the interface through which users access the platform's features and interact with the backend.

The frontend includes the following application sections:

- **Landing Page:** Introduces the CYBERNEX platform and its purpose.
- **Authentication:** Provides user authentication interfaces.
- **Dashboard:** Presents an overview of the application's security analysis information.
- **URL Scanner:** Provides the interface for submitting URLs for analysis.
- **Email Analyzer:** Provides the interface for analyzing email content.
- **Scan History:** Displays available scan history information.
- **Model Insights:** Presents machine learning model-related information.
- **Reports:** Provides analytical reports.
- **Settings:** Provides application preferences and personalization options.

The frontend communicates with the backend through API requests.

## 4. Backend Architecture

The backend is developed using **Python and FastAPI**.

It acts as the central application layer and is responsible for processing frontend requests, executing application logic, handling authentication, interacting with the database, and integrating the machine learning models.

The backend uses the following technologies:

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| FastAPI | Backend API framework |
| SQLAlchemy | Database ORM |
| Alembic | Database migration management |
| PostgreSQL | Relational database |
| JWT | Token-based authentication |
| Scikit-learn | Machine learning implementation |

The backend also includes authentication-related functionality such as email verification, Google OAuth, and SMTP email services.

## 5. Database Architecture

CYBERNEX uses **PostgreSQL** as its relational database.

The backend uses SQLAlchemy for database operations and Alembic for managing database migrations.

The database layer supports the application's data-management requirements, including information associated with application functionality and user authentication.

The detailed database structure, tables, fields, and relationships are documented separately in [Database Documentation](database_documentation.md).

## 6. Machine Learning Architecture

The machine learning layer is responsible for analyzing submitted URLs and email content.

CYBERNEX uses two classification approaches:

### 6.1 URL Classification

- Algorithm: Random Forest
- Dataset: `PhiUSIIL_Phishing_URL_Dataset.csv`
- Trained model: `url_model.joblib`

The trained URL classification model is integrated into the backend for URL analysis.

### 6.2 Email Classification

- Algorithm: Logistic Regression
- Feature extraction: TF-IDF
- Trained model: `email_model.joblib`
- Feature transformation model: `email_vectorizer.joblib`

The email classification model uses TF-IDF feature extraction to transform email text into numerical features before classification.

The detailed dataset information, preprocessing, model training, and evaluation are covered in [Machine Learning Documentation](machine_learning.md).

## 7. System Data Flow

The high-level system workflow is described below.

### 7.1 User Interaction

1. The user accesses the CYBERNEX frontend.
2. The user interacts with the available application features.
3. The frontend sends the required requests to the backend API.

### 7.2 Authentication and Application Processing

1. The backend receives the frontend request.
2. Authentication-related requests are handled by the backend authentication functionality.
3. Application data operations are handled through the database layer where required.

### 7.3 URL Analysis

1. The user submits a URL through the URL Scanner interface.
2. The frontend sends the request to the backend.
3. The backend uses the integrated URL classification model.
4. The classification result is returned to the frontend for presentation.

### 7.4 Email Analysis

1. The user submits email content through the Email Analyzer interface.
2. The frontend sends the request to the backend.
3. The backend uses the TF-IDF vectorizer to transform the email text.
4. The trained Logistic Regression model performs classification.
5. The classification result is returned to the frontend.

## 8. Component Interaction

The major components interact as follows:

| Component | Interaction |
|---|---|
| User | Interacts with the frontend application. |
| Frontend | Sends requests to the backend and displays responses. |
| Backend | Processes requests and coordinates application operations. |
| Database | Stores and provides application data through backend operations. |
| URL Model | Performs URL classification. |
| Email Model | Performs email classification using TF-IDF features. |

## 9. Architecture Summary

The CYBERNEX architecture separates the user interface, application processing, database management, and machine learning functionality into distinct layers.

This structure helps organize the application and allows its major components to work together as a cybersecurity analysis platform.

For additional technical details, refer to:

- [API Documentation](api_documentation.md)
- [Database Documentation](database_documentation.md)
- [Machine Learning Documentation](machine_learning.md)
- [Installation Guide](installation_guide.md)

## Maintainer

**Maintained by:** Sonal Rai

**Project:** CYBERNEX — AI-Powered Cyber Threat Detection

**GitHub Repository:** [sonal807/CYBERNEX](https://github.com/sonal807/CYBERNEX)

---

*CYBERNEX — AI-Powered Cyber Threat Detection*