/*
 * Small vector illustrations drawn in code.
 * They imitate the style of the Figma characters (flat shapes + black sunglasses).
 * To use the original illustrations: export them from Figma as SVG into /assets
 * and replace the calls below with <img src="assets/...">.
 */

/** Big tomato for the reaction screens. */
function tomatoSvg() {
  return `
  <svg viewBox="0 0 360 300" role="img" aria-hidden="true">
    <path d="M40 120C10 60 120 -10 230 20s150 60 130 150-120 130-210 120S70 190 40 120z" fill="var(--ios-yellow)"/>
    <ellipse cx="190" cy="170" rx="130" ry="100" fill="var(--ios-accent-orange)"/>
    <path d="M150 80l22 14 8-26 14 22 28-12-12 26 28 6-30 10 14 20-24-8-6 24-14-20-24 12 6-26-26-4 24-14z" fill="var(--ios-green)"/>
    <path d="M112 140l86 10-38 70zM210 152l92 18-50 64z" fill="#000"/>
    <path d="M118 112h56M214 128h44" stroke="#000" stroke-width="7" stroke-linecap="round"/>
  </svg>`;
}

/** Round avatar of a plant (used in the task lists). */
function plantAvatar(color) {
  return `
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="24" fill="#fff"/>
    <path d="M6 30c2-14 16-22 30-14 4 8 2 22-8 28-10 2-20-4-22-14z" fill="${color}"/>
    <path d="M10 26l26 4-6 10-9-6-6 9z" fill="#000"/>
  </svg>`;
}

/** Icon inside the dark circle of a task card. */
function taskIcon(kind) {
  const icons = {
    transplant: `<path d="M12 18h24l-3 22H15z" fill="var(--ios-accent-orange)"/><path d="M24 18V8M24 12c-6-1-8-4-8-6 4 0 8 2 8 6zM24 12c6-1 8-4 8-6-4 0-8 2-8 6z" stroke="var(--ios-green)" stroke-width="3" fill="var(--ios-green)" stroke-linecap="round"/>`,
    water: `<path d="M8 20h22v16H8z" fill="var(--ios-green)"/><path d="M30 24l10-8" stroke="var(--ios-accent-orange)" stroke-width="5" stroke-linecap="round"/><path d="M12 20c0-6 4-8 8-8" stroke="var(--ios-green)" stroke-width="3" fill="none"/>`,
    prune: `<path d="M12 36L34 12" stroke="var(--ios-light-blue)" stroke-width="4" stroke-linecap="round"/><path d="M12 12l22 24" stroke="var(--ios-accent-orange)" stroke-width="4" stroke-linecap="round"/><circle cx="12" cy="36" r="4" fill="var(--ios-green)"/><circle cx="12" cy="12" r="4" fill="var(--ios-green)"/>`,
  };
  return `<svg viewBox="0 0 48 48" aria-hidden="true">${icons[kind] || ''}</svg>`;
}

const AVATAR_COLORS = {
  konstantin: 'var(--ios-green)',
  amigo: 'var(--ios-accent-orange)',
  murzik: 'var(--ios-yellow)',
  vasya: 'var(--green-667)',
  vovchik: 'var(--green-641)',
  tolik: 'var(--ios-accent-orange)',
};
