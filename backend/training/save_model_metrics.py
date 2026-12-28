
from pathlib import Path
import json
import sys

BACKEND_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND_DIR))

from app.database.connection import SessionLocal
from app.database.models import ModelMetric

MODEL_DIR = BACKEND_DIR / "trained_models"


def load_url_metrics():
    file_path = MODEL_DIR / "url_metrics.json"

    if not file_path.exists():
        raise FileNotFoundError(
            f"Metrics file not found: {file_path}"
        )

    with open(file_path, "r", encoding="utf-8") as file:
        metrics = json.load(file)

    if metrics.get("model_type") != "URL":
        raise ValueError("Expected URL model metrics.")

    return metrics


def save_metrics():
    db = SessionLocal()

    try:
        metrics = load_url_metrics()

        record = (
            db.query(ModelMetric)
            .filter(ModelMetric.id == 2)
            .filter(ModelMetric.model_type == "URL")
            .first()
        )

        if record is None:
            raise ValueError(
                "Existing URL model record with ID 2 not found. "
                "No database changes made."
            )

        record.model_name = metrics["model_name"]
        record.accuracy = metrics["accuracy"]
        record.precision = metrics["precision"]
        record.recall = metrics["recall"]
        record.f1_score = metrics["f1_score"]
        record.confusion_matrix = metrics.get("confusion_matrix")
        record.dataset_name = metrics.get("dataset_name")

        db.commit()

        print("\nURL model metrics updated successfully!")
        print("Record ID:", record.id)
        print("Accuracy:", round(record.accuracy * 100, 2), "%")
        print("Precision:", round(record.precision * 100, 2), "%")
        print("Recall:", round(record.recall * 100, 2), "%")
        print("F1 Score:", round(record.f1_score * 100, 2), "%")

    except Exception as error:
        db.rollback()
        print("\nFailed to update URL model metrics!")
        print("Error:", error)
        raise

    finally:
        db.close()


if __name__ == "__main__":
    save_metrics()
