# CYBERNEX — Database Documentation

## 1. Introduction

CYBERNEX uses PostgreSQL as its relational database management system. The database stores application information required for user authentication, security scan records, machine learning model metrics, and authentication-related token management.

The backend uses SQLAlchemy as its Object Relational Mapper (ORM) to interact with the database. Alembic is used to manage database schema migrations.

This document describes the database structure and the major tables implemented in the CYBERNEX application.

## 2. Database Technology

| Technology | Purpose |
|---|---|
| PostgreSQL | Relational database management system |
| SQLAlchemy | Object Relational Mapper (ORM) |
| Alembic | Database schema migration management |
| Python | Database model implementation |

## 3. Database Structure

The CYBERNEX database contains the following seven tables:

| No. | Table Name | Purpose |
|---|---|---|
| 1 | `users` | Stores user account information. |
| 2 | `oauth_accounts` | Stores external OAuth account information. |
| 3 | `refresh_tokens` | Manages refresh-token records. |
| 4 | `email_verification_tokens` | Manages email verification tokens. |
| 5 | `password_reset_tokens` | Manages password reset tokens. |
| 6 | `scans` | Stores URL and email scan records. |
| 7 | `model_metrics` | Stores machine learning model evaluation metrics. |

## 4. Database Tables and Fields

### 4.1 Users Table

**Table Name:** `users`

The users table stores account information for registered users.

| Column | Data Type | Constraints / Description |
|---|---|---|
| `id` | Integer | Primary key, indexed. |
| `name` | String(120) | Not nullable. |
| `email` | String(255) | Not nullable, unique, indexed. |
| `password_hash` | String(255) | Nullable. |
| `is_verified` | Boolean | Not nullable, default False. |
| `is_active` | Boolean | Not nullable, default True. |
| `created_at` | DateTime with timezone | Not nullable, defaults to UTC timestamp. |
| `updated_at` | DateTime with timezone | Timestamp field for account updates. |

### 4.2 OAuth Accounts Table

**Table Name:** `oauth_accounts`

This table stores information associated with external OAuth accounts.

| Column | Data Type | Constraints / Description |
|---|---|---|
| `id` | Integer | Primary key, indexed. |
| `user_id` | Integer | Foreign key referencing `users.id`, not nullable, indexed. |
| `provider` | String(30) | Not nullable. |
| `provider_user_id` | String(255) | Not nullable. |
| `email` | String(255) | Nullable. |
| `created_at` | DateTime with timezone | Not nullable, defaults to UTC timestamp. |

The foreign key uses `ON DELETE CASCADE`.

### 4.3 Refresh Tokens Table

**Table Name:** `refresh_tokens`

This table manages refresh-token records used for authentication session management.

| Column | Data Type | Constraints / Description |
|---|---|---|
| `id` | Integer | Primary key, indexed. |
| `user_id` | Integer | Foreign key referencing `users.id`, not nullable, indexed. |
| `token_hash` | String(255) | Not nullable, unique. |
| `expires_at` | DateTime with timezone | Not nullable. |
| `revoked_at` | DateTime with timezone | Nullable. |
| `created_at` | DateTime with timezone | Not nullable, defaults to UTC timestamp. |

The foreign key uses `ON DELETE CASCADE`.

### 4.4 Email Verification Tokens Table

**Table Name:** `email_verification_tokens`

This table manages tokens generated for user email verification.

| Column | Data Type | Constraints / Description |
|---|---|---|
| `id` | Integer | Primary key, indexed. |
| `user_id` | Integer | Foreign key referencing `users.id`, not nullable, indexed. |
| `token_hash` | String(255) | Not nullable, unique. |
| `expires_at` | DateTime with timezone | Not nullable. |
| `used_at` | DateTime with timezone | Nullable. |
| `created_at` | DateTime with timezone | Not nullable, defaults to UTC timestamp. |

The foreign key uses `ON DELETE CASCADE`.

### 4.5 Password Reset Tokens Table

**Table Name:** `password_reset_tokens`

This table manages tokens used during password recovery.

| Column | Data Type | Constraints / Description |
|---|---|---|
| `id` | Integer | Primary key, indexed. |
| `user_id` | Integer | Foreign key referencing `users.id`, not nullable, indexed. |
| `token_hash` | String(255) | Not nullable, unique. |
| `expires_at` | DateTime with timezone | Not nullable. |
| `used_at` | DateTime with timezone | Nullable. |
| `created_at` | DateTime with timezone | Not nullable, defaults to UTC timestamp. |

The foreign key uses `ON DELETE CASCADE`.

### 4.6 Scans Table

**Table Name:** `scans`

The scans table stores the results of URL and email security analysis.

| Column | Data Type | Constraints / Description |
|---|---|---|
| `id` | Integer | Primary key, indexed. |
| `user_id` | Integer | Nullable foreign key referencing `users.id`. |
| `scan_type` | String(20) | Not nullable, indexed. |
| `input_data` | Text | Not nullable. |
| `prediction` | String(30) | Not nullable, indexed. |
| `risk_level` | String(20) | Not nullable, indexed. |
| `confidence` | Float | Not nullable. |
| `result_details` | JSON | Nullable. |
| `created_at` | DateTime with timezone | Timestamp field, defaults to UTC timestamp. |

The `user_id` foreign key uses `ON DELETE SET NULL`. This allows existing scan records to remain available without an associated user account.

### 4.7 Model Metrics Table

**Table Name:** `model_metrics`

This table stores evaluation metrics associated with machine learning models.

| Column | Data Type | Constraints / Description |
|---|---|---|
| `id` | Integer | Primary key, indexed. |
| `model_name` | String(100) | Not nullable. |
| `model_type` | String(30) | Not nullable, indexed. |
| `accuracy` | Float | Not nullable. |
| `precision` | Float | Not nullable. |
| `recall` | Float | Not nullable. |
| `f1_score` | Float | Not nullable. |
| `confusion_matrix` | JSON | Nullable. |
| `dataset_name` | String(255) | Nullable. |
| `evaluated_at` | DateTime with timezone | Evaluation timestamp, defaults to UTC timestamp. |

## 5. Database Relationships

The database uses foreign-key constraints to associate user accounts with related records.

### Relationship Overview

```mermaid
erDiagram
    users ||--o{ oauth_accounts : has
    users ||--o{ refresh_tokens : has
    users ||--o{ email_verification_tokens : receives
    users ||--o{ password_reset_tokens : requests
    users o|--o{ scans : associated_with

    users {
        int id PK
        string name
        string email
        string password_hash
        boolean is_verified
        boolean is_active
    }

    oauth_accounts {
        int id PK
        int user_id FK
        string provider
        string provider_user_id
    }

    refresh_tokens {
        int id PK
        int user_id FK
        string token_hash
        datetime expires_at
    }

    email_verification_tokens {
        int id PK
        int user_id FK
        string token_hash
        datetime expires_at
    }

    password_reset_tokens {
        int id PK
        int user_id FK
        string token_hash
        datetime expires_at
    }

    scans {
        int id PK
        int user_id FK
        string scan_type
        string prediction
        string risk_level
        float confidence
    }
```

### Relationship Details

| Parent Table | Related Table | Foreign Key | Delete Behavior |
|---|---|---|---|
| `users` | `oauth_accounts` | `user_id` | CASCADE |
| `users` | `refresh_tokens` | `user_id` | CASCADE |
| `users` | `email_verification_tokens` | `user_id` | CASCADE |
| `users` | `password_reset_tokens` | `user_id` | CASCADE |
| `users` | `scans` | `user_id` | SET NULL |

The `model_metrics` table does not have a user foreign-key relationship in the inspected model definition.

## 6. Primary Keys and Constraints

The database models implement the following constraints:

- Each table has an integer primary key named `id`.
- User email addresses are unique.
- Refresh-token hashes are unique.
- Email verification token hashes are unique.
- Password reset token hashes are unique.
- Foreign keys maintain associations between user accounts and related records.
- Nullable fields allow optional information where defined.
- Indexed fields support database lookup operations.

## 7. Database Migration Management

CYBERNEX uses Alembic for database schema migration management.

Alembic helps maintain database schema changes through migration scripts.

The migration workflow includes:

1. Defining database models using SQLAlchemy.
2. Generating migration scripts for schema changes.
3. Reviewing migration operations.
4. Applying migrations to the PostgreSQL database.
5. Maintaining migration history.

Common Alembic commands:

```bash
alembic revision --autogenerate -m "migration message"
```

```bash
alembic upgrade head
```

```bash
alembic downgrade -1
```

These commands are used to generate, apply, and roll back database migrations.

## 8. Database Connection

The backend manages database connectivity through its database connection module.

SQLAlchemy is used to establish database sessions and execute database operations.

Database connection settings are configured through environment variables rather than being hardcoded into application source code.

The database connection and session management implementation is maintained in:

```text
backend/app/database/connection.py
```

## 9. Data Management and Security

CYBERNEX applies several database-level and application-level measures:

- Passwords are stored as password hashes rather than plaintext passwords.
- Authentication tokens are stored using hashed token values.
- Unique constraints help prevent duplicate account and token records.
- Foreign-key constraints maintain data relationships.
- Token expiry and revocation fields support session and verification management.
- Nullable scan ownership allows existing scan records to remain when an associated user is deleted.

## 10. Database Documentation Summary

The CYBERNEX database is structured around seven SQLAlchemy models.

It supports:

- User account management.
- Google OAuth account association.
- Refresh-token session management.
- Email verification.
- Password recovery.
- URL and email scan history.
- Machine learning model evaluation metrics.

PostgreSQL, SQLAlchemy, and Alembic work together to provide relational data storage, ORM-based database operations, and schema migration management.

## 11. Related Documentation

- [System Architecture](architecture.md)
- [API Documentation](api_documentation.md)
- [Machine Learning Documentation](machine_learning.md)
- [Installation Guide](installation_guide.md)
- [Testing Guide](testing_guide.md)

## Maintainer

**Maintained by:** Sonal Rai

**Project:** CYBERNEX — AI-Powered Cyber Threat Detection

**GitHub Repository:** [sonal807/CYBERNEX](https://github.com/sonal807/CYBERNEX)

---

*CYBERNEX — AI-Powered Cyber Threat Detection*
