# 🛡️ CYBERNEX – Frontend

### AI-Powered Cyber Threat Detection Platform

A modern, responsive cybersecurity web application designed to analyze potentially malicious URLs and suspicious email content through machine learning-powered backend services.


<p align="center">
  <img src="https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&amp;logo=react&amp;logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8.4.5-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/React_Router-7.18.8-CA4245?style=for-the-badge&amp;logo=reactrouter&amp;logoColor=white" alt="React Router" />
  <img src="https://img.shields.io/badge/Axios-1.23.0-5A29E4?style=for-the-badge&amp;logo=axios&amp;logoColor=white" alt="Axios" />
  <img src="https://img.shields.io/badge/Recharts-3.11.3-22B5BF?style=for-the-badge&amp;logo=recharts&amp;logoColor=white" alt="Recharts" />
</p>


---

## 📑 Table of Contents

1. [Introduction](#-introduction)
2. [Project Objectives](#-project-objectives)
3. [Key Features](#-key-features)
4. [Technology Stack](#-technology-stack)
5. [Technology Selection and Comparison](#-technology-selection-and-comparison)
6. [Frontend Architecture](#-frontend-architecture)
7. [Project Structure](#-project-structure)
8. [Application Modules](#-application-modules)
9. [Routing and Navigation](#-routing-and-navigation)
10. [Authentication and Session Management](#-authentication-and-session-management)
11. [API Integration](#-api-integration)
12. [State Management and User Preferences](#-state-management-and-user-preferences)
13. [UI/UX and Design System](#-uiux-and-design-system)
14. [Installation and Setup](#-installation-and-setup)
15. [Environment Configuration](#-environment-configuration)
16. [Available Commands](#-available-commands)
17. [Validation and Error Handling](#-validation-and-error-handling)
18. [Security Considerations](#-security-considerations)
19. [Current Scope and Limitations](#-current-scope-and-limitations)
20. [Future Enhancements](#-future-enhancements)
21. [Author](#-author)

---

## 🔍 Introduction

The CYBERNEX frontend is the presentation and interaction layer of the CYBERNEX cybersecurity platform. It provides a centralized web interface through which users can interact with the platform's URL threat detection and suspicious email analysis functionality.

The application is developed using **React, JavaScript, Vite, and CSS3**. It communicates with the FastAPI backend through REST APIs using Axios.

The frontend is designed to make cybersecurity analysis easier to access and understand. Instead of interacting directly with backend endpoints, users can submit URLs or email content through dedicated forms and view the resulting predictions, risk levels, confidence scores, and scan information through an organized dashboard.

In addition to threat analysis, the application includes authentication, email verification, password recovery, scan history, model performance information, report generation, and user preferences.

### Core Application Capabilities

- URL threat scanning.
- Suspicious email analysis.
- User authentication and account management.
- Dashboard statistics and recent scan activity.
- Scan history with filtering and pagination.
- Machine learning model performance information.
- PDF report generation and downloading.
- Customizable dashboard preferences.

The frontend and backend have separate responsibilities:

| Frontend | Backend |
|---|---|
| User interface and navigation | Business logic and API processing |
| Input collection and basic validation | Server-side input validation |
| Display of detection results | Machine learning predictions |
| Dashboard visualization | Analytics and statistics |
| Authentication interface | Authentication and authorization |
| Report download interaction | PDF report generation |
| Local interface preferences | Database and persistent application data |

---

## 🎯 Project Objectives

The main objectives of the CYBERNEX frontend are:

1. **Simplified Threat Analysis:** Provide dedicated interfaces for submitting URLs and suspicious email content.

2. **Clear Detection Results:** Present prediction labels, risk levels, confidence scores, and scan identifiers in an understandable format.

3. **Centralized Dashboard:** Display scan statistics and recent activity in one location.

4. **Historical Tracking:** Allow authenticated users to browse previous scan records and inspect individual scan details.

5. **Model Transparency:** Display machine learning performance metrics returned by the backend.

6. **Report Accessibility:** Provide access to scan summaries and downloadable PDF reports.

7. **Account Management:** Support registration, login, email verification, Google OAuth initiation, and password recovery.

8. **Consistent User Experience:** Maintain a unified cybersecurity-themed interface across application pages.

---

## ✨ Key Features

### 1. 🔐 Authentication and Account Management

CYBERNEX provides an authentication interface for user registration, login, verification, and account recovery.

**Registration**

- Collects the user's full name, email address, password, and password confirmation.
- Checks that the password and confirmation match.
- Enforces a minimum password length of eight characters in the frontend.
- Sends the required registration information to the backend.
- Redirects the user to the email verification page after successful registration.

**Login**

- Supports email and password authentication.
- Includes password visibility controls.
- Provides a forgot-password navigation link.
- Supports Google OAuth login initiation.
- Redirects authenticated users to the originally requested protected page when available; otherwise, the dashboard is used.

**Email Verification**

- Reads the verification token from the URL query parameter.
- Calls the backend verification endpoint.
- Displays verification progress, success, or error information.
- Provides an option to resend the verification email.

**Password Recovery**

- Provides a forgot-password form that accepts the user's email address.
- Provides a reset-password page that accepts a token from the URL.
- Checks password length and password confirmation before submission.
- Redirects to the login page after a successful reset.

**Session Management**

- Maintains authentication state through React Context.
- Retrieves the current user profile when an access token is available.
- Attaches Bearer tokens to API requests.
- Attempts token refresh after eligible unauthorized responses.
- Clears the local session and notifies the authentication context when refresh fails.

### 2. 🌐 URL Threat Scanner

The URL Scanner provides a dedicated interface for submitting URLs for backend threat analysis.

**Input Handling**

- Accepts a URL through the scanner form.
- Removes unnecessary leading and trailing whitespace.
- Validates the URL using JavaScript's URL parser.
- Accepts HTTP and HTTPS protocols.
- Displays validation feedback before submitting an invalid URL.

**Backend Communication**

The scanner sends a POST request to:

`/api/url/scan`

The submitted URL is sent in the request body.

**Result Presentation**

The interface displays the available response information:

- Prediction.
- Risk level.
- Confidence score.
- Scan ID.
- Submitted URL.
- Optional result details.

**User Experience**

- Loading state during analysis.
- Error messages when the request fails.
- Result presentation after successful analysis.
- Reset functionality to start another scan.
- Reusable status badges and information cards.

The frontend presents the backend's detection result; it does not independently perform URL classification.

### 3. 📧 Email Security Analyzer

The Email Analyzer provides an interface for submitting email content for suspicious email analysis.

**Input Fields**

- Email subject (optional).
- Email body (required).

**Validation**

- Checks that email body content is provided.
- Prevents submission when the required body is empty.
- Trims unnecessary whitespace before sending the request.

**API Communication**

The email analysis request is sent to:

`/api/email/scan`

The request contains the subject and body fields.

**Result Presentation**

The result interface can display:

- Prediction.
- Risk level.
- Confidence score.
- Scan ID.
- Submitted subject.
- Optional analysis details.

**Additional Interface States**

- Loading indicator.
- API error feedback.
- Reset functionality.
- Result status badges.
- Informational cards explaining legitimate and phishing classifications.

### 4. 📊 Interactive Dashboard

The Dashboard is the central workspace for authenticated users.

It retrieves information from the backend and presents it through statistic cards, charts, and recent scan records.

**Dashboard Statistics**

The dashboard displays:

| Statistic | Description |
|---|---|
| Total Scans | Total number of recorded scans |
| Phishing Scans | Number of phishing detections |
| Suspicious Scans | Number of suspicious detections |
| Legitimate Scans | Number of legitimate detections |
| High-Risk Scans | Number of scans categorized as high risk |

**Recent Scan Activity**

The dashboard displays recent scan records with information such as:

- Scan type.
- Submitted input.
- Prediction.
- Risk level.
- Confidence.
- Scan date.

The recent scan request retrieves up to eight records.

**Confidence Visualization**

Recharts is used to display a confidence trend visualization based on recent scan records.

The chart presents scan confidence values on a percentage scale and uses scan dates as the horizontal-axis labels.

**Quick Actions**

The dashboard provides navigation to:

- URL Scanner.
- Email Analyzer.
- Scan History.

**Dashboard Interaction**

- Initial data loading.
- Manual refresh.
- Error display and retry functionality.
- Empty-state presentation.
- Preference-aware theme and chart configuration.

### 5. 🗂️ Scan History

The Scan History module provides access to previously submitted URL and email scans.

It retrieves historical scan records from the backend and presents them in a structured table.

**Filtering**

Users can filter records using:

| Filter | Available Options |
|---|---|
| Scan Type | All, URL, Email |
| Prediction | Phishing, Suspicious, Legitimate |

**Search**

The search feature supports searching by input data and prediction.

Search is performed locally on the currently loaded page; it is not a backend-wide search operation.

**Pagination**

- Displays up to ten records per page.
- Uses backend pagination parameters.
- Requests records using `skip` and `limit`.
- Supports navigation between available pages.

**Scan Details**

Selecting a scan allows the user to open a details modal.

The modal retrieves the individual record using its scan ID and displays available information, including:

- Scan type.
- Prediction.
- Risk level.
- Confidence score.
- Input data.
- Optional result details.
- Scan date.

**Additional Functionality**

- Refresh scan history.
- Loading and error states.
- Empty-state presentation.
- Clear filters.
- Preference-based default scan filter.
- Responsive details modal.

### 6. 🧠 Machine Learning Model Insights

The Model Insights page displays performance information supplied by the backend.

The frontend retrieves model information from:

`GET /api/insights/models`

**Displayed Information**

| Metric | Description |
|---|---|
| Model Name | Name of the model |
| Model Type | Type of detection model |
| Accuracy | Overall prediction correctness |
| Precision | Correctness of positive predictions |
| Recall | Coverage of actual positive cases |
| F1-Score | Harmonic mean of precision and recall |
| Dataset Name | Associated dataset, when available |

**Summary Information**

- Available model count.
- Unique detection type count.
- Individual model information.
- Performance metrics.

The frontend formats the metric values for percentage-based display. The actual metrics are provided by the backend rather than calculated or trained by the frontend.

### 7. 📄 Security Reports

The Reports module provides access to scan summary information and PDF report downloads.

**Report Summary**

The frontend retrieves summary information through:

`GET /api/reports/summary`

The report interface displays available statistics:

- Total scans.
- Phishing scans.
- Suspicious scans.
- Legitimate scans.
- High-risk scans.

**PDF Download**

The frontend requests a PDF report through:

`GET /api/reports/pdf`

The download workflow includes:

1. Requesting the report as a binary Blob response.
2. Checking that the response is a valid, non-empty Blob.
3. Creating a temporary browser object URL.
4. Triggering a browser download.
5. Using a date-based filename.
6. Revoking the temporary object URL after the download operation.

Example filename:

`CYBERNEX-Report-YYYY-MM-DD.pdf`

The PDF generation itself is performed by the backend.

### 8. ⚙️ User Settings

The Settings page provides profile information and dashboard customization options.

**Profile Information**

The page retrieves user information through the authentication profile endpoint.

It displays available information such as:

- User name.
- Email address.
- Account creation date.

**Account and Security Information**

The interface displays available account status fields, including:

- Account active status.
- Email verification status.
- Authentication status indicator.

**Application Preferences**

Users can customize:

| Setting | Options |
|---|---|
| Theme | Dark / Light |
| Sidebar | Expanded / Collapsed |
| Density | Comfortable / Compact |
| Chart Animations | Enabled / Disabled |
| Default Scan Filter | All / URL / Email |
| Time Format | 12-hour / 24-hour |

Preferences are stored locally using a user-specific `localStorage` key and shared with relevant components through a custom browser event.

### 9. 🏠 Landing Page

The public landing page introduces CYBERNEX and its primary capabilities.

**Navigation**

- Home.
- About.
- Features.
- How It Works.
- Login.
- Get Started.

**Hero Section**

Introduces the platform through a cybersecurity-themed visual, descriptive text, and account-related calls to action.

**About Section**

Explains the purpose of CYBERNEX and the security problems the platform aims to address.

**Features Section**

Highlights the main platform capabilities:

- URL Threat Detection.
- Email Security Analysis.
- AI-Powered Detection.
- Security Insights and Reports.

**How It Works**

Presents a four-step explanatory workflow for understanding the platform.

**Why CYBERNEX**

Communicates the platform's intended benefits and user value.

**Call to Action**

Provides navigation towards account creation.

**Footer**

Contains platform navigation, legal links, and informational content.

The security indicators shown in the landing page's promotional visual are presentation elements and should not be interpreted as live monitoring results.

### 10. 📜 Legal and Information Pages

CYBERNEX provides separate public pages for legal information.

**Terms and Conditions**

The Terms page contains sections covering:

1. Purpose.
2. Accuracy.
3. Responsible use.
4. Accounts and access.
5. Availability and changes.
6. Limitation of reliance.
7. Changes to terms.

**Privacy Policy**

The Privacy page covers:

1. Account information.
2. Submitted scan information.
3. Information usage.
4. Information protection.
5. Storage and retention.
6. Third-party services.
7. User responsibility.
8. Policy updates.

These pages use a shared legal-page stylesheet and provide navigation back to the main application.

---

## 🛠 Technology Stack

The frontend uses the following technologies and libraries.

### Core Dependencies

| Technology | Version | Purpose |
|---|---:|---|
| React | 19.3.1 | Component-based UI development |
| React DOM | 19.3.1 | Rendering React components |
| Vite | 8.4.5 | Development server and build tooling |
| JavaScript | ES Modules | Main programming language |
| React Router DOM | 7.18.8 | Routing and navigation |
| Axios | 1.23.0 | Backend API communication |
| Recharts | 3.11.3 | Data visualization |
| Lucide React | 1.96.0 | Interface icons |
| CSS3 | — | Styling and responsive layouts |

### Development Dependencies

| Package | Version | Purpose |
|---|---:|---|
| @vitejs/plugin-react | 6.3.1 | React support in Vite |
| @eslint/js | 10.0.1 | JavaScript linting rules |
| eslint | 10.17.0 | Code quality checks |
| eslint-plugin-react-hooks | 7.1.1 | React Hooks linting |
| eslint-plugin-react-refresh | 0.5.8 | React Refresh linting |
| globals | 17.15.0 | Browser environment globals |
| @types/react | 19.3.4 | React type definitions |
| @types/react-dom | 19.3.0 | React DOM type definitions |

**Note:** The application is written in JavaScript and JSX. The presence of React type-definition development packages does not mean TypeScript is used in the application.

### Supporting Technologies

- HTML5 for the application entry document.
- CSS3 for layouts, themes, transitions, and responsive styling.
- Browser Local Storage for access-token and preference storage.
- Fetch-independent HTTP communication through Axios.
- Mermaid-compatible diagrams for technical documentation.

---

## ⚖️ Technology Selection and Comparison

The selected technologies were chosen to support a modular React application with centralized API communication and interactive dashboard functionality.

| Selected Technology | Why It Was Selected | Alternative Technologies |
|---|---|---|
| React | Reusable components and state-driven interfaces | Angular, Vue |
| Vite | Fast development workflow and production builds | Webpack, Create React App |
| React Router | Organized client-side routing and protected navigation | Custom routing |
| Axios | Centralized HTTP configuration and interceptors | Fetch API |
| Recharts | React-compatible chart components | Chart.js |
| Lucide React | Consistent icon components | Font Awesome |
| CSS3 | Custom design control and styling flexibility | Bootstrap, Tailwind CSS |
| ESLint | Consistent code quality and linting | Manual code review |

The alternatives are valid solutions as well. The selected stack provides a suitable balance of flexibility, development simplicity, and integration with the CYBERNEX backend.

---

## 🏗️ Frontend Architecture

CYBERNEX follows a modular, component-based architecture.

The frontend separates routing, authentication state, page layouts, application pages, API services, reusable components, and formatting utilities.

### 1. High-Level Architecture

```mermaid
flowchart TD
    A["User / Browser"] --> B["React Application"]
    B --> C["React Router"]

    C --> D["Public Pages"]
    C --> E["Authentication Pages"]
    C --> F["Protected Dashboard Pages"]

    E --> G["Authentication Context"]
    F --> G

    F --> H["Reusable UI Components"]
    F --> I["Dashboard Visualizations"]

    G --> J["Authentication Services"]
    F --> K["Feature Services"]

    J --> L["Central Axios Client"]
    K --> L

    L --> M["FastAPI Backend"]
    M --> N["Machine Learning Services"]
    M --> O["PostgreSQL Database"]
```

### 2. Application Entry Flow

The application starts from `main.jsx`, where React mounts the application into the root HTML element.

```mermaid
flowchart TD
    A["index.html"] --> B["main.jsx"]
    B --> C["React StrictMode"]
    C --> D["App.jsx"]
    D --> E["BrowserRouter"]
    E --> F["AuthProvider"]
    F --> G["AppRoutes"]
    G --> H{"Route Category"}
    H --> I["Public Routes"]
    H --> J["Guest Routes"]
    H --> K["Protected Routes"]
    K --> L{"Authenticated?"}
    L -->|Yes| M["DashboardLayout"]
    L -->|No| N["Redirect to Login"]
```

### 3. Responsibilities of Architectural Layers

| Layer | Main Responsibility |
|---|---|
| `main.jsx` | React application initialization |
| `App.jsx` | Root component and application providers |
| `routes/` | Application route definitions and guards |
| `pages/` | Individual page interfaces |
| `layouts/` | Shared application layouts |
| `components/` | Reusable UI components |
| `context/` | Shared authentication state |
| `hooks/` | Reusable React hooks |
| `services/` | Backend API communication |
| `utils/` | Data formatting utilities |
| CSS files | Global and page-specific presentation |

### 4. API Communication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant P as React Page
    participant S as API Service
    participant A as Axios Client
    participant B as FastAPI Backend

    U->>P: Submit Form
    P->>S: Call Service Function
    S->>A: Send API Request
    A->>A: Attach Available Access Token
    A->>B: HTTP Request
    B-->>A: API Response
    A-->>S: Return Response
    S-->>P: Return Data
    P-->>U: Display Result
```

---

## 📁 Project Structure

The following structure documents the reviewed frontend source files and the principal configuration files.

```text
frontend/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   │
│   ├── components/
│   │   └── common/
│   │       └── UI.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── hooks/
│   │   └── useAuth.js
│   │
│   ├── layouts/
│   │   ├── AuthLayout.jsx
│   │   └── DashboardLayout.jsx
│   │
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ResetPassword.jsx
│   │   │   └── VerifyEmail.jsx
│   │   │
│   │   ├── Dashboard.jsx
│   │   ├── EmailAnalyzer.jsx
│   │   ├── LandingPage.jsx
│   │   ├── LandingPage.css
│   │   ├── LegalPage.css
│   │   ├── ModelInsights.jsx
│   │   ├── PrivacyPage.jsx
│   │   ├── Reports.jsx
│   │   ├── ScanHistory.jsx
│   │   ├── Settings.jsx
│   │   ├── TermsPage.jsx
│   │   └── URLScanner.jsx
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── dashboardService.js
│   │   ├── modelService.js
│   │   ├── reportService.js
│   │   └── scanService.js
│   │
│   ├── utils/
│   │   └── formatters.js
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

### Important Directory Notes

- `public/` contains static public assets. The HTML entry document references `/favicon.svg`; confirm the actual filename in this directory before changing the asset.
- `src/assets/` contains image and SVG files. Their presence does not establish that they are imported by the current application.
- `.env` files are local configuration files and should not be committed with secrets.
- `dist/` is the production build output generated by Vite and is excluded from ESLint.

---

## 🖥️ Application Pages and Routing

The application uses React Router DOM for client-side navigation.

### Public Routes

| Route | Page | Purpose |
|---|---|---|
| `/` | LandingPage | Public introduction |
| `/terms` | TermsPage | Terms and Conditions |
| `/privacy` | PrivacyPage | Privacy Policy |

### Guest-Only Routes

These routes are intended for users who are not currently authenticated.

| Route | Page | Purpose |
|---|---|---|
| `/login` | Login | User login |
| `/register` | Register | Account registration |
| `/verify-email` | VerifyEmail | Email verification |
| `/forgot-password` | ForgotPassword | Password recovery |
| `/reset-password` | ResetPassword | Password reset |

Authenticated users accessing guest-only pages are redirected to the dashboard.

### Protected Routes

| Route | Page | Purpose |
|---|---|---|
| `/dashboard` | Dashboard | Dashboard overview |
| `/url-scanner` | URLScanner | URL analysis |
| `/email-analyzer` | EmailAnalyzer | Email analysis |
| `/scan-history` | ScanHistory | Historical scan records |
| `/model-insights` | ModelInsights | Model metrics |
| `/reports` | Reports | Scan reports |
| `/settings` | Settings | User settings |

### Route Guard Behaviour

`AppRoutes.jsx` defines the route configuration and uses two route guard components.

**GuestRoute**

- Checks the authentication loading state.
- Allows unauthenticated users to access guest pages.
- Redirects authenticated users to `/dashboard`.

**ProtectedRoute**

- Checks whether authentication is still loading.
- Allows authenticated users to access protected pages.
- Redirects unauthenticated users to `/login`.
- Preserves the requested pathname so the user can return to it after login.

The frontend route guards provide navigation control. Backend authorization remains responsible for protecting sensitive operations and data.

---

## 🔐 Authentication and Session Management

Authentication state is managed through React Context.

### Authentication Components

| File | Responsibility |
|---|---|
| `AuthContext.jsx` | Shared authentication state and actions |
| `useAuth.js` | Access to authentication context |
| `authService.js` | Authentication API operations |
| `api.js` | Shared HTTP client and token interceptors |
| `AuthLayout.jsx` | Shared authentication page layout |

### Authentication Lifecycle

```mermaid
flowchart TD
    A["Application Starts"] --> B["AuthProvider"]
    B --> C{"Access Token in localStorage?"}

    C -->|No| D["User Not Authenticated"]
    C -->|Yes| E["Call User Profile Endpoint"]

    E --> F{"Profile Request Successful?"}
    F -->|Yes| G["Set Authenticated User"]
    F -->|No| D

    D --> H["Login / Registration"]
    H --> I["Backend Authentication"]
    I --> J["Access Token Returned"]
    J --> K["Store Access Token"]
    K --> G

    G --> L["Access Protected Pages"]
    L --> M["API Requests"]

    M --> N{"Unauthorized Response?"}
    N -->|No| O["Process Response"]
    N -->|Yes| P["Attempt Token Refresh"]

    P --> Q{"Refresh Successful?"}
    Q -->|Yes| R["Retry Original Request"]
    Q -->|No| S["Clear Session and Notify Context"]
```

### Axios Request Interceptor

The shared API client reads the access token from browser storage.

Example:

```javascript
const token = localStorage.getItem('cybernex_access_token');

if (token) {
  config.headers.Authorization = `Bearer ${token}`;
}
```

### Axios Response Interceptor

The response interceptor:

1. Checks whether the failed request returned HTTP 401.
2. Avoids retrying a request more than once.
3. Excludes selected authentication endpoints from the automatic refresh process.
4. Attempts to call the refresh endpoint.
5. Stores a newly returned access token when available.
6. Retries the original request with the new token.
7. Clears the stored token and dispatches the session-expired event if refresh fails.

A shared refresh promise is used to coordinate concurrent refresh attempts.

### Authentication Storage

The access token is stored under:

```text
cybernex_access_token
```

The refresh process uses the backend's refresh endpoint and cookie-based request credentials configured by the Axios client.

**Security note:** The current implementation stores the access token in `localStorage`. This approach has security trade-offs and requires careful protection against cross-site scripting vulnerabilities.

---

## 🔌 API Integration

The frontend communicates with the backend using a centralized Axios instance.

### Central API Client

File:

`src/services/api.js`

The client defines:

- Backend base URL.
- JSON content type.
- Credential inclusion.
- Request interceptor.
- Response interceptor.
- Token refresh handling.
- Shared error-message formatting.

### Base URL Configuration

The API client uses:

```javascript
baseURL: import.meta.env.VITE_API_BASE_URL ||
  'http://127.0.0.1:8000'
```

This allows the backend address to be configured without modifying application source code.

### Complete Frontend API Mapping

The following table documents the service methods and backend endpoints used by the frontend.

| Module | Method | Endpoint | Purpose |
|---|---|---|---|
| Authentication | POST | `/api/auth/register` | Register a new user |
| Authentication | POST | `/api/auth/login` | Authenticate a user |
| Authentication | POST | `/api/auth/logout` | Log out |
| Authentication | POST | `/api/auth/refresh` | Refresh access token |
| Authentication | GET | `/api/auth/me` | Retrieve current user |
| Authentication | POST | `/api/auth/verify-email` | Verify email |
| Authentication | POST | `/api/auth/resend-verification` | Resend verification |
| Authentication | POST | `/api/auth/forgot-password` | Request password recovery |
| Authentication | POST | `/api/auth/reset-password` | Reset password |
| Authentication | GET | `/api/auth/google/status` | Retrieve Google OAuth status |
| Authentication | GET | `/api/auth/google/login` | Start Google OAuth browser flow |
| Authentication | GET | `/api/auth/google/callback` | Backend OAuth callback flow |
| URL Scanner | POST | `/api/url/scan` | Analyze a URL |
| Email Analyzer | POST | `/api/email/scan` | Analyze email content |
| Scan History | GET | `/api/history` | Retrieve scan history |
| Scan History | GET | `/api/history/{scan_id}` | Retrieve individual scan |
| Dashboard | GET | `/api/dashboard/stats` | Retrieve dashboard statistics |
| Dashboard | GET | `/api/dashboard/recent-scans` | Retrieve recent scans |
| Model Insights | GET | `/api/insights/models` | Retrieve model information |
| Reports | GET | `/api/reports/summary` | Retrieve report summary |
| Reports | GET | `/api/reports/pdf` | Download PDF report |

The Google OAuth callback is part of the backend authentication flow; it is not called as a normal frontend Axios service request.

### Service Layer Organization

**1. `authService.js`**

Provides functions for:

- Login.
- Registration.
- Email verification.
- Verification resend.
- User profile retrieval.
- Google OAuth status.
- Google OAuth login initiation.
- Logout.
- Forgot password.
- Reset password.

**2. `scanService.js`**

Provides:

- `scanUrl(url)`
- `scanEmail(subject, body)`
- `getHistory(params)`
- `getScanById(scanId)`

**3. `dashboardService.js`**

Provides:

- `getStats()`
- `getRecentScans(limit)`

**4. `modelService.js`**

Provides:

- `getModelInsights()`

**5. `reportService.js`**

Provides:

- `getSummary()`
- `downloadPdf()`

### Example: URL Scan Service

```javascript
import api from './api';

export const scanUrl = (url) => {
  return api.post('/api/url/scan', { url });
};
```

### Example: Email Scan Service

```javascript
import api from './api';

export const scanEmail = (subject, body) => {
  return api.post('/api/email/scan', {
    subject,
    body,
  });
};
```

### Example: Dashboard Data Retrieval

```javascript
const [statsResponse, scansResponse] = await Promise.all([
  dashboardService.getStats(),
  dashboardService.getRecentScans(8),
]);
```

This allows the dashboard to request its statistics and recent scan records together.

---

## ⚙️ State Management and User Preferences

CYBERNEX uses React's built-in state management capabilities.

### Authentication State

React Context is used for authentication information shared across the application.

The authentication context exposes:

- `user`
- `loading`
- `isAuthenticated`
- `login`
- `register`
- `logout`
- `refreshUser`

The `useAuth` hook provides convenient access to these values and functions.

### Component-Level State

Individual pages use React state for their own interface behaviour, including:

- Form input values.
- Loading indicators.
- API error messages.
- Result information.
- Filter selections.
- Pagination.
- Modal visibility.
- Mobile navigation state.

### Local Preference Storage

User preferences are stored in browser `localStorage` using a user-specific key:

```javascript
cybernex_preferences_${userId}
```

### Preference Options

| Preference | Values |
|---|---|
| Theme | Dark / Light |
| Sidebar | Expanded / Collapsed |
| Density | Comfortable / Compact |
| Chart Animations | On / Off |
| Default Scan Filter | All / URL / Email |
| Time Format | 12-hour / 24-hour |

### Preference Update Flow

```mermaid
flowchart TD
    A["User Opens Settings"] --> B["Load User Preferences"]
    B --> C["Read localStorage"]
    C --> D["Display Current Settings"]

    D --> E["User Changes Preference"]
    E --> F["Update React State"]
    F --> G["Save Updated Preferences"]
    G --> H["Dispatch Preferences Event"]
    H --> I["Dashboard Layout and Relevant Pages"]
    I --> J["Apply Updated Preferences"]
```

The application uses the following custom event:

```javascript
cybernex:preferences-updated
```

The event allows relevant components to respond to preference changes.

These preferences are local browser settings, not backend-synchronized account preferences.

---

## 🎨 UI/UX and Design System

CYBERNEX uses a premium dark cybersecurity visual theme.

The design emphasizes:

- Clear information hierarchy.
- Consistent navigation.
- Readable scan results.
- Distinct threat status indicators.
- Reusable interface components.
- Responsive page layouts.
- Consistent styling across the application.

### 1. Color Palette

| Design Element | Color | Hex Code |
|---|---|---|
| Main Background | Dark Navy | `#091426` |
| Sidebar Background | Deep Navy | `#0D1B2E` |
| Card Background | Blue Navy | `#12243A` |
| Primary Blue | Blue | `#2563EB` |
| Cyan Accent | Cyan | `#38BDF8` |
| Success | Green | `#22C55E` |
| Danger | Red | `#EF4444` |
| Warning | Amber | `#F59E0B` |
| Primary Text | Light Slate | `#F1F5F9` |
| Secondary Text | Slate | `#94A3B8` |

### 2. Typography

The global stylesheet imports the Inter font family with multiple font weights.

Typography uses:

- Strong headings.
- Readable paragraph spacing.
- Consistent font weights.
- Clear text contrast.
- Responsive font sizing.

### 3. Global Styling

`src/index.css` defines:

- Global CSS variables.
- Box-sizing rules.
- Base page and body styling.
- Form element defaults.
- Button styling.
- Heading and link defaults.
- Image and SVG defaults.
- Focus-visible styling.
- Custom scrollbar styling.
- Reduced-motion support.

### 4. Component and Layout Styling

`src/App.css` contains the principal dashboard and application component styles.

It includes styling for:

- Authentication layout.
- Dashboard sidebar and topbar.
- Dashboard content panels.
- Scanner forms and result banners.
- Scan history tables and filters.
- Pagination.
- Details modal.
- Report download section.
- Settings panels.
- Model insight cards.
- Responsive dashboard layouts.
- Light-theme overrides.
- Compact density presentation.

### 5. Landing Page Styling

`src/pages/LandingPage.css` defines:

- Sticky navigation.
- Hero section.
- Promotional security visual.
- Feature cards.
- Four-step process layout.
- Benefits section.
- Call-to-action panel.
- Footer.
- Mobile navigation.
- Responsive layouts.

### 6. Legal Page Styling

`src/pages/LegalPage.css` defines:

- Legal page header.
- Document presentation panel.
- Introductory notice.
- Section headings and paragraphs.
- Information notice component.
- Footer.
- Tablet and mobile responsive rules.

### 7. Responsive Design

Responsive CSS rules are included for multiple screen widths.

The application includes:

- Desktop dashboard layouts.
- Tablet grid adjustments.
- Mobile navigation menus.
- Off-canvas dashboard sidebar.
- Responsive authentication layouts.
- Single-column mobile feature cards.
- Responsive legal document panels.
- Small-screen spacing and typography adjustments.

The presence of responsive CSS does not by itself establish that every mobile device has been tested.

### 8. Accessibility Considerations

The implementation includes:

- Focus-visible outlines.
- Semantic status and alert roles in reusable UI components.
- Reduced-motion CSS support.
- Readable contrast-oriented color choices.
- Form labels and input attributes.

---

## 🚀 Installation and Setup

Follow the instructions below to run the frontend locally.

### Prerequisites

Install the following:

| Software | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| npm | Dependency management |
| Git | Repository management |
| FastAPI Backend | Application API |
| PostgreSQL | Backend database |

The backend must be configured and running for authentication, scanning, dashboard statistics, and report functionality to work.

### Step 1: Clone the Repository

```bash
git clone https://github.com/sonal807/CYBERNEX.git
```

### Step 2: Navigate to the Frontend Directory

```bash
cd CYBERNEX/frontend
```

### Step 3: Install Dependencies

```bash
npm install
```

This installs the dependencies specified in `package.json` and `package-lock.json`.

### Step 4: Configure the Environment

Create a `.env` file inside the frontend directory.

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Use the actual backend address if it runs on a different host or port.

### Step 5: Start the Development Server

```bash
npm run dev
```

Vite starts the development server and displays the local application URL.

The default Vite development address is commonly:

```text
http://localhost:5173
```

### Step 6: Open the Application

Open the development URL in a web browser.

Make sure the backend is also running and reachable at the configured API base URL.

### Step 7: Create a Production Build

```bash
npm run build
```

Vite generates the production build in:

```text
frontend/dist/
```

### Step 8: Preview the Production Build

```bash
npm run preview
```

This starts the local preview server for the generated production build.

---

## 🔧 Environment Configuration

The frontend uses Vite environment variables.

### Required Configuration

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL of the FastAPI backend | `http://127.0.0.1:8000` |

### Example Environment File

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

### Default API URL

If the variable is not defined, the Axios client uses:

```text
http://127.0.0.1:8000
```

### Environment Security

Vite exposes variables prefixed with `VITE_` to the frontend application.

Therefore:

- Do not store database passwords in frontend environment files.
- Do not store JWT signing secrets in frontend variables.
- Do not expose private API credentials.
- Keep backend-only secrets in the backend environment.
- Avoid committing real `.env` files containing sensitive values.

---

## 📜 Available Commands

The frontend defines the following npm scripts.

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Generate production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

### Development

```bash
npm run dev
```

### Linting

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

### Production Preview

```bash
npm run preview
```

### ESLint Configuration

The project uses `eslint.config.js`.

It includes:

- Recommended JavaScript rules.
- React Hooks recommended rules.
- React Refresh Vite rules.
- Browser global definitions.
- JSX parser support.
- Global exclusion of the `dist` directory.

---

## ⚠️ Validation and Error Handling

The frontend uses a combination of form-level validation, reusable UI components, and Axios error handling.

### 1. Form Validation

| Module | Validation |
|---|---|
| Registration | Required fields, password match, minimum eight-character password |
| URL Scanner | URL parsing and HTTP/HTTPS protocol validation |
| Email Analyzer | Email body required |
| Forgot Password | Required email input |
| Reset Password | Token presence, password length, password match |

### 2. API Error Handling

The shared API client exports:

```javascript
getErrorMessage(error)
```

It supports:

- Array-based backend validation details.
- String-based backend detail messages.
- Backend message fields.
- General JavaScript error messages.
- A fallback error message.

### 3. Reusable UI Components

The file `src/components/common/UI.jsx` contains reusable interface components.

| Component | Purpose |
|---|---|
| `PageLoader` | Loading indicator |
| `ErrorMessage` | Error display with optional retry |
| `SuccessMessage` | Success feedback |
| `InfoMessage` | Informational message |
| `EmptyState` | Empty data presentation |
| `StatusBadge` | Prediction and risk status |
| `StatCard` | Dashboard statistic card |

These components help maintain a consistent interface across application pages.

### 4. Data Formatting Utilities

`src/utils/formatters.js` provides reusable formatting functions.

| Function | Responsibility |
|---|---|
| `formatDate()` | Formats date using Indian locale |
| `formatDateTime()` | Formats date and time |
| `formatNumber()` | Formats numeric values |
| `formatPercentage()` | Formats percentage values |
| `formatConfidence()` | Formats confidence values to two decimal places |
| `formatScanType()` | Formats scan type labels |
| `formatPrediction()` | Formats prediction labels |
| `formatRiskLevel()` | Formats risk level labels |

The utility functions also handle missing or invalid values with appropriate fallback text.

---

## 🛡️ Security Considerations

Security is a key consideration in the CYBERNEX application.

### Implemented Frontend Mechanisms

- Authentication-aware route protection.
- Bearer access-token authorization headers.
- Centralized Axios configuration.
- Automatic refresh attempts for eligible unauthorized requests.
- Session-expiration event handling.
- Google OAuth login initiation.
- Frontend form validation.
- Separation of frontend and backend configuration.
- User-specific local preference storage.

### Important Security Limitations

**Frontend Route Protection**

Frontend route guards improve navigation behaviour but do not replace backend authentication or authorization.

**Local Storage**

The current access token is stored in browser `localStorage`. JavaScript-accessible storage can be exposed if an XSS vulnerability occurs.

**Backend Validation**

All important input validation and security checks must also be performed on the backend.

**HTTPS**

HTTPS should be used for deployed environments to protect communication between browser and backend.

**Sensitive Configuration**

Database credentials, JWT signing keys, and private service credentials must remain on the backend.

**User-Submitted Content**

Submitted URLs and email content should be handled securely by backend processing and validation.

---

## 📌 Current Scope and Limitations

The current frontend covers the originally planned CYBERNEX functionality:

- User authentication.
- Account registration and verification.
- Google OAuth login initiation.
- Password recovery.
- URL threat scanning.
- Suspicious email analysis.
- Dashboard analytics.
- Scan history.
- Model performance information.
- PDF report downloading.
- User preferences.
- Public information pages.

### Current Limitations

1. Machine learning prediction and classification are handled by backend services.
2. Dashboard statistics depend on backend responses.
3. Model performance metrics are retrieved from the backend.
4. User preferences are stored in browser `localStorage`.
5. Scan-history search is limited to the currently loaded page.
6. Email verification and password recovery depend on backend email configuration.
7. Google OAuth depends on backend OAuth configuration.
8. The frontend does not train machine learning models.
9. Responsive CSS is implemented, but device-by-device mobile testing should be verified separately.
10. Production deployment is outside the current local-development scope.

---

## 🔮 Future Enhancements

Possible future improvements include:

- Expanded dashboard visualizations.
- Improved accessibility and usability.
- More detailed reporting options.
- Enhanced mobile interaction testing.
- Additional automated frontend tests.
- Improved authentication security practices.
- Further dashboard customization.
- Additional cybersecurity analysis capabilities.

Future enhancements will be considered separately from the functionality currently implemented.

---

## 👨‍💻 Author

**Sonal Rai**

- GitHub: [@sonal807](https://github.com/sonal807)
- Project Repository: [CYBERNEX](https://github.com/sonal807/CYBERNEX)

---

<hr />

<p align="center">
  <strong>CYBERNEX</strong>
  <br />
  <em>Intelligent Detection. Stronger Digital Security.</em>
</p>
