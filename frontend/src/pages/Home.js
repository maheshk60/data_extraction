import React, { useState } from "react";
import DropZone from "../components/DropZone";
import SheetTable from "../components/SheetTable";
import { extractExcel, downloadCSV } from "../api/extractor";

const SIDEBAR_FULL = 240;
const SIDEBAR_MINI = 56;

const NAV_ITEMS = [
  { icon: "📤", label: "Upload & Extract" },
  { icon: "📋", label: "Sheet Viewer" },
  { icon: "⬇️", label: "Download CSV" },
  { icon: "⚙️", label: "Settings" },
];

const SIDEBAR_BG = "linear-gradient(135deg, #0f172a 0%, #1e3a5f 45%, #0e7490 100%)";

export default function Home() {
  const [result, setResult]           = useState(null);
  const [activeSheet, setActiveSheet] = useState(null);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState(null);
  const [currentFile, setCurrentFile] = useState(null);
  const [collapsed, setCollapsed]     = useState(false);
  const [activeNav, setActiveNav]     = useState(0);

  async function handleFile(file) {
    setError(null);
    setResult(null);
    setCurrentFile(file);
    setLoading(true);
    try {
      const data = await extractExcel(file);
      setResult(data);
      setActiveSheet(data.sheets[0]?.name || null);
      setActiveNav(1);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDownload() {
    try {
      await downloadCSV(currentFile);
    } catch (e) {
      setError(e.message);
    }
  }

  const sheet = result?.sheets.find((s) => s.name === activeSheet);
  const sideW = collapsed ? SIDEBAR_MINI : SIDEBAR_FULL;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>

      {/* ── TOP BAR ── */}
      <header style={{
        height: 62,
        flexShrink: 0,
        background: SIDEBAR_BG,
        display: "flex",
        alignItems: "center",
        padding: "0 1.5rem 0 0",
        boxShadow: "0 2px 12px rgba(30,27,75,0.4)",
        zIndex: 100,
      }}>
        {/* Left logo mark */}
        <div style={{
          width: sideW,
          flexShrink: 0,
          transition: "width 0.25s ease",
          height: "100%",
          borderRight: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
        }}>
          {!collapsed && (
            <span style={{ color: "rgba(255,255,255,0.9)", fontWeight: 800, fontSize: "0.95rem", letterSpacing: "0.03em", whiteSpace: "nowrap" }}>
              📂 DataLedger
            </span>
          )}
          {collapsed && (
            <span style={{ fontSize: "1.3rem" }}>📂</span>
          )}
        </div>

        {/* Center title */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: "1.2rem", letterSpacing: "0.04em" }}>
            CKPSCA &amp; CO
          </div>
        </div>

        {/* Right badge */}
        <div style={{
          background: "rgba(255,255,255,0.12)",
          color: "rgba(255,255,255,0.85)",
          padding: "0.3rem 0.9rem",
          borderRadius: 999,
          fontSize: "0.78rem",
          fontWeight: 500,
          whiteSpace: "nowrap",
        }}>
          Flask + React
        </div>
      </header>

      {/* ── BODY ── */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* ── SIDEBAR ── */}
        <aside style={{
          width: sideW,
          flexShrink: 0,
          transition: "width 0.25s ease",
          background: SIDEBAR_BG,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "2px 0 12px rgba(0,0,0,0.2)",
        }}>

          {/* Nav label row — NAVIGATION text + toggle button at the right edge */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "space-between",
            padding: collapsed ? "1rem 0" : "1.1rem 0.8rem 0.7rem 1.2rem",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            flexShrink: 0,
          }}>
            {!collapsed && (
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Navigation
              </span>
            )}
            <button
              onClick={() => setCollapsed((c) => !c)}
              title={collapsed ? "Expand" : "Collapse"}
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "none",
                borderRadius: 7,
                color: "rgba(255,255,255,0.75)",
                width: 28,
                height: 28,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.85rem",
                flexShrink: 0,
                transition: "background 0.15s",
              }}
            >
              {collapsed ? "»" : "«"}
            </button>
          </div>

          {/* Nav items */}
          <nav style={{ padding: collapsed ? "0.8rem 0" : "0.6rem 0.7rem", flex: 1 }}>
            {NAV_ITEMS.map((item, i) => (
              <button
                key={i}
                onClick={() => setActiveNav(i)}
                title={collapsed ? item.label : ""}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: collapsed ? "center" : "flex-start",
                  gap: "0.75rem",
                  width: "100%",
                  padding: collapsed ? "0.75rem 0" : "0.65rem 0.9rem",
                  borderRadius: collapsed ? 0 : 10,
                  border: "none",
                  background: activeNav === i
                    ? collapsed ? "rgba(99,102,241,0.4)" : "rgba(99,102,241,0.35)"
                    : "transparent",
                  color: activeNav === i ? "#fff" : "rgba(255,255,255,0.55)",
                  fontWeight: activeNav === i ? 600 : 400,
                  fontSize: collapsed ? "1.2rem" : "0.9rem",
                  cursor: "pointer",
                  textAlign: "left",
                  marginBottom: 2,
                  transition: "all 0.15s",
                  borderLeft: activeNav === i && collapsed ? "3px solid #818cf8" : "3px solid transparent",
                }}
              >
                <span style={{ fontSize: collapsed ? "1.2rem" : "1rem", flexShrink: 0 }}>{item.icon}</span>
                {!collapsed && item.label}
              </button>
            ))}
          </nav>

          {/* Footer info — only when expanded */}
          {!collapsed && (
            <div style={{
              margin: "0 0.7rem 1rem",
              padding: "0.85rem",
              background: "rgba(99,102,241,0.18)",
              borderRadius: 10,
              border: "1px solid rgba(99,102,241,0.28)",
            }}>
              <div style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.8rem", fontWeight: 600, marginBottom: 4 }}>
                💡 Supported formats
              </div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem", lineHeight: 1.6 }}>
                .xlsx — Excel 2007+<br />
                .xls &nbsp;— Excel 97-2003
              </div>
            </div>
          )}
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main style={{ flex: 1, overflow: "auto", background: "#f1f5f9" }}>

          {/* Welcome hero */}
          <div style={{
            background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 45%, #0e7490 100%)",
            padding: "2.8rem 2.5rem 3.2rem",
            margin: "1.2rem 1.5rem 0",
            borderRadius: 16,
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(14,116,144,0.18)",
          }}>
            <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(99,102,241,0.15)" }} />
            <div style={{ position: "absolute", bottom: -30, right: 120, width: 120, height: 120, borderRadius: "50%", background: "rgba(139,92,246,0.12)" }} />
            <div style={{ position: "relative" }}>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "0.5rem" }}>
                Excel Data Extractor
              </div>
              <h1 style={{ color: "#fff", fontSize: "1.9rem", fontWeight: 800, lineHeight: 1.2, marginBottom: "0.6rem" }}>
                Welcome Back 👋
              </h1>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.95rem", maxWidth: 480, lineHeight: 1.6 }}>
                Upload an Excel file below to instantly view all sheets, explore your data, and export it as CSV.
              </p>
              <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.4rem", flexWrap: "wrap" }}>
                {[["📊", ".xlsx & .xls"], ["📋", "All sheets"], ["⬇️", "CSV export"]].map(([icon, label]) => (
                  <div key={label} style={{
                    background: "rgba(255,255,255,0.1)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 999,
                    padding: "0.3rem 0.9rem",
                    color: "rgba(255,255,255,0.8)",
                    fontSize: "0.8rem",
                    display: "flex", alignItems: "center", gap: "0.4rem",
                  }}>
                    {icon} {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upload section */}
          <div style={{ padding: "2rem 1.5rem 0" }}>
            <div style={{ marginBottom: "0.75rem" }}>
              <span style={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b" }}>Upload your file</span>
              <span style={{ color: "#94a3b8", fontSize: "0.85rem", marginLeft: 8 }}>Drag & drop or click to browse</span>
            </div>
            <DropZone onFile={handleFile} loading={loading} />
          </div>

          <div style={{ padding: "0 1.5rem" }}>
            {error && (
              <div style={{ background: "#fef2f2", color: "#b91c1c", borderRadius: 10, padding: "0.8rem 1rem", marginTop: "1rem" }}>
                ⚠️ {error}
              </div>
            )}

            {result && (
              <div style={{ marginTop: "1.8rem", paddingBottom: "2rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                  <div>
                    <strong>{result.filename}</strong>
                    <span style={{ color: "#6b7280", fontSize: "0.9rem", marginLeft: 8 }}>
                      {result.sheet_count} sheet(s) · {sheet?.row_count ?? 0} rows
                    </span>
                  </div>
                  <button
                    onClick={handleDownload}
                    style={{
                      background: "linear-gradient(90deg,#6366f1,#8b5cf6)",
                      color: "#fff", border: "none",
                      borderRadius: 10, padding: "0.55rem 1.3rem",
                      fontWeight: 600, cursor: "pointer", fontSize: "0.9rem",
                      boxShadow: "0 2px 8px rgba(99,102,241,0.35)",
                    }}
                  >
                    ⬇️ Download CSV
                  </button>
                </div>

                <div style={{ display: "flex", gap: 8, marginBottom: "1rem", flexWrap: "wrap" }}>
                  {result.sheets.map((s) => (
                    <button
                      key={s.name}
                      onClick={() => setActiveSheet(s.name)}
                      style={{
                        padding: "0.4rem 1rem",
                        borderRadius: 8,
                        border: "1.5px solid",
                        borderColor: activeSheet === s.name ? "#6366f1" : "#e2e8f0",
                        background: activeSheet === s.name ? "#6366f1" : "#fff",
                        color: activeSheet === s.name ? "#fff" : "#1e293b",
                        fontWeight: 500,
                        fontSize: "0.88rem",
                        cursor: "pointer",
                      }}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>

                <SheetTable sheet={sheet} />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
