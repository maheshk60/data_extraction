import React, { useRef, useState } from "react";

export default function DropZone({ onFile, loading }) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef();

  const handle = (file) => {
    if (file) onFile(file);
  };

  return (
    <div
      onClick={() => inputRef.current.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handle(e.dataTransfer.files[0]); }}
      style={{
        border: `2px dashed ${dragging ? "#4f46e5" : "#c7d2fe"}`,
        borderRadius: 14,
        background: dragging ? "#eef2ff" : "#f8faff",
        padding: "2.5rem",
        textAlign: "center",
        cursor: "pointer",
        transition: "all .2s",
      }}
    >
      <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>📂</div>
      <div style={{ fontWeight: 600, marginBottom: "0.3rem" }}>
        {loading ? "Extracting…" : "Drop an Excel file here or click to browse"}
      </div>
      <div style={{ color: "#6b7280", fontSize: "0.85rem" }}>.xlsx and .xls supported</div>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls"
        style={{ display: "none" }}
        onChange={(e) => handle(e.target.files[0])}
      />
    </div>
  );
}
