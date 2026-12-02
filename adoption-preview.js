// Audition bundled calls without changing ownership or saved pet settings.
(() => {
  const root = document.querySelector('#adoptionPets');
  const audio = new Audio();
  audio.preload = 'none';
  let active = null;
  let request = 0;
  function reset() {
    if (active) {
      active.setAttribute('aria-pressed', 'false');
      active.setAttribute('aria-label', 'Play preset sound');
      active.title = 'Play preset sound';
      active.querySelector('span').textContent = '▶';
    }
    active = null;
  }
  function stop() { request++; audio.pause(); reset(); }
  audio.addEventListener('ended', reset);
  audio.addEventListener('error', () => {
    reset();
    petNotice('Could not play this preset sound. Please try again.');
  });
  root.addEventListener('click', async event => {
    const button = event.target.closest('[data-preview-pet]');
    if (!button) return;
    event.stopPropagation();
    const same = active === button;
    stop();
    if (same) return;
    const pet = [...WERStore.starters, ...WERStore.defaultPets].find(p => p.id === button.dataset.previewPet);
    if (!pet?.sampleFile) return;
    const current = request;
    active = button;
    button.setAttribute('aria-pressed', 'true');
    button.setAttribute('aria-label', 'Stop preview');
    button.title = 'Stop preview';
    button.querySelector('span').textContent = '■';
    audio.src = 'assets/sounds/' + pet.sampleFile;
    try { await audio.play(); }
    catch (error) {
      if (current !== request) return;
      reset();
      if (error.name !== 'AbortError') petNotice('Could not play this preset sound. Please try again.');
    }
  });
  // Adoption re-renders the cards; stop any preview whose button was removed.
  new MutationObserver(() => { if (active && !active.isConnected) stop(); }).observe(root, {childList:true});
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
})();
