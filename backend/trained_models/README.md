# 🤖 CYBERNEX — Trained Machine Learning Models

<p align="center">

  **Machine Learning Models and Model Artifacts**

  URL Phishing Detection | Suspicious Email Detection

</p>

<p align="center">

  ![Machine Learning](https://img.shields.io/badge/Machine%20Learning-Scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)
  ![Python](https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white)
  ![Model Storage](https://img.shields.io/badge/Model%20Storage-Joblib-blue?style=for-the-badge)
  ![Status](https://img.shields.io/badge/Models-Trained-success?style=for-the-badge)

</p>

<p align="center">

  **Maintained by Sonal Rai**

</p>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Model Directory Structure](#-model-directory-structure)
- [Available Machine Learning Models](#-available-machine-learning-models)
- [URL Phishing Detection Model](#-url-phishing-detection-model)
- [Suspicious Email Detection Model](#-suspicious-email-detection-model)
- [Model Artifacts](#-model-artifacts)
- [Model Evaluation](#-model-evaluation)
- [Prediction Workflow](#-prediction-workflow)
- [Model Loading and Runtime Dependencies](#-model-loading-and-runtime-dependencies)
- [Model Training](#-model-training)
- [Dataset Information](#-dataset-information)
- [Backup Artifacts](#-backup-artifacts)
- [Important Notes](#-important-notes)
- [Future Improvements](#-future-improvements)
- [Related Documentation](#-related-documentation)

---

## 🧩 Overview

The `trained_models/` directory contains the trained Machine Learning artifacts used by the CYBERNEX Cyber Threat Detection Platform.

These models are responsible for analyzing submitted URLs and email content to identify potentially malicious or suspicious activity.

CYBERNEX currently uses two independent Machine Learning pipelines:

1. **URL Phishing Detection** — Random Forest Classifier.
2. **Suspicious Email Detection** — Logistic Regression with TF-IDF vectorization.

The trained models are serialized using Joblib and loaded by the backend prediction modules when scanning requests are processed.

The directory also contains model evaluation metrics and supporting artifacts required for model management and documentation.

---

## 📁 Model Directory Structure

```text
trained_models/
│
├── README.md
│
├── email_model.joblib
├── email_vectorizer.joblib
├── email_metrics.json
│
├── url_model.joblib
├── url_features.joblib
├── url_metrics.json
│
└── backup_before_url_fix/
    │
    ├── url_features.joblib
    ├── url_metrics.json
    └── url_model.joblib
```

### File Description

| File | Description |
|---|---|
| `email_model.joblib` | Trained Logistic Regression email classification model. |
| `email_vectorizer.joblib` | Fitted TF-IDF vectorizer used to transform email text. |
| `email_metrics.json` | Evaluation metrics generated during email model training. |
| `url_model.joblib` | Trained Random Forest URL classification model. |
| `url_features.joblib` | Supporting URL feature artifact generated during training. |
| `url_metrics.json` | Evaluation metrics generated during URL model training. |
| `backup_before_url_fix/` | Contains previous URL model artifacts retained as backups. |

---

## 🧠 Available Machine Learning Models

CYBERNEX currently contains two trained classification models.

| Model | Algorithm | Input | Output |
|---|---|---|---|
| URL Detection | Random Forest | URL | Phishing / Legitimate |
| Email Detection | Logistic Regression + TF-IDF | Email subject and body | Suspicious / Legitimate |

### Model Responsibilities

**URL Detection Model**

- Analyzes URL characteristics.
- Extracts lexical and structural features.
- Identifies potentially phishing-related patterns.
- Produces prediction and probability information.

**Email Detection Model**

- Processes email subject and body.
- Applies text preprocessing.
- Converts text into numerical TF-IDF features.
- Identifies suspicious and legitimate email content.

---

## 🌐 URL Phishing Detection Model

### Algorithm

**Random Forest Classifier**

The URL detection model uses a Random Forest classification algorithm to distinguish potentially phishing URLs from legitimate URLs.

Random Forest combines predictions from multiple decision trees to produce a classification result.

### Feature Extraction

The `url_features.py` module extracts 30 lexical and structural features from submitted URLs.

These features include:

| Feature Category | Description |
|---|---|
| URL Length | Measures the overall URL length. |
| Host Information | Extracts host-related characteristics. |
| Domain Information | Analyzes domain-related characteristics. |
| Subdomains | Counts subdomain-related information. |
| Path Information | Analyzes URL path characteristics. |
| Query Information | Examines URL query characteristics. |
| Digit Count | Counts numeric characters. |
| Alphabet Count | Counts alphabetic characters. |
| Special Characters | Measures special character occurrences. |
| HTTPS Information | Identifies HTTPS usage. |
| IP Address Information | Checks whether the URL contains an IP address. |
| Suspicious Keywords | Checks selected security-related keywords. |

The feature extractor also handles URLs submitted without an explicit scheme by adding `http://` before extraction.

### Training Configuration

| Parameter | Value |
|---|---|
| Algorithm | Random Forest Classifier |
| Number of Estimators | 150 |
| Maximum Depth | 18 |
| Minimum Samples Split | 5 |
| Class Weight | Balanced |
| Number of Features | 30 |
| Training Split | 80% |
| Testing Split | 20% |
| Random State | 42 |
| Parallel Processing | All available cores (`n_jobs=-1`) |

### Internal Label Mapping

The URL training pipeline converts the dataset labels into the model's internal prediction labels.

| Model Label | Classification |
|---|---|
| 1 | Phishing |
| 0 | Legitimate |

### Prediction Output

The URL prediction module provides:

- Predicted classification.
- Prediction confidence.
- Risk level.
- HTTPS information.
- IP address presence.
- URL length.
- Subdomain count.

Risk levels are assigned using the prediction and confidence:

| Condition | Risk Level |
|---|---|
| Phishing with confidence of at least 75% | High |
| Other phishing predictions | Medium |
| Legitimate prediction | Low |

---

## 📧 Suspicious Email Detection Model

### Algorithm

**Logistic Regression with TF-IDF Vectorization**

The email classification model uses Logistic Regression to classify email content.

TF-IDF converts preprocessed email text into numerical feature vectors that can be processed by the classifier.

### Text Preprocessing

The `email_preprocessing.py` module performs the following operations:

1. Converts text into lowercase.
2. Replaces URLs with a URL placeholder.
3. Replaces email addresses with an EMAIL placeholder.
4. Removes unwanted non-alphanumeric characters while preserving whitespace.
5. Normalizes repeated whitespace.

The subject and body are combined for model input.

### TF-IDF Configuration

| Parameter | Value |
|---|---|
| Maximum Features | 30,000 |
| N-gram Range | (1, 2) |
| Minimum Document Frequency | 2 |
| Sublinear TF | True |
| Stop Words | English |

### Logistic Regression Configuration

| Parameter | Value |
|---|---|
| Algorithm | Logistic Regression |
| Maximum Iterations | 1,000 |
| Class Weight | Balanced |
| Random State | 42 |

### Internal Label Mapping

| Model Label | Classification |
|---|---|
| 1 | Suspicious |
| 0 | Legitimate |

### Prediction Output

The email prediction module provides:

- Predicted classification.
- Prediction confidence.
- Classification-related details.

The backend uses the trained classifier and fitted TF-IDF vectorizer together during prediction.

---

## 📦 Model Artifacts

### 1. Email Model Artifacts

#### `email_model.joblib`

Contains the trained Logistic Regression classifier.

It is responsible for predicting whether preprocessed email content belongs to the suspicious or legitimate category.

#### `email_vectorizer.joblib`

Contains the fitted TF-IDF vectorizer.

It transforms preprocessed email text into the numerical representation expected by the trained classifier.

**Important:** The vectorizer and classifier must remain compatible. Replacing one without updating the other can cause prediction failures or inconsistent results.

#### `email_metrics.json`

Stores the evaluation results generated by the email training script.

The metrics file includes information such as:

- Model name.
- Model type.
- Accuracy.
- Precision.
- Recall.
- F1-score.
- Confusion matrix.
- Dataset information.

### 2. URL Model Artifacts

#### `url_model.joblib`

Contains the trained Random Forest classifier.

It is used by the URL prediction module to classify extracted URL features.

#### `url_features.joblib`

A supporting feature artifact generated by the URL training process.

The runtime URL predictor uses the feature extraction implementation and ordered feature names defined in `app/ml/url_features.py`.

#### `url_metrics.json`

Stores the evaluation results generated by the URL training script.

It includes model evaluation information such as:

- Model name.
- Model type.
- Accuracy.
- Precision.
- Recall.
- F1-score.
- Confusion matrix.
- Dataset information.

---

## 📊 Model Evaluation

Both Machine Learning pipelines evaluate their trained classifiers using a separate test dataset.

The training scripts calculate the following performance metrics:

### Accuracy

Measures the proportion of correct predictions among all predictions.

### Precision

Measures how many positive predictions are actually positive.

### Recall

Measures how many actual positive samples are correctly identified.

### F1-score

Provides a combined measure of precision and recall.

### Confusion Matrix

Summarizes classification results by comparing actual and predicted labels.

### Evaluation Storage

Evaluation results are stored separately:

| Model | Metrics File |
|---|---|
| Email Model | `email_metrics.json` |
| URL Model | `url_metrics.json` |

These JSON files are generated by the corresponding training scripts.

Actual evaluation values should be read from the current metrics files because they may change when models are retrained.

---

## 🔄 Prediction Workflow

### URL Detection Workflow

```mermaid
flowchart TD
    A["User Submits URL"] --> B["URL Validation"]
    B --> C["URL Feature Extraction"]
    C --> D["30 Ordered Features"]
    D --> E["Load URL Model"]
    E --> F["Random Forest Prediction"]
    F --> G["Prediction and Probability"]
    G --> H["Phishing / Legitimate"]
    H --> I["Risk Level and Confidence"]
    I --> J["Backend Scan Storage"]
```

### Email Detection Workflow

```mermaid
flowchart TD
    A["User Submits Email"] --> B["Subject and Body Validation"]
    B --> C["Email Text Preprocessing"]
    C --> D["Load TF-IDF Vectorizer"]
    D --> E["Numerical Feature Transformation"]
    E --> F["Load Email Model"]
    F --> G["Logistic Regression Prediction"]
    G --> H["Suspicious / Legitimate"]
    H --> I["Prediction Confidence"]
    I --> J["Backend Scan Storage"]
```

---

## ⚙️ Model Loading and Runtime Dependencies

The backend loads the trained model artifacts through dedicated prediction modules.

| Prediction Module | Model Artifacts |
|---|---|
| `app/ml/email_predictor.py` | `email_model.joblib`, `email_vectorizer.joblib` |
| `app/ml/url_predictor.py` | `url_model.joblib` |

### Email Model Loading

The email prediction module:

1. Checks the required model files.
2. Loads the trained classifier.
3. Loads the fitted TF-IDF vectorizer.
4. Preprocesses incoming email content.
5. Transforms text into TF-IDF features.
6. Generates the classification and probability information.

### URL Model Loading

The URL prediction module:

1. Checks for the required URL model artifact.
2. Loads the trained Random Forest classifier.
3. Extracts URL features using the URL feature extraction module.
4. Arranges extracted values using the expected feature names.
5. Generates the classification and probability information.
6. Calculates the corresponding risk level.

### Important Runtime Requirement

The trained artifacts must remain in the expected `trained_models/` directory.

Do not rename, move, or remove runtime-required model files without updating the corresponding backend loading implementation.

---

## 🚀 Model Training

The training scripts are located in:

```text
backend/training/
```

### Train the Email Model

Run from the backend directory:

```bash
python training/train_email_model.py
```

The training process:

1. Loads the configured email CSV datasets.
2. Validates required columns and labels.
3. Combines available email text.
4. Removes duplicates and unsuitable records.
5. Applies text preprocessing.
6. Splits the dataset into training and testing subsets.
7. Fits the TF-IDF vectorizer.
8. Trains the Logistic Regression classifier.
9. Evaluates the model.
10. Saves the trained model, vectorizer, and evaluation metrics.

### Train the URL Model

Run from the backend directory:

```bash
python training/train_url_model.py
```

The training process:

1. Loads the configured URL dataset.
2. Validates URL and label columns.
3. Removes null values and duplicates.
4. Validates binary labels.
5. Extracts URL features.
6. Converts dataset labels into the model's internal label mapping.
7. Splits the data into training and testing subsets.
8. Trains the Random Forest classifier.
9. Evaluates the model.
10. Saves the model, supporting feature artifact, and metrics.

### Training Output

| Model | Generated Files |
|---|---|
| Email | `email_model.joblib` |
| Email | `email_vectorizer.joblib` |
| Email | `email_metrics.json` |
| URL | `url_model.joblib` |
| URL | `url_features.joblib` |
| URL | `url_metrics.json` |

> Retraining updates the corresponding artifacts. Keep a safe backup before replacing models used by the running application.

---

## 📂 Dataset Information

The training scripts use datasets stored outside the `trained_models/` directory.

### Email Dataset

The email training script uses the configured CSV datasets:

- `CEAS_08.csv`
- `Enron.csv`
- `Ling.csv`
- `SpamAssasin.csv`

The script expects a `label` column and uses available combined text or subject/body information.

### URL Dataset

The URL training script uses:

`PhiUSIIL_Phishing_URL_Dataset.csv`

The training script expects URL and label columns.

### Dataset Separation

Datasets are maintained separately from serialized model artifacts.

This separation helps keep the trained model directory focused on runtime model files and evaluation results.

---

## 🗂️ Backup Artifacts

The directory:

```text
backup_before_url_fix/
```

contains previously saved URL model artifacts:

- `url_model.joblib`
- `url_features.joblib`
- `url_metrics.json`

These files are retained as local backup copies.

They are not used by the normal URL prediction loading path.

The backup directory should remain separate from the current runtime artifacts.

---

## ⚠️ Important Notes

1. The email model requires both `email_model.joblib` and `email_vectorizer.joblib`.
2. The URL model requires `url_model.joblib` and the compatible feature extraction implementation.
3. Model artifacts must remain compatible with the training and prediction code.
4. The email and URL classifiers use different algorithms and input-processing pipelines.
5. The URL model uses 30 extracted features in a defined order.
6. The email model uses a fitted TF-IDF vectorizer.
7. Evaluation metrics may change after retraining.
8. The metrics JSON files should be updated whenever the corresponding model is retrained.
9. Backup artifacts should not replace the current model files without proper verification.
10. Dataset files are stored separately from this directory.
11. Joblib files should only be loaded from trusted sources because serialized Python objects can execute code during deserialization.
12. Model artifacts should be versioned together with their compatible preprocessing and feature extraction code.

---

## 🔮 Future Improvements

The following improvements may be considered in future development phases:

- Explainable AI for prediction transparency.
- Advanced NLP-based email analysis.
- External threat intelligence enrichment.
- Improved feature engineering.
- Model comparison and experimentation.
- Continuous model evaluation.
- Threat campaign detection.
- Advanced model monitoring.

These are future development possibilities and are not represented as currently implemented model capabilities.

---

## 📚 Related Documentation

| Documentation | Description |
|---|---|
| [Backend README](../README.md) | Backend architecture, API, database, and setup. |
| [Main Project README](../../README.md) | Overall CYBERNEX project introduction. |
| [Machine Learning Documentation](../../docs/machine_learning.md) | Machine Learning methodology and model details. |
| [Dataset Documentation](../../docs/) | Project-level dataset and related documentation. |

---

<p align="center">

  **CYBERNEX — Intelligent Detection. Stronger Digital Security.**

  <strong>Maintained by Sonal Rai</strong>

</p>