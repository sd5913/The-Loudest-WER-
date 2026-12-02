// Both Studio modes use the same owned-pet collection as My Pets.
(() => {
  const shelf = document.createElement('section');
  shelf.className = 'studio-pet-library';
  shelf.setAttribute('aria-label', 'My Pets');
  shelf.innerHTML = '<div class="pet-library-heading"><h3>My Pets</h3><a href="pets.html">Manage My Pets ↗</a></div><p>Choose a thumbnail to add a pet to the stage.</p><div class="pet-library-list"></div>';
  const manualStage = document.querySelector('.manual-stage-dock');
  const aiTools = document.querySelector('#studioOwnedPetsTools');
  const stageMembers = document.querySelector('#mixerPetSwitcher');
  const selectedPet = stageMembers.nextElementSibling;
  const mixerPosition = document.createComment('Stage member controls in the mixer');
  stageMembers.before(mixerPosition);
  const manualPets = document.createElement('div');
  manualPets.className = 'manual-pet-selection';
  function placeShelf() {
    if (document.body.dataset.studioView === 'ai') {
      mixerPosition.after(stageMembers, selectedPet);
      manualPets.remove();
      aiTools.append(shelf);
      list.after(hint);
    } else {
      manualStage.append(shelf);
      list.before(hint);
      manualPets.append(stageMembers, selectedPet);
      shelf.append(manualPets);
    }
  }
  window.addEventListener('hashchange', placeShelf);
  const list = shelf.querySelector('.pet-library-list');
  const hint = shelf.querySelector('p');
  placeShelf();
  let owned = [];

  function refresh() {
    list.replaceChildren();
    if (!owned.length) {
      const empty = document.createElement('p');
      empty.textContent = 'Save or adopt a pet in My Pets to see it here.';
      list.append(empty);
    }
    for (const pet of owned) {
      const onStage = pets.some(p => p.id === pet.id);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'library-thumbnail';
      button.dataset.libraryPet = pet.id;
      button.setAttribute('aria-pressed', String(onStage));
      button.disabled = !onStage && pets.length >= 6;
      const image = document.createElement('img');
      image.src = pet.image || 'assets/pets/' + (pet.asset || pet.id) + '.png';
      image.alt = '';
      const name = document.createElement('span');
      name.textContent = pet.name;
      name.setAttribute('translate', 'no');
      const status = document.createElement('small');
      status.textContent = onStage ? 'On stage ✓' : pets.length >= 6 ? 'Stage full' : '＋ Add to stage';
      button.append(image, name, status);
      list.append(button);
    }
  }

  function sync() {
    const ids = WERStore.getOwned();
    owned = WERStore.getAllPets().filter(p => ids.includes(p.id));
    for (const pet of owned) {
      const index = petTypes.findIndex(p => p.id === pet.id);
      const base = {...pet, role:pet.role || '', kind:pet.kind || 'Custom', wave:pet.wave || 'triangle', base:pet.base || 440};
      if (index < 0) petTypes.push(base);
      else petTypes[index] = {...petTypes[index], ...base};
    }
    render();
  }

  shelf.addEventListener('click', async event => {
    const button = event.target.closest('[data-library-pet]');
    if (!button) return;
    const id = button.dataset.libraryPet;
    if (pets.some(p => p.id === id)) {
      selected = id;
      render();
      return;
    }
    if (pets.length >= 6) return;
    // Reuse the studio's existing add action, keeping its track defaults.
    const choice = [...document.querySelectorAll('#choices [data-add]')].find(b => b.dataset.add === id);
    if (!choice) return;
    choice.click();
    scheduleDraftSave();
    // Newly saved recordings may have arrived after the initial audio preload.
    await sampleLoad;
    sampleLoad = null;
    await loadSamples();
    render();
  });
  const previousRender = render;
  render = function() { previousRender(); refresh(); };
  window.addEventListener('storage', event => {
    if (!event.key || ['loudestwer.pets', 'loudestwer.owned', 'loudestwer.petEdits'].includes(event.key)) {
      sync();
    }
  });
  window.addEventListener('focus', sync);
  window.addEventListener('pageshow', sync);
  sync();
})();
