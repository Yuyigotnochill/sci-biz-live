/*
  What this controls: the shared category browser used by BOTH the Science and Business pages
  (renders the cards, search, filter chips, results count, and opens the detail pop-up).
  Edit this when: you change how cards, search or filters behave on both pages at once.
*/

import { renderIcon } from "./icons.js";
import { createCategoryModal } from "./modal.js";
import { escapeHtml as esc } from "../core/escape-html.js";

export function initCategoryBrowser({ categories, filters, registerPage = "register.html" }) {
  const grid = document.querySelector("[data-category-grid]");
  const chipsBox = document.querySelector("[data-filter-chips]");
  const searchInput = document.querySelector("[data-search]");
  const countEl = document.querySelector("[data-results-count]");
  const emptyEl = document.querySelector("[data-empty]");
  if (!grid || !chipsBox || !searchInput) return;

  const modal = createCategoryModal({ registerPage });
  let activeFilter = "All";
  let query = "";

  function cardTemplate(category, index) {
    const badge = category.compulsory ? '<span class="cat-card__badge">Compulsory</span>' : "";
    const tags = category.tags
      .filter((tag) => tag !== "Compulsory")
      .map((tag) => `<span class="cat-card__tag">${esc(tag)}</span>`)
      .join("");

    return `
      <button type="button" class="cat-card" data-id="${esc(category.id)}" style="--i:${index}" aria-haspopup="dialog">
        <span class="cat-card__top">
          <span class="cat-card__icon">${renderIcon(category.icon)}</span>
          ${badge}
        </span>
        <span class="cat-card__name">${esc(category.name)}</span>
        <span class="cat-card__desc">${esc(category.description)}</span>
        <span class="cat-card__tags">${tags}</span>
        <span class="cat-card__foot">
          <span>Team ${esc(category.teamSize)}</span>
          <span class="cat-card__more">View details →</span>
        </span>
      </button>
    `;
  }

  function matches(category) {
    const inFilter = activeFilter === "All" || category.tags.includes(activeFilter);
    if (!inFilter) return false;
    if (!query) return true;
    const haystack = [category.name, category.description, category.details, ...category.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  }

  function render() {
    const visible = categories.filter(matches);
    grid.innerHTML = visible.map(cardTemplate).join("");
    if (emptyEl) emptyEl.hidden = visible.length > 0;
    if (countEl) countEl.textContent = `Showing ${visible.length} of ${categories.length}`;
  }

  function renderChips() {
    chipsBox.innerHTML = filters
      .map(
        (filter) =>
          `<button type="button" class="chip" data-filter="${esc(filter)}" aria-pressed="${filter === activeFilter}">${esc(filter)}</button>`
      )
      .join("");
  }

  chipsBox.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-filter]");
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    renderChips();
    render();
  });

  searchInput.addEventListener("input", () => {
    query = searchInput.value.trim().toLowerCase();
    render();
  });

  grid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-id]");
    if (!card) return;
    const category = categories.find((c) => c.id === card.dataset.id);
    if (category) modal.open(category, card);
  });

  grid.addEventListener("pointermove", (event) => {
    const card = event.target.closest(".cat-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });

  renderChips();
  render();
}