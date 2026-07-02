import io
import pandas as pd


ALLOWED_EXTENSIONS = {".xlsx", ".xls"}


def allowed_file(filename: str) -> bool:
    return any(filename.lower().endswith(ext) for ext in ALLOWED_EXTENSIONS)


def parse_excel(file_obj) -> dict[str, pd.DataFrame]:
    return pd.read_excel(file_obj, sheet_name=None, dtype=str)


def sheets_to_json(sheets: dict[str, pd.DataFrame]) -> list[dict]:
    result = []
    for name, df in sheets.items():
        df = df.fillna("")
        result.append({
            "name": name,
            "columns": df.columns.tolist(),
            "rows": df.values.tolist(),
            "row_count": len(df),
        })
    return result


def sheets_to_csv(sheets: dict[str, pd.DataFrame]) -> str:
    buf = io.StringIO()
    for name, df in sheets.items():
        buf.write(f"# Sheet: {name}\n")
        df.to_csv(buf, index=False)
        buf.write("\n")
    return buf.getvalue()
