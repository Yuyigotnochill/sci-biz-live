/*
  What this controls: the Science page behavior (starts the shared category browser and particle background).
  Edit this when: you change what the Science page starts up. Category content lives in /js/data/science-categories.js.
*/

import { scienceCategories, scienceFilters } from "../data/science-categories.js";
import { initCategoryBrowser } from "../components/category-browser.js";
import { startParticles } from "../backgrounds/particles-science.js";

initCategoryBrowser({ categories: scienceCategories, filters: scienceFilters });

const total = document.querySelector('[data-fact="total"]');
const compulsory = document.querySelector('[data-fact="compulsory"]');
if (total) total.textContent = scienceCategories.length;
if (compulsory) compulsory.textContent = scienceCategories.filter((c) => c.compulsory).length;

const canvas = document.querySelector("[data-particles]");
if (canvas) startParticles(canvas);