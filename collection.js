const $ = s => document.querySelector(s);
const root=$('#songCollection'), toast=$('#toast');let toastTimer;
function notify(text){toast.textContent=text;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);}
function render(){const songs=WERStore.getCollectionTracks();$('#songCount').textContent=`${String(songs.length).padStart(2,'0')}`;if(!songs.length){root.innerHTML='<div class="empty-collection"><span>♫</span><h2>Your collection is waiting.</h2><p>Save a little song from the Music Studio and it will appear here.<small></small></p><a class="primary" href="studio.html">Make a song↗</a></div>';return;}root.innerHTML=songs.map((song,i)=>`<article class="track-row">
  <button class="track-choice" data-play="${safe(song.id)}" type="button" aria-label="Play ${safe(song.name)}">
    <span class="track-index">${String(i+1).padStart(2,'0')}</span>
    <span class="track-cover" aria-hidden="true">♫</span>
    <span class="track-name"><strong>${safe(song.name)}</strong><small>${song.recording?'Example · WAV':song.tempo+' BPM · '+song.pets.length+' pets'}</small></span>
  </button>
  ${song.recording?'':`<details class="track-options"><summary aria-label="Track options for ${safe(song.name)}">•••</summary><div>
    <a href="studio.html?song=${encodeURIComponent(song.id)}">Replay / Edit</a>
    <button type="button" data-share="${safe(song.id)}">Copy local link</button>
    <button type="button" data-delete="${safe(song.id)}">Remove</button>
  </div></details>`}
  </article>`).join('');}
function safe(s){const d=document.createElement('span');d.textContent=s||'Untitled session';return d.innerHTML.replace(/"/g,'&quot;');}
root.addEventListener('click',async e=>{const del=e.target.closest('[data-delete]'),share=e.target.closest('[data-share]');if(del){WERStore.removeSong(del.dataset.delete);render();window.dispatchEvent(new Event('wer-collection-changed'));notify('Removed from your collection');}if(share){const song=WERStore.getSongs().find(item=>item.id===share.dataset.share);const url=new URL(`studio.html?song=${encodeURIComponent(song.id)}`,location.href).href;try{await navigator.clipboard.writeText(url);notify('Local link copied — opens this song only in this browser. Use Export WAV to share audio.');}catch{notify('Copy this local link from the address bar');}}});
render();
