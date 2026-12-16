// Works out which day it is and fills in the page. Nothing here needs editing.

// Whole days between two YYYY-MM-DD dates (immune to daylight saving shifts)
function dayNumber(todayStr, startStr) {
  const [ty, tm, td] = todayStr.split("-").map(Number);
  const [sy, sm, sd] = startStr.split("-").map(Number);
  const ms = Date.UTC(ty, tm - 1, td) - Date.UTC(sy, sm - 1, sd);
  return Math.round(ms / 86400000) + 1; // 1 on the start date
}

function localToday() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}

// Returns { state: "before" | "verse" | "missing", day, entry }
function pickDay(todayStr, startStr, days) {
  const n = dayNumber(todayStr, startStr);
  if (n < 1) return { state: "before", day: n };
  const entry = days[n - 1];
  if (!entry) return { state: "missing", day: n };
  return { state: "verse", day: n, entry };
}

if (typeof document !== "undefined") {
  // Test any date by adding ?date=2027-01-03 to the address
  const override = new URLSearchParams(location.search).get("date");
  const today = /^\d{4}-\d{2}-\d{2}$/.test(override || "") ? override : localToday();
  const result = pickDay(today, START_DATE, DAYS);

  const stage = document.getElementById("stage");
  const panel = document.getElementById("panel");
  const verse = document.getElementById("verse");
  const ref = document.getElementById("ref");
  const badge = document.getElementById("badge");

  if (result.state === "verse") {
    const e = result.entry;
    const fade = e.fade || ["#fde8ef", "#f6d5e3"];
    const img = e.bg ? 'url("backgrounds/' + e.bg + '"), ' : "";
    stage.style.backgroundImage = img + "linear-gradient(160deg, " + fade[0] + ", " + fade[1] + ")";
    panel.style.background = e.panel;
    panel.style.color = e.color;
    panel.classList.toggle("gold", e.frame === "gold");
    panel.classList.toggle("pink", e.frame === "pink");
    document.getElementById("label").textContent = e.label || "Wildflowers Daily";
    verse.textContent = "“" + e.text + "”";
    ref.textContent = "— " + e.ref + " —";
    badge.textContent = "Day " + result.day + " of 365";
    document.title = "Wildflowers Daily – " + e.ref;
  } else if (result.state === "before") {
    verse.textContent = "Your first verse arrives January 1.";
    ref.textContent = "";
    badge.textContent = "";
  } else {
    verse.textContent = "Today’s verse is on its way. Check back soon.";
    ref.textContent = "";
    badge.textContent = "";
  }
} else {
  module.exports = { dayNumber, pickDay };
}
