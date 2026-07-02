import React from "react";

export default function SheetTable({ sheet }) {
  if (!sheet) return null;

  return (
    <div style={{ overflowX: "auto", borderRadius: 12, border: "1px solid #e5e7eb" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", fontSize: "0.88rem" }}>
        <thead>
          <tr>
            {sheet.columns.map((col, i) => (
              <th
                key={i}
                style={{
                  background: "#f8fafc",
                  padding: "0.65rem 1rem",
                  textAlign: "left",
                  fontWeight: 600,
                  borderBottom: "1px solid #e5e7eb",
                  whiteSpace: "nowrap",
                }}
              >
                {String(col)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sheet.rows.map((row, ri) => (
            <tr key={ri} style={{ background: ri % 2 === 0 ? "#fff" : "#f8fafc" }}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  style={{ padding: "0.55rem 1rem", borderBottom: "1px solid #f1f5f9", whiteSpace: "nowrap" }}
                >
                  {cell === "" || cell == null ? "—" : String(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
