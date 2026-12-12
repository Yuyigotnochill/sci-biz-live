/*
  What this controls: homepage behaviour — hydrates copy from data files, countdown, stats, FAQ, carousel.
  Edit this when: you add a new home-only interaction. Content still belongs in /js/data/.
*/

import { eventConfig } from "../data/event-config.js";
import { faq } from "../data/faq.js";
import { portfolioItems } from "../data/portfolio-items.js";
import { initCountdown } from "../components/countdown.js";
import { initAccordion, renderFaqItems } from "../components/accordion.js";
import { initCounters } from "../components/counters.js";
import { initCarousel, renderHighlightSlides } from "../components/carousel.js";
import { initScrollReveal } from "../core/scroll-reveal.js";
import { initPageTransitions } from "../core/page-transitions.js";

function setText(selector, value) {
  const el = document.querySelector(selector);
  if (el && value) el.textContent = value;
}

function splitWordmark(el, name) {
  if (!el || !name) return;
  el.innerHTML = [...name]
    .map((ch) => `<span>${ch === " " ? "&nbsp;" : ch}</span>`)
    .join("");
}

function renderHowItWorks(steps) {
  const host = document.querySelector("[data-how-it-works]");
  if (!host || !steps) return;
  host.innerHTML = steps
    .map(
      (item) => `
        <article class="step">
          <p class="step__num">${item.step}</p>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>
      `,
    )
    .join("");
}

function hydrate() {
  const { name, tagline, host, dateLabel, about, stats, howItWorks, startDate } = eventConfig;

  splitWordmark(document.querySelector("[data-wordmark]"), name);
  setText("[data-tagline]", tagline);
  setText("[data-date-label]", dateLabel);
  setText("[data-host]", host);

  if (about) {
    setText("[data-about-eyebrow]", about.eyebrow);
    setText("[data-about-title]", about.title);
    setText("[data-about-body]", about.body);
    setText("[data-about-aside]", about.aside);
  }

  renderHowItWorks(howItWorks);

  const faqRoot = document.querySelector("[data-faq]");
  if (faqRoot) {
    faqRoot.innerHTML = renderFaqItems(faq);
    initAccordion(faqRoot);
  }

  const carouselTrack = document.querySelector("[data-carousel-track]");
  if (carouselTrack) {
    carouselTrack.innerHTML = renderHighlightSlides(portfolioItems);
    initCarousel(document.querySelector("[data-carousel]"));
  }

  initCountdown(document.querySelector("[data-countdown]"), startDate);
  initCounters(document.querySelector("[data-stats]"), stats);
  initScrollReveal();
  initPageTransitions();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", hydrate);
} else {
  hydrate();
}
