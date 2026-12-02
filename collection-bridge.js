/* Collection requests the same local renderer used by Export WAV. No API calls. */
(() => {
 if(new URLSearchParams(location.search).get('collectionPlayer')!=='1'||parent===window)return;
 let busy=false;
 window.addEventListener('message',async event=>{
  if(event.source!==parent||event.origin!==location.origin||event.data?.type!=='wer-render-song'||busy)return;
  busy=true;
  const request=event.data.request;
  try{
   const song=WERStore.getSongs().find(p=>p.id===event.data.song);
   if(!song||!restoreSession(song))throw Error('This song is no longer saved in this browser.');
   render();const buffer=await renderExportAudio();
   const blob=wavBlob(buffer);
   parent.postMessage({type:'wer-song-audio',request,blob},location.origin);
  }catch(error){parent.postMessage({type:'wer-song-audio',request,error:error.message||'Could not prepare this song.'},location.origin)}
  finally{busy=false}
 });
 parent.postMessage({type:'wer-player-ready'},location.origin);
})();
