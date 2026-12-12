/*
  What this controls: scroll-into-view fade/rise for .reveal elements.
  Edit this when: you want a different reveal threshold. Respects prefers-reduced-motion.
*/

export function initScrollReveal(selector = ".reveal") {
  const nodes = [...document.querySelectorAll(selector)];
  if (!nodes.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
  );

  nodes.forEach((node) => io.observe(node));
}
