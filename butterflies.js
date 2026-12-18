// Monarch butterflies for days marked { butterflies: true } in days.js.
// A few drift up behind the card, and one flies in and rests on its corner.
// In memory of Nana, who loved monarchs.

function monarchSVG(size) {
  const wing =
    // forewing
    '<path d="M2,-3 C9,-28 36,-40 47,-31 C53,-24 41,-7 4,-1 Z" fill="#ec7a1c" stroke="#1d1712" stroke-width="3.2" stroke-linejoin="round"/>' +
    '<path d="M4,-3 C14,-14 26,-24 40,-30 M5,-2 C18,-8 30,-12 44,-20 M14,-14 C20,-18 26,-11 30,-9" fill="none" stroke="#1d1712" stroke-width="1.6"/>' +
    '<path d="M38,-36 C46,-37 52,-30 49,-23" fill="none" stroke="#1d1712" stroke-width="5"/>' +
    '<circle cx="42" cy="-33" r="1.3" fill="#fff"/><circle cx="47" cy="-29" r="1.2" fill="#fff"/><circle cx="49" cy="-24" r="1.1" fill="#fff"/><circle cx="36" cy="-36" r="1.1" fill="#fff"/>' +
    // hindwing
    '<path d="M3,2 C28,-2 42,12 36,25 C29,36 9,30 2,6 Z" fill="#f08a26" stroke="#1d1712" stroke-width="3.2" stroke-linejoin="round"/>' +
    '<path d="M4,4 C16,8 26,16 30,26 M4,5 C12,14 18,22 20,30 M5,3 C20,3 30,8 36,16" fill="none" stroke="#1d1712" stroke-width="1.5"/>' +
    '<circle cx="34" cy="26" r="1.1" fill="#fff"/><circle cx="28" cy="31" r="1.1" fill="#fff"/><circle cx="21" cy="33" r="1" fill="#fff"/>';
  return (
    '<svg viewBox="-55 -45 110 85" width="' + size + '" height="' + size * 0.77 + '" aria-hidden="true">' +
    '<g class="wing wing-r">' + wing + "</g>" +
    '<g class="wing wing-l"><g transform="scale(-1,1)">' + wing + "</g></g>" +
    '<ellipse cx="0" cy="2" rx="2.6" ry="15" fill="#1d1712"/>' +
    '<circle cx="0" cy="-14" r="3" fill="#1d1712"/>' +
    '<path d="M-1,-16 C-4,-26 -8,-30 -11,-33 M1,-16 C4,-26 8,-30 11,-33" fill="none" stroke="#1d1712" stroke-width="1.3" stroke-linecap="round"/>' +
    "</svg>"
  );
}

function startButterflies() {
  const css = document.createElement("style");
  css.textContent = `
    #monarchs { position: fixed; inset: 0; pointer-events: none; z-index: 3; overflow: hidden; }
    #panel { position: relative; z-index: 1; }
    .monarch { position: absolute; left: 0; top: 0; will-change: transform; }
    .monarch .wing { transform-box: view-box; transform-origin: 0 0; animation: flap 0.32s ease-in-out infinite alternate; }
    .monarch.slow .wing { animation-duration: 0.45s; }
    @keyframes flap { from { transform: scaleX(1); } to { transform: scaleX(0.18); } }
    .monarch.resting { position: absolute; z-index: 2; }
    .monarch.resting .wing { animation: rest 3.2s ease-in-out infinite alternate; }
    @keyframes rest { 0%, 55% { transform: scaleX(1); } 100% { transform: scaleX(0.45); } }
    @media (prefers-reduced-motion: reduce) { .monarch .wing, .monarch.resting .wing { animation: none; } }
  `;
  document.head.appendChild(css);

  const panel = document.getElementById("panel");
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // One monarch comes to rest on the top-left corner of the card
  const rest = document.createElement("div");
  rest.className = "monarch resting";
  rest.innerHTML = monarchSVG(58);
  rest.style.left = "-6px";
  rest.style.top = "-32px";
  rest.style.transform = "rotate(-28deg)";
  panel.appendChild(rest);

  if (reduce) return;

  // Fly the resting one in from off screen first
  const pr = panel.getBoundingClientRect();
  const sx = -80 - pr.left, sy = window.innerHeight * 0.35 - pr.top;
  rest.animate(
    [
      { transform: `translate(${sx}px, ${sy}px) rotate(20deg)`, offset: 0 },
      { transform: `translate(${sx * 0.45}px, ${sy * 0.2 - 60}px) rotate(-5deg)`, offset: 0.55 },
      { transform: "translate(0, 0) rotate(-28deg)", offset: 1 },
    ],
    { duration: 4200, delay: 1200, easing: "ease-out", fill: "backwards" }
  );
  const wings = rest.querySelectorAll(".wing");
  wings.forEach((w) => (w.style.animation = "flap 0.32s ease-in-out infinite alternate"));
  setTimeout(() => wings.forEach((w) => (w.style.animation = "")), 5400);

  // A few more drift up the screen, over the card, on and off
  const layer = document.createElement("div");
  layer.id = "monarchs";
  document.body.prepend(layer);

  const flyers = [];
  for (let i = 0; i < 4; i++) {
    const el = document.createElement("div");
    el.className = "monarch" + (i % 2 ? " slow" : "");
    el.innerHTML = monarchSVG(36 + Math.random() * 16);
    layer.appendChild(el);
    flyers.push({ el, t: -i * 4.5 - Math.random() * 2, dur: 0, x0: 0, drift: 0, sway: 0, phase: 0 });
  }
  function reset(f) {
    const W = window.innerWidth;
    f.dur = 11 + Math.random() * 6;
    f.x0 = Math.random() * W;
    f.drift = (Math.random() - 0.5) * W * 0.6;
    f.sway = 25 + Math.random() * 40;
    f.phase = Math.random() * 6.28;
  }
  flyers.forEach(reset);

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const H = window.innerHeight;
    for (const f of flyers) {
      f.t += dt;
      if (f.t < 0) { f.el.style.opacity = 0; continue; }
      if (f.t > f.dur) { f.t = -3 - Math.random() * 5; reset(f); continue; }
      const p = f.t / f.dur;
      const x = f.x0 + f.drift * p + Math.sin(p * 9 + f.phase) * f.sway;
      const y = H + 40 - p * (H + 120) + Math.sin(p * 23 + f.phase) * 8;
      const dx = f.drift / f.dur + Math.cos(p * 9 + f.phase) * f.sway * 9 / f.dur;
      const tilt = Math.max(-35, Math.min(35, dx * 0.4));
      f.el.style.opacity = 1;
      f.el.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
