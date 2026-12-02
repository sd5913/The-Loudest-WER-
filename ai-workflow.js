/* AI creation uses the same stage, session and exports as manual composition. */
(() => {
 const q=s=>document.querySelector(s),body=q('.ai-creation-body');
 q('#aiTitle').nextElementSibling.textContent='Choose your pixel performers, give them a voice, then listen to the whole stage together.';
 q('.ai-steps').innerHTML='<li><b>01</b><span>Choose pets & voices</span></li><li><b>02</b><span>Create music</span></li><li><b>03</b><span>Listen & save</span></li>';
 const headings=body.querySelectorAll('.ai-step-heading');headings[0].innerHTML='<span>01</span> Choose pets & voices';headings[1].innerHTML='<span>02</span> Create music';headings[2].innerHTML='<span>03</span> Listen & save';
 const petsPanel=document.createElement('section');petsPanel.className='ai-performers';petsPanel.innerHTML='<div id="aiPerformerList"></div><div class="ai-input-actions"><button class="soft" type="button" id="aiRecordPet">● Record</button><button class="soft" type="button" id="aiUploadPet">Upload audio</button><button class="soft" type="button" id="aiUsePreset">Use existing pet voice</button></div><small>Select a pet, then record for up to 12 seconds. The strongest 3 seconds are kept if needed. For uploads, use WAV, MP3 or M4A under 16 MB with up to 3 seconds of audible sound.</small>';
 headings[0].after(petsPanel);
 const stage=q('.stage-window'),stageMarker=document.createComment('shared stage');stage.before(stageMarker);
 const stageHost=document.createElement('div');stageHost.className='ai-stage-host';headings[2].after(stageHost);
 const bottom=q('.bottom-row'),bottomMarker=document.createComment('shared save');bottom.before(bottomMarker);
 const actionHost=document.createElement('div');actionHost.className='ai-result-actions';stageHost.after(actionHost);
 const again=document.createElement('button');again.type='button';again.className='soft';again.textContent='Generate another version';again.onclick=()=>{if(confirm('Generate another version? Save this performance first if you want to keep the current music.'))q('#generateAiSong').click()};q('#aiSongEditor').append(again);
 q('#aiRecordPet').onclick=()=>q('#sourceRecord').click();q('#aiUploadPet').onclick=()=>q('#sourceUpload').click();
 q('#aiUsePreset').onclick=()=>{const p=pets.find(p=>p.id===selected);if(!p)return;p.aiPerformance='voice';p.source='voice';p.tone=p.customAudioData||p.audioData?'custom':p.sampleFile?'sample':'signature';render();scheduleDraftSave()};
 const voice=q('.voice-entry')||q('#voiceStatus');if(voice){const status=document.createElement('p');status.id='aiVoiceFeedback';status.setAttribute('role','status');petsPanel.append(status);new MutationObserver(()=>{if(status.textContent!==voice.textContent)status.textContent=voice.textContent}).observe(voice,{subtree:true,childList:true,characterData:true})}
 function update(){
  const list=q('#aiPerformerList');list.innerHTML=pets.map(p=>`<div class="ai-performer ${p.id===selected?'selected':''}"><button class="plain" data-ai-select="${html(p.id)}" aria-pressed="${p.id===selected}">${sprite(p)}<b>${html(p.name)}</b></button>${aiSongData||p.aiPerformance==='music'?`<label>Sound<select data-ai-source="${html(p.id)}"><option value="voice" ${p.aiPerformance!=='music'?'selected':''}>Pet voice / AI sound sample</option><option value="music" ${p.aiPerformance==='music'?'selected':''} ${!aiSongData?'disabled':''}>Generated AI music</option></select></label>`:''}<button class="plain" data-ai-remove="${html(p.id)}" ${pets.length<=1?'disabled':''} aria-label="Remove ${html(p.name)} from this band">×</button></div>`).join('');
  const target=q('#aiTargetPet');target.innerHTML=pets.map(p=>`<option value="${html(p.id)}">${html(p.name)}</option>`).join('');target.value=selected;
  q('#aiRecordPet').textContent=recording?'■ Stop recording':'● Record';
 }
 petsPanel.addEventListener('click',e=>{const select=e.target.closest('[data-ai-select]'),remove=e.target.closest('[data-ai-remove]');if(select){selected=select.dataset.aiSelect;render()}if(remove)removeFromStage(remove.dataset.aiRemove)});
 petsPanel.addEventListener('change',e=>{if(!e.target.matches('[data-ai-source]'))return;const p=pets.find(p=>p.id===e.target.dataset.aiSource);p.aiPerformance=e.target.value;render();scheduleDraftSave()});
 function route(){const ai=document.body.dataset.studioView==='ai';if(ai){stageHost.append(stage);actionHost.append(bottom)}else{stageMarker.after(stage);bottomMarker.after(bottom)}update()}
 new MutationObserver(update).observe(q('#mixerPetSwitcher'),{childList:true});
 new MutationObserver(update).observe(q('#aiSongEditor'),{attributes:true,attributeFilter:['hidden']});
 window.addEventListener('hashchange',route);route();
})();
