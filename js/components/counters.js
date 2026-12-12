/*
  What this controls: animated stat counters (categories, days, awards, delegates).
  Edit this when: easing or duration of the count-up should change. Target numbers live in event-config.js → stats.
*/

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

function animateValue(el, to, duration) {
  const from = 0;
  const start = performance.now();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || duration <= 0) {
    el.textContent = String(to);
    return;
  }

  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = String(Math.round(from + (to - from) * easeOutCubic(t)));
    if (t < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

export function initCounters(root, stats) {
  if (!root || !stats) return;

  const map = [
    ["categories", stats.categories],
    ["days", stats.days],
    ["awards", stats.awards],
    ["delegates", stats.delegates],
  ];

  map.forEach(([key, value]) => {
    const el = root.querySelector(`[data-stat="${key}"]`);
    if (el) el.textContent = "0";
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        map.forEach(([key, value]) => {
          const el = root.querySelector(`[data-stat="${key}"]`);
          if (el) animateValue(el, Number(value) || 0, 1100);
        });
        io.disconnect();
      });
    },
    { threshold: 0.35 },
  );

  io.observe(root);
}
