/*
 * Helpers for the exported illustrations.
 * All files are in assets/illustrations and are named like the frames
 * on the Figma page "Export · web assets", so a name here is a name there.
 */
const ART_DIR = 'assets/illustrations/';

/** <img> for an illustration. `file` is the full file name, e.g. "plant-tolik-cherry-tomato.svg". */
function art(file, cls = '') {
  return `<img class="${cls}" src="${ART_DIR}${file}" alt="" draggable="false">`;
}

/**
 * Animated illustration: two poses (pose-a, pose-b) that fade into each other.
 * In Figma this is Smart Animate between two variants (0.3 s, ease-out).
 */
function poseArt(base, ext, cls = '') {
  return `
    <div class="pose ${cls}" aria-hidden="true">
      <img class="pose__a" src="${ART_DIR}${base}-pose-a.${ext}" alt="" draggable="false">
      <img class="pose__b" src="${ART_DIR}${base}-pose-b.${ext}" alt="" draggable="false">
    </div>`;
}

/** Round avatar with a plant inside (used in task lists and the garden list view). */
function plantAvatar(plant, cls = '') {
  return `<span class="plant-avatar ${cls}">${art(plant.file, 'plant-avatar__img')}</span>`;
}
