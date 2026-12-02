/* Explicit pet backups only. Existing local saves and ElevenLabs remain independent. */
(() => {
  const $ = id => document.getElementById(id);
  const status = $('cloudStatus');
  const auth = window.WERAuth;
  if (!auth?.client) { status.textContent = 'Cloud connection unavailable. Your local pets are still available.'; return; }
  const client = auth.client;
  let session = null, busy = false;
  const bucket = client.storage.from('wer-pet-media');
  function showSession(next) {
    session = next;
    $('cloudActions').hidden = !session;
    $('cloudSignIn').hidden = !!session;
    $('cloudAccount').textContent = session?.user.email || '';
  }
  function lock(value) {
    busy = value;
    document.querySelectorAll('.pet-cloud button').forEach(el => el.disabled = value);
  }
  async function run(task) {
    if (busy) return;
    lock(true);
    try { await task(); }
    catch (error) { status.textContent = 'Cloud action failed. Your local pets are unchanged. Please try again.'; }
    finally { lock(false); }
  }
  function checked(result) { if (result.error) throw result.error; return result.data; }
  auth.subscribe(showSession);
  $('cloudSignIn').onclick = () => auth.open();
  const fields = ['id','name','kind','role','asset','sampleId','sampleFile','color','light','dark','wave',
    'base','emoji','theme','custom','volume','pitch','tone','strength','echo','repeat','muted','steps','notes',
    'voiceName','customVoiceName','customLevel','clipStart','clipEnd','clipRepeats','emotion'];
  function metadata(pet) {
    return Object.fromEntries(fields.filter(key => pet[key] !== undefined).map(key => [key,pet[key]]));
  }
  async function upload(data, user, pet, kind) {
    if (!data?.startsWith('data:')) return null;
    const blob = await (await fetch(data)).blob();
    if (blob.size > 16 * 1024 * 1024) throw new Error('Each pet file must be under 16 MB.');
    if (!/^(image\/(png|jpeg|webp)|audio\/(wav|x-wav|mpeg|mp4|webm|ogg))$/.test(blob.type)) {
      throw new Error('This image or audio format is not supported for cloud backup.');
    }
    const path = user + '/' + encodeURIComponent(pet.id) + '/' + kind + '-' + crypto.randomUUID();
    checked(await bucket.upload(path,blob,{contentType:blob.type,upsert:false}));
    return path;
  }
  $('cloudSave').onclick = () => run(async () => {
    const user = session?.user.id;
    if (!user) throw new Error('Please sign in first.');
    const owned = WERStore.getOwned();
    const pets = WERStore.getAllPets().filter(p => owned.includes(p.id));
    if (!pets.length) { status.textContent = 'Save or adopt a pet first.'; return; }
    let count = 0;
    for (const pet of pets) {
      status.textContent = 'Saving pet ' + (count + 1) + ' / ' + pets.length + '…';
      const uploaded = [];
      try {
        const previous = checked(await client.from('wer_pets').select('image_path,audio_path').eq('user_id',user).eq('id',pet.id).maybeSingle());
        const image = await upload(pet.image,user,pet,'image');
        if (image) uploaded.push(image);
        const audio = await upload(pet.audioData || pet.customAudioData,user,pet,'voice');
        if (audio) uploaded.push(audio);
        checked(await client.from('wer_pets').upsert({user_id:user,id:pet.id,profile:metadata(pet),
          image_path:image,audio_path:audio,updated_at:new Date().toISOString()},{onConflict:'user_id,id'}));
        count++;
        const oldFiles = [previous?.image_path,previous?.audio_path].filter(Boolean);
        if (oldFiles.length) await bucket.remove(oldFiles);
      } catch (error) {
        if (uploaded.length) await bucket.remove(uploaded);
        throw new Error(count + ' pets saved; remaining pets were not saved. ' + error.message);
      }
    }
    status.textContent = count + ' pets saved to your account. Save again after further edits. Local deletions do not delete cloud copies.';
  });
  async function download(path,user) {
    if (!path) return '';
    if (!path.startsWith(user + '/')) throw new Error('Invalid pet file path.');
    const blob = checked(await bucket.download(path));
    return new Promise((resolve,reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Could not read downloaded pet file.'));
      reader.readAsDataURL(blob);
    });
  }
  $('cloudRestore').onclick = () => run(async () => {
    const user = session?.user.id;
    if (!user) throw new Error('Please sign in first.');
    status.textContent = 'Reading your cloud pets…';
    const rows = checked(await client.from('wer_pets').select('*').eq('user_id',user));
    if (!rows.length) { status.textContent = 'No cloud pets yet. Save pets to your account first.'; return; }
    const local = WERStore.getOwned();
    if (rows.some(row => local.includes(row.id)) && !confirm(document.documentElement.lang === 'zh-CN' ? '恢复云端宠物？此设备上相同的宠物将被云端副本替换，其他宠物和歌曲会保留。' : document.documentElement.lang === 'zh-Hant' ? '還原雲端寵物？此裝置上相同的寵物將被雲端副本取代，其他寵物和歌曲會保留。' : 'Restore cloud pets? Matching pets on this device will be replaced by their cloud copies. Other pets and songs will be kept.')) {
      status.textContent = 'Restore cancelled.'; return;
    }
    const restored = [];
    for (const row of rows) {
      const pet = metadata({...row.profile,id:row.id});
      pet.image = await download(row.image_path,user) || 'assets/pets/' + (pet.asset || 'gray-cat') + '.png';
      pet.audioData = await download(row.audio_path,user);
      restored.push(pet);
    }
    // Roll back the local batch if browser storage cannot fit downloaded media.
    const keys = ['pets','petEdits','owned'];
    const before = keys.map(k => localStorage.getItem('loudestwer.' + k));
    try {
      for (const pet of restored) {
        if (!WERStore.savePet(pet) || !WERStore.adopt(pet.id)) throw new Error('Not enough device storage. Free space and retry.');
      }
    } catch (error) {
      keys.forEach((k,i) => before[i] === null ? localStorage.removeItem('loudestwer.' + k) : localStorage.setItem('loudestwer.' + k,before[i]));
      throw error;
    }
    renderOwned(); renderAdoption();
    status.textContent = restored.length + ' pets restored. Select a pet and choose Edit to continue.';
  });
})();
