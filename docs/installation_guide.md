# CYBERNEX — Installation Guide

## 1. Introduction

This guide explains how to set up and run CYBERNEX in a local development environment.

CYBERNEX consists of a React-based frontend, a Python FastAPI backend, a PostgreSQL database, and integrated machine learning models for phishing URL and suspicious email detection.

This guide covers the required software, project setup, environment configuration, database preparation, and application startup.

## 2. Technology Requirements

The following technologies are required to work with the project:

| Technology | Purpose |
|---|---|
| Python | Backend development |
| FastAPI | Backend API framework |
| PostgreSQL | Database management |
| SQLAlchemy | Database ORM |
| Alembic | Database migrations |
| Node.js | Frontend development environment |
| npm | Frontend package management |
| React.js | Frontend application |
| Vite | Frontend development server |
| Scikit-learn | Machine learning functionality |
| Git | Version control |

A code editor such as Visual Studio Code is recommended.

## 3. Project Structure

The main project directory is organized into the following sections:

```text
CYBERNEX/
├── backend/
│   ├── app/
│   ├── alembic/
│   ├── trained_models/
│   ├── requirements.txt
│   └── README.md
├── dataset/
├── docs/
├── frontend/
├── notebooks/
└── README.md
```

The backend contains the API implementation and machine learning integration, while the frontend contains the React application.

## 4. Clone the Repository

Clone the CYBERNEX repository from GitHub:

```bash
git clone https://github.com/sonal807/CYBERNEX.git
```

Navigate to the project directory:

```bash
cd CYBERNEX
```

## 5. Backend Setup

### Step 1: Navigate to the Backend Directory

```bash
cd backend
```

### Step 2: Create a Python Virtual Environment

```bash
python -m venv venv
```

### Step 3: Activate the Virtual Environment

For Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

After activation, the terminal should display the virtual environment name.

### Step 4: Install Backend Dependencies

Install the required Python packages:

```bash
pip install -r requirements.txt
```

The backend dependencies include the libraries required for API development, database operations, authentication, email services, and machine learning.

## 6. Environment Configuration

CYBERNEX uses environment variables to configure application services and sensitive credentials.

The backend environment configuration should include the settings required by the actual application source code, such as:

- PostgreSQL database connection details.
- JWT authentication configuration.
- Email and SMTP service credentials.
- Google OAuth credentials and callback configuration.
- Other application-specific settings.

Create or configure the backend `.env` file using the variable names expected by the backend configuration.

**Important:** Do not upload actual passwords, API credentials, OAuth secrets, or other sensitive values to GitHub.

The frontend environment configuration should also be prepared according to the API configuration used by the frontend source code.

## 7. PostgreSQL Database Setup

CYBERNEX uses PostgreSQL as its relational database.

Before starting the backend:

1. Install and start PostgreSQL.
2. Create the database required by the application.
3. Configure the database connection in the backend environment file.
4. Ensure that the database server is accessible.

The database connection is managed through the backend database connection module.

```text
backend/app/database/connection.py
```

## 8. Database Migrations

CYBERNEX uses Alembic to manage database schema migrations.

From the backend directory, apply the available migrations:

```bash
alembic upgrade head
```

This applies the migration scripts and brings the database schema to the latest migration revision.

## 9. Start the Backend Server

From the backend directory, with the virtual environment activated, run:

```bash
uvicorn app.main:app --reload
```

The FastAPI development server will start locally.

Default local address:

```text
http://127.0.0.1:8000
```

### Verify Backend Availability

Open the following URLs in a browser:

| URL | Purpose |
|---|---|
| `http://127.0.0.1:8000/` | General application endpoint |
| `http://127.0.0.1:8000/health` | Backend health check |
| `http://127.0.0.1:8000/docs` | Swagger API documentation |
| `http://127.0.0.1:8000/redoc` | ReDoc API documentation |

## 10. Frontend Setup

Open a new terminal window.

### Step 1: Navigate to the Frontend Directory

From the project root:

```bash
cd frontend
```

### Step 2: Install Frontend Dependencies

```bash
npm install
```

This installs the dependencies specified in the frontend package configuration.

### Step 3: Configure the Backend API Connection

Ensure that the frontend API configuration points to the correct local backend address.

Use the environment variable names and configuration format expected by the existing frontend source code.

### Step 4: Start the Frontend Development Server

```bash
npm run dev
```

Vite starts the frontend development server and displays its local address in the terminal.

Open that address in a browser to access CYBERNEX.

## 11. Running the Complete Application

To run CYBERNEX locally, keep two terminal windows open.

**Terminal 1 — Backend**

```powershell
cd backend
.\venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
```

**Terminal 2 — Frontend**

```powershell
cd frontend
npm run dev
```

Ensure that PostgreSQL is running and that both frontend and backend environment configurations are correct.

## 12. Accessing the Application

After starting both servers:

- Open the frontend development URL shown by Vite.
- The frontend communicates with the FastAPI backend.
- The backend interacts with PostgreSQL and the integrated machine learning models.
- The API documentation can be accessed through the backend Swagger interface.

## 13. Common Setup Considerations

The following checks can help resolve common local setup issues:

| Issue | Recommended Check |
|---|---|
| Python dependency installation fails | Verify Python and pip installation and review `requirements.txt`. |
| Virtual environment activation fails | Check the virtual environment path and PowerShell execution settings. |
| Database connection fails | Verify PostgreSQL service status and database connection configuration. |
| Backend fails to start | Check environment configuration, installed dependencies, and terminal error messages. |
| Frontend dependencies fail | Check Node.js and npm installation. |
| Frontend cannot communicate with backend | Verify the configured backend API address and backend server status. |
| Authentication services fail | Verify the required authentication, SMTP, and OAuth configuration. |

## 14. Security Recommendations

- Keep environment files containing secrets private.
- Never commit database passwords or authentication secrets.
- Use strong authentication credentials.
- Keep dependencies updated.
- Restrict access to sensitive configuration files.
- Avoid exposing development credentials in public repositories.

## 15. Conclusion

This installation guide provides the basic steps required to configure and run CYBERNEX locally.

The application requires a working PostgreSQL database, a configured FastAPI backend, installed Python dependencies, and a React frontend environment.

Following these steps allows developers to run and explore the CYBERNEX application in a local development environment.

## 16. Related Documentation

- [System Architecture](architecture.md)
- [API Documentation](api_documentation.md)
- [Database Documentation](database_documentation.md)
- [Machine Learning Documentation](machine_learning.md)
- [Testing Guide](testing_guide.md)

## Maintainer

**Maintained by:** Sonal Rai

**Project:** CYBERNEX — AI-Powered Cyber Threat Detection

**GitHub Repository:** [sonal807/CYBERNEX](https://github.com/sonal807/CYBERNEX)

---

*CYBERNEX — AI-Powered Cyber Threat Detection*