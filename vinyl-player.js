(() => {
 const q=s=>document.querySelector(s),player=q('#vinylPlayer'),deck=q('#turntable'),audio=new Audio();
 audio.volume=.8;audio.preload='metadata';
 let songs=[],song=null,request=0,ready=false,frame=null,url='',wantPlay=false,lastBeat=-1,loading=false,loadTimer=null;
 const engine=document.createElement('iframe');engine.hidden=true;engine.title='Local song renderer';
 engine.src='studio.html?collectionPlayer=1#manual';document.body.append(engine);
 const assets={cat:'gray-cat','ghost-cat':'dachshund','bat-cat':'samoyed',hamster:'hamster','sea-otter':'sea-otter'};
 const time=s=>`${Math.floor((s||0)/60)}:${String(Math.floor((s||0)%60)).padStart(2,'0')}`;
 function image(p){const img=document.createElement('img');img.alt=p.name||'Pet';img.src=p.image||`assets/pets/${p.asset||assets[p.id]||p.id}.png`;img.onerror=()=>{img.remove()};return img}
 function state(){const on=!audio.paused&&!audio.ended;const bar=q('#barPlay');bar.disabled=q('#vinylPlay').disabled;bar.textContent=on?'Ⅱ':'▶';bar.setAttribute('aria-label',on?'Pause record':'Play record');bar.setAttribute('aria-pressed',String(on));deck.classList.toggle('is-playing',on);deck.classList.toggle('has-record',!!song);q('#vinylPlay').innerHTML=`<span aria-hidden="true">${on?'Ⅱ':'▶'}</span><span class="sr-only">${on?'Pause record':'Play record'}</span>`;q('#vinylPlay').setAttribute('aria-label',on?'Pause record':'Play record');q('#vinylPlay').setAttribute('aria-pressed',String(on));}
 function clear(){q("#vinylDownload").hidden=true;q("#vinylDownload").removeAttribute("href");clearTimeout(loadTimer);audio.pause();audio.removeAttribute('src');audio.load();if(url)URL.revokeObjectURL(url);url='';q('#petNotes').replaceChildren();lastBeat=-1;state()}
 function requestAudio(){if(ready&&song&&!song.recording)engine.contentWindow.postMessage({type:'wer-render-song',song:song.id,request},location.origin)}
 function choose(id,autoplay=false){
  const next=songs.find(s=>s.id===id);if(!next)return;
  if(song?.id===id&&!loading&&audio.src){if(autoplay)play();return}
  clear();song=next;request++;wantPlay=autoplay;loading=true;player.hidden=false;
  q('#vinylTitle').textContent=song.name||'Untitled session';q('#vinylMeta').textContent=song.recording?'Example recording · WAV':`${song.tempo||92} BPM · ${song.pets.length} pet${song.pets.length===1?'':'s'}`;
  q('#vinylStatus').textContent='Preparing your saved performance…';q('#vinylPlay').disabled=true;q('#vinylSeek').disabled=true;q('#vinylSeek').value=0;q('#vinylTime').textContent='0:00';q('#vinylDuration').textContent='0:00';
  q('#vinylEdit').hidden=!!song.recording;q('#vinylEdit').href=`studio.html?song=${encodeURIComponent(song.id)}#manual`;
  q('#vinylPerformers').replaceChildren(...(song.pets||[]).map(p=>{const span=document.createElement('span');span.className=p.muted?'is-muted':'';span.append(image(p),document.createTextNode(p.name+(p.muted?' · muted':'')));return span}));
  document.querySelectorAll('[data-play]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.play===id)));
  if(song.recording){
   loading=false;audio.src=song.recording;
   const download=q('#vinylDownload');download.href=song.recording;download.download=song.name+'.wav';download.hidden=false;
   q('#vinylPlay').disabled=false;q('#vinylStatus').textContent='Ready to play the example.';state();
   if(autoplay)play();return;
  }
  loadTimer=setTimeout(()=>{q('#vinylStatus').textContent='Audio preparation took too long. Open this song in Studio to try again.'},30000);requestAudio();state();
 }
 async function play(){try{if(audio.ended)audio.currentTime=0;await audio.play();q('#vinylStatus').textContent='Your little band is playing.'}catch{q('#vinylStatus').textContent='Press Play record to start the music.'}state()}
 window.addEventListener('message',event=>{
  if(event.source!==engine.contentWindow||event.origin!==location.origin)return;
  if(event.data?.type==='wer-player-ready'){ready=true;requestAudio();return}
  if(event.data?.type!=='wer-song-audio')return;
  if(event.data.request!==request){requestAudio();return}
  loading=false;clearTimeout(loadTimer);
  if(event.data.error){q('#vinylStatus').textContent=event.data.error;return}
  if(!(event.data.blob instanceof Blob)){q('#vinylStatus').textContent='Could not read this performance. Reopen it in Studio.';return}
  url=URL.createObjectURL(event.data.blob);audio.src=url;const download=q("#vinylDownload");download.href=url;download.download=(song.name||"Pet band")+".wav";download.hidden=false;audio.load();q('#vinylPlay').disabled=false;q('#vinylStatus').textContent='Ready — play your saved pet band.';
  state();if(wantPlay)play();
 });
 audio.addEventListener('loadedmetadata',()=>{q('#vinylSeek').disabled=false;q('#vinylDuration').textContent=time(audio.duration)});
 for(const name of ['play','pause','ended'])audio.addEventListener(name,()=>{state();if(name==='pause'&&audio.paused)q('#petNotes').replaceChildren();if(name==='pause'&&audio.paused&&!audio.ended&&audio.currentTime>0)q('#vinylStatus').textContent='Paused · press Play to continue.';if(name==='ended'){q('#vinylStatus').textContent='One lovely little performance. Play it again?';q('#petNotes').replaceChildren()}});
 audio.addEventListener('error',()=>{if(audio.getAttribute('src')){q('#vinylStatus').textContent='Audio could not play. Open this song in Studio to try again.';q('#vinylPlay').disabled=true;state()}});
 q('#vinylPlay').addEventListener('click',()=>audio.paused?play():audio.pause());
 q('#barPlay').addEventListener('click',()=>q('#vinylPlay').click());
 q('#vinylSeek').addEventListener('input',e=>{if(Number.isFinite(audio.duration)){audio.currentTime=Number(e.target.value)/100*audio.duration;lastBeat=-1;q('#petNotes').replaceChildren()}});
 q('#vinylVolume').addEventListener('input',e=>audio.volume=Number(e.target.value)/100);
 function next(delta){if(!song||!songs.length)return;const index=songs.findIndex(s=>s.id===song.id);choose(songs[(index+delta+songs.length)%songs.length].id,true)}
 q('#vinylPrev').addEventListener('click',()=>next(-1));q('#vinylNext').addEventListener('click',()=>next(1));
 q('#songCollection').addEventListener('click',e=>{const button=e.target.closest('[data-play]');if(button)choose(button.dataset.play,true)});
 function refresh(){songs=WERStore.getCollectionTracks();player.classList.toggle('empty',!songs.length);if(!songs.length){clear();song=null;request++;return}if(!song||!songs.some(s=>s.id===song.id))choose(songs[0].id);else document.querySelectorAll('[data-play]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.play===song.id)))}
 window.addEventListener('wer-collection-changed',refresh);
 const examplePets=[...WERStore.starters,...WERStore.defaultPets];
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
 function pop(p){
  if(reducedMotion.matches)return;
  const el=document.createElement('span');el.className='pet-note';el.style.left=`${34+Math.random()*31}%`;el.style.setProperty('--drift',`${Math.random()*54-27}px`);el.append(image(p));q('#petNotes').append(el);el.addEventListener('animationend',()=>el.remove(),{once:true});setTimeout(()=>el.remove(),3200)}
 function animate(){
  if(song&&Number.isFinite(audio.duration)){
   const progress=audio.currentTime/audio.duration;q('#vinylSeek').value=String(progress*100);q('#vinylTime').textContent=time(audio.currentTime);deck.style.setProperty('--arm-progress',String(progress*7)+'deg');
   if(song.recording&&!audio.paused){
    const pulse=Math.floor(audio.currentTime/1.15);
    if(pulse!==lastBeat){
     lastBeat=pulse;
     pop(examplePets[Math.floor(Math.random()*examplePets.length)]);
    }
   }else if(!audio.paused){const bpm=song.tempo||92,absolute=Math.floor(Math.max(0,audio.currentTime-.04)*bpm/60),count=(song.meter==='3/4'?12:16)*(song.songLength||1),step=absolute%count,cycle=Math.floor(absolute/count);
    if(absolute!==lastBeat){lastBeat=absolute;song.pets.forEach(p=>{const period=count/(p.clipRepeats||1),on=(p.steps||[]).includes(step%period),limit={once:1,twice:2,four:4}[p.repeat];if(absolute<count&&!p.muted&&(song.aiSong||on)&&(!limit||cycle<limit)&&(p.repeat!=='alternate'||cycle%2===0))pop(p)})}
   }
  }frame=requestAnimationFrame(animate);
 }
 refresh();animate();window.addEventListener('pagehide',()=>{cancelAnimationFrame(frame);clear()});
})();
