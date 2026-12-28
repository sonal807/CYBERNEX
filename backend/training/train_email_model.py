
from pathlib import Path
import json
import sys

import joblib
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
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

from app.ml.email_preprocessing import preprocess_email

# Dataset directory
EMAIL_DIR = ROOT / "dataset" / "email"

# Save trained files inside backend/trained_models
MODEL_DIR = BACKEND_DIR / "trained_models"

MODEL_DIR.mkdir(parents=True, exist_ok=True)

DATASETS = [
    "CEAS_08.csv",
    "Enron.csv",
    "Ling.csv",
    "SpamAssasin.csv"
]


def load_email_datasets():
    frames = []

    for filename in DATASETS:
        path = EMAIL_DIR / filename
        print("Loading:", filename)

        df = pd.read_csv(path, low_memory=False)

        if "label" not in df.columns:
            print("Skipping: label column missing")
            continue

        if "text_combined" in df.columns:
            text = df["text_combined"].fillna("").astype(str)

        else:
            subject = df.get(
                "subject",
                pd.Series("", index=df.index)
            ).fillna("").astype(str)

            body = df.get(
                "body",
                pd.Series("", index=df.index)
            ).fillna("").astype(str)

            text = subject + " " + body

        labels = pd.to_numeric(
            df["label"],
            errors="coerce"
        )

        cleaned = pd.DataFrame({
            "text": text,
            "label": labels
        })

        cleaned = cleaned.dropna(subset=["label"])
        cleaned = cleaned[cleaned["label"].isin([0, 1])]

        cleaned["text"] = cleaned["text"].str.strip()

        cleaned = cleaned[
            cleaned["text"].str.len() >= 5
        ]

        frames.append(cleaned)

    if not frames:
        raise ValueError("No usable email datasets found.")

    data = pd.concat(frames, ignore_index=True)

    # Remove exact duplicate text records
    data = data.drop_duplicates(subset=["text"])

    # Apply email preprocessing
    data["processed_text"] = data["text"].apply(
        lambda text: preprocess_email("", text)
    )

    data = data[
        data["processed_text"].str.len() >= 5
    ]

    return data


def main():

    print("Preparing email datasets...")

    data = load_email_datasets()

    print("\nTotal usable records:", len(data))

    print("Label distribution:")
    print(data["label"].value_counts())

    # 0 = Legitimate
    # 1 = Suspicious/Spam
    X = data["processed_text"]
    y = data["label"].astype(int)

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.20,
        random_state=42,
        stratify=y
    )

    print("\nCreating TF-IDF features...")

    vectorizer = TfidfVectorizer(
        max_features=30000,
        ngram_range=(1, 2),
        min_df=2,
        sublinear_tf=True,
        stop_words="english"
    )

    X_train_vector = vectorizer.fit_transform(X_train)
    X_test_vector = vectorizer.transform(X_test)

    print("Training Logistic Regression...")

    model = LogisticRegression(
        max_iter=1000,
        class_weight="balanced",
        random_state=42
    )

    model.fit(X_train_vector, y_train)

    predictions = model.predict(X_test_vector)

    # Calculate model performance
    metrics = {
        "model_name": "Logistic Regression with TF-IDF",
        "model_type": "EMAIL",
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
        "dataset_name": ", ".join(DATASETS)
    }

    # Save trained model
    joblib.dump(
        model,
        MODEL_DIR / "email_model.joblib"
    )

    # Save TF-IDF vectorizer
    joblib.dump(
        vectorizer,
        MODEL_DIR / "email_vectorizer.joblib"
    )

    # Save evaluation metrics
    with open(
        MODEL_DIR / "email_metrics.json",
        "w",
        encoding="utf-8"
    ) as file:
        json.dump(metrics, file, indent=4)

    print("\nEMAIL MODEL RESULTS")

    print(classification_report(
        y_test,
        predictions,
        target_names=[
            "Legitimate",
            "Suspicious/Spam"
        ]
    ))

    print("\nMetrics:", metrics)

    print("\nEmail model and vectorizer saved successfully!")

    print("\nFiles saved at:", MODEL_DIR)


if __name__ == "__main__":
    main()
