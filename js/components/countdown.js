/*
  What this controls: live days/hours/minutes/seconds timer, or a "Date to be announced" badge when no date is set.
  Edit this when: countdown cell labels or tick behaviour change. The target date is event-config.js → startDate.
*/

function pad(value) {
  return String(value).padStart(2, "0");
}

function remaining(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    ended: diff <= 0,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function showAnnouncement(root) {
  root.dataset.state = "tba";
  root.setAttribute("role", "status");
  root.setAttribute("aria-label", "Event date to be announced");
  root.innerHTML =
    '<p class="countdown__tba"><span class="countdown__tba-dot" aria-hidden="true"></span>Date to be announced</p>';
}

export function initCountdown(root, isoDate) {
  if (!root) return;

  const targetMs = isoDate ? new Date(isoDate).getTime() : Number.NaN;
  if (Number.isNaN(targetMs)) {
    showAnnouncement(root);
    return;
  }

  const cells = {
    days: root.querySelector('[data-unit="days"]'),
    hours: root.querySelector('[data-unit="hours"]'),
    minutes: root.querySelector('[data-unit="minutes"]'),
    seconds: root.querySelector('[data-unit="seconds"]'),
  };

  const tick = () => {
    const parts = remaining(targetMs);
    root.dataset.ended = String(parts.ended);
    if (cells.days) cells.days.textContent = String(parts.days);
    if (cells.hours) cells.hours.textContent = pad(parts.hours);
    if (cells.minutes) cells.minutes.textContent = pad(parts.minutes);
    if (cells.seconds) cells.seconds.textContent = pad(parts.seconds);
  };

  tick();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }

  let frame = 0;
  let lastSecond = -1;
  const loop = (now) => {
    const second = Math.floor(now / 1000);
    if (second !== lastSecond) {
      lastSecond = second;
      tick();
    }
    frame = window.requestAnimationFrame(loop);
  };
  frame = window.requestAnimationFrame(loop);
  return () => window.cancelAnimationFrame(frame);
}