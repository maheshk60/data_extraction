const BASE = "/api";

export async function extractExcel(file) {
  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${BASE}/extract`, { method: "POST", body: form });
  const data = await res.json();

  if (!res.ok) throw new Error(data.error || "Extraction failed");
  return data;
}

export async function downloadCSV(file) {
  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${BASE}/download`, { method: "POST", body: form });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || "Download failed");
  }

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "extracted.csv";
  a.click();
  URL.revokeObjectURL(url);
}
