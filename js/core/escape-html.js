/*
  What this controls: a tiny helper that makes text safe to place inside HTML.
  Edit this when: you almost never need to. Used by the card and modal scripts.
*/

export function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[char];
    });
  }