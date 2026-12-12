/*
  What this controls: sending the registration to your backend (Google Sheets via Apps Script, or Formspree).
  Edit this when: you switch backend or change the timeout. The URL itself lives in js/data/event-config.js (registerEndpoint).
  If registerEndpoint is empty, it runs in demo mode and does NOT save anything.
*/

const TIMEOUT_MS = 15000;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function submitRegistration(payload, endpoint) {
  if (!endpoint) {
    console.warn("[SCI-BIZ] registerEndpoint is empty in event-config.js, so this registration was NOT saved (demo mode).");
    await wait(900);
    return { ok: true, demo: true };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    if (endpoint.includes("script.google.com")) {
      // Google Apps Script does not allow reading the reply from a browser, so success means "it was sent".
      await fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      return { ok: true, demo: false };
    }

    // Formspree and similar services
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Server replied with status ${response.status}`);
    return { ok: true, demo: false };
  } finally {
    clearTimeout(timer);
  }
}