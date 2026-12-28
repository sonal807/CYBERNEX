
from pathlib import Path
import json
import sys

import joblib
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report
)

# Project root directory
ROOT = Path(__file__).resolve().parents[2]

# Backend directory
BACKEND_DIR = ROOT / "backend"

# Add backend to Python import path
sys.path.insert(0, str(BACKEND_DIR))

from app.ml.url_features import (
    extract_url_features,
    URL_FEATURE_NAMES
)

# URL dataset path
DATA_PATH = (
    ROOT
    / "dataset"
    / "url"
    / "PhiUSIIL_Phishing_URL_Dataset.csv"
)

# Save trained files inside backend/trained_models
MODEL_DIR = BACKEND_DIR / "trained_models"

MODEL_DIR.mkdir(parents=True, exist_ok=True)


def main():

    print("Loading URL dataset...")

    df = pd.read_csv(
        DATA_PATH,
        usecols=["URL", "label"]
    )

    df = df.dropna(subset=["URL", "label"])
    df = df.drop_duplicates(subset=["URL"])

    df["label"] = pd.to_numeric(
        df["label"],
        errors="coerce"
    )

    df = df.dropna(subset=["label"])
    df = df[df["label"].isin([0, 1])]

    print("Records:", len(df))

    print(
        "Labels:",
        df["label"].value_counts().to_dict()
    )

    print("\nExtracting lexical URL features...")

    X = pd.DataFrame(
        [
            extract_url_features(url)
            for url in df["URL"]
        ],
        columns=URL_FEATURE_NAMES
    )

    # Dataset:
    # 1 = Legitimate
    # 0 = Phishing
    #
    # Model output:
    # 1 = Phishing
    # 0 = Legitimate

    y = (df["label"] == 0).astype(int)

    print("\nSplitting dataset...")

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.20,
        random_state=42,
        stratify=y
    )

    print("Training Random Forest...")

    model = RandomForestClassifier(
        n_estimators=150,
        max_depth=18,
        min_samples_split=5,
        class_weight="balanced",
        random_state=42,
        n_jobs=-1
    )

    model.fit(X_train, y_train)

    print("\nEvaluating URL model...")

    predictions = model.predict(X_test)

    # Calculate performance metrics
    metrics = {
        "model_name": "Random Forest",
        "model_type": "URL",
        "accuracy": float(
            accuracy_score(y_test, predictions)
        ),
        "precision": float(
            precision_score(
                y_test,
                predictions,
                zero_division=0
            )
        ),
        "recall": float(
            recall_score(
                y_test,
                predictions,
                zero_division=0
            )
        ),
        "f1_score": float(
            f1_score(
                y_test,
                predictions,
                zero_division=0
            )
        ),
        "confusion_matrix": confusion_matrix(
            y_test,
            predictions
        ).tolist(),
        "dataset_name": DATA_PATH.name
    }

    # Save trained Random Forest model
    joblib.dump(
        model,
        MODEL_DIR / "url_model.joblib"
    )

    # Save feature names
    joblib.dump(
        URL_FEATURE_NAMES,
        MODEL_DIR / "url_features.joblib"
    )

    # Save evaluation metrics
    with open(
        MODEL_DIR / "url_metrics.json",
        "w",
        encoding="utf-8"
    ) as file:
        json.dump(metrics, file, indent=4)

    print("\nURL MODEL RESULTS")

    print(classification_report(
        y_test,
        predictions,
        target_names=[
            "Legitimate",
            "Phishing"
        ]
    ))

    print("\nMetrics:", metrics)

    print("\nURL model saved successfully!")

    print("\nFiles saved at:", MODEL_DIR)


if __name__ == "__main__":
    main()
