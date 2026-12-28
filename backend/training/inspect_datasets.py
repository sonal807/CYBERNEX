
from pathlib import Path
import pandas as pd

# Project root directory
PROJECT_ROOT = Path(__file__).resolve().parents[2]

URL_DIR = PROJECT_ROOT / "dataset" / "url"
EMAIL_DIR = PROJECT_ROOT / "dataset" / "email"


def inspect_csv(file_path):
    print("\n" + "=" * 80)
    print("FILE:", file_path.name)
    print("=" * 80)

    try:
        # Read only first 5 rows for initial inspection
        df = pd.read_csv(file_path, nrows=5, low_memory=False)

        print("\nCOLUMNS:")
        for column in df.columns:
            print("-", column)

        print("\nSAMPLE DATA:")
        print(df.head(3).to_string(max_cols=10, max_colwidth=50))

        print("\nDATA TYPES:")
        print(df.dtypes)

        print("\nTOTAL COLUMNS:", len(df.columns))

    except Exception as error:
        print("Inspection failed:", error)


def main():
    print("\nCYBERNEX DATASET INSPECTION")
    print("=" * 80)

    print("\nURL DATASET")
    url_files = list(URL_DIR.glob("*.csv"))

    for file_path in url_files:
        inspect_csv(file_path)

    print("\n\nEMAIL DATASETS")
    email_files = list(EMAIL_DIR.glob("*.csv"))

    for file_path in email_files:
        inspect_csv(file_path)

    print("\n\nINSPECTION COMPLETED")


if __name__ == "__main__":
    main()
