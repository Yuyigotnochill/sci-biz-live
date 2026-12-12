/*
  What this controls: the Business page behavior (starts the shared category browser, chart background and ticker).
  Edit this when: you change what the Business page starts up. Category content lives in /js/data/business-categories.js.
*/

import { businessCategories, businessFilters } from "../data/business-categories.js";
import { initCategoryBrowser } from "../components/category-browser.js";
import { startCandles } from "../backgrounds/candles-business.js";
import { buildTicker } from "../components/ticker.js";

initCategoryBrowser({ categories: businessCategories, filters: businessFilters });

const total = document.querySelector('[data-fact="total"]');
const areas = document.querySelector('[data-fact="areas"]');
if (total) total.textContent = businessCategories.length;
if (areas) areas.textContent = businessFilters.length - 1;

const canvas = document.querySelector("[data-chart]");
if (canvas) startCandles(canvas);

const tickerTrack = document.querySelector("[data-ticker-track]");
if (tickerTrack) buildTicker(tickerTrack, businessCategories);