/*
  What this controls: builds the Rules page (side menu, open/close rule blocks, study guide lists).
  Edit this when: you change how the page is built. To change the rules, edit /js/data/rules.js instead.
  Study guide links: add guideUrl: "assets/guides/your-file.pdf" to a category in the science/business data files,
  and its "Coming soon" label becomes an "Open guide" button automatically.
*/

import { rulesSections, rulesNotice } from "../data/rules.js";
import { scienceCategories } from "../data/science-categories.js";
import { businessCategories } from "../data/business-categories.js";
import { escapeHtml as esc } from "../core/escape-html.js";

const rulesBox = document.querySelector("[data-rules]");
const toc = document.querySelector("[data-rules-toc]");
const guidesBox = document.querySelector("[data-guides]");
const notice = document.querySelector("[data-rules-notice]");

if (rulesNotice) {
  notice.textContent = rulesNotice;
  notice.hidden = false;
}

rulesBox.innerHTML = rulesSections
  .map(
    (section, index) => `
      <details class="rule-block" id="${esc(section.id)}"${index === 0 ? " open" : ""}>
        <summary class="rule-block__summary">
          <span class="rule-block__num">${String(index + 1).padStart(2, "0")}</span>
          <span class="rule-block__title">${esc(section.title)}</span>
        </summary>
        <div class="rule-block__body">
          ${section.intro ? `<p class="rule-block__intro">${esc(section.intro)}</p>` : ""}
          <ol class="rule-block__rules">${section.rules.map((rule) => `<li>${esc(rule)}</li>`).join("")}</ol>
        </div>
      </details>`
  )
  .join("");

toc.innerHTML = [...rulesSections, { id: "guides", title: "Category study guides" }]
  .map((section) => `<li><a href="#${esc(section.id)}">${esc(section.title)}</a></li>`)
  .join("");

function guideGroup(label, wing, categories) {
  const items = categories
    .map((category) => {
      const action = category.guideUrl
        ? `<a class="btn btn--ghost guide__btn" href="${esc(category.guideUrl)}" target="_blank" rel="noopener">Open guide</a>`
        : '<span class="pill">Coming soon</span>';
      return `<li class="guide"><span class="guide__name">${esc(category.name)}</span>${action}</li>`;
    })
    .join("");

  return `
    <div class="panel panel--${wing}">
      <h3 class="guide-group__title">${esc(label)}</h3>
      <ul class="guide-list">${items}</ul>
    </div>`;
}

guidesBox.innerHTML =
  guideGroup("Science & Tech", "science", scienceCategories) + guideGroup("Business", "business", businessCategories);

// Opens the right rule block when someone clicks a link in the side menu (or arrives with #id in the address).
function openFromHash() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!target) return;
  if (target.tagName === "DETAILS") target.open = true;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

window.addEventListener("hashchange", openFromHash);
openFromHash();