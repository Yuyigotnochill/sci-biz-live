/*
  What this controls: the small line icons used on category cards (matched by the "icon" field in the data files).
  Edit this when: you add a category with a new icon name. Add one line to ICONS below.
*/

const ICONS = {
    atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
    leaf: '<path d="M6 20c0-9 4-14 14-16 0 10-4 16-14 16z"/><path d="M6 20c2-5 5-8 9-10"/>',
    wings: '<path d="M12 21V9"/><path d="M12 9C8 9 4 7 2 4c4 0 8 1 10 5z"/><path d="M12 9c4 0 8-2 10-5-4 0-8 1-10 5z"/>',
    fingerprint: '<path d="M3 12a9 9 0 0 1 18 0"/><path d="M5 12a7 7 0 0 1 14 0"/><path d="M8 12a4 4 0 0 1 8 0v3"/><path d="M12 12v6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7"/><path d="M12 17h.01"/>',
    orbit: '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/>',
    bullhorn: '<path d="M3 11v2a1 1 0 0 0 1 1h3l8 5V5L7 10H4a1 1 0 0 0-1 1z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
    dna: '<path d="M7 3c0 5 10 5 10 9s-10 4-10 9"/><path d="M17 3c0 5-10 5-10 9s10 4 10 9"/><path d="M8.5 7h7M8.5 17h7"/>',
    robot: '<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 8V4"/><circle cx="12" cy="3.5" r="1"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/><path d="M9 17h6"/>',
    spiral: '<path d="M12 12a1.5 1.5 0 0 1 3 0 3 3 0 0 1-6 0 5 5 0 0 1 10 0 7 7 0 0 1-14 0"/>',
    mind: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 8c-3 0-4 2-4 4"/><path d="M12 14c3 0 4-2 4-4"/>',
    network: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M8 6h8M7 8l4 8M17 8l-4 8"/>',
    pixels: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/>',
    lightbulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.4 1 2.5h6c0-1.1.3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    clapper: '<rect x="3" y="10" width="18" height="11" rx="2"/><path d="M3 10l3-6 15 2-1 4"/><path d="M8 5l-2 5M14 6l-2 5"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
    handshake: '<path d="M3 11l4-3h4l2 2"/><path d="M21 11l-4-3h-3"/><path d="M7 8v6l4 4 2-2"/><path d="M17 8v5l-3 3"/>',
    spy: '<circle cx="12" cy="10" r="3"/><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7"/><path d="M3 8h18"/><path d="M6 8l1.5-5h9L18 8"/>',
    ledger: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    store: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 6 0 2.5 2.5 0 0 0 5 0"/><path d="M5 11v9h14v-9"/><path d="M10 20v-5h4v5"/>',
    gavel: '<path d="M14 4l6 6-3 3-6-6z"/><path d="M11 10l-7 7 3 3 7-7"/><path d="M3 21h10"/>',
    river: '<path d="M3 8c3-3 5 3 9 0s6 3 9 0"/><path d="M3 14c3-3 5 3 9 0s6 3 9 0"/><path d="M3 20c3-3 5 3 9 0s6 3 9 0"/>',
    knight: '<path d="M7 21h10"/><path d="M8 21c0-4 1-6 3-8-3 0-4-2-4-4l5-5c3 0 6 3 6 7 0 4-3 6-3 10"/><circle cx="13" cy="8" r=".6"/>',
    un: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3 3 15 0 18"/><path d="M12 3c-3 3-3 15 0 18"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-.5-1.5-.5-2.5S14.5 15 16 15h2a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
    fallback: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  };
  
  export function renderIcon(name, { size = 24, className = "cat-icon" } = {}) {
    const body = ICONS[name] || ICONS.fallback;
    return `<svg class="${className}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
  }