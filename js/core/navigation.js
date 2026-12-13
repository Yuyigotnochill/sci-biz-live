/*
  What this controls: shared sticky navbar and footer injected on every page.
  Edit this when: you need a new nav item type (not just a link). Link lists live in event-config.js.
*/

import { eventConfig } from "../data/event-config.js";
import "../components/chatbot.js";

// Always start at the top of the page when it is reloaded.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (!window.location.hash) window.scrollTo(0, 0);
window.addEventListener("beforeunload", () => {
  if (!window.location.hash) window.scrollTo(0, 0);
});

function currentFile() {
  const path = window.location.pathname;
  const file = path.split("/").pop();
  return file === "" ? "index.html" : file;
}

function linkAttrs(href) {
  return href === currentFile() ? ' aria-current="page"' : "";
}

function renderNavLinks(items, className) {
  return items
    .map(
      (item) =>
        `<a class="${className}" href="${item.href}"${linkAttrs(item.href)}>${item.label}</a>`,
    )
    .join("");
}

export function renderNavbar() {
  const { name, nav } = eventConfig;
  const moreLinks = renderNavLinks(nav.more, "");
  const primary = renderNavLinks(nav.primary, "nav__link");

  return `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <nav class="nav container" aria-label="Primary">
        <a class="nav__brand" href="${nav.primary[0].href}">
          <span class="nav__wordmark wordmark">${name}</span>
        </a>
        <div class="nav__links">
          ${primary}
          <div class="nav__more">
            <button class="nav__more-btn" type="button" aria-expanded="false" aria-controls="nav-more-menu" id="nav-more-btn">
              More
              <span aria-hidden="true">▾</span>
            </button>
            <div class="nav__dropdown" id="nav-more-menu" role="menu" aria-labelledby="nav-more-btn">
              ${moreLinks}
            </div>
          </div>
        </div>
        <a class="nav__cta" href="${nav.register.href}">${nav.register.label}</a>
        <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-panel" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>
      </nav>
    </header>
    <div class="nav__panel" id="nav-panel" hidden>
      ${renderNavLinks(nav.primary, "")}
      ${moreLinks}
      <a class="nav__cta" href="${nav.register.href}">${nav.register.label}</a>
    </div>
  `;
}

export function renderFooter() {
  const { name, tagline, host, contact, social, nav } = eventConfig;
  const explore = [...nav.primary, ...nav.more, nav.register];

  const socialItems = Object.entries(social)
    .filter(([, url]) => url)
    .map(
      ([network, url]) =>
        `<a href="${url}" rel="noopener noreferrer" target="_blank">${network}</a>`,
    )
    .join("");

  return `
    <footer class="footer">
      <div class="container footer__grid">
        <div class="footer__brand">
          <p class="wordmark">${name}</p>
          <p class="footer__tagline">${tagline}</p>
        </div>
        <div>
          <p class="footer__heading">Explore</p>
          <ul class="footer__list">
            ${explore.map((item) => `<li><a href="${item.href}">${item.label}</a></li>`).join("")}
          </ul>
        </div>
        <div>
          <p class="footer__heading">Contact</p>
          <ul class="footer__list">
            <li><span>${host}</span></li>
            ${contact.email ? `<li><a href="mailto:${contact.email}">${contact.email}</a></li>` : ""}
            ${contact.phone ? `<li><a href="tel:${contact.phone.replace(/\s+/g, "")}">${contact.phone}</a></li>` : ""}
          </ul>
        </div>
      </div>
      <div class="container footer__bar">
        <p>© ${new Date().getFullYear()} ${name} · ${host}</p>
        <div class="footer__social">${socialItems}</div>
      </div>
    </footer>
  `;
}

export function mountChrome() {
  const headerHost = document.querySelector("[data-navbar]");
  const footerHost = document.querySelector("[data-footer]");

  if (headerHost) headerHost.innerHTML = renderNavbar();
  if (footerHost) footerHost.innerHTML = renderFooter();

  const toggle = document.querySelector(".nav__toggle");
  const panel = document.querySelector("#nav-panel");
  const moreBtn = document.querySelector("#nav-more-btn");
  const dropdown = document.querySelector("#nav-more-menu");

  if (toggle && panel) {
    panel.removeAttribute("hidden");
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      panel.classList.toggle("is-open", !open);
    });
  }

  if (moreBtn && dropdown) {
    moreBtn.addEventListener("click", () => {
      const open = moreBtn.getAttribute("aria-expanded") === "true";
      moreBtn.setAttribute("aria-expanded", String(!open));
      dropdown.classList.toggle("is-open", !open);
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".nav__more")) {
        moreBtn.setAttribute("aria-expanded", "false");
        dropdown.classList.remove("is-open");
      }
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mountChrome);
} else {
  mountChrome();
}
