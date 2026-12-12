/*
  What this controls: accessible FAQ accordion (one or more panels, keyboard).
  Edit this when: you change open/close behaviour. FAQ copy lives in /js/data/faq.js.
*/

export function renderFaqItems(items) {
  return items
    .map(
      (item, index) => `
        <div class="accordion__item">
          <h3>
            <button
              class="accordion__trigger"
              type="button"
              id="faq-btn-${item.id}"
              aria-expanded="false"
              aria-controls="faq-panel-${item.id}"
              data-accordion-trigger
            >
              <span>${item.question}</span>
              <span class="accordion__icon" aria-hidden="true"></span>
            </button>
          </h3>
          <div
            class="accordion__panel"
            id="faq-panel-${item.id}"
            role="region"
            aria-labelledby="faq-btn-${item.id}"
            data-open="${index === 0 ? "true" : "false"}"
          >
            <div class="accordion__panel-inner">
              <p>${item.answer}</p>
            </div>
          </div>
        </div>
      `,
    )
    .join("");
}

export function initAccordion(root, { exclusive = true } = {}) {
  if (!root) return;

  const triggers = [...root.querySelectorAll("[data-accordion-trigger]")];

  const setOpen = (trigger, open) => {
    trigger.setAttribute("aria-expanded", String(open));
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    if (panel) panel.dataset.open = String(open);
  };

  if (triggers[0]) setOpen(triggers[0], true);

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      if (exclusive) {
        triggers.forEach((other) => setOpen(other, false));
      }
      setOpen(trigger, !isOpen);
    });
  });
}
