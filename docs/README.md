# CYBERNEX — Technical Documentation

This directory contains the technical documentation for **CYBERNEX**, an AI-powered cybersecurity project focused on detecting phishing URLs and suspicious emails using machine learning.

The documentation describes the project's architecture, API structure, database organization, machine learning implementation, installation process, testing approach, and future scope.

## Documentation Contents

| No. | Document | Description |
|---|---|---|
| 1 | [System Architecture](architecture.md) | Explains the overall system architecture, major components, and their interactions. |
| 2 | [API Documentation](api_documentation.md) | Documents the backend API endpoints, request formats, response structures, and authentication. |
| 3 | [Database Documentation](database_documentation.md) | Describes the database structure, tables, fields, and relationships. |
| 4 | [Machine Learning Documentation](machine_learning.md) | Covers datasets, preprocessing, feature extraction, model training, and evaluation. |
| 5 | [Installation Guide](installation_guide.md) | Provides instructions for setting up and running the project locally. |
| 6 | [Testing Guide](testing_guide.md) | Describes the testing process, test cases, and verification procedures. |
| 7 | [Future Scope](future_scope.md) | Describes possible improvements and features that may be considered in future development. |

## Project Overview

CYBERNEX is designed to analyze two types of potential cybersecurity threats:

- **Phishing URL Detection:** Analyzes submitted URLs and predicts whether they are legitimate or phishing.
- **Suspicious Email Detection:** Analyzes email content to identify potentially suspicious or phishing-related messages.

The project combines a React-based frontend, a FastAPI backend, a PostgreSQL database, and machine learning models to provide these analysis capabilities.

## Technology Stack

The project uses the following technologies:

- **Frontend:** React.js and Vite
- **Backend:** Python and FastAPI
- **Database:** PostgreSQL
- **ORM and Migrations:** SQLAlchemy and Alembic
- **Machine Learning:** Scikit-learn
- **Email Classification:** TF-IDF and Logistic Regression
- **URL Classification:** Random Forest

## Documentation Guidelines

- All technical information should reflect the actual project implementation.
- API endpoints, database structures, and configurations should match the existing source code.
- Implemented functionality and proposed future enhancements should be clearly distinguished.
- Installation and testing instructions should be consistent with the actual project environment.

## Project Repository

---

**Maintained by:** Sonal Rai

**Project:** CYBERNEX — AI-Powered Cyber Threat Detection

**GitHub Repository:** [sonal807/CYBERNEX](https://github.com/sonal807/CYBERNEX)

---

*CYBERNEX — AI-Powered Cyber Threat Detection*