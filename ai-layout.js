/* Presentation only: existing nodes and event handlers are retained. */
(() => {
 const q=s=>document.querySelector(s),body=q('.ai-creation-body');
 body.classList.add('ai-layout-body');
 const header=document.createElement('header');header.className='ai-layout-header';header.innerHTML='<div><p class="eyebrow">LITTLE VOICES / BIG LITTLE SOUNDS</p><h1>Music Studio</h1></div><div class="ai-mode-switch"><button type="button" class="active" aria-pressed="true">Beginner · AI Generate</button><a href="#manual">Pro · Manual Compose</a></div>';
 const grid=document.createElement('div');grid.className='ai-create-grid';
 const right=document.createElement('section');right.className='ai-input-column';right.innerHTML='<div class="ai-pet-music-heading"><h2>Pet music</h2><div class="ai-record-row"></div></div><p>Record or upload a pet call to make a remix.</p><div class="ai-pet-file-tools"><div id="layoutUpload"></div></div>';
 grid.append(right);body.prepend(header,grid);
 q('#aiTitle').hidden=true;q('#aiTitle').nextElementSibling.hidden=true;q('.ai-steps').hidden=true;q('.starter-voices').hidden=true;
 body.querySelectorAll(':scope > .eyebrow,:scope > .ai-step-heading').forEach(el=>el.hidden=true);
 const moveable=[];
 function borrow(node,host){const marker=document.createComment('manual control location');node.before(marker);moveable.push({node,marker,host})}
 const drop=q('#voiceDropZone');borrow(drop,q('#layoutUpload'));
 const record=q('#sourceRecord');borrow(record,right.querySelector('.ai-record-row'));
 const feedback=q('#voiceStatus');borrow(feedback,q('#layoutUpload'));
 const remix=q('#generateMeowRemix').closest('details');borrow(remix,right);remix.classList.add('ai-remix-tool');remix.open=true;
 const trim=q('#clipEditor').closest('details');borrow(trim,right.querySelector('.ai-pet-file-tools'));trim.classList.add('ai-extra-tools');
 const performers=q('.ai-performers');const manage=document.createElement('div');manage.className='ai-performer-details';manage.append(performers);right.append(manage);
 q('#aiRecordPet').hidden=true;q('#aiUploadPet').hidden=true;
 const tabs=q('.ai-task-tabs');tabs.hidden=true;
 const backing=document.createElement('section');
 backing.className='layout-eleven';
 backing.append(q('#aiSongDestination'));
 backing.querySelector('.ai-song-panel h2').textContent='Backing music';
 grid.prepend(backing);
 tabs.querySelector('[data-ai-task="song"]').click();
 const result=document.createElement('section');result.className='ai-performance-result';result.innerHTML='<div class="ai-result-heading"><h2>Your pet performance</h2><p>Choose a scene, move your pets, then listen and save.</p></div>';q('.ai-stage-host').before(result);result.append(q('.ai-stage-host'),q('.ai-result-actions'));
 function route(){const ai=document.body.dataset.studioView==='ai';for(const {node,marker,host} of moveable){if(ai)host.append(node);else marker.after(node)}}
 window.addEventListener('hashchange',route);route();
})();
