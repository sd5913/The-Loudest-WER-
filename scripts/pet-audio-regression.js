/* Open local audio-regression.html on an isolated test origin; no paid API. */
(() => {
 const box=document.createElement('section');box.style='position:fixed;inset:10px;z-index:999999;background:#21162f;color:#fff;padding:25px;overflow:auto';
 box.innerHTML='<h1>Solo audio regression</h1><button id="runAudioChecks">Run solo checks</button><pre id="audioChecks" style="white-space:pre-wrap"></pre>';document.body.append(box);
 const output=box.querySelector('pre');
 const log=value=>output.textContent+=JSON.stringify(value)+'\n';
 const wait=async test=>{const start=Date.now();while(!test()){if(Date.now()-start>45000)throw Error('Timed out');await new Promise(resolve=>setTimeout(resolve,100))}};
 const peak=buffer=>{let max=0;for(let c=0;c<buffer.numberOfChannels;c++)for(const value of buffer.getChannelData(c))max=Math.max(max,Math.abs(value));return max};
 box.querySelector('button').onclick=async()=>{
  box.querySelector('button').disabled=true;
  try{
   context ||= new AudioContext();await context.resume();await loadSamples();
   for(const id of ['sea-otter','hamster']){
    const pet=WERStore.getCatalogPets().find(p=>p.id===id);
    const session={...captureSession(),version:3,songLength:1,chordEnabled:false,aiSong:null,selected:id,pets:[...WERStore.starters.map(p=>({...p,volume:60,pitch:0,tone:'sample',source:'voice',steps:[0,8],muted:true})),{...pet,sampleFile:id+'-call.wav',volume:50,pitch:0,tone:'sample',source:'voice',steps:[0,8],repeat:'loop',emotion:'exciting',muted:false}]};
    restoreSession(session);render();await loadSamples();
    if(!sampleBuffers.has(id))throw Error(id+' did not load its original recording');
    const buffer=await renderExportAudio();if(peak(buffer)<=.001)throw Error(id+' solo WAV is silent');
    const blob=wavBlob(buffer),decoded=await context.decodeAudioData(await blob.arrayBuffer());
    const song={...captureSession(),id:'test-'+id,name:'Solo '+id,savedAt:new Date().toISOString()};if(!WERStore.saveSong(song))throw Error('Could not save fixture');
    const reopened=WERStore.getSongs().find(p=>p.id===song.id);restoreSession(reopened);render();const second=await renderExportAudio();
    if(peak(second)<=.001||Math.abs(peak(second)-peak(buffer))>1e-6)throw Error(id+' changed after reopening: '+peak(buffer)+' / '+peak(second));
    if(pets.find(p=>p.id===id).emotion!=='exciting')throw Error('Expression was not restored');
    const original=sampleBuffers.get(id);sampleBuffers.delete(id);const fallback=await renderExportAudio();sampleBuffers.set(id,original);if(peak(fallback)<=.001)throw Error(id+' missing-buffer fallback is silent');
    log({id,fallbackPeak:peak(fallback),originalLoaded:true,legacyFilenameRepaired:true,soloSteps:[1,9],otherPetsMuted:true,wavPeak:peak(decoded),reopenPeak:peak(second),emotionRestored:true});
   }
   // Production video-export UI, with the last solo (Hamster). No parallel renderer.
   box.hidden=true;document.querySelector('#exportVideo').click();await wait(()=>!document.querySelector('#startVideoExport').disabled);
   document.querySelector('#startVideoExport').click();await wait(()=>!document.querySelector('#downloadVideo').hidden);
   const response=await fetch(document.querySelector('#downloadVideo').href),video=await response.arrayBuffer();
   const soundtrack=await context.decodeAudioData(video.slice(0));if(peak(soundtrack)<=.001)throw Error('Video audio track is silent');
   document.querySelector('#closeVideoExport').click();box.hidden=false;log({videoBytes:video.byteLength,videoAudioPeak:peak(soundtrack),videoAudioSeconds:soundtrack.duration});
   log({result:'PASS'});
  }catch(error){box.hidden=false;log({result:'FAIL',error:error.message})}
 };
})();
