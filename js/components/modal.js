/*
  What this controls: the category detail pop-up (opens when a card is clicked).
  Edit this when: you want to add or remove information shown in the pop-up.
  Uses the browser's built-in <dialog>, so Esc closes it and keyboard focus stays inside.
*/

import { escapeHtml as esc } from "../core/escape-html.js";
import { renderIcon } from "./icons.js";

export function createCategoryModal({ registerPage = "register.html" } = {}) {
  const dialog = document.createElement("dialog");
  dialog.className = "cat-modal";
  dialog.setAttribute("aria-labelledby", "cat-modal-title");
  document.body.appendChild(dialog);

  let lastTrigger = null;

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("[data-close]")) dialog.close();
  });

  dialog.addEventListener("close", () => {
    if (lastTrigger) lastTrigger.focus();
  });

  function open(category, trigger = null) {
    lastTrigger = trigger;
    const registerUrl = `${registerPage}?wing=${encodeURIComponent(category.wing)}&category=${encodeURIComponent(category.id)}`;
    const tags = (category.tags || [])
      .map((tag) => `<span class="cat-card__tag">${esc(tag)}</span>`)
      .join("");

    dialog.innerHTML = `
      <div class="cat-modal__panel">
        <button type="button" class="cat-modal__close" data-close aria-label="Close details">✕</button>
        <div class="cat-modal__head">
          <span class="cat-modal__icon">${renderIcon(category.icon, { size: 28 })}</span>
          <div>
            <h2 id="cat-modal-title" class="cat-modal__title">${esc(category.name)}</h2>
            <div class="cat-modal__tags">${tags}</div>
          </div>
        </div>
        <p class="cat-modal__desc">${esc(category.description)}</p>
        <p class="cat-modal__detail">${esc(category.details)}</p>
        <dl class="cat-modal__facts">
          <div class="cat-modal__fact"><dt>Team size</dt><dd>${esc(category.teamSize)}</dd></div>
          <div class="cat-modal__fact"><dt>Type</dt><dd>${category.compulsory ? "Compulsory" : "Optional"}</dd></div>
        </dl>
        <div class="cat-modal__rules">
          <h3>Rules</h3>
          <p>${esc(category.rulesPlaceholder)}</p>
        </div>
        <div class="cat-modal__actions">
          <a class="btn btn--fill" href="${registerUrl}">Register for this category</a>
          <button type="button" class="btn btn--ghost" disabled>Study guide (coming soon)</button>
        </div>
      </div>
    `;

    dialog.showModal();
    dialog.querySelector(".cat-modal__close").focus();
  }

  return { open };
}