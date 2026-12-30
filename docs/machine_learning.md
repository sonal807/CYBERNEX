# CYBERNEX — Machine Learning Documentation

## 1. Introduction

CYBERNEX is an AI-powered cybersecurity platform designed to identify potential phishing URLs and suspicious emails using machine learning techniques.

The machine learning component consists of two independent classification systems:

1. **Phishing URL Detection:** Uses a Random Forest classification model to analyze URLs.
2. **Suspicious Email Detection:** Uses TF-IDF feature extraction and Logistic Regression to classify email content.

Both models are integrated into the FastAPI backend and are used to generate predictions for submitted inputs.

## 2. Machine Learning Architecture

The machine learning implementation follows two separate processing pipelines.

### 2.1 URL Detection Pipeline

```mermaid
flowchart TD
    A[User Submits URL] --> B[Backend URL Scanning API]
    B --> C[URL Feature Extraction]
    C --> D[Trained Random Forest Model]
    D --> E[Classification Prediction]
    E --> F[Backend Response]
    F --> G[Frontend Result]
```

### 2.2 Email Detection Pipeline

```mermaid
flowchart TD
    A[User Submits Email Content] --> B[Backend Email Scanning API]
    B --> C[Email Preprocessing]
    C --> D[TF-IDF Vectorizer]
    D --> E[Trained Logistic Regression Model]
    E --> F[Classification Prediction]
    F --> G[Backend Response]
    G --> H[Frontend Result]
```

## 3. Dataset Information

CYBERNEX uses separate datasets for URL and email classification.

### 3.1 URL Detection Dataset

**Dataset:** `PhiUSIIL_Phishing_URL_Dataset.csv`

This dataset is used for training the URL classification model.

The URL detection system uses a Random Forest algorithm to classify submitted URLs.

### 3.2 Email Detection Datasets

The email classification model uses multiple datasets containing email records.

The following dataset files are present in the project:

| No. | Dataset File |
|---|---|
| 1 | `CEAS_08.csv` |
| 2 | `Enron.csv` |
| 3 | `Ling.csv` |
| 4 | `Nazario.csv` |
| 5 | `Nigerian_Fraud.csv` |
| 6 | `phishing_email.csv` |
| 7 | `SpamAssasin.csv` |

These datasets are used in the email model training process.

## 4. Email Data Preparation

The email training process prepares records from the available datasets for classification.

The verified training results are:

| Metric | Value |
|---|---:|
| Total usable records | 77,543 |
| Label 0 | 39,595 |
| Label 1 | 37,948 |

The label distribution is relatively balanced across the two classes.

The email training pipeline uses text preprocessing before feature extraction and model training.

## 5. Machine Learning Algorithms

### 5.1 Random Forest — URL Classification

Random Forest is an ensemble learning algorithm that combines multiple decision trees to produce a classification result.

In CYBERNEX, Random Forest is used for phishing URL detection.

**Trained model file:**

```text
url_model.joblib
```

The backend uses the URL feature extraction functionality before passing the extracted features to the trained model.

The relevant implementation files include:

```text
backend/app/ml/url_features.py
backend/app/ml/url_predictor.py
```

### 5.2 Logistic Regression — Email Classification

Logistic Regression is a supervised machine learning algorithm used for classification tasks.

CYBERNEX uses Logistic Regression to classify email content.

**Trained model file:**

```text
email_model.joblib
```

The model uses TF-IDF features generated from the processed email text.

## 6. TF-IDF Feature Extraction

TF-IDF stands for Term Frequency–Inverse Document Frequency.

It is a text feature extraction technique that converts textual content into numerical representations suitable for machine learning algorithms.

It considers:

- **Term Frequency (TF):** Measures how frequently a term appears in a document.
- **Inverse Document Frequency (IDF):** Measures how informative a term is across the collection of documents.

CYBERNEX uses a trained TF-IDF vectorizer to transform email content before classification.

**Trained vectorizer file:**

```text
email_vectorizer.joblib
```

The email preprocessing and prediction functionality is implemented in:

```text
backend/app/ml/email_preprocessing.py
backend/app/ml/email_predictor.py
```

## 7. Model Training

The project contains separate training processes for URL and email classification.

### 7.1 Email Model Training

The email training process includes:

1. Loading the available email datasets.
2. Preparing usable email records.
3. Preparing classification labels.
4. Processing email text.
5. Extracting TF-IDF features.
6. Training the Logistic Regression classifier.
7. Evaluating the trained model.
8. Saving the trained model and vectorizer.

The resulting trained artifacts include:

```text
backend/trained_models/
├── email_model.joblib
├── email_vectorizer.joblib
└── email_matrix.json
```

### 7.2 URL Model Training

The URL model training process uses the `PhiUSIIL_Phishing_URL_Dataset.csv` dataset.

The Random Forest classifier is trained for URL classification, and its trained model is saved as:

```text
url_model.joblib
```

The backend uses the saved model through its URL prediction module.

## 8. Model Evaluation

Model evaluation helps measure the classification performance of the trained machine learning models.

The project uses evaluation metrics such as:

- Accuracy
- Precision
- Recall
- F1-score
- Confusion Matrix

### 8.1 Email Model Evaluation

The recorded email model training results are approximately:

| Metric | Result |
|---|---:|
| Accuracy | 98.73% |
| Precision | Approximately 0.99 |
| Recall | Approximately 0.99 |
| F1-score | Approximately 0.99 |

These values represent the recorded training evaluation results. They should not automatically be interpreted as independent real-world performance.

### 8.2 URL Model Evaluation

The URL model training process also generates evaluation information.

The following artifacts are present in the trained models directory:

```text
url_metrics.json
email_metrics.json
```

The exact URL evaluation values are not reproduced here because their contents have not been verified in this documentation process.

## 9. Saved Model Artifacts

The trained model artifacts are maintained in the backend trained models directory.

| File | Purpose |
|---|---|
| `url_model.joblib` | Trained Random Forest URL classification model. |
| `url_features.joblib` | Saved URL feature-related artifact. |
| `url_metrics.json` | URL model evaluation metrics. |
| `email_model.joblib` | Trained Logistic Regression email classification model. |
| `email_vectorizer.joblib` | Trained TF-IDF vectorizer. |
| `email_matrix.json` | Saved email model-related matrix artifact. |
| `email_metrics.json` | Email model evaluation metrics. |

## 10. Backend Integration

The trained machine learning models are integrated into the FastAPI backend.

The URL and email prediction modules are responsible for using the trained artifacts during analysis.

Relevant implementation files:

```text
backend/app/ml/
├── email_predictor.py
├── email_preprocessing.py
├── url_features.py
└── url_predictor.py
```

The backend exposes the following scanning endpoints:

| Method | Endpoint | Functionality |
|---|---|---|
| POST | `/api/url/scan` | URL classification. |
| POST | `/api/email/scan` | Email classification. |

The frontend submits the input through these APIs and displays the returned analysis results.

## 11. Machine Learning Workflow Summary

The overall machine learning workflow consists of:

1. Dataset collection and preparation.
2. Data preprocessing.
3. Feature extraction.
4. Model training.
5. Model evaluation.
6. Saving trained model artifacts.
7. Backend integration.
8. Prediction through API endpoints.
9. Displaying classification results in the frontend.

## 12. Limitations and Considerations

Machine learning predictions depend on the quality, coverage, and characteristics of the training datasets.

A classification result should be treated as an automated assessment rather than an absolute guarantee that a URL or email is safe or malicious.

Model performance on training or evaluation datasets may differ from performance on new, previously unseen real-world inputs.

## 13. Conclusion

CYBERNEX combines two machine learning approaches to support cybersecurity analysis.

The Random Forest model handles URL classification, while the Logistic Regression model uses TF-IDF feature extraction for email classification.

The integration of these trained models with the FastAPI backend allows the platform to provide URL and email analysis through its frontend application.

## 14. Related Documentation

- [System Architecture](architecture.md)
- [API Documentation](api_documentation.md)
- [Database Documentation](database_documentation.md)
- [Installation Guide](installation_guide.md)
- [Testing Guide](testing_guide.md)

## Maintainer

**Maintained by:** Sonal Rai

**Project:** CYBERNEX — AI-Powered Cyber Threat Detection

**GitHub Repository:** [sonal807/CYBERNEX](https://github.com/sonal807/CYBERNEX)

---

*CYBERNEX — AI-Powered Cyber Threat Detection*