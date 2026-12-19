// Little celebrations for a few special days, set with { effect: "..." } in days.js
//   "sunrise"   Easter: soft sun rays slowly turning behind the card
//   "fireworks" Fourth of July: fireworks burst behind the card (tap the background for more)
//   "cake"      Her birthday: confetti (tap the background for more)

function startEffect(kind) {
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = document.createElement("style");
  css.textContent = `
    #panel { position: relative; z-index: 1; }
    .fx-layer { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; }
    .fx-top { z-index: 3; }
  `;
  document.head.appendChild(css);
  if (kind === "sunrise") sunrise(reduce);
  if (kind === "fireworks") fireworks(reduce);
  if (kind === "cake") cake(reduce);
}

function fxCanvas(cls) {
  const c = document.createElement("canvas");
  c.className = "fx-layer" + (cls ? " " + cls : "");
  document.body.prepend(c);
  const ctx = c.getContext("2d");
  const fit = () => {
    const r = window.devicePixelRatio || 1;
    c.width = innerWidth * r; c.height = innerHeight * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
  };
  fit(); addEventListener("resize", fit);
  return ctx;
}

// ---------- Easter sunrise ----------
function sunrise(reduce) {
  const s = document.createElement("style");
  s.textContent = `
    .sun-wrap { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
    .sun-sky { position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(255,196,120,0.75), rgba(255,226,170,0.35) 45%, rgba(255,240,210,0) 75%);
      animation: skyUp 6s ease-out both; }
    .sun-rays { position: absolute; left: 50%; bottom: -60vmax; width: 200vmax; height: 200vmax; margin-left: -100vmax;
      background: repeating-conic-gradient(from 0deg, rgba(255,236,170,0.32) 0deg 6deg, rgba(255,236,170,0) 6deg 18deg);
      -webkit-mask: radial-gradient(circle, #000 8%, transparent 52%); mask: radial-gradient(circle, #000 8%, transparent 52%);
      animation: raysUp 6s ease-out both, spin 90s linear infinite; }
    .sun-disc { position: absolute; left: 50%; bottom: -18vmax; width: 44vmax; height: 44vmax; margin-left: -22vmax; border-radius: 50%;
      background: radial-gradient(circle, #fff8dc 0%, #ffe08a 30%, rgba(255,190,90,0.55) 55%, rgba(255,170,80,0) 70%);
      animation: discUp 6s ease-out both; }
    @keyframes skyUp { from { opacity: 0; } to { opacity: 1; } }
    @keyframes discUp { from { transform: translateY(30vmax); opacity: 0.3; } to { transform: translateY(0); opacity: 1; } }
    @keyframes raysUp { from { opacity: 0; } 40% { opacity: 0; } to { opacity: 1; } }
    @keyframes spin { to { rotate: 360deg; } }
    @media (prefers-reduced-motion: reduce) { .sun-sky, .sun-disc, .sun-rays { animation: none; } }
  `;
  document.head.appendChild(s);
  const w = document.createElement("div");
  w.className = "sun-wrap";
  w.innerHTML = '<div class="sun-rays"></div>';
  document.body.prepend(w);
}

// ---------- Fourth of July fireworks ----------
function fireworks(reduce) {
  // Dusk settles over the background so the fireworks show up
  const sky = document.createElement("div");
  sky.className = "fx-layer";
  sky.style.cssText = "background:linear-gradient(to bottom,#0b1638 0%,#1b2a5c 55%,#3a3566 100%);opacity:0;transition:opacity 2.5s ease";
  document.body.prepend(sky);
  requestAnimationFrame(() => requestAnimationFrame(() => (sky.style.opacity = 0.92)));
  if (reduce) return;
  const ctx = fxCanvas();
  sky.after(ctx.canvas);
  const colors = ["#e0303e", "#ffffff", "#2f5fd0", "#f4c542", "#ff6b7a", "#7fa8ff"];
  const sparks = [], rockets = [];
  function launch(x, y) {
    const W = innerWidth, H = innerHeight;
    const tx = x != null ? x : W * (0.12 + Math.random() * 0.76);
    const ty = y != null ? y : H * (Math.random() < 0.65 ? 0.06 + Math.random() * 0.16 : 0.78 + Math.random() * 0.12);
    rockets.push({ x: tx + (Math.random() - 0.5) * 40, y: H + 10, tx, ty, c: colors[(Math.random() * colors.length) | 0] });
  }
  function burst(x, y, c) {
    const n = 80 + ((Math.random() * 40) | 0), sp = 2.6 + Math.random() * 1.8;
    const c2 = Math.random() < 0.4 ? colors[(Math.random() * colors.length) | 0] : c;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, v = sp * (0.6 + Math.random() * 0.5);
      sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c: i % 3 ? c : c2, px: x, py: y });
    }
  }
  // A show for the first ~14 seconds, then a quiet one now and then
  let t = 0, next = 1.6, shows = 0;
  document.getElementById("stage").addEventListener("click", (ev) => {
    if (ev.target.closest("#panel")) return;
    launch(ev.clientX, ev.clientY);
  });
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    if (t > next) { launch(); shows++; next = t + (t < 14 ? 0.55 + Math.random() * 0.7 : 3.5 + Math.random() * 4); }
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalCompositeOperation = "lighter";
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += (r.ty - r.y) * 0.075; r.x += (r.tx - r.x) * 0.075;
      ctx.fillStyle = "rgba(255,230,180,0.9)"; ctx.beginPath(); ctx.arc(r.x, r.y, 2, 0, 7); ctx.fill();
      if (Math.abs(r.y - r.ty) < 6) { burst(r.x, r.y, r.c); rockets.splice(i, 1); }
    }
    ctx.lineCap = "round";
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.px = p.x; p.py = p.y;
      p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.045; p.x += p.vx; p.y += p.vy; p.life -= dt * 0.55;
      if (p.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = Math.min(1, p.life * 1.4);
      ctx.strokeStyle = p.c; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(p.x - p.vx * 5, p.y - p.vy * 5); ctx.lineTo(p.x, p.y); ctx.stroke(); ctx.fillStyle = "#fff"; ctx.globalAlpha *= 0.7; ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ---------- Birthday confetti ----------
function cake(reduce) {
  if (reduce) return;
  setTimeout(confetti, 700);
  // Tap anywhere outside the card for another burst
  document.getElementById("stage").addEventListener("click", (ev) => {
    if (!ev.target.closest("#panel")) confetti();
  });
}

function confetti() {
  const ctx = fxCanvas("fx-top");
  const cols = ["#ff4f9a", "#ffc531", "#5aa9ff", "#7fd38a", "#b57bff", "#ff8a3d"];
  const ps = [];
  const W = innerWidth, H = innerHeight;
  for (let i = 0; i < 170; i++) {
    const fromLeft = i % 2 === 0;
    ps.push({
      x: fromLeft ? -10 : W + 10, y: H * (0.55 + Math.random() * 0.2),
      vx: (fromLeft ? 1 : -1) * (3 + Math.random() * 6), vy: -(8 + Math.random() * 8),
      w: 5 + Math.random() * 5, h: 8 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.35,
      c: cols[(Math.random() * cols.length) | 0], sway: Math.random() * 6,
    });
  }
  let t = 0, last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    for (const p of ps) {
      p.vx *= 0.985; p.vy = Math.min(p.vy + 0.32, 3.2);
      p.x += p.vx + Math.sin(t * 3 + p.sway) * 0.6; p.y += p.vy; p.r += p.vr;
      if (p.y < H + 20) alive++;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, Math.cos(t * 6 + p.sway));
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    }
    if (alive) requestAnimationFrame(frame); else ctx.canvas.remove();
  }
  requestAnimationFrame(frame);
}
