/*
  What this controls: fills the About page from the data files (text, facts, cards).
  Edit this when: you change how the About page is built. To change the words, edit /js/data/about.js instead.
*/

import { eventConfig } from "../data/event-config.js";
import { scienceCategories } from "../data/science-categories.js";
import { businessCategories } from "../data/business-categories.js";
import { aboutContent as c } from "../data/about.js";
import { escapeHtml as esc } from "../core/escape-html.js";

const $ = (selector) => document.querySelector(selector);

function setText(selector, value) {
  const el = $(selector);
  if (el && value) el.textContent = value;
}

function factRows(rows) {
  return rows.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("");
}

setText("[data-hero-eyebrow]", c.hero.eyebrow);
setText("[data-hero-title]", c.hero.title);
setText("[data-hero-lede]", c.hero.lede);

setText("[data-story-title]", c.story.title);
$("[data-story-body]").innerHTML = c.story.paragraphs.map((text) => `<p>${esc(text)}</p>`).join("");

const total = scienceCategories.length + businessCategories.length;
$("[data-facts]").innerHTML = factRows([
  ["Host", eventConfig.host],
  ["Dates", eventConfig.dateLabel],
  ["Venue", eventConfig.venue.name],
  ["Wings", "Science & Tech and Business"],
  ["Categories", `${total} (${scienceCategories.length} science, ${businessCategories.length} business)`],
]);

const block = (item) => `<h2>${esc(item.title)}</h2><p>${esc(item.text)}</p>`;
$("[data-mission]").innerHTML = block(c.mission);
$("[data-vision]").innerHTML = block(c.vision);

setText("[data-why-title]", c.whyBoth.title);
$("[data-why]").innerHTML = c.whyBoth.items
  .map(
    (item) => `
      <article class="panel why-card${item.wing === "both" ? "" : ` panel--${esc(item.wing)}`}">
        <span class="pill pill--${esc(item.wing)}">${esc(item.label)}</span>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.text)}</p>
      </article>`
  )
  .join("");

setText("[data-school-title]", c.school.title);
setText("[data-school-text]", c.school.text);
$("[data-school-facts]").innerHTML = factRows(c.school.facts.map((fact) => [fact.label, fact.value]));