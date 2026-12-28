
from sqlalchemy import text

from app.database.connection import engine


def check_database_connection():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        print("CYBERNEX database connection successful.")
        return True

    except Exception as error:
        print(f"Database connection failed: {error}")
        return False


if __name__ == "__main__":
    check_database_connection()
