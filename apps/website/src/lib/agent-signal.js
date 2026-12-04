export function initAgentSignal(cv, stage) {
  let ctx = cv.getContext("2d"),
    disposed = false,
    activeFrame = 0;
  const mono =
    getComputedStyle(stage).getPropertyValue("--font-code").trim() ||
    "monospace";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const G = "121,222,187",
    G2 = "157,207,191",
    DIM = "144,160,147";
  let W,
    H,
    dpr,
    portrait,
    R,
    r0,
    dots = [],
    S = 24;
  let sig, ag, dir, nrm, p0, p1, L;
  const ST = 800,
    WAKE = 1900,
    DUR = WAKE - ST,
    SLEEP = 6200,
    CYCLE = 9000;
  const cl = (x) => Math.max(0, Math.min(1, x));
  const eo = (x) => 1 - (1 - x) ** 3;
  const sm = (x) => {
    x = cl(x);
    return x * x * (3 - 2 * x);
  };

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = stage.clientWidth;
    H = stage.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    portrait = H > W * 1.1;
    R = Math.max(34, Math.min(W, H) * (portrait ? 0.21 : 0.22));
    r0 = R * 0.45;
    if (portrait) {
      sig = { x: W * 0.5, y: H * 0.16 };
      ag = { x: W * 0.5, y: H * 0.58 };
    } else {
      sig = { x: W * 0.15, y: H * 0.5 };
      ag = { x: W * 0.65, y: H * 0.5 };
    }
    const dx = ag.x - sig.x,
      dy = ag.y - sig.y,
      len = Math.hypot(dx, dy);
    dir = { x: dx / len, y: dy / len };
    nrm = { x: -dir.y, y: dir.x };
    p0 = { x: sig.x + dir.x * 20, y: sig.y + dir.y * 20 };
    // End the guide at the actual hexagon boundary in either orientation.
    const theta = Math.atan2(-dir.y, -dir.x);
    const sector =
      (((theta + Math.PI / 2) % (Math.PI / 3)) + Math.PI / 3) % (Math.PI / 3);
    const boundary =
      (R * Math.cos(Math.PI / 6)) / Math.cos(sector - Math.PI / 6);
    p1 = { x: ag.x - dir.x * boundary, y: ag.y - dir.y * boundary };
    L = Math.hypot(p1.x - p0.x, p1.y - p0.y);
    dots = [];
    for (let gx = S / 2; gx < W; gx += S)
      for (let gy = S / 2; gy < H; gy += S) dots.push(gx, gy);
  }
  window.addEventListener("resize", resize);
  resize();

  let t0 = performance.now(),
    lvl = 0;
  function activate() {
    if (!reduce) t0 = performance.now() - ST;
  }
  stage.addEventListener("click", activate);

  function activation(t) {
    return sm((t - WAKE) / 650) * (1 - sm((t - SLEEP) / 1100));
  }

  function label(s, x, y, a, col) {
    ctx.font = `10px ${mono}`;
    if (typeof ctx.letterSpacing !== "undefined") ctx.letterSpacing = "1.8px";
    ctx.fillStyle = `rgba(${col},${a})`;
    ctx.textAlign = "center";
    ctx.fillText(s.toUpperCase(), x, y);
    if (typeof ctx.letterSpacing !== "undefined") ctx.letterSpacing = "0px";
  }

  function field(t) {
    let age = t - WAKE,
      Rr = -1,
      a = 0;
    if (age > 0 && age < 2600) {
      Rr = (age / 2600) * Math.max(W, H) * 0.7;
      a = sm(age / 240) * (1 - age / 2600) ** 1.5;
    }
    const sg = 2 * 34 * 34;
    for (let i = 0; i < dots.length; i += 2) {
      let x = dots[i],
        y = dots[i + 1],
        b = 0;
      if (Rr > 0) {
        const d = Math.hypot(x - ag.x, y - ag.y) - Rr;
        b = a * Math.exp((-d * d) / sg);
      }
      ctx.fillStyle = `rgba(${G},${0.08 + 0.8 * b})`;
      ctx.beginPath();
      ctx.arc(x, y, 1 + 1.5 * b, 0, 6.283);
      ctx.fill();
    }
  }

  // The wave is absorbed at the boundary: its tail clears before the emblem wakes.
  function wire(t) {
    ctx.setLineDash([2, 7]);
    ctx.strokeStyle = `rgba(${G},.22)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();
    ctx.setLineDash([]);
    const p = (t - ST) / DUR;
    if (p < 0 || p > 1) return;
    const w = L * 0.14,
      c = -2.5 * w + (L + 5 * w) * p,
      Am = Math.min(R * 0.28, L * 0.24),
      N = 120,
      pts = [];
    for (let i = 0; i <= N; i++) {
      const s = (i / N) * L,
        e = Math.exp(-(((s - c) / w) ** 2)),
        d = Am * e * Math.sin((s - c) * 0.3);
      pts.push({
        x: p0.x + dir.x * s + nrm.x * d,
        y: p0.y + dir.y * s + nrm.y * d,
        e: e,
      });
    }
    [
      [6, 0.1],
      [1.8, 0.95],
    ].forEach((o) => {
      ctx.lineWidth = o[0];
      ctx.lineCap = "round";
      for (let i = 0; i < N; i++) {
        const e = pts[i].e;
        if (e < 0.02) continue;
        ctx.strokeStyle = `rgba(${G2},${o[1] * Math.min(1, e * 1.4)})`;
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
        ctx.stroke();
      }
    });
  }

  function signal(t) {
    ctx.save();
    ctx.translate(sig.x, sig.y);
    const q = (t - ST) / 1100;
    if (q > 0 && q < 1) {
      ctx.strokeStyle = `rgba(${G2},${0.7 * (1 - q)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 8 + 32 * eo(q), 0, 6.283);
      ctx.stroke();
    }
    ctx.shadowColor = `rgba(${G2},1)`;
    ctx.shadowBlur = 14;
    ctx.fillStyle = `rgba(${G2},.9)`;
    ctx.beginPath();
    ctx.arc(0, 0, 4.5, 0, 6.283);
    ctx.fill();
    ctx.restore();
    label("Signal", sig.x, sig.y + (portrait ? -30 : 36), 0.7, DIM);
  }

  function hex(r) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 3,
        x = Math.cos(a) * r,
        y = Math.sin(a) * r;
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
    ctx.closePath();
  }

  function agent(t) {
    const l = lvl,
      x = ag.x,
      y = ag.y;
    const hr = R * (2 + 0.7 * l),
      hg = ctx.createRadialGradient(x, y, R * 0.5, x, y, hr);
    hg.addColorStop(0, `rgba(${G},${0.03 + 0.2 * l})`);
    hg.addColorStop(1, `rgba(${G},0)`);
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(x, y, hr, 0, 6.283);
    ctx.fill();

    ctx.save();
    ctx.translate(x, y);
    const sw = (t - WAKE) / 1500;
    if (sw > 0 && sw < 1) {
      ctx.strokeStyle = `rgba(${G2},${0.6 * sm(sw / 0.16) * (1 - sw)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, R * (1.05 + 1.6 * eo(sw)), 0, 6.283);
      ctx.stroke();
    }
    const bg = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
    bg.addColorStop(0, `rgba(${G},${0.015 + 0.19 * l})`);
    bg.addColorStop(1, `rgba(${G},${0.025 + 0.09 * l})`);
    ctx.shadowColor = `rgba(${G},1)`;
    ctx.shadowBlur = 22 * l;
    hex(R);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = `rgba(${G2},${0.18 + 0.72 * l})`;
    ctx.lineWidth = 1.7;
    ctx.lineJoin = "round";
    ctx.stroke();
    // A dormant tracing becomes three sequentially drawn edges on waking.
    const tr = R * 0.48,
      vertices = [];
    for (let k = 0; k < 3; k++) {
      const angle = -Math.PI / 2 + (k * Math.PI * 2) / 3;
      vertices.push({ x: Math.cos(angle) * tr, y: Math.sin(angle) * tr });
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(${G2},.12)`;
    ctx.setLineDash([2, 5]);
    ctx.beginPath();
    vertices.forEach((v, k) => {
      if (k) ctx.lineTo(v.x, v.y);
      else ctx.moveTo(v.x, v.y);
    });
    ctx.closePath();
    ctx.stroke();
    ctx.setLineDash([]);
    let drawing = reduce ? 3 : cl((t - WAKE) / 600) * 3;
    const retract = reduce ? 1 : 1 - sm((t - SLEEP) / 900);
    drawing *= retract;
    ctx.strokeStyle = `rgba(${G2},${0.85 * l})`;
    ctx.lineWidth = 1.5;
    ctx.shadowColor = `rgba(${G},.7)`;
    ctx.shadowBlur = 8 * l;
    for (let k = 0; k < 3; k++) {
      const progress = sm(drawing - k);
      if (progress <= 0) continue;
      const start = vertices[k],
        end = vertices[(k + 1) % 3];
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(
        start.x + (end.x - start.x) * progress,
        start.y + (end.y - start.y) * progress,
      );
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
    const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, r0 * 0.7);
    cg.addColorStop(0, `rgba(${G2},${0.025 + 0.65 * l})`);
    cg.addColorStop(1, `rgba(${G2},0)`);
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, r0 * 0.7, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = `rgba(${G2},${0.05 + 0.8 * l})`;
    ctx.shadowColor = `rgba(${G},1)`;
    ctx.shadowBlur = 16 * l;
    ctx.beginPath();
    ctx.arc(0, 0, 2 + 1.5 * l, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    label("Agent", x, y + R * 1.55, 0.7, DIM);
    const awake = reduce || (t >= WAKE + 300 && t < SLEEP + 550);
    label(
      awake ? "Awake" : "Dormant",
      x,
      y + R * 1.55 + 18,
      0.5 + 0.5 * l,
      awake ? G2 : DIM,
    );
  }

  function frame(now) {
    if (disposed) return;
    const t = reduce ? 4000 : (now - t0) % CYCLE;
    lvl = reduce ? 1 : activation(t);
    ctx.clearRect(0, 0, W, H);
    field(t);
    agent(t);
    if (!reduce) wire(t);
    else {
      ctx.setLineDash([2, 7]);
      ctx.strokeStyle = `rgba(${G},.22)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    signal(t);
    if (!reduce) activeFrame = requestAnimationFrame(frame);
  }
  if (reduce) lvl = 1;
  activeFrame = requestAnimationFrame(frame);
  const observer = new ResizeObserver(() => {
    resize();
    if (reduce) activeFrame = requestAnimationFrame(frame);
  });
  observer.observe(stage);
  return () => {
    disposed = true;
    cancelAnimationFrame(activeFrame);
    observer.disconnect();
    window.removeEventListener("resize", resize);
    stage.removeEventListener("click", activate);
  };
}
