/** Scope the flight animation to either the document or a Silk sheet scroll view. */
export function initStoryFlight(body, scrollRoot) {
  const source = body?.querySelector(".flight-route");
  if (!source) return () => {};
  const inSheet = scrollRoot !== window;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const ns = "http://www.w3.org/2000/svg";
  const scrollTop = () =>
    scrollRoot === window ? window.scrollY : scrollRoot.scrollTop;
  const viewportTop = () =>
    scrollRoot === window ? 0 : scrollRoot.getBoundingClientRect().top;
  const passages = [...body.querySelectorAll(".voyage-crossing")].map(
    (track, i) => {
      const pin = document.createElement("div");
      pin.className = "passage-pin";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("viewBox", "0 0 600 300");
      svg.setAttribute("aria-hidden", "true");
      svg.classList.add("passage-chart");
      const defs = source.querySelector("defs").cloneNode(true);
      defs.querySelectorAll("[id]").forEach((el) => {
        el.id += `-passage-${i}`;
      });
      svg.append(defs);
      const route = document.createElementNS(ns, "path");
      route.setAttribute(
        "d",
        i % 2
          ? "M460 60C460 180 140 120 140 240"
          : "M140 60C140 180 460 120 460 240",
      );
      route.classList.add("flight-path");
      svg.append(route);
      const ink = route.cloneNode();
      ink.classList.remove("flight-path");
      ink.classList.add("flight-progress");
      ink.setAttribute("pathLength", "1");
      ink.style.strokeDasharray = "1";
      svg.append(ink);
      const ship = source.querySelector(".flight-ship").cloneNode(true);
      ship.querySelectorAll("[fill]").forEach((el) => {
        el.setAttribute(
          "fill",
          el
            .getAttribute("fill")
            .replace(/url\(#([^)]*)\)/g, `url(#$1-passage-${i})`),
        );
      });
      svg.append(ship);
      pin.append(svg);
      track.append(pin);
      return {
        track,
        pin,
        route,
        ink,
        ship,
        length: route.getTotalLength(),
        top: 0,
        distance: 1,
        p: 0,
        target: 0,
      };
    },
  );
  let frame = 0,
    last = 0,
    disposed = false;
  function tick(now) {
    frame = 0;
    const dt = Math.min(now - last || 16, 50);
    last = now;
    let running = false;
    for (const s of passages) {
      s.p += (s.target - s.p) * (1 - Math.exp(-dt / 75));
      if (Math.abs(s.p - s.target) > 0.0003) running = true;
      else s.p = s.target;
      const pos = s.p * s.length,
        p = s.route.getPointAtLength(pos),
        a = s.route.getPointAtLength(Math.max(0, pos - 2)),
        b = s.route.getPointAtLength(Math.min(s.length, pos + 2));
      s.ship.setAttribute(
        "transform",
        `translate(${p.x} ${p.y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90})`,
      );
      s.ship.style.opacity = "1";
      s.ink.style.strokeDashoffset = String(1 - s.p);
    }
    if (running && !disposed) frame = requestAnimationFrame(tick);
  }
  function queue() {
    if (disposed) return;
    passages.forEach((s) => {
      s.target = motion.matches
        ? 1
        : Math.max(
            0,
            Math.min(
              1,
              (scrollTop() - s.top + (inSheet ? 0 : 105)) / s.distance,
            ),
          );
    });
    if (!frame) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  }
  function measure() {
    if (disposed) return;
    const viewportHeight = inSheet ? scrollRoot.clientHeight : innerHeight;
    if (inSheet) {
      body.style.setProperty("--passage-viewport", `${viewportHeight}px`);
      body.style.setProperty("--passage-pin-top", "0px");
    }
    body.classList.toggle(
      "scroll-passages",
      !motion.matches && viewportHeight > 360,
    );
    passages.forEach((s) => {
      s.top = s.track.getBoundingClientRect().top - viewportTop() + scrollTop();
      s.distance = Math.max(1, s.track.offsetHeight - s.pin.offsetHeight);
    });
    queue();
  }
  function visibility() {
    if (!document.hidden) measure();
  }
  measure();
  const resizeObserver = inSheet ? new ResizeObserver(measure) : null;
  resizeObserver?.observe(scrollRoot);
  scrollRoot.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", measure);
  window.addEventListener("pageshow", measure);
  document.addEventListener("visibilitychange", visibility);
  motion.addEventListener("change", measure);
  document.fonts.ready.then(measure);
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    resizeObserver?.disconnect();
    scrollRoot.removeEventListener("scroll", queue);
    window.removeEventListener("resize", measure);
    window.removeEventListener("pageshow", measure);
    document.removeEventListener("visibilitychange", visibility);
    motion.removeEventListener("change", measure);
    passages.forEach((s) => {
      s.pin.remove();
    });
    body.classList.remove("scroll-passages");
    body.style.removeProperty("--passage-viewport");
    body.style.removeProperty("--passage-pin-top");
  };
}
