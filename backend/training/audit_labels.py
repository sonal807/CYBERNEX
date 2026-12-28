
from pathlib import Path
from collections import Counter
import pandas as pd

ROOT = Path(__file__).resolve().parents[2]

DATASETS = {
    "URL": ROOT / "dataset" / "url",
    "EMAIL": ROOT / "dataset" / "email"
}

TEXT_COLUMNS = [
    "URL", "text_combined", "subject", "body"
]


def audit_file(file_path):
    print("\n" + "=" * 75)
    print("DATASET:", file_path.name)
    print("=" * 75)

    label_counts = Counter()
    missing_counts = Counter()
    samples = {}
    total_rows = 0
    columns = None

    try:
        for chunk in pd.read_csv(
            file_path,
            chunksize=25000,
            low_memory=False
        ):
            columns = list(chunk.columns)
            total_rows += len(chunk)

            if "label" not in chunk.columns:
                print("WARNING: No label column found!")
                return

            label_counts.update(
                chunk["label"].value_counts(dropna=False).to_dict()
            )

            for col in TEXT_COLUMNS:
                if col in chunk.columns:
                    missing_counts[col] += int(chunk[col].isna().sum())

            for label in chunk["label"].dropna().unique():
                if label not in samples:
                    row = chunk[chunk["label"] == label].iloc[0]

                    text_col = next(
                        (c for c in TEXT_COLUMNS if c in chunk.columns),
                        None
                    )

                    samples[label] = (
                        str(row[text_col])[:200]
                        if text_col else "No text column"
                    )

        print("TOTAL ROWS:", total_rows)
        print("COLUMNS:", columns)

        print("\nLABEL DISTRIBUTION:")
        for label, count in label_counts.items():
            print(f"Label {label}: {count} rows")

        print("\nMISSING TEXT VALUES:")
        for col, count in missing_counts.items():
            print(f"{col}: {count}")

        print("\nSAMPLE TEXT BY LABEL:")
        for label, sample in samples.items():
            print(f"\nLabel {label}:")
            print(sample)

    except Exception as error:
        print("ERROR:", error)


def main():
    for category, folder in DATASETS.items():
        print("\n\n########", category, "DATASETS ########")

        for file_path in sorted(folder.glob("*.csv")):
            audit_file(file_path)

    print("\n\nLABEL AUDIT COMPLETED")


if __name__ == "__main__":
    main()
