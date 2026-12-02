/* Browser-only project data. Nothing here is sent to a server. */
(() => {
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(`loudestwer.${key}`)) ?? fallback; }
    catch { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(`loudestwer.${key}`, JSON.stringify(value)); return true; }
    catch { return false; }
  };
  const starters = [
    { id:'cat',name:'Gray Cat',kind:'Cat',role:'A playful low melody',asset:'gray-cat',sampleId:'cat-meow',sampleFile:'starter-cat.mp3',color:'#777487',light:'#b7b2c5',dark:'#454153',wave:'triangle',base:440,emoji:'☾',theme:'gray' },
    { id:'ghost-cat',name:'Dachshund',kind:'Dog',role:'A warm little bass',asset:'dachshund',sampleId:'dog',sampleFile:'starter-dachshund.mp3',color:'#ad7150',light:'#e4ac7d',dark:'#66483f',wave:'sine',base:329.63,emoji:'♡',theme:'dachshund' },
    { id:'bat-cat',name:'Samoyed',kind:'Dog',role:'A snowy sparkling note',asset:'samoyed',sampleId:'dog',sampleFile:'starter-samoyed.mp3',color:'#e9e2de',light:'#fff9ed',dark:'#9b91a8',wave:'triangle',base:587.33,emoji:'✦',theme:'samoyed' }
  ];
  // Additional bundled pixel pets. Original starter IDs remain unchanged for old songs.
  const defaultPets = [
    {id:'hamster',name:'Hamster',kind:'Hamster',role:'A tiny bright pulse',asset:'hamster',sampleFile:'hamster-voice.MP3',color:'#c99467',light:'#f4d1a7',dark:'#815a4d',wave:'triangle',base:659.25,emoji:'✿'},
    {id:'sea-otter',name:'Sea Otter',kind:'Otter',role:'A gentle rolling note',asset:'sea-otter',sampleFile:'seaotter-voice.MP3',color:'#aa8068',light:'#e8bd9d',dark:'#634b53',wave:'sine',base:392,emoji:'≈'}

  ];
  const examples = [1, 2, 3].map(number => ({
    id: 'example-' + number,
    name: 'WER Pet Song ' + String(number).padStart(2, '0'),
    recording: 'assets/examples/wer-pet-song-' + number + '.wav'
  }));
  window.WERStore = {
    starters,
    defaultPets,
    getPets: () => read('pets', []),
    getCatalogPets() {
      const edits = read('petEdits', {});
      return [...starters, ...defaultPets].map(pet => ({ ...pet, ...(edits[pet.id] || {}) }));
    },
    getAllPets() { return [...this.getCatalogPets(), ...this.getPets()]; },
    savePet(pet) {
      const isCatalogPet = [...starters, ...defaultPets].some(item => item.id === pet.id);
      if (isCatalogPet) {
        const edits = read('petEdits', {});
        edits[pet.id] = { ...pet };
        return write('petEdits', edits);
      }
      const pets = this.getPets().filter(item => item.id !== pet.id);
      pets.push(pet);
      return write('pets', pets);
    },
    removePet(id) {
      const isCatalogPet = [...starters, ...defaultPets].some(item => item.id === id);
      if (isCatalogPet) {
        const edits = read('petEdits', {});
        delete edits[id];
        if (!write('petEdits', edits)) return false;
      } else if (!write('pets', this.getPets().filter(item => item.id !== id))) return false;
      return write('owned', this.getOwned().filter(item => item !== id));
    },
    getOwned: () => [...new Set(read('owned', []).map(id => ({'gray-cat':'cat',dachshund:'ghost-cat',samoyed:'bat-cat'})[id] || id))],
    adopt(id) { const owned = this.getOwned(); if (!owned.includes(id)) owned.push(id); return write('owned', owned); },
    examples,
    getSongs() {
      return read('songs', []).filter(song => !(song.id === 'song-1793940787462' &&
        (song.demoVersion === 2 || song.savedAt === '2026-11-06T00:00:00.000Z' ||
        (song.demoVersion === 3 && song.savedAt === '2026-11-20T00:00:00.000Z'))));
    },
    getCollectionTracks() { return [...this.getSongs(), ...examples]; },
    saveSong(song) { const songs = this.getSongs().filter(item => item.id !== song.id); songs.unshift(song); return write('songs', songs.slice(0, 40)); },
    getDraft: () => read('draft', null),
    saveDraft: draft => write('draft', draft),
    clearDraft() { try { localStorage.removeItem('loudestwer.draft'); return true; } catch { return false; } },
    removeSong(id) { return write('songs', this.getSongs().filter(song => song.id !== id)); },
    getScenes: () => read('scenes', []),
    saveScene(scene) { return write('scenes', [...this.getScenes().filter(item => item.id !== scene.id), scene]); },
    removeScene(id) { return write('scenes', this.getScenes().filter(scene => scene.id !== id)); },
    getSelectedScene: () => read('selectedScene', 'night'),
    saveSelectedScene(id) { return write('selectedScene', id); },
    getStagePositions(sceneId) { return read('stagePositions', {})[sceneId] || {}; },
    saveStagePositions(sceneId, positions) { return write('stagePositions', { ...read('stagePositions', {}), [sceneId]: positions }); },
    getMode: () => ['auto','sunset','night','day'].includes(read('mode','auto')) ? read('mode','auto') : 'auto',
    saveMode(mode) { return write('mode', mode); },
    getStudioMode: () => read('studioMode', read('mode','auto') === 'advanced' ? 'advanced' : 'beginner'),
    saveStudioMode(mode) { return write('studioMode', mode); }
  };
})();
