function petNotice(message){let t=document.querySelector("#toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");t.setAttribute("aria-live","polite");document.body.append(t);}t.textContent=message;t.classList.add("show");clearTimeout(petNotice.timer);petNotice.timer=setTimeout(()=>t.classList.remove("show"),2500);}
const $ = selector => document.querySelector(selector);
const photo = $('#petPhoto'), preview = $('#photoPreview'), pctx = preview.getContext('2d');
let pixelPortrait = '', photoImage = null, photoChanged = false;
const esc = text => String(text).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function limitedPalette(data,count){
  const pixels=[];
  for(let i=0;i<data.length;i+=4){data[i+3]=data[i+3]>=128?255:0;if(data[i+3])pixels.push([data[i],data[i+1],data[i+2]])}
  if(!pixels.length)return;
  const distance=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
  const colors=[pixels[Math.floor(pixels.length/2)].slice()];
  while(colors.length<count){
    let candidate=pixels[0],best=-1;
    for(const pixel of pixels){const nearest=Math.min(...colors.map(color=>distance(pixel,color)));if(nearest>best){best=nearest;candidate=pixel}}
    if(best===0)break;
    colors.push(candidate.slice());
  }
  for(let pass=0;pass<7;pass++){
    const sums=colors.map(()=>[0,0,0,0]);
    for(const pixel of pixels){let index=0,best=Infinity;colors.forEach((color,i)=>{const d=distance(pixel,color);if(d<best){best=d;index=i}});const sum=sums[index];sum[0]+=pixel[0];sum[1]+=pixel[1];sum[2]+=pixel[2];sum[3]++}
    colors.forEach((color,i)=>{const sum=sums[i];if(sum[3])for(let c=0;c<3;c++)color[c]=Math.round(sum[c]/sum[3])});
  }
  for(let i=0;i<data.length;i+=4){if(data[i+3]<=20)continue;const pixel=[data[i],data[i+1],data[i+2]];let chosen=colors[0],best=Infinity;for(const color of colors){const d=distance(pixel,color);if(d<best){best=d;chosen=color}}for(let c=0;c<3;c++)data[i+c]=chosen[c]}
}
// Consolidate isolated palette pixels when one nearby shade clearly dominates.
function mergeSpeckles(data,size){
  const original=new Uint32Array(data.buffer.slice(0)),out=new Uint32Array(data.buffer);
  for(let y=1;y<size-1;y++)for(let x=1;x<size-1;x++){
    const i=y*size+x;if(!data[i*4+3])continue;
    const counts=new Map();
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      if(!dx&&!dy)continue;
      const color=original[i+dy*size+dx];if(color)counts.set(color,(counts.get(color)||0)+1);
    }
    if((counts.get(original[i])||0)>1)continue;
    for(const [color,count] of counts)if(count>=5){out[i]=color;break}
  }
}
function removePlainBackground(data, size) {
  const edge = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (x === 0 || y === 0 || x === size - 1 || y === size - 1) edge.push(y * size + x);
    }
  }
  const matches = (pixel, reference) => {
    const i = pixel * 4, j = reference * 4;
    return data[i + 3] >= 128 && data[j + 3] >= 128 &&
      Math.hypot(data[i] - data[j], data[i + 1] - data[j + 1], data[i + 2] - data[j + 2]) <= 46;
  };
  let seeds = [];
  let reference;
  for (const candidate of edge) {
    const similar = edge.filter(pixel => matches(pixel, candidate));
    if (similar.length <= seeds.length) continue;
    seeds = similar;
    reference = candidate;
  }
  if (seeds.length < edge.length * .6) return false;

  const background = new Set(seeds);
  const queue = [...seeds];
  for (let i = 0; i < queue.length; i++) {
    const pixel = queue[i], x = pixel % size, y = Math.floor(pixel / size);
    const neighbors = [];
    if (x > 0) neighbors.push(pixel - 1);
    if (x < size - 1) neighbors.push(pixel + 1);
    if (y > 0) neighbors.push(pixel - size);
    if (y < size - 1) neighbors.push(pixel + size);
    for (const next of neighbors) {
      if (background.has(next) || !matches(next, reference)) continue;
      background.add(next);
      queue.push(next);
    }
  }
  let foreground = 0;
  for (let i = 0; i < size * size; i++) {
    if (!background.has(i) && data[i * 4 + 3] >= 128) foreground++;
  }
  if (foreground < size * size * .03) return false;
  for (const pixel of background) data[pixel * 4 + 3] = 0;
  return true;
}
function drawPortrait(){
  if(!photoImage||(editingPet&&!photoChanged))return;
  const size=Number($('#pixelSize').value),colors=Number($('#pixelColors').value);
  $('#pixelColorsValue').textContent=`${colors} colors`;
  const tiny=document.createElement('canvas');tiny.width=size;tiny.height=size;const t=tiny.getContext('2d',{willReadFrequently:true});
  const scale=Math.max(size/photoImage.width,size/photoImage.height)*Number($('#portraitZoom').value),w=photoImage.width*scale,h=photoImage.height*scale;
  t.imageSmoothingEnabled=true;t.imageSmoothingQuality='high';t.drawImage(photoImage,(size-w)/2,(size-h)/2,w,h);
  const pixels=t.getImageData(0,0,size,size);
  const removeBackground = $('#removePetBackground').checked;
  const removed = removeBackground && removePlainBackground(pixels.data, size);
  $('#petBackgroundHint').textContent = removed ? 'Background removed. Check the preview.' : removeBackground ? 'No plain background found. The photo was kept.' : 'Works best with a plain background.';
  limitedPalette(pixels.data,colors);mergeSpeckles(pixels.data,size);t.putImageData(pixels,0,0);
  pctx.clearRect(0,0,192,192);pctx.imageSmoothingEnabled=false;pctx.drawImage(tiny,0,0,192,192);
  pixelPortrait=preview.toDataURL('image/png');$('#photoHint').hidden=true;
}
photo.addEventListener('change',()=>{const file=photo.files?.[0];if(!file)return;if(file.size>12*1024*1024){$('#photoHint').textContent='Choose an image under 12 MB';photo.value='';return;}const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{URL.revokeObjectURL(url);if(photo.files?.[0]!==file)return;photoImage=img;photoChanged=true;drawPortrait()};img.onerror=()=>{$('#photoHint').textContent='Could not read this photo';URL.revokeObjectURL(url)};img.src=url;});
$('#pixelColors').addEventListener('input',drawPortrait);
$('#portraitZoom').addEventListener('input',drawPortrait);
$('#pixelSize').addEventListener('change',drawPortrait);
$('#removePetBackground').addEventListener('change',drawPortrait);
let selectedPetId='',editingPet=null,editingPetId='';
function renderOwned(){
  const owned=WERStore.getOwned(),cards=WERStore.getAllPets().filter(p=>owned.includes(p.id));
  $('#ownedCount').textContent=String(cards.length).padStart(2,'0');
  const root=$('#ownedPets');
  if(!cards.length){root.innerHTML='<p class="empty-hint">Your shelf is ready for a new friend.<small></small></p>';return;}
  root.innerHTML=cards.map(p=>{
    const selected=p.id===selectedPetId;
    return `<article class="library-pet ${selected?'selected':''}" data-owned-pet="${esc(p.id)}"><img src="${p.image||`assets/pets/${p.asset||p.id}.png`}" alt=""><div class="library-pet-info"><b>${esc(p.name)}</b><small>${esc(p.role||'A little friend')} · ${esc(p.kind||'Pet')}</small></div><button class="pet-select ${selected?'active':''}" type="button" data-pet-select="${esc(p.id)}" aria-pressed="${selected}">${selected?'Selected ✓':'Select'}</button>${selected?`<div class="pet-card-actions">${p.audioData?.startsWith('data:audio/')?`<div class="saved-voice"><small>${esc(p.voiceName||p.name+' voice')}</small><audio controls preload="none" src="${esc(p.audioData)}"></audio><a href="${esc(p.audioData)}" download="${esc(voiceFilename(p))}">Save voice file ↓</a></div>`: ''}<button type="button" class="soft" data-pet-edit="${esc(p.id)}">✎ Edit</button><a class="soft" href="studio.html?pet=${encodeURIComponent(p.id)}">Use in Studio ↗</a><button type="button" class="plain danger" data-pet-delete="${esc(p.id)}">Delete</button></div>`:''}</article>`;
  }).join('');
}
function renderAdoption(){
  const owned=WERStore.getOwned();
  $('#adoptionPets').innerHTML=WERStore.getCatalogPets().map(p=>`<article class="adoption-card ${p.theme||''}"><div class="adoption-art"><img src="${p.image||`assets/pets/${p.asset||p.id}.png`}" alt=""><span>${p.emoji||'✦'}</span></div><div class="adoption-copy"><small>PIXEL PETS</small><div class="adoption-name"><h3>${esc(p.name)}</h3><button type="button" class="adoption-preview" data-preview-pet="${esc(p.id)}" aria-label="Play preset sound" title="Play preset sound" aria-pressed="false"><span aria-hidden="true">▶</span></button></div><p>${esc(p.role||'A little friend')}<br></p><button class="${owned.includes(p.id)?'soft':'primary'}" data-adopt="${esc(p.id)}" ${owned.includes(p.id)?'disabled':''}>${owned.includes(p.id)?'Adopted ✓':'Adopt'}</button></div></article>`).join('');
}
function resetPetForm(){
  editingPet=null;editingPetId='';pixelPortrait='';photoImage=null;photoChanged=false;
  $('#petForm').reset();$('#petBackgroundHint').textContent='Works best with a plain background.';$('#pixelColorsValue').textContent='6 colors';$('#petSaveStatus').textContent='';
  $('#photoHint').hidden=false;$('#photoHint').textContent='Your pixel preview appears here.';
  pctx.clearRect(0,0,192,192);$('#savePetButton').textContent='Save to My Pets';$('#cancelPetEdit').hidden=true;$('#petFormTitle').innerHTML='<i class="dot"></i> CREATE YOUR PET · new_friend.exe';
}
function beginPetEdit(id){
  const pet=WERStore.getAllPets().find(item=>item.id===id);if(!pet)return;
  editingPet={...pet};editingPetId=id;selectedPetId=id;pixelPortrait=pet.image||'';photoImage=null;photoChanged=false;
  $('#petNameInput').value=pet.name||'';$('#petPhoto').value='';$('#removePetBackground').checked=false;$('#petBackgroundHint').textContent='Works best with a plain background.';$('#petSaveStatus').textContent='';
  $('#pixelColors').value='6';$('#portraitZoom').value='1';$('#pixelSize').value='32';$('#pixelColorsValue').textContent='6 colors';
  pctx.clearRect(0,0,192,192);$('#photoHint').hidden=true;
  const imageSource=pet.image||`assets/pets/${pet.asset||pet.id}.png`;
  const img=new Image();img.onload=()=>{if(editingPetId!==id||photoChanged)return;photoImage=img;pctx.clearRect(0,0,192,192);pctx.imageSmoothingEnabled=false;pctx.drawImage(img,0,0,192,192)};img.onerror=()=>{if(editingPetId!==id)return;photoImage=null;$('#photoHint').hidden=false};img.src=imageSource;
  $('#savePetButton').textContent='Update My Pet';$('#cancelPetEdit').hidden=false;$('#petFormTitle').innerHTML='<i class="dot"></i> EDIT YOUR PET · friend_profile.exe';
  renderOwned();$('#petNameInput').focus();$('#petForm').scrollIntoView({behavior:'smooth',block:'center'});
}
$('#ownedPets').addEventListener('click',e=>{
  const select=e.target.closest('[data-pet-select]'),edit=e.target.closest('[data-pet-edit]'),remove=e.target.closest('[data-pet-delete]');
  if(select){selectedPetId=select.dataset.petSelect;renderOwned();return;}
  if(edit){beginPetEdit(edit.dataset.petEdit);return;}
  if(remove){
    const pet=WERStore.getAllPets().find(item=>item.id===remove.dataset.petDelete);if(!pet)return;
    const isCustom=pet.custom||!WERStore.getCatalogPets().some(item=>item.id===pet.id);
    const prompt=isCustom?`Delete ${pet.name} and its custom photo/voice from this browser? Saved songs will remain.`:`Remove ${pet.name} from My Pets? It will return to the Adoption Center.`;
    if(!window.confirm(prompt))return;
    if(!WERStore.removePet(pet.id)){petNotice('Could not update My Pets. Browser storage may be full.');return;}
    if(editingPet?.id===pet.id)resetPetForm();selectedPetId='';renderOwned();renderAdoption();petNotice(isCustom?`${pet.name} was deleted`:`${pet.name} returned to the Adoption Center`);return;
  }
  if(e.target.closest('.pet-card-actions'))return;
  const card=e.target.closest('[data-owned-pet]');if(card){selectedPetId=card.dataset.ownedPet;renderOwned();}
});
$('#cancelPetEdit').addEventListener('click',resetPetForm);
$('#adoptionPets').addEventListener('click',e=>{const b=e.target.closest('[data-adopt]');if(!b)return;WERStore.adopt(b.dataset.adopt);renderOwned();renderAdoption();});
$('#petForm').addEventListener('submit',e=>{
  e.preventDefault();const name=$('#petNameInput').value.trim();if(!name)return;
  const original=editingPet||{};
  const pet={...original,id:editingPet?editingPet.id:`pet-${Date.now()}`,name,kind:original.kind||'Custom',role:original.role||'A voice all their own',image:pixelPortrait||original.image||'assets/pets/cat.png',custom:original.custom??!WERStore.getCatalogPets().some(item=>item.id===original.id),color:original.color||'#e598bf',light:original.light||'#f8c9db',dark:original.dark||'#765080',wave:original.wave||'triangle',base:original.base||440,volume:original.volume??55,pitch:original.pitch??0,tone:original.tone||(original.audioData?'custom':'signature'),repeat:original.repeat||'loop',muted:original.muted||false,steps:original.steps||[0,4]};
  if (!WERStore.savePet(pet)) {
    $('#petSaveStatus').textContent = 'Could not save your pet. Try a smaller photo.';
    return;
  }
  if (!WERStore.getOwned().includes(pet.id) && !WERStore.adopt(pet.id)) {
    if (!editingPet) WERStore.removePet(pet.id);
    $('#petSaveStatus').textContent = 'Could not save your pet. Try a smaller photo.';
    return;
  }
  const message = editingPet ? 'Pet changes saved.' : 'Pet saved to My Pets!';
  selectedPetId = pet.id;
  resetPetForm();
  renderOwned();
  renderAdoption();
  $('#petSaveStatus').textContent = message;
  $('#petSavedStudio').href = 'studio.html?ui=pet-library2&pet=' + encodeURIComponent(pet.id) + '#manual';
  $('#petSavedPortrait').src = pet.image;
  $('#petSavedDialog').showModal();
});
renderOwned();renderAdoption();
