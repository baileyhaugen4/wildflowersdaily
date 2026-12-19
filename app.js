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

function greetingFor(hour) {
  if (hour >= 4 && hour < 12) return "Good morning, Mom";
  if (hour >= 12 && hour < 17) return "Good afternoon, Mom";
  if (hour >= 17 && hour < 22) return "Good evening, Mom";
  return "Good night, Mom";
}

// Bible marking. In days.js, "marked" holds the verse with marks:
//   ==highlight==   __underline__   ++double underline++   ~~wavy~~
//   ((circle))   [[box]]   <<brackets>>   {*} star   {{handwritten note}}
const MARKS = [
  [/==(.+?)==/g, "mk-hl"], [/__(.+?)__/g, "mk-u"], [/\+\+(.+?)\+\+/g, "mk-uu"],
  [/~~(.+?)~~/g, "mk-w"], [/\(\((.+?)\)\)/g, "mk-c"], [/\[\[(.+?)\]\]/g, "mk-b"],
  [/<<(.+?)>>/g, "mk-br"],
];
function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function stripMarks(m) {
  let t = m.replace(/\{\{.*?\}\}/g, "").replace(/\{\*\}/g, "");
  for (const [re] of MARKS) t = t.replace(re, "$1");
  return t;
}
function renderMarks(m) {
  const notes = [];
  let t = m.replace(/\{\{(.*?)\}\}/g, (_, n) => { notes.push(n); return ""; });
  t = t.replace(/<</g, "\u0001").replace(/>>/g, "\u0002");
  t = escapeHtml(t).replace(/\u0001/g, "<<").replace(/\u0002/g, ">>");
  t = t.replace(/\{\*\}/g, '<span class="mk-star">&#10033;</span>');
  for (const [re, cls] of MARKS) t = t.replace(re, '<span class="' + cls + '">$1</span>');
  return { html: t, notes };
}

if (typeof document !== "undefined" && document.getElementById("stage")) {
  // Test any date by adding ?date=2027-01-03 to the address (and &hour=20 for the greeting)
  const qs = new URLSearchParams(location.search);
  const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v || "");
  const override = qs.get("date");
  const realToday = isDate(override) ? override : localToday();
  // Looking back at an earlier day (?day=YYYY-MM-DD). Future days stay hidden.
  const asked = qs.get("day");
  const today = isDate(asked) && asked >= START_DATE && asked < realToday ? asked : realToday;
  const hour = qs.has("hour") ? Number(qs.get("hour")) : new Date().getHours();
  const result = pickDay(today, START_DATE, DAYS);

  const $ = (id) => document.getElementById(id);
  const stage = $("stage"), panel = $("panel"), verse = $("verse"), ref = $("ref"), badge = $("badge");
  $("greeting").textContent = greetingFor(hour);

  // Marking guide: tap the "i" to open or close it, tap anywhere else to close
  const guide = $("guide");
  $("guideBtn").addEventListener("click", (ev) => { ev.stopPropagation(); guide.classList.toggle("open"); });
  document.addEventListener("click", (ev) => { if (!guide.contains(ev.target)) guide.classList.remove("open"); });

  if (result.state === "verse") {
    const e = result.entry;
    const fade = e.fade || ["#fde8ef", "#f6d5e3"];
    const img = e.bg ? 'url("backgrounds/' + e.bg + '"), ' : "";
    stage.style.backgroundImage = img + "linear-gradient(160deg, " + fade[0] + ", " + fade[1] + ")";
    panel.style.background = e.panel;
    panel.style.color = e.color;
    panel.classList.toggle("gold", e.frame === "gold");
    panel.classList.toggle("pink", e.frame === "pink");
    panel.classList.toggle("purple", e.frame === "purple");
    $("label").textContent = e.label || "";
    if (e.butterflies && typeof startButterflies === "function") startButterflies();
    if (e.effect && typeof startEffect === "function") startEffect(e.effect);

    if (e.marked && stripMarks(e.marked) === e.text) {
      const r = renderMarks(e.marked);
      const q = /[\u201C\u201D]/.test(e.text) ? ["", ""] : ["&ldquo;", "&rdquo;"];
      verse.innerHTML = q[0] + r.html + q[1] +
        r.notes.map((n) => '<span class="mk-note hand">' + escapeHtml(n) + "</span>").join("");
    } else {
      verse.textContent = /[\u201C\u201D]/.test(e.text) ? e.text : "\u201C" + e.text + "\u201D"; // marks missing or don't match: show it plain
    }
    ref.textContent = "\u2014 " + e.ref + " \u2014";
    if (result.day === DAYS.length) $("keep").classList.add("show"); // last day: offer the keepsake
    badge.textContent = "Day " + result.day + " of 365";
    document.title = "Wildflowers Daily \u2013 " + e.ref;

    if (e.voice) {
      const btn = $("voice"), audio = $("voiceAudio");
      audio.src = e.voice;
      btn.classList.add("show");
      btn.addEventListener("click", () => { audio.paused ? audio.play() : audio.pause(); });
      audio.addEventListener("play", () => { btn.innerHTML = "&#10074;&#10074; Pause"; });
      audio.addEventListener("pause", () => { btn.innerHTML = "&#9654; A message from Bear"; });
      audio.addEventListener("ended", () => { btn.innerHTML = "&#9654; Play again"; });
    }
    const shift = (dateStr, n) => {
      const [y, m, d] = dateStr.split("-").map(Number);
      const t = new Date(Date.UTC(y, m - 1, d + n));
      return t.toISOString().slice(0, 10);
    };
    const link = (dateStr) => {
      const p = new URLSearchParams();
      if (isDate(override)) p.set("date", override);
      if (dateStr !== realToday) p.set("day", dateStr);
      const q = p.toString();
      return location.pathname + (q ? "?" + q : "");
    };
    // Heart: save or unsave the verse being shown
    const heart = $("heart");
    const paintHeart = () => {
      const on = loadHearts().includes(today);
      heart.classList.toggle("on", on);
      heart.querySelector(".ic").innerHTML = on ? "&#9829;" : "&#9825;";
      heart.setAttribute("aria-label", on ? "Unlike this verse" : "Like this verse");
    };
    heart.addEventListener("click", () => {
      const list = loadHearts();
      const i = list.indexOf(today);
      if (i >= 0) list.splice(i, 1); else list.push(today);
      saveHearts(list);
      heart.classList.remove("pop"); void heart.offsetWidth; heart.classList.add("pop");
      paintHeart();
    });
    paintHeart();

    // Previous / next buttons: back as far as Day 1, forward only up to today
    const prevDay = shift(today, -1), nextDay = shift(today, 1);
    if (prevDay >= START_DATE) {
      $("prev").href = link(prevDay);
      $("prev").classList.remove("off");
    }
    if (nextDay <= realToday) {
      $("next").href = link(nextDay); $("next").classList.remove("off");

    }
  } else if (result.state === "before") {
    $("tools").style.display = "none";
    verse.textContent = "Your first verse arrives January 1.";
    ref.textContent = "";
    badge.textContent = "";
  } else {
    verse.textContent = "Today\u2019s verse is on its way. Check back soon.";
    $("tools").style.display = "none";
    $("keep").classList.add("show"); // after the year ends, keep the keepsake available
    ref.textContent = "";
    badge.textContent = "";
  }
  // Show the card only once it is filled in, so it never flashes empty
  requestAnimationFrame(() => $("panel").classList.add("ready"));
} else if (typeof module !== "undefined") {
  module.exports = { dayNumber, pickDay, stripMarks, renderMarks, greetingFor };
}
