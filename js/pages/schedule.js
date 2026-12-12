/*
  What this controls: builds the Schedule page (day tabs, wing chips, venue filter, timeline).
  Edit this when: you change how the schedule is displayed. To change the events, edit /js/data/schedule.js instead.
  Picking "Science & Tech" also shows the events meant for everyone (opening, lunch, ceremonies).
*/

import { scheduleDays, scheduleNotice } from "../data/schedule.js";
import { escapeHtml as esc } from "../core/escape-html.js";

const dayTabs = document.querySelector("[data-day-tabs]");
const wingChips = document.querySelector("[data-wing-chips]");
const venueSelect = document.querySelector("[data-venue]");
const dayLabel = document.querySelector("[data-day-label]");
const timeline = document.querySelector("[data-timeline]");
const emptyNote = document.querySelector("[data-empty]");
const notice = document.querySelector("[data-schedule-notice]");

const WINGS = [
  ["all", "All"],
  ["science", "Science & Tech"],
  ["business", "Business"],
  ["general", "Everyone"],
];
const WING_LABEL = { science: "Science & Tech", business: "Business", general: "Everyone" };

let activeDay = scheduleDays[0] ? scheduleDays[0].id : "";
let activeWing = "all";
let activeVenue = "";

function wingMatches(item) {
  if (activeWing === "all") return true;
  if (activeWing === "general") return item.wing === "general";
  return item.wing === activeWing || item.wing === "general";
}

function itemTemplate(item) {
  const isTba = !item.time || item.time.toUpperCase() === "TBA";
  const timeText = isTba ? "Time TBA" : item.time;
  const wing = WING_LABEL[item.wing] ? item.wing : "general";

  return `
    <li class="tl__item" data-wing="${esc(wing)}">
      <span class="tl__time${isTba ? " tl__time--tba" : ""}">${esc(timeText)}</span>
      <div class="tl__card">
        <div class="tl__tags">
          <span class="pill${wing === "general" ? "" : ` pill--${wing}`}">${esc(WING_LABEL[wing])}</span>
          ${item.venue ? `<span class="tl__venue">${esc(item.venue)}</span>` : ""}
        </div>
        <h3 class="tl__title">${esc(item.title)}</h3>
        ${item.description ? `<p class="tl__desc">${esc(item.description)}</p>` : ""}
      </div>
    </li>
  `;
}

function renderTimeline() {
  const day = scheduleDays.find((entry) => entry.id === activeDay);
  if (!day) {
    dayLabel.textContent = "";
    timeline.innerHTML = "";
    emptyNote.textContent = "The schedule will be published soon.";
    emptyNote.hidden = false;
    return;
  }

  dayLabel.textContent = `${day.label} · ${day.date || "Date to be announced"}`;
  const items = day.items.filter((item) => wingMatches(item) && (!activeVenue || item.venue === activeVenue));
  timeline.innerHTML = items.map(itemTemplate).join("");
  emptyNote.textContent = "Nothing matches these filters. Try another wing or venue.";
  emptyNote.hidden = items.length > 0;
}

function chipMarkup(attr, value, label, isActive) {
  return `<button type="button" class="chip" ${attr}="${esc(value)}" aria-pressed="${isActive}">${esc(label)}</button>`;
}

function renderControls() {
  dayTabs.innerHTML = scheduleDays.map((day) => chipMarkup("data-day", day.id, day.label, day.id === activeDay)).join("");
  wingChips.innerHTML = WINGS.map(([value, label]) => chipMarkup("data-wing", value, label, value === activeWing)).join("");
}

function renderVenues() {
  const venues = [...new Set(scheduleDays.flatMap((day) => day.items.map((item) => item.venue)).filter(Boolean))];
  venueSelect.innerHTML =
    '<option value="">All venues</option>' +
    venues.map((venue) => `<option value="${esc(venue)}">${esc(venue)}</option>`).join("");
}

dayTabs.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-day]");
  if (!chip) return;
  activeDay = chip.dataset.day;
  renderControls();
  renderTimeline();
});

wingChips.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-wing]");
  if (!chip) return;
  activeWing = chip.dataset.wing;
  renderControls();
  renderTimeline();
});

venueSelect.addEventListener("change", () => {
  activeVenue = venueSelect.value;
  renderTimeline();
});

if (scheduleNotice) {
  notice.textContent = scheduleNotice;
  notice.hidden = false;
}

renderVenues();
renderControls();
renderTimeline();