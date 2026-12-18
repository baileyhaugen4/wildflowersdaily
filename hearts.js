// Saved favorites ("hearts"). They're kept on her phone, in this browser only.
const HEART_KEY = "wildflowersdaily-hearts";
function loadHearts() {
  try {
    const v = JSON.parse(localStorage.getItem(HEART_KEY) || "[]");
    return Array.isArray(v) ? v.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)) : [];
  } catch (e) {
    return [];
  }
}
function saveHearts(list) {
  try { localStorage.setItem(HEART_KEY, JSON.stringify([...new Set(list)].sort())); } catch (e) {}
}
// Date for a day number (1 = START_DATE), as YYYY-MM-DD
function dateForDay(n) {
  const [y, m, d] = START_DATE.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n - 1)).toISOString().slice(0, 10);
}
function prettyDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}
