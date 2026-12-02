/* User-supplied action clips, decoded once as transparent frame sheets. */
(() => {
 if(new URLSearchParams(location.search).get('collectionPlayer')==='1')return;
 const assets={cat:'gray-cat','ghost-cat':'dachshund','bat-cat':'samoyed',hamster:'hamster','sea-otter':'sea-otter'};
 const moods=['gentle','normal','exciting'],cache=new Map(),hits=new Map();
 const manifest=window.WERPetMoodManifest || {};
 let panelKey='',previewStart=0,lastFrame=-1,previouslyPlaying=false;
 const ready=Promise.resolve();
 function mood(p,offset=0){return moods.includes(p.emotion)?p.emotion:(p.pitch||0)+offset<=-3?'gentle':(p.pitch||0)+offset>=3||(p.strength??70)>=85?'exciting':'normal'}
 function key(p,choice=mood(p)){return `${assets[p.id]||p.asset}-${choice}`}
 function resource(p,choice){const k=key(p,choice);if(!manifest[k])return null;if(!cache.has(k)){const image=new Image();image.src=`assets/pets/moods/${k}.webp`;cache.set(k,{image,...manifest[k]})}return cache.get(k)}
 function draw(ctx,p,b,t=0){const item=resource(p);if(!item?.image.complete||!item.image.naturalWidth)return false;const index=Math.floor(Math.max(0,t)*item.fps)%item.frames;ctx.imageSmoothingEnabled=false;ctx.drawImage(item.image,index%8*256,Math.floor(index/8)*256,256,256,b.x,b.y,b.w,b.h);return true}
 const panel=document.createElement('aside');panel.className='pet-mood-picker';panel.setAttribute('aria-label','Pet expression');panel.hidden=true;document.querySelector('#stage').after(panel);
 function refresh(){
  const pet=pets.find(p=>p.id===selected);if(!pet){panel.hidden=true;return;}
  panel.hidden=!assets[pet.id]||positioning;
  const next=`${pet.id}:${pet.emotion||'auto'}:${mood(pet)}`;
  if(next!==panelKey){panelKey=next;previewStart=performance.now();panel.innerHTML=`<span class="mood-heading">${html(pet.name)} · Expression</span>${moods.map(choice=>`<button type="button" data-mood="${choice}" aria-pressed="${pet.emotion===choice}" aria-label="${html(pet.name)} · ${choice} expression"><canvas width="80" height="80" data-thumb="${choice}"></canvas><span>${choice==='exciting'?'Excited':choice[0].toUpperCase()+choice.slice(1)}</span></button>`).join('')}<button type="button" class="mood-auto" data-mood="auto" aria-pressed="${!pet.emotion||pet.emotion==='auto'}">Auto · pitch</button>`;}
  for(const el of panel.querySelectorAll('[data-thumb]')){const item=resource(pet,el.dataset.thumb);if(item?.image.complete&&item.image.naturalWidth){const c=el.getContext('2d');c.clearRect(0,0,80,80);c.imageSmoothingEnabled=false;const frame=matchMedia('(prefers-reduced-motion:reduce)').matches?Math.min(18,item.frames-1):Math.floor((performance.now()-previewStart)*item.fps/1000)%item.frames;c.drawImage(item.image,frame%8*256,Math.floor(frame/8)*256,256,256,0,0,80,80)}}
 }
 panel.addEventListener('pointerdown',e=>e.stopPropagation());
 panel.addEventListener('click',e=>{const button=e.target.closest('[data-mood]');if(!button)return;const p=pets.find(p=>p.id===selected);p.emotion=button.dataset.mood;hits.set(p.id,performance.now());panelKey='';refresh();scheduleDraftSave();});
 document.querySelector('#pitch').addEventListener('input',refresh);
 document.querySelector('#toneStrength').addEventListener('input',refresh);
 const previousRender=render;render=function(){if(previouslyPlaying&&!playing)hits.clear();previouslyPlaying=playing;previousRender();refresh()};
 window.WERPetMotion={ready,draw,resource,mood,hit(id){hits.set(id,performance.now())}};
 function frame(now){
  if(!document.hidden&&Math.floor(now/83)!==lastFrame){lastFrame=Math.floor(now/83);refresh();
   for(const el of document.querySelectorAll('#stagePets .stage-pet')){const p=pets.find(p=>p.id===el.dataset.id),canvas=el.querySelector('.pet-motion'),image=el.querySelector('img');if(!p||!canvas||!image)continue;const start=hits.get(p.id)||0,t=playing&&!p.muted?(now-startTime)/1000:start&&now-start<6000?(now-start)/1000:p.emotion&&p.emotion!=='auto'?1.5:0,c=canvas.getContext('2d');c.clearRect(0,0,256,256);const available=draw(c,p,{x:0,y:0,w:256,h:256},matchMedia('(prefers-reduced-motion:reduce)').matches?(p.emotion&&p.emotion!=='auto'?1.5:0):t);canvas.hidden=!available;image.hidden=available;}
  }requestAnimationFrame(frame);
 }
 ready.then(()=>{refresh();requestAnimationFrame(frame)});
})();
