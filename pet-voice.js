// Keep the original decoded take while editing. Only the selected mono PCM is saved.
function createVoiceEditor() {
  const field = id => document.getElementById(id);
  const start = field('clipStart'), end = field('clipEnd'), preview = field('voicePreview');
  const download = field('voiceDownload'), status = field('voiceStatus');
  let buffer, revision = 0, data = '', name = '', recorder, busy = false;

  function lock(value) {
    busy = value;
    field('savePetButton').disabled = value;
    field('petVoice').disabled = value;
    field('recordVoice').disabled = value;
    field('stopVoice').disabled = recorder?.state !== 'recording';
  }
  function show(url, filename) {
    preview.src = url;
    preview.hidden = download.hidden = false;
    download.href = url;
    download.download = filename;
  }
  function trim() {
    if (!buffer) return;
    const rate = buffer.sampleRate;
    const first = Math.min(buffer.length-1, Math.round(+start.value * rate));
    const frames = Math.max(1, Math.min(buffer.length-first, Math.round(+end.value * rate)-first));
    const bytes = new Uint8Array(44 + 2 * frames);
    const header = new DataView(bytes.buffer);
    const tag = (offset, word) => bytes.set(new TextEncoder().encode(word), offset);
    tag(0,'RIFF'); header.setUint32(4, bytes.length-8,true); tag(8,'WAVE'); tag(12,'fmt ');
    header.setUint32(16,16,true); header.setUint16(20,1,true); header.setUint16(22,1,true);
    header.setUint32(24,rate,true); header.setUint32(28,rate*2,true);
    header.setUint16(32,2,true); header.setUint16(34,16,true); tag(36,'data'); header.setUint32(40,frames*2,true);
    const channels = Array.from({length:buffer.numberOfChannels}, (_,i)=>buffer.getChannelData(i));
    let peak=0;
    for(let i=0;i<frames;i++) {
      let value=0;
      for(const channel of channels) value+=channel[first+i];
      peak=Math.max(peak,Math.abs(value/channels.length));
      header.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,value/channels.length))*32767),true);
    }
    let binary='';
    for(let i=0;i<bytes.length;i+=8192) binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
    data='data:audio/wav;base64,'+btoa(binary);
    show(data, name+'.wav');
    status.textContent=name+' · '+(frames/rate).toFixed(2)+' s selected'+(peak<.001?' · Very quiet. Try another section.':'');
  }
  function drawWave() {
    const canvas=field('clipWave'),ctx=canvas.getContext('2d'),samples=buffer.getChannelData(0);
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#efb0db';
    for(let x=0;x<canvas.width;x+=4){
      let peak=0;
      const from=Math.floor(x/canvas.width*samples.length),to=Math.floor((x+4)/canvas.width*samples.length);
      for(let i=from;i<to;i++)peak=Math.max(peak,Math.abs(samples[i]));
      const height=Math.max(1,Math.sqrt(peak)*canvas.height);
      ctx.fillRect(x,(canvas.height-height)/2,3,height);
    }
  }
  function labels() {
    const area=field('waveSelection').style;
    area.left=100*start.value/buffer.duration+'%';
    area.width=100*(end.value-start.value)/buffer.duration+'%';
    field('startTime').textContent=(+start.value).toFixed(2)+' s';
    field('endTime').textContent=(+end.value).toFixed(2)+' s';
  }
  for(const input of [start,end]) {
    input.oninput=()=>{
      if(input===start) end.value=Math.min(buffer.duration,Math.max(+start.value+.01,Math.min(+end.value,+start.value+8)));
      else start.value=Math.max(0,Math.min(+end.value-.01,Math.max(+start.value,+end.value-8)));
      labels();
    };
    input.onchange=trim;
  }
  async function load(blob, title, token) {
    try {
      const decoder=new OfflineAudioContext(1,1,24000);
      const decoded=await decoder.decodeAudioData(await blob.arrayBuffer());
      if(token!==revision)return;
      buffer=decoded;name=title;field('clipName').textContent=name;
      start.min=0;start.max=Math.max(0,buffer.duration-.01);
      end.min=Math.min(.01,buffer.duration);end.max=buffer.duration;
      start.value=0;end.value=Math.min(buffer.duration,8);
      field('trimSaved').hidden=true;field('clipTools').hidden=false;drawWave();labels();trim();
    } catch {if(token===revision)status.textContent='Could not read that clip. Try a WAV or MP3.'}
    finally {if(token===revision)lock(false)}
  }
  field('petVoice').onchange=e=>{
    const file=e.target.files[0];e.target.value='';if(!file)return;
    if(file.size>12*1024*1024){status.textContent='Choose an audio file under 12 MB.';return}
    lock(true);status.textContent='Opening audio…';
    load(file,file.name.replace(/\.[^.]+$/,''),++revision);
  };
  field('recordVoice').onclick=async()=>{
    const token=++revision;lock(true);
    let stream;
    try {
      stream=await navigator.mediaDevices.getUserMedia({audio:true});
      if(token!==revision){stream.getTracks().forEach(t=>t.stop());return}
      const take=new MediaRecorder(stream),parts=[];recorder=take;
      take.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
      take.onstop=()=>{
        clearTimeout(timer);stream.getTracks().forEach(t=>t.stop());if(token!==revision)return;
        recorder=null;lock(true);status.textContent='Opening your recording…';
        load(new Blob(parts,{type:take.mimeType}), (field('petNameInput').value.trim()||'Pet')+' · recorded voice', token);
      };
      take.start();lock(true);status.textContent='Recording… up to 8 seconds.';
      const timer=setTimeout(()=>{if(take.state==='recording')take.stop()},8000);
    }catch{stream?.getTracks().forEach(t=>t.stop());if(token===revision){lock(false);status.textContent='Microphone unavailable. Allow microphone access or upload a clip.'}}
  };
  field('stopVoice').onclick=()=>{if(recorder?.state==='recording')recorder.stop()};
  field('trimSaved').onclick=async()=>{
    const token=++revision;lock(true);
    try {
      const response=await fetch(preview.src);
      if(token===revision)await load(await response.blob(), name, token);
    } catch {if(token===revision){lock(false);status.textContent='Could not open this saved voice.'}}
  };
  function reset(pet) {
    ++revision;if(recorder?.state==='recording')recorder.stop();recorder=null;lock(false);
    buffer=null;data='';name=pet?.voiceName||'';preview.pause();preview.removeAttribute('src');preview.load();
    download.removeAttribute('href');preview.hidden=download.hidden=field('clipTools').hidden=true;
    field('trimSaved').hidden=true;status.textContent='Optional';
    if(pet?.audioData){
      const title=name||pet.name+' voice';name=title;field('trimSaved').hidden=false;
      show(pet.audioData,voiceFilename(pet));status.textContent=title+' · saved voice';
    }
  }
  return {reset,get data(){return data},get name(){return name},get busy(){return busy}};
}
function voiceFilename(pet) {
  const mime=(pet.audioData||'').split(/[;,]/)[0].toLowerCase();
  const ext=mime.includes('wav')?'wav':mime.includes('mpeg')?'mp3':mime.includes('mp4')?'m4a':mime.includes('ogg')?'ogg':mime.includes('webm')?'webm':'audio';
  return (pet.voiceName||pet.name+' voice')+'.'+ext;
}
