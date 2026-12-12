/*
  What this controls: highlights carousel (prev/next, dots, keyboard, reduced-motion).
  Edit this when: slide width or autoplay should change. Slide content comes from portfolio-items.js.
*/

export function renderHighlightSlides(items) {
  return items
    .map(
      (item) => `
        <article class="carousel__slide" style="--slide-image: linear-gradient(145deg, #1a2030, #0c1018);">
          <p class="carousel__wing">${item.wing} · ${item.year}</p>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </article>
      `,
    )
    .join("");
}

export function initCarousel(root) {
  if (!root) return;

  const track = root.querySelector("[data-carousel-track]");
  const prev = root.querySelector("[data-carousel-prev]");
  const next = root.querySelector("[data-carousel-next]");
  const dotsHost = root.querySelector("[data-carousel-dots]");
  if (!track) return;

  const slides = [...track.children];
  if (!slides.length) return;

  let index = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const go = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    const slide = slides[index];
    const offset = slide.offsetLeft;
    track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    if (dotsHost) {
      [...dotsHost.children].forEach((dot, i) => {
        if (i === index) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    }
    slides.forEach((s, i) => {
      s.setAttribute("aria-hidden", String(i !== index));
    });
  };

  if (dotsHost) {
    dotsHost.innerHTML = slides
      .map(
        (_, i) =>
          `<button class="carousel__dot" type="button" data-index="${i}" aria-label="Go to highlight ${i + 1}"></button>`,
      )
      .join("");
    dotsHost.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-index]");
      if (btn) go(Number(btn.dataset.index));
    });
  }

  prev?.addEventListener("click", () => go(index - 1));
  next?.addEventListener("click", () => go(index + 1));

  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") go(index - 1);
    if (event.key === "ArrowRight") go(index + 1);
  });

  window.addEventListener("resize", () => go(index));
  go(0);

  if (reduced || slides.length < 2) return;

  let timer = window.setInterval(() => go(index + 1), 6500);
  root.addEventListener("mouseenter", () => window.clearInterval(timer));
  root.addEventListener("focusin", () => window.clearInterval(timer));
  root.addEventListener("mouseleave", () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => go(index + 1), 6500);
  });
}
