/* Arrange the stage and its tools in each Studio mode. */
(() => {
  const aiGrid = document.querySelector('.ai-create-grid');
  const performance = document.querySelector('.ai-performance-result');
  const aiTools = document.createElement('div');
  aiTools.className = 'studio-ai-tools';
  const backing = aiGrid.querySelector('.layout-eleven');
  const petMusic = aiGrid.querySelector('.ai-input-column');
  function panelSwitch(label, options) {
    const group = document.createElement('div');
    group.className = 'studio-music-switch';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);

    const buttons = options.map(([text, id, panel]) => {
      panel.id = id;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'soft';
      button.textContent = text;
      button.setAttribute('aria-controls', id);
      group.append(button);
      return button;
    });

    function activate(index) {
      options.forEach(([, , panel], i) => {
        panel.hidden = i !== index;
        buttons[i].setAttribute('aria-pressed', String(i === index));
      });
    }
    buttons.forEach((button, index) => button.addEventListener('click', () => activate(index)));
    activate(0);
    return group;
  }

  const musicSwitch = panelSwitch('Music type', [
    ['Backing music', 'studioBackingTools', backing],
    ['Pet music', 'studioPetMusicTools', petMusic]
  ]);
  aiTools.append(musicSwitch, backing, petMusic, performance.querySelector('.ai-result-actions'));

  const bandTools = document.createElement('div');
  bandTools.className = 'studio-stage-band';
  const ownedPets = document.createElement('div');
  const band = petMusic.querySelector('.ai-performer-details');
  const bandSwitch = panelSwitch('Stage pets', [
    ['My Pets', 'studioOwnedPetsTools', ownedPets],
    ['Manage band', 'studioBandTools', band]
  ]);
  bandTools.append(bandSwitch, ownedPets, band);
  performance.append(bandTools);
  aiGrid.prepend(performance);
  performance.after(aiTools);

  const manualStage = document.querySelector('.manual-stage-dock');
  const rail = document.querySelector('.scene-rail');
  function arrangeManualStage() {
    if (document.body.dataset.studioView !== 'manual') return;
    manualStage.append(rail);
    document.querySelector('#petMixer .pet-mixer-body').append(document.querySelector('.bottom-row'));
  }

  window.addEventListener('hashchange', arrangeManualStage);
  arrangeManualStage();
})();
