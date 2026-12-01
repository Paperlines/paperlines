// Citation graph drawn like the app's: boxes labelled "Author 'YY", fill = project colour,
// border = read status, amber + step number = key paper, arrows point from the citing to the cited paper.
// Demo data only (real, well-known papers).
(() => {
  const PROJECTS = [
    { name: "Transformers", fill: "#4361ee", ink: "#fff" },
    { name: "Vision", fill: "#00f5d4", ink: "#062a33" },
    { name: "Language models", fill: "#9b5de5", ink: "#fff" },
    { name: "Training", fill: "#f15bb5", ink: "#2d0a20" },
    { name: "Reinforcement learning", fill: "#4db4f5", ink: "#05263d" },
  ];
  const STATUS = ["#9aa3b2", "#f59e0b", "#16a34a"]; // unread, reading, read
  const AMBER = "#f5b83d";
  // [label, project, status, step (key paper), cites...]
  const P = [
    ["Vaswani ’17", 0, 2, 1, "Bahdanau ’15", "Kingma ’15", "Ioffe ’15"],
    ["Devlin ’19", 0, 2, 2, "Vaswani ’17"],
    ["Bahdanau ’15", 0, 1, 0, "Hochreiter ’97"],
    ["Radford ’19", 2, 2, 0, "Vaswani ’17"],
    ["Brown ’20", 2, 1, 0, "Vaswani ’17", "Radford ’19", "Devlin ’19"],
    ["Liu ’19", 2, 0, 0, "Devlin ’19", "Vaswani ’17"],
    ["Raffel ’20", 2, 0, 0, "Devlin ’19", "Vaswani ’17", "Radford ’19"],
    ["Ouyang ’22", 2, 0, 0, "Brown ’20", "Schulman ’17"],
    ["Hochreiter ’97", 2, 2, 0],
    ["He ’16", 1, 2, 1, "Krizhevsky ’12", "Simonyan ’15", "Ioffe ’15", "Szegedy ’15"],
    ["Dosovitskiy ’21", 1, 2, 0, "Vaswani ’17", "He ’16"],
    ["Krizhevsky ’12", 1, 2, 0],
    ["Simonyan ’15", 1, 0, 0, "Krizhevsky ’12"],
    ["Szegedy ’15", 1, 0, 0, "Krizhevsky ’12"],
    ["LeCun ’15", 1, 2, 0, "Krizhevsky ’12", "Hochreiter ’97"],
    ["Goodfellow ’14", 1, 1, 0, "Srivastava ’14", "Krizhevsky ’12"],
    ["Ioffe ’15", 3, 2, 0],
    ["Kingma ’15", 3, 2, 0],
    ["Srivastava ’14", 3, 0, 0],
    ["Mnih ’15", 4, 2, 0, "Krizhevsky ’12"],
    ["Silver ’16", 4, 1, 0, "Mnih ’15", "LeCun ’15"],
    ["Schulman ’17", 4, 0, 0, "Mnih ’15", "Kingma ’15"],
  ];
  const STEPS = { 1: "Step 1 · Origins", 2: "Step 2" };
  const prefersDark = () => matchMedia("(prefers-color-scheme: dark)").matches;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function make(canvas, { interactive, font, groups }) {
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, dpr = 1, seeded = false;
    const idx = new Map(P.map((p, i) => [p[0], i]));
    const nodes = P.map((p) => ({ label: p[0], proj: p[1], status: p[2], step: p[3], x: 0, y: 0, vx: 0, vy: 0, w: 70, h: font + 12 }));
    const links = [];
    P.forEach((p, i) => p.slice(4).forEach((t) => idx.has(t) && links.push([i, idx.get(t)])));
    const cites = nodes.map(() => new Set()), citedBy = nodes.map(() => new Set());
    links.forEach(([a, b]) => { cites[a].add(b); citedBy[b].add(a); });
    let mouse = null, drag = null, hover = -1, visible = true;

    function measure() {
      ctx.font = `700 ${font}px Inter, system-ui, sans-serif`;
      nodes.forEach((n) => { n.w = ctx.measureText(n.label).width + 20 + (n.step ? 18 : 0); });
    }
    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measure();
      if (!seeded && W) {
        seeded = true;
        nodes.forEach((n) => { n.x = W * (0.15 + Math.random() * 0.7); n.y = H * (0.15 + Math.random() * 0.7); });
        for (let i = 0; i < 300; i++) step();
      }
    }
    function step() {
      const rest = Math.min(W / 5, H / 3.2);
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        let dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy + 60, d = Math.sqrt(d2);
        const f = 2600 / d2;
        let fx = (dx / d) * f, fy = (dy / d) * f;
        const ox = (a.w + b.w) / 2 + 12 - Math.abs(dx), oy = a.h + 12 - Math.abs(dy);
        if (ox > 0 && oy > 0) { // boxes overlap: push apart along the shallower axis
          if (oy < ox) fy += Math.sign(dy || 1) * oy * 0.08; else fx += Math.sign(dx || 1) * ox * 0.08;
        }
        a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
      }
      for (const [i, j] of links) {
        const a = nodes[i], b = nodes[j];
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
        const f = (d - rest) * 0.012;
        a.vx += (dx / d) * f; a.vy += (dy / d) * f; b.vx -= (dx / d) * f; b.vy -= (dy / d) * f;
      }
      const t = performance.now() / 3500;
      nodes.forEach((n, i) => {
        n.vx += (W / 2 - n.x) * 0.0016 + Math.cos(t + i * 1.7) * 0.02;
        n.vy += (H / 2 - n.y) * 0.0035 + Math.sin(t * 1.2 + i * 1.3) * 0.02;
        if (mouse && !drag) {
          const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy) || 1;
          if (d < 110) { n.vx += (dx / d) * (110 - d) * 0.012; n.vy += (dy / d) * (110 - d) * 0.012; }
        }
        if (drag === n) { n.x = mouse.x; n.y = mouse.y; n.vx = n.vy = 0; return; }
        n.vx *= 0.82; n.vy *= 0.82; n.x += n.vx; n.y += n.vy;
        n.x = Math.max(n.w / 2 + 4, Math.min(W - n.w / 2 - 4, n.x));
        n.y = Math.max(n.h / 2 + 22, Math.min(W && H - n.h / 2 - 6, n.y));
      });
    }
    function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
    function arrow(ax, ay, bx, by, bw, bh, color, width, alpha) {
      // end the arrow at the border of the target box
      const dx = bx - ax, dy = by - ay;
      const s = Math.min((bw / 2 + 3) / Math.abs(dx || 1e-6), (bh / 2 + 3) / Math.abs(dy || 1e-6));
      const ex = bx - dx * s, ey = by - dy * s, ang = Math.atan2(dy, dx);
      ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ex, ey); ctx.stroke();
      const L = 7 + width;
      ctx.beginPath(); ctx.moveTo(ex, ey);
      ctx.lineTo(ex - L * Math.cos(ang - 0.4), ey - L * Math.sin(ang - 0.4));
      ctx.lineTo(ex - L * Math.cos(ang + 0.4), ey - L * Math.sin(ang + 0.4)); ctx.fill();
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      const dark = prefersDark();
      ctx.font = `700 ${font}px Inter, system-ui, sans-serif`;
      ctx.textBaseline = "middle"; ctx.textAlign = "center";
      if (groups) {
        for (const [s, title] of Object.entries(STEPS)) {
          const ms = nodes.filter((n) => n.step == s);
          if (!ms.length) continue;
          const x0 = Math.min(...ms.map((n) => n.x - n.w / 2)) - 16, x1 = Math.max(...ms.map((n) => n.x + n.w / 2)) + 16;
          const y0 = Math.min(...ms.map((n) => n.y - n.h / 2)) - 16, y1 = Math.max(...ms.map((n) => n.y + n.h / 2)) + 16;
          ctx.globalAlpha = hover >= 0 ? 0.5 : 1;
          rr(x0, y0, x1 - x0, y1 - y0, 14); ctx.fillStyle = dark ? "#f5b83d1f" : "#f5b83d22"; ctx.fill();
          ctx.setLineDash([6, 4]); ctx.lineWidth = 1.8; ctx.strokeStyle = AMBER; ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = dark ? "#fbbf24" : "#b7791f"; ctx.font = `800 ${font + 2}px Inter, system-ui, sans-serif`;
          ctx.textAlign = "left"; ctx.fillText(title, x0 + 4, y0 - 10);
          ctx.font = `700 ${font}px Inter, system-ui, sans-serif`; ctx.textAlign = "center";
        }
      }
      const lineCol = dark ? "#6b7399" : "#a8b0cc";
      links.forEach(([i, j]) => {
        const a = nodes[i], b = nodes[j];
        if (hover >= 0) {
          if (i === hover) return arrow(a.x, a.y, b.x, b.y, b.w, b.h, "#4361ee", 2.2, 1);   // what it cites
          if (j === hover) return arrow(a.x, a.y, b.x, b.y, b.w, b.h, "#f97316", 2.2, 1);   // what cites it
          return arrow(a.x, a.y, b.x, b.y, b.w, b.h, lineCol, 1, 0.12);
        }
        const spine = a.step && b.step;
        arrow(a.x, a.y, b.x, b.y, b.w, b.h, spine ? AMBER : lineCol, spine ? 3 : 1.1, spine ? 0.95 : 0.55);
      });
      nodes.forEach((n, i) => {
        const on = hover < 0 || i === hover || cites[hover].has(i) || citedBy[hover].has(i);
        ctx.globalAlpha = on ? 1 : 0.22;
        const pr = PROJECTS[n.proj], x = n.x - n.w / 2, y = n.y - n.h / 2;
        if (i === hover) { rr(x - 4, y - 4, n.w + 8, n.h + 8, 11); ctx.strokeStyle = dark ? "#e6e9ff" : "#0e7490"; ctx.lineWidth = 2.5; ctx.stroke(); }
        rr(x, y, n.w, n.h, 8);
        ctx.fillStyle = n.step ? "#fbd685" : pr.fill; ctx.fill();
        ctx.lineWidth = 2.5; ctx.strokeStyle = STATUS[n.status]; ctx.stroke();
        ctx.fillStyle = n.step ? "#3b2a05" : pr.ink;
        if (n.step) {
          ctx.beginPath(); ctx.arc(x + 13, n.y, 7, 0, 7); ctx.fillStyle = AMBER; ctx.fill();
          ctx.fillStyle = "#3b2a05"; ctx.font = `800 ${font - 2}px Inter, system-ui, sans-serif`; ctx.fillText(n.step, x + 13, n.y + 0.5);
          ctx.font = `700 ${font}px Inter, system-ui, sans-serif`;
        }
        ctx.fillStyle = n.step ? "#3b2a05" : pr.ink;
        ctx.fillText(n.label, n.x + (n.step ? 9 : 0), n.y + 0.5);
      });
      ctx.globalAlpha = 1;
    }
    function loop() { if (visible) { step(); draw(); } requestAnimationFrame(loop); }
    const pos = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const pick = (m) => nodes.findIndex((n) => Math.abs(n.x - m.x) < n.w / 2 + 3 && Math.abs(n.y - m.y) < n.h / 2 + 3);
    if (interactive) {
      canvas.addEventListener("pointermove", (e) => { mouse = pos(e); if (!drag) hover = pick(mouse); });
      canvas.addEventListener("pointerleave", () => { mouse = null; if (!drag) hover = -1; });
      canvas.addEventListener("pointerdown", (e) => { mouse = pos(e); const i = pick(mouse); if (i >= 0) { drag = nodes[i]; hover = i; canvas.setPointerCapture(e.pointerId); } });
      canvas.addEventListener("pointerup", () => { drag = null; });
    } else {
      addEventListener("pointermove", (e) => { mouse = pos(e); }, { passive: true });
    }
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
    new ResizeObserver(resize).observe(canvas);
    resize(); draw();
    if (!reduce) loop();
  }

  make(document.getElementById("graph-bg"), { interactive: false, font: 12, groups: false });
  make(document.getElementById("graph-live"), { interactive: true, font: 12.5, groups: true });

  const legend = document.getElementById("graph-legend");
  if (legend) legend.innerHTML =
    PROJECTS.map((p) => `<span><i style="background:${p.fill}"></i>${p.name}</span>`).join("") +
    `<span><i class="b" style="border-color:${STATUS[0]}"></i>Unread</span><span><i class="b" style="border-color:${STATUS[1]}"></i>Reading</span><span><i class="b" style="border-color:${STATUS[2]}"></i>Read</span><span><i style="background:${AMBER}"></i>Key paper</span>`;

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll("section:not(.hero), .grid article").forEach((el) => { el.classList.add("reveal"); io.observe(el); });
})();
