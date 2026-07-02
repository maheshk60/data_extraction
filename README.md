# Excel Data Extractor

Upload Excel files (.xlsx / .xls), view all sheet data in a table, and download as CSV.

## Tech Stack

- **Backend**: Flask + pandas + openpyxl
- **Frontend**: React (CRA)

## Project Structure

```
file_extractor/
├── backend/
│   ├── app/
│   │   ├── __init__.py          # Flask app factory
│   │   ├── routes/
│   │   │   └── extractor.py     # /api/extract  /api/download
│   │   └── services/
│   │       └── extractor.py     # pandas extraction logic
│   ├── run.py                   # Flask entry point
│   └── .env
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── extractor.js     # fetch calls
│   │   ├── components/
│   │   │   ├── DropZone.js
│   │   │   └── SheetTable.js
│   │   ├── pages/
│   │   │   └── Home.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── requirements.txt
```

## Setup & Run

### Backend
```bash
pip install -r requirements.txt
cd backend
python run.py
```
Runs at http://localhost:5000

### Frontend
```bash
cd frontend
npm install
npm start
```
Runs at http://localhost:3000

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/extract` | Upload Excel → JSON with all sheets/rows |
| POST | `/api/download` | Upload Excel → CSV file download |
