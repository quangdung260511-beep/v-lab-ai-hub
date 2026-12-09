export type ActivityRecord = {
  id: string;
  kind: "physics" | "chemistry";
  title: string;
  createdAt: string;
  values: Record<string, number | string>;
};

const key = "v-lab-activity-v1";

export function readActivity(): ActivityRecord[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? (value as ActivityRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveActivity(record: Omit<ActivityRecord, "id" | "createdAt">) {
  const next: ActivityRecord = {
    ...record,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(key, JSON.stringify([next, ...readActivity()].slice(0, 100)));
  window.dispatchEvent(new Event("v-lab-activity-change"));
  return next;
}

export function deleteActivity(id: string) {
  localStorage.setItem(key, JSON.stringify(readActivity().filter((record) => record.id !== id)));
  window.dispatchEvent(new Event("v-lab-activity-change"));
}

export function downloadCsv(filename: string, rows: (string | number)[][]) {
  const csv = rows.map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
