/*
  What this controls: builds the scrolling "stock ticker" strip from the Business category names.
  The percentages are random decoration only, not real data.
  Edit this when: you want different symbols or want to show something else in the strip.
*/

import { escapeHtml as esc } from "../core/escape-html.js";

export function buildTicker(track, categories) {
  const items = categories
    .map((category) => {
      const symbol = category.name.replace(/[^a-z]/gi, "").slice(0, 5).toUpperCase();
      const move = (Math.random() * 4 + 0.2).toFixed(2);
      const isUp = Math.random() > 0.35;
      return `<span class="ticker__item"><b class="ticker__symbol">${esc(symbol)}</b><span class="ticker__move ticker__move--${isUp ? "up" : "down"}">${isUp ? "▲" : "▼"} ${move}%</span></span>`;
    })
    .join("");

  // The list is repeated twice so the loop looks seamless.
  track.innerHTML = items + items;
}