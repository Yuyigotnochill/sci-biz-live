/*
  What this controls: short fade when leaving the home split-screen for science.html / business.html.
  Edit this when: you want a longer/shorter page leave animation.
*/

export function initPageTransitions(selector = "[data-transition]") {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  document.querySelectorAll(selector).forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();

      document.documentElement.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 280,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "forwards",
      });

      window.setTimeout(() => {
        window.location.href = href;
      }, 240);
    });
  });
}
