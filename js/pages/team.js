/*
  What this controls: builds the Team page (filter chips, department groups, member cards).
  Edit this when: you change how the team is displayed. To change people, edit /js/data/team.js instead.
*/

import { teamDepartments, teamMembers } from "../data/team.js";
import { escapeHtml as esc } from "../core/escape-html.js";

const chipsBox = document.querySelector("[data-team-filters]");
const list = document.querySelector("[data-team-list]");
let active = "All";

function wingOf(department) {
  if (/science/i.test(department)) return "science";
  if (/business/i.test(department)) return "business";
  return "neutral";
}

function initials(name) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("") || "?"
  );
}

function safeUrl(url = "") {
  return /^https?:\/\//i.test(url) ? url : "";
}

function memberCard(member) {
  const letters = initials(member.name);
  const photo = member.photo
    ? `<img src="${esc(member.photo)}" alt="${esc(member.name)}, ${esc(member.role)}" width="320" height="320" loading="lazy" data-initials="${esc(letters)}" />`
    : `<span class="member__initials" aria-hidden="true">${esc(letters)}</span>`;
  const link = safeUrl(member.link);

  return `
    <article class="member">
      <div class="member__photo">${photo}</div>
      <h3 class="member__name">${esc(member.name)}</h3>
      <p class="member__role">${esc(member.role)}</p>
      ${link ? `<a class="member__link" href="${esc(link)}" target="_blank" rel="noopener noreferrer">Profile ↗</a>` : ""}
    </article>
  `;
}

function render() {
  const groups = teamDepartments
    .filter((department) => active === "All" || department === active)
    .map((department) => {
      const members = teamMembers.filter((member) => member.department === department);
      if (!members.length) return "";
      return `
        <section class="team-group" data-wing="${wingOf(department)}">
          <h2 class="team-group__title">${esc(department)}</h2>
          <div class="team-grid">${members.map(memberCard).join("")}</div>
        </section>
      `;
    })
    .join("");

  list.innerHTML = groups || '<p class="tba">No team members added yet.</p>';
}

function renderChips() {
  chipsBox.innerHTML = ["All", ...teamDepartments]
    .map(
      (name) =>
        `<button type="button" class="chip" data-filter="${esc(name)}" aria-pressed="${name === active}">${esc(name)}</button>`
    )
    .join("");
}

chipsBox.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-filter]");
  if (!chip) return;
  active = chip.dataset.filter;
  renderChips();
  render();
});

// If a photo file is missing or broken, show the member's initials instead of a broken image.
list.addEventListener(
  "error",
  (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement)) return;
    const holder = img.closest(".member__photo");
    if (holder) holder.innerHTML = `<span class="member__initials" aria-hidden="true">${esc(img.dataset.initials || "?")}</span>`;
  },
  true
);

renderChips();
render();