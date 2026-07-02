from flask import Blueprint, request, jsonify, Response
from ..services.extractor import allowed_file, parse_excel, sheets_to_json, sheets_to_csv

extractor_bp = Blueprint("extractor", __name__)


def _get_file():
    if "file" not in request.files:
        return None, (jsonify({"error": "No file provided"}), 400)
    f = request.files["file"]
    if not allowed_file(f.filename):
        return None, (jsonify({"error": "Only .xlsx and .xls files are supported"}), 400)
    return f, None


@extractor_bp.route("/extract", methods=["POST"])
def extract():
    f, err = _get_file()
    if err:
        return err

    sheets = parse_excel(f)
    return jsonify({
        "filename": f.filename,
        "sheet_count": len(sheets),
        "sheets": sheets_to_json(sheets),
    })


@extractor_bp.route("/download", methods=["POST"])
def download():
    f, err = _get_file()
    if err:
        return err

    sheets = parse_excel(f)
    csv_data = sheets_to_csv(sheets)

    return Response(
        csv_data,
        mimetype="text/csv",
        headers={"Content-Disposition": "attachment; filename=extracted.csv"},
    )
