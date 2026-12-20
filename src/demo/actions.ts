import { toast } from "@/components/ui/sonner";

/** For buttons whose feature needs a backend that doesn't exist yet. Replace with the real action. */
export const notReady = (action: string) =>
  toast(`"${action}" isn't available yet`, { description: "It will work once the Anoneurx server is connected." });

export const downloadCsv = (name: string, rows: string[][]) => {
  // A leading =, +, - or @ would run as a formula in Excel.
  const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
  const blob = new Blob(["\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${name}-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};

/** Saves the tables shown on this page as a CSV file. */
export const exportPage = (action = "Export") => {
  const tables = [...document.querySelectorAll<HTMLTableElement>("main table")].filter((t) => t.offsetParent !== null);
  if (!tables.length) return notReady(action);
  const rows = tables.flatMap((t, i) => [...(i ? [[]] : []), ...[...t.rows].map((r) => [...r.cells].map((c) => c.innerText.replace(/\s+/g, " ").trim()))]);
  downloadCsv(location.pathname.split("/").filter(Boolean).join("-") || "dashboard", rows);
  toast("Export ready", { description: "The table on this page was saved as a CSV file." });
};
