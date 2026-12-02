
// Local instrument samples and user-provided pixel artwork.
// Each pet can independently switch between pet voice and instrument.

const instruments=[
 {id:'xylophone',name:'Xylophone',category:'perc',base:261.6256,shift:0,file:'xylophone.wav'},
 {id:'violin',name:'Violin',category:'strings',base:261.6256,shift:0,file:'violin.wav'},
 {id:'accordion',name:'Accordion',category:'keys',base:261.6256,shift:0,file:'accordion.wav'},
 {id:'saxophone',name:'Saxophone',category:'wind',base:261.6256,shift:0,file:'saxophone.wav'},
 {id:'trumpet',name:'Trumpet',category:'wind',base:261.6256,shift:0,file:'trumpet.wav'},
 {id:'synth',name:'Keyboard',category:'keys',base:261.6256,shift:0,file:'synth.wav'},
 {id:'flute',name:'Flute',category:'wind',base:261.6256,shift:0,file:'flute.wav'},
 {id:'piano',name:'Piano',category:'keys',base:261.6256,shift:0,file:'piano.wav'},
 {id:'electric-guitar',name:'Electric Guitar',category:'strings',base:261.6256,shift:0,file:'electric-guitar.wav'},
 {id:'harp',name:'Harp',category:'strings',base:261.6256,shift:0,file:'harp.wav'},
 {id:'drum',name:'Drum Kit',category:'perc',base:110,shift:0,file:'drum.wav'},
 {id:'guitar',name:'Acoustic Guitar',category:'strings',base:261.6256,shift:0,file:'guitar.wav'},
 {id:'bass',name:'Bass',category:'strings',base:130.81,shift:-24,legacy:true,file:'bass.wav'},
 {id:'bell',name:'Bell',category:'perc',base:659.25,shift:0,legacy:true}
];

const instrumentBuffers=new Map();

let instrumentLoad=null;
let instrumentCategory='all';
let instrumentsCollapsed=false;

// Full-length audio preview
let instrumentPreviewAudio=null;
let instrumentPreviewId=null;


// Instrument collapse button
const instrumentCollapse=document.createElement('button');

instrumentCollapse.type='button';
instrumentCollapse.className='instrument-collapse';
instrumentCollapse.setAttribute('aria-controls','instrumentGrid');

document.querySelector('[data-instrument-category="all"]').after(instrumentCollapse);


function updateInstrumentCollapse(){
 document.querySelector('#instrumentGrid').hidden=instrumentsCollapsed;
 document.querySelector('.instrument-note').hidden=instrumentsCollapsed;

 instrumentCollapse.textContent=instrumentsCollapsed?'▸':'▾';

 instrumentCollapse.setAttribute(
  'aria-expanded',
  String(!instrumentsCollapsed)
 );

 instrumentCollapse.setAttribute(
  'aria-label',
  instrumentsCollapsed?'Expand instruments':'Collapse instruments'
 );

 instrumentCollapse.title=
  instrumentsCollapsed?'Expand instruments':'Collapse instruments';
}


instrumentCollapse.addEventListener('click',()=>{
 instrumentsCollapsed=!instrumentsCollapsed;
 updateInstrumentCollapse();
});


document.querySelector('.instrument-note').innerHTML=
 'Tap an instrument to preview its sound. <a href="assets/instruments/CREDITS.txt" target="_blank" rel="noopener">Sound credits ↗</a>';


// Load local instrument samples for the original sequencer
async function loadInstrumentSamples(){

 if(instrumentLoad)return instrumentLoad;

 instrumentLoad=Promise.all(
  instruments.map(async instrument=>{
   try{
    const audioFile=instrument.file||instrument.id+'.mp3';

    const response=await fetch(
     `assets/instruments/${audioFile}`
    );

    if(!response.ok){
     throw new Error('Missing instrument audio: '+audioFile);
    }

    const audioData=await response.arrayBuffer();

    const decoded=await context.decodeAudioData(audioData);

    instrumentBuffers.set(instrument.id,decoded);

   }catch(error){
    console.warn(
     'Instrument sample unavailable:',
     instrument.id,
     error
    );
   }
  })
 );

 await instrumentLoad;

 document.querySelector('#instrumentGrid').dataset.loadedSamples=
  String(instrumentBuffers.size);

 return instrumentLoad;
}


// Stop current full-length audio preview
function stopInstrumentPreview(){

 if(!instrumentPreviewAudio)return;

 instrumentPreviewAudio.pause();

 instrumentPreviewAudio.currentTime=0;

 instrumentPreviewAudio=null;
 instrumentPreviewId=null;
}


// Play the complete original local audio file.
// Click the same instrument again to stop it.
function toggleInstrumentPreview(p){

 const instrument=instruments.find(
  item=>item.id===p.instrument
 );

 if(!instrument)return;

 // Click the same instrument again: stop playback
 if(
  instrumentPreviewId===instrument.id&&
  instrumentPreviewAudio
 ){
  stopInstrumentPreview();
  return;
 }

 // Stop the previous instrument
 stopInstrumentPreview();

 const audioFile=instrument.file||instrument.id+'.mp3';

 const audio=new Audio(
  `assets/instruments/${audioFile}`
 );

 audio.volume=0.7;

 instrumentPreviewAudio=audio;
 instrumentPreviewId=instrument.id;

 audio.onended=()=>{
  if(instrumentPreviewAudio===audio){
   instrumentPreviewAudio=null;
   instrumentPreviewId=null;
  }
 };

 audio.onerror=()=>{
  console.error(
   'Instrument audio failed to load:',
   audio.src
  );

  if(instrumentPreviewAudio===audio){
   instrumentPreviewAudio=null;
   instrumentPreviewId=null;
  }
 };

 audio.play().catch(error=>{
  console.error(
   'Instrument playback failed:',
   error
  );

  if(instrumentPreviewAudio===audio){
   instrumentPreviewAudio=null;
   instrumentPreviewId=null;
  }
 });
}


// Original sequencer instrument playback.
// Keep this function for music composition.
function playInstrument(p,time,noteOffset=0){

 const instrument=instruments.find(
  item=>item.id===(p.instrument||'piano')
 );

 const buffer=instrumentBuffers.get(instrument?.id);

 if(!instrument||!buffer||!context)return false;

 const source=context.createBufferSource();
 const filter=context.createBiquadFilter();
 const gain=context.createGain();

 source.buffer=buffer;

 const frequency=(p.base||440)*2**(
  ((p.pitch||0)+noteOffset+instrument.shift)/12
 );

 const rate=instrument.id==='drum'
  ?2**((p.pitch||0)/24)
  :Math.max(
    0.25,
    Math.min(4,frequency/instrument.base)
   );

 source.playbackRate.setValueAtTime(rate,time);

 filter.type='lowpass';

 filter.frequency.setValueAtTime(
  p.tone==='soft'?1300:p.tone==='robot'?2200:6500,
  time
 );

 const volume=Math.max(
  0.001,
  (p.volume||0)/100*0.55*
  ((p.strength??70)/100*0.7+0.3)
 );

 gain.gain.setValueAtTime(0.0001,time);

 gain.gain.linearRampToValueAtTime(
  volume,
  time+0.012
 );

 const duration=Math.min(
  buffer.duration/rate,
  1.2
 );

 gain.gain.exponentialRampToValueAtTime(
  0.0001,
  time+Math.max(0.06,duration)
 );

 source.connect(filter).connect(gain);

 connectOutput(gain,p);

 source.start(time);
 source.stop(time+duration+0.02);

 animate(p.id);

 return true;
}


// Render instrument picker
function renderInstrumentPicker(p){

 updateInstrumentCollapse();

 const selected=p.instrument||'piano';

 document.querySelector('#instrumentPicker').hidden=
  p.source!=='instrument';

 document.querySelector('#voicePicker').hidden=
  p.source==='instrument';

 document.querySelector('#sourceInstrument').classList.toggle(
  'active',
  p.source==='instrument'
 );

 document.querySelector('#sourceSynth').classList.toggle(
  'active',
  p.source!=='instrument'
 );

 document.querySelectorAll(
  '[data-instrument-category]'
 ).forEach(button=>{

  const active=
   button.dataset.instrumentCategory===instrumentCategory;

  button.classList.toggle('active',active);

  button.setAttribute(
   'aria-pressed',
   String(active)
  );
 });

 document.querySelector('#instrumentGrid').innerHTML=
  instruments
   .filter(item=>!item.legacy&&(
    instrumentCategory==='all'||
    item.category===instrumentCategory
   ))
   .map(item=>
    `<button type="button" class="instrument-card ${item.id===selected?'active':''}" data-instrument="${item.id}" aria-pressed="${item.id===selected}">
      <img src="assets/instruments/${item.id}.png" alt="">
      <b>${item.name}</b>
      <small>${item.category==='perc'?'Percussion':item.category==='keys'?'Keys':item.category==='strings'?'Strings':'Wind'}</small>
    </button>`
   ).join('');
}


// Switch to instrument mode and load audio samples
document.querySelector('#sourceInstrument').addEventListener(
 'click',
 async()=>{
  const p=pets.find(item=>item.id===selected);

  if(!p)return;

  p.source='instrument';
  p.instrument||='piano';

  stopInstrumentPreview();

  render();

  context||=new(
   window.AudioContext||window.webkitAudioContext
  )();

  await context.resume();

  await loadInstrumentSamples();
 }
);


// Instrument category filters
document.querySelector('#instrumentFilters').addEventListener(
 'click',
 e=>{
  const button=e.target.closest(
   '[data-instrument-category]'
  );

  if(!button)return;

  instrumentCategory=button.dataset.instrumentCategory;

  instrumentsCollapsed=false;

  renderInstrumentPicker(
   pets.find(item=>item.id===selected)
  );
 }
);


// Click an instrument card to play or stop its complete audio
document.querySelector('#instrumentGrid').addEventListener(
 'click',
 e=>{
  const button=e.target.closest('[data-instrument]');

  if(!button)return;

  const p=pets.find(item=>item.id===selected);

  if(!p)return;

  const instrumentId=button.dataset.instrument;

  // Same instrument: stop playback
  if(
   instrumentPreviewId===instrumentId&&
   instrumentPreviewAudio
  ){
   stopInstrumentPreview();
   return;
  }

  p.source='instrument';
  p.instrument=instrumentId;

  // Important: play first, then render
  toggleInstrumentPreview(p);

  render();
 }
);
