/*
 * Garden tab: list of the user's plants.
 * Filters: all / needs care. View: grid (2 columns) or list (1 column).
 */
function renderGarden() {
  const lang = state.lang;
  const plants = PLANTS.filter((p) => state.gardenFilter === 'all' || p.needsCare);

  $('#garden-count').textContent = PLANTS.length;
  document.querySelectorAll('#garden-filters [data-filter]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.filter === state.gardenFilter));
  });
  document.querySelectorAll('#garden-view [data-view]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.view === state.gardenView));
  });

  const grid = $('#plant-grid');
  grid.classList.toggle('plant-grid--list', state.gardenView === 'list');
  grid.innerHTML = plants.map((p) => `
    <li>
      <button class="plant-card plant-card--${p.id}" type="button" data-plant="${p.id}">
        ${art(p.file, 'plant-card__art')}
        <span class="plant-card__name">${t(p.name, lang)}</span>
        <span class="plant-card__species">${t(p.species, lang)}</span>
        ${p.alert ? '<span class="plant-card__alert" aria-hidden="true">!</span>' : ''}
        <span class="plant-card__tasks">${p.tasks}${taskDots(p)}</span>
      </button>
    </li>`).join('');
}

/** Small dots after the number: one dot in the grid, round icons in the list view. */
function taskDots(plant) {
  if (state.gardenView === 'grid') return '<i class="dot" aria-hidden="true"></i>';
  const icons = ['water', 'prune', 'transplant'].slice(0, Math.min(plant.tasks, 3));
  return icons.map((k) => `<span class="mini-task">${art('task-icon-' + k + '.svg')}</span>`).join('');
}

document.querySelector('#garden-filters').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-filter]');
  if (!btn) return;
  state.gardenFilter = btn.dataset.filter;
  saveState();
  renderGarden();
});

document.querySelector('#garden-view').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-view]');
  if (!btn) return;
  state.gardenView = btn.dataset.view;
  saveState();
  renderGarden();
});

// "Add plant" leads to the shop, where plants are bought
document.querySelector('#plant-grid').addEventListener('click', (e) => {
  const c = e.target.closest('[data-plant]');
  if (c) flow.open('plant:' + c.dataset.plant);
});

document.querySelector('#add-plant').addEventListener('click', () => showTab('shop'));

renderers.push(renderGarden);
