import * as THREE from './vendor/three.module.js';

// Bedroom Sessions: a self-contained, device-saved career simulation.
const $ = id => document.getElementById(id);
const touchDevice = window.matchMedia('(any-pointer: coarse)').matches || navigator.maxTouchPoints > 0;
document.documentElement.classList.toggle('touch-device', touchDevice);
const KEY = 'soundcloudHustleBedroomV2';
const number = (v, fallback = 0, max = 1e12) => Number.isFinite(Number(v)) ? Math.min(max, Math.max(0, Number(v))) : fallback;
const clean = (v, fallback, length = 48) => typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, length) || fallback : fallback;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const format = n => Math.floor(n).toLocaleString('en-US');
const money = n => '$' + Number(n).toLocaleString('en-US', {maximumFractionDigits: 2});
const fresh = () => ({version:3, day:1, cash:600, energy:100, followers:0, streams:0, writing:0, recording:0, gear:0, draft:null, tracks:[], promotedDay:0, tutorial:0, showDay:0, collabDay:0, rivalDay:0, performance:0, rivalFans:40, loft:false, milestones:[]});
let storageOK = true;
function load() {
  try {
    const raw = localStorage.getItem(KEY) || localStorage.getItem('soundcloudHustle3d');
    if (!raw) return fresh();
    const s = JSON.parse(raw);
    if (!s || typeof s !== 'object') return fresh();
    const tracks = (Array.isArray(s.tracks) ? s.tracks : []).slice(0, 200).filter(t => t && typeof t === 'object').map((t, i) => ({
      id: i + 1, title:clean(t.title, 'Untitled session'), sound:clean(t.sound, 'Lo-fi', 24),
      quality:number(t.quality ?? t.q, 45, 100), streams:Math.floor(number(t.streams)),
      releasedDay:Math.floor(number(t.releasedDay, 1, 1e6)), boost:number(t.boost, 0, 3)
    }));
    let draft = null;
    if (s.draft && typeof s.draft === 'object') draft = {title:clean(s.draft.title, 'Midnight notes'), sound:clean(s.draft.sound, 'Lo-fi', 24), quality:number(s.draft.quality, 35, 100), recorded:s.draft.recorded === true};
    else if (s.idea) draft = {title:clean(s.idea?.title ?? s.idea, 'An old idea'), sound:clean(s.idea?.sound, 'Lo-fi', 24), quality:35, recorded:false};
    return {version:3, day:Math.max(1, Math.floor(number(s.day, 1, 1e6))), cash:number(s.cash, 600), energy:number(s.energy, 100, 100),
      followers:Math.floor(number(s.followers)), streams:Math.max(Math.floor(number(s.streams)), tracks.reduce((a,t)=>a+t.streams,0)),
      writing:Math.floor(number(s.writing, 0, 100)), recording:Math.floor(number(s.recording, 0, 100)), gear:Math.floor(number(s.gear, 0, 3)),
      draft, tracks, promotedDay:Math.floor(number(s.promotedDay, 0, 1e6)),
      tutorial:Math.floor(number(s.tutorial, tracks.length?5:0,5)), showDay:number(s.showDay), collabDay:number(s.collabDay), rivalDay:number(s.rivalDay), performance:number(s.performance,0,100), rivalFans:number(s.rivalFans,40), loft:s.loft===true,
      milestones:[1000,10000,100000].filter(n=>Array.isArray(s.milestones)?s.milestones.includes(n):number(s.streams)>=n)};
  } catch { return fresh(); }
}
let state = load();
function save() {
  updateTutorial();
  try { localStorage.setItem(KEY, JSON.stringify(state)); storageOK = true; }
  catch { storageOK = false; }
  $('save-status').innerHTML = `<i></i> ${storageOK ? 'AUTO-SAVED ON THIS DEVICE' : 'SAVE UNAVAILABLE · KEEP THIS TAB OPEN'}`;
  updateHUD();
}
function updateHUD() {
  for (const k of ['followers','streams']) $(k).textContent = format(state[k]);
  $('cash').textContent = money(state.cash);
  $('energy').textContent = Math.floor(state.energy);
  $('energy-bar').style.width = state.energy + '%';
  $('day').textContent = 'DAY ' + String(state.day).padStart(2,'0');
  let title, hint, step;
  if (!state.draft) { title='Put a verse on paper'; hint='Find the notebook on your desk.'; step=1; }
  else if (!state.draft.recorded) { title='Step up to the microphone'; hint='Turn your written verse into a finished recording.'; step=2; }
  else { title='Let the world hear it'; hint='Release your finished track at the computer.'; step=3; }
  if (state.tracks.length && !state.draft) { title='Build your next chapter'; hint='Write again, promote at the computer, or sleep to grow.'; step=4; }
  if (state.energy < 20) { title='Give yourself a fresh start'; hint='Go to bed to recover energy and collect streaming income.'; }
  $('chapter').textContent = state.tracks.length ? `${state.tracks.length} RELEASE${state.tracks.length === 1 ? '' : 'S'} · KEEP BUILDING` : 'YOUR FIRST RELEASE';
  $('objective').textContent=title; $('hint').textContent=hint; $('progress-count').textContent=`${step} / 4`;
}
let toastTimer;
function toast(message) { $('toast').textContent=message; $('toast').classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3400); }
const keys = new Set();
let path = [], pendingStation = null, nearest = null, modalFocus = null;
let joyPointer = null, joy = {x:0,y:0}, floorPointer = null;
function resetInput() {
  keys.clear();
  const stickId=joyPointer, floorId=floorPointer?.id;
  joyPointer=null; joy={x:0,y:0}; floorPointer=null; $('stick').style.transform='';
  if(stickId!=null && $('joystick').hasPointerCapture(stickId)) $('joystick').releasePointerCapture(stickId);
  if(floorId!=null && $('game').hasPointerCapture(floorId)) $('game').releasePointerCapture(floorId);
}
function closeModal() { $('modal').hidden=true; resetInput(); modalFocus?.focus?.({preventScroll:true}); }
function openModal(html) {
  modalFocus=document.activeElement; resetInput(); path=[]; pendingStation=null;
  $('dialog-body').innerHTML=html; $('modal').hidden=false;
  $('close-modal').focus({preventScroll:true});
}
const heading = (eyebrow,title,description='') => `<div class="eyebrow">${eyebrow}</div><h2 id="dialog-title">${title}</h2>${description ? `<p>${description}</p>` : ''}`;
const button = (id, text, disabled=false, secondary=false) => `<button id="${id}" class="${secondary?'secondary':'primary'}" ${disabled?'disabled':''}>${text}</button>`;
const cost = (label,value) => `<div class="cost-line"><span>${label}</span><b>${value}</b></div>`;
function spend(energy, cash=0) {
  if (state.energy < energy) { toast('You need more energy. Get some sleep.'); return false; }
  if (state.cash < cash) { toast('Not enough cash. Pick up a shift at the door.'); return false; }
  state.energy-=energy; state.cash=Math.round((state.cash-cash)*100)/100; return true;
}
function notebook() {
  if (state.draft) {
    openModal(heading('THE NOTEBOOK','An idea in progress',`<strong>${esc(state.draft.title)}</strong> is ${state.draft.recorded?'ready to release at the computer.':'ready to record at the microphone.'}`)+button('okay','Back to the room'));
    $('okay').onclick=closeModal; return;
  }
  openModal(heading('THE NOTEBOOK','Find your words.','Every release starts here. Choose a sound and name your next track.')+
    '<label for="track-title">TRACK TITLE<input id="track-title" maxlength="48" placeholder="Midnight on my block" autocomplete="off"></label><label for="track-sound">YOUR SOUND<select id="track-sound"><option>Lo-fi</option><option>Melodic rap</option><option>Trap</option><option>Alternative R&amp;B</option></select></label>'+
    cost('One writing session','20 energy')+button('write-verse','Write the verse',state.energy<20)+`<p class="small">Writing skill ${state.writing}/100 · improves with every session.</p>`);
  $('write-verse').onclick=()=>{
    if(state.draft || !spend(20)) return;
    const title=clean($('track-title').value, `Bedroom tape ${state.tracks.length+1}`);
    const sound=clean($('track-sound').value,'Lo-fi',24);
    state.draft={title,sound,quality:Math.min(90,35+state.writing*.45+state.gear*5),recorded:false};
    state.writing=Math.min(100,state.writing+7); save(); closeModal(); toast('Verse written. Your microphone is waiting.');
  };
}
function microphone() {
  const d=state.draft;
  if (!d || d.recorded) {
    openModal(heading('VOCAL CORNER', d?'That take is a keeper.':'Nothing to record yet.',d?'Your recording is finished. Head to the computer to release it.':'Start with a verse at the notebook on your desk.')+button('okay','Back to the room'));
    $('okay').onclick=closeModal; return;
  }
  openModal(heading('VOCAL CORNER','Make it feel real.',`Record <strong>${esc(d.title)}</strong> with your ${['starter microphone','studio microphone','treated studio','pro studio'][state.gear]}.`)+cost('One recording session','30 energy')+button('record','Record the track',state.energy<30)+`<p class="small">Recording skill ${state.recording}/100 · better equipment lifts track quality.</p>`);
  $('record').onclick=()=>{
    if(!state.draft || state.draft.recorded || !spend(30)) return;
    state.draft.recorded=true;
    state.draft.quality=Math.min(100,Math.round(state.draft.quality+12+state.recording*.3+state.gear*6+(locationId==='studio'?8:0)+(state.loft?4:0)));
    state.recording=Math.min(100,state.recording+8); save(); closeModal(); toast(`Take saved · ${state.draft.quality}/100 quality. Release it at the computer.`);
    pulseStation='mic'; pulseUntil=performance.now()+1800;
  };
}
let computerTab='release';
function computer(tab='release') {
  computerTab=tab;
  let html=heading('DESKTOP STUDIO','Your next move.','Finish a release, put it in front of people, or invest in your room.')+
    `<div class="tab-row"><button id="tab-release" class="${tab==='release'?'active':''}">Release</button><button id="tab-promote" class="${tab==='promote'?'active':''}">Promote</button><button id="tab-gear" class="${tab==='gear'?'active':''}">Equipment</button></div>`;
  if(tab==='release') {
    const d=state.draft;
    html+=d?`<div class="track-card"><div class="row"><h3>${esc(d.title)}</h3><span class="badge draft">${d.recorded?'MASTER READY':'VERSE READY'}</span></div><p>${esc(d.sound)}${d.recorded?` · Quality ${d.quality}/100`:' · Record this at your microphone first.'}</p></div>`:'<p>No unreleased tracks. Open your notebook and start something new.</p>';
    if(d?.recorded) html+=cost('Independent release','10 energy · no fee')+button('release','Release your track',state.energy<10 || state.tracks.length>=200);
    if(state.tracks.length>=200) html+='<p class="small">Your 200-track catalog is full. You can still promote it and collect income.</p>';
    html+=button('catalog','Open your music',false,true);
  } else if(tab==='promote') {
    html+='<p>A small campaign puts your latest release in front of new listeners. Its boost lasts for the next three nights.</p>'+cost('One campaign per day','$60 + 15 energy')+button('promote',state.promotedDay===state.day?'Already promoted today':'Promote latest release',!state.tracks.length || state.promotedDay===state.day || state.cash<60 || state.energy<15);
    if(!state.tracks.length)html+='<p class="small">Release a track first.</p>';
  } else {
    const upgrades=[['Studio microphone','Cleaner takes. Adds recording quality to your next track.',250],['Acoustic treatment','Control room reflections. Improves writing and recording quality.',500],['Producer setup','Better monitors, interface and recording chain. Your room at its best.',900]];
    if(state.gear>=3)html+='<div class="upgrade-card"><h3>Your studio is fully equipped.</h3><p>Keep practicing: writing and recording skills still improve with each session.</p></div>';
    else { const u=upgrades[state.gear]; html+=`<div class="upgrade-card"><h3>${u[0]}</h3><p>${u[1]}</p></div>`+cost(`Equipment level ${state.gear} → ${state.gear+1}`,money(u[2]))+button('upgrade','Upgrade your studio',state.cash<u[2]); }
  }
  openModal(html);
  for(const t of ['release','promote','gear'])$('tab-'+t).onclick=()=>computer(t);
  if($('catalog'))$('catalog').onclick=library;
  if($('release'))$('release').onclick=()=>{
    if(!state.draft?.recorded || state.tracks.length>=200 || !spend(10))return;
    state.tracks.push({...state.draft,id:Date.now(),streams:0,releasedDay:state.day,boost:0}); state.draft=null; save(); computer('release'); toast('You are live. Sleep to see your first listeners.');
  };
  if($('promote'))$('promote').onclick=()=>{
    if(!state.tracks.length || state.promotedDay===state.day || !spend(15,60))return;
    state.tracks.at(-1).boost=3; state.promotedDay=state.day; state.followers+=12; save(); computer('promote'); toast('Campaign launched. Your next three nights get a boost.');
  };
  if($('upgrade'))$('upgrade').onclick=()=>{
    if(state.gear>=3 || !spend(0,[250,500,900][state.gear]))return;
    state.gear++; updateGear(); save(); computer('gear'); toast('Studio upgraded. Future recordings get a quality lift.');
  };
}
function library() {
  let html=heading('YOUR DISCOGRAPHY','Made in this room.',`${state.tracks.length} release${state.tracks.length===1?'':'s'} · ${format(state.streams)} lifetime streams`);
  if(!state.tracks.length)html+='<p>Your catalog starts with one song. Write a verse, record it, then release it from your computer.</p>';
  for(const t of [...state.tracks].reverse()) html+=`<div class="track-card">${cover(t)}<div class="row"><h3>${esc(t.title)}</h3><span class="badge">RELEASED</span></div><p>${esc(t.sound)} · Quality ${Math.round(t.quality)}/100 · Day ${t.releasedDay}</p><p>${format(t.streams)} streams${t.boost ? ' · Campaign active' : ''}</p><blockquote>${fanComment(t)}</blockquote></div>`;
  html+='<p class="small">A career simulation: tracks are fictional releases. Stream counts and earnings advance when you sleep.</p>';
  openModal(html);
}
function bed() {
  openModal(heading('LIGHTS OUT','Tomorrow has potential.','Sleep restores your energy. Your released tracks keep finding listeners, and streaming income arrives in the morning.')+cost('Next morning','Energy → 100')+button('sleep','Sleep until tomorrow'));
  $('sleep').onclick=()=>{
    let streams=0, followers=0;
    for(const t of state.tracks) {
      const age=state.day-t.releasedDay;
      const discovery=Math.max(.28,1/(1+Math.max(0,age)*.065));
      const gain=Math.floor((22+t.quality*2.2+Math.sqrt(state.followers)*4)*discovery*(t.boost>0?2.8:1));
      t.streams+=gain; streams+=gain; followers+=Math.max(1,Math.floor(gain*.024));
      t.boost=Math.max(0,t.boost-1);
    }
    const revenue=Math.round(streams*.012*100)/100;
    const oldStreams=state.streams;
    state.day++; state.rivalFans+=12+state.day*2; state.energy=100; state.streams+=streams; state.followers+=followers; state.cash=Math.round((state.cash+revenue)*100)/100; save();
    openModal(heading(`DAY ${state.day}`,'A new day, a little closer.',streams?'Your catalog worked while you rested. Keep showing up.':'A quiet morning. Make your first track and give tomorrow something to play.')+
      `<div class="summary-grid"><div><span>NEW STREAMS</span><strong>+${format(streams)}</strong></div><div><span>NEW FOLLOWERS</span><strong>+${format(followers)}</strong></div><div><span>ROYALTIES</span><strong>${money(revenue)}</strong></div><div><span>ENERGY</span><strong>100</strong></div></div>`+button('morning','Back to the studio'));
    $('morning').onclick=closeModal;
    animateStreams(oldStreams,state.streams); celebrate();
  };
}
function door() {
  openModal(heading('OUTSIDE YOUR ROOM','The city is listening.','Visit the local venue, meet a producer, challenge a rival, or earn money at the café.')+button('visit-city','Explore the city')+cost('Café shift','35 energy → $120')+button('work','Work a shift',state.energy<35,true));
  $('visit-city').onclick=()=>travel('city');
  $('work').onclick=()=>{if(!spend(35))return; state.cash+=120; save(); closeModal(); toast('Shift complete. +$120. Back to your own work.');};
}
function help() {
  openModal(heading('WELCOME TO BEDROOM SESSIONS','Start small. Make something.','Your room is the beginning of an independent music career.')+
    '<ul><li><span class="help-key">WASD / arrows</span> or the joystick to walk. You can also tap the floor.</li><li>Get close to a station and press <span class="help-key">E</span> or the orange action button. Tap a station to walk to it.</li><li><strong>Notebook → microphone → computer</strong> makes a released track.</li><li>Sleep in your bed to refill energy and grow streams.</li><li>The door leads to the city and paid café shifts. Play daily shows, collaborate with Kai, and challenge Nova.</li><li>Buy equipment at the computer or a loft at the city leasing office. Open this menu for graphics settings and a backed-up new career.</li></ul><p class="small">Progress saves on this browser. This is a fictional career game, unaffiliated with SoundCloud. No music is uploaded or played.</p>'+button('start','Let’s make a track'));
  $('start').onclick=closeModal;
}
$('close-modal').onclick=closeModal;
$('modal').addEventListener('pointerdown',e=>{if(e.target===$('modal'))closeModal();});
$('help').onclick=help; $('music').onclick=library;
const stationActions={notebook,computer,mic:microphone,bed,door};
$('interact').onclick=()=>{if(nearest && $('modal').hidden)stationActions[nearest.id]();};

let renderer, scene, camera, avatar, walkRig, room, micGlow, monitorScreen, gearMeshes=[];
let pulseStation=null,pulseUntil=0;
const solids=[], selectable=[], stations=[];
const matCache = new Map();
function material(color,extra={}) {const key=color+JSON.stringify(extra); if(!matCache.has(key))matCache.set(key,new THREE.MeshStandardMaterial({color,roughness:.86,...extra}));return matCache.get(key);}
function box(parent,w,h,d,color,x=0,y=0,z=0,extra={}) {const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material(color,extra));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function cylinder(parent,r1,r2,h,color,x=0,y=0,z=0,segments=12) {const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),material(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function sphere(parent,r,color,x,y,z,scale=[1,1,1]) {const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),material(color));m.position.set(x,y,z);m.scale.set(...scale);m.castShadow=true;parent.add(m);return m;}
function group(x=0,y=0,z=0,parent=room) {const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g;}
function solid(x,z,w,d) {solids.push({x,z,w,d});}
function station(id,label,x,z,anchor,root) {
  stations.push({id,label,x,z,anchor:new THREE.Vector3(...anchor)});
  root.traverse(o=>{if(o.isMesh){o.userData.station=id;selectable.push(o);}});
}
function textPlane(text,w,h,bg,fg,x,y,z,parent=room) {
  const c=document.createElement('canvas');c.width=512;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,512,256);
  ctx.fillStyle=fg;ctx.font='bold 38px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';const rows=text.split('\n');rows.forEach((s,i)=>ctx.fillText(s,256,128+(i-(rows.length-1)/2)*51));
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));m.position.set(x,y,z);parent.add(m);return m;
}
function plant(x,z,height=1) {
  const g=group(x,0,z);cylinder(g,.22,.16,.38,'#bd8067',0,.19,0);cylinder(g,.18,.18,.025,'#382d29',0,.386,0);
  for(let i=0;i<7;i++){const a=i*2.4;const leaf=sphere(g,.3,i%2?'#789875':'#55765d',Math.sin(a)*.18,.52+i*.075*height,Math.cos(a)*.16,[.45,1.4,.6]);leaf.rotation.z=Math.sin(a)*.7;}
  solid(x,z,.48,.48);
}
function buildRoom() {
  room=new THREE.Group();scene.add(room);
  box(room,9.8,.36,7.6,'#3b4140',0,-.21,0);
  box(room,9.5,.09,7.3,'#b99271',0,.015,0);
  for(let row=0;row<18;row++){const z=-3.45+row*.4;box(room,9.4,.012,.014,'#8e6f55',0,.066,z);for(let col=0;col<5;col++)box(room,.014,.013,.39,'#98775b',-4.65+col*2.1+(row%2)*1.05,.067,z+.2);}
  box(room,9.7,3.65,.16,'#84958d',0,1.83,-3.66);
  box(room,.16,3.65,7.4,'#a5ada0',-4.82,1.83,0);
  box(room,9.65,.14,.10,'#d2c7af',0,.17,-3.54);
  box(room,.10,.14,7.3,'#d2c7af',-4.70,.17,0);
  box(room,9.9,.15,.25,'#566b60',0,3.7,-3.64);
  box(room,.25,.15,7.5,'#748477',-4.82,3.7,0);
  // Window with golden evening light, sash and curtains.
  box(room,.08,1.75,2.35,'#d5cbb2',-4.70,2.3,-.6);
  box(room,.09,1.48,2.08,'#b5cfcb',-4.64,2.3,-.6,{emissive:'#708d85',emissiveIntensity:.25});
  box(room,.12,1.53,.075,'#e9dfc8',-4.58,2.3,-.6);box(room,.12,.07,2.12,'#e9dfc8',-4.58,2.3,-.6);
  box(room,.34,.12,2.58,'#d4c7af',-4.55,1.43,-.6);
  for(const z of [-1.94,.74]){box(room,.20,1.97,.35,'#727e69',-4.48,2.32,z);for(let i=0;i<3;i++)box(room,.22,1.95,.045,'#65765f',-4.43,2.32,z-.12+i*.12);}
  // Posters are original graphic typography.
  box(room,1.2,1.45,.09,'#3f4942',-2.4,2.55,-3.53);
  textPlane('MAKE\nSOMETHING',1.08,1.32,'#dfaa72','#384940',-2.4,2.55,-3.47);
  box(room,1.02,1.15,.08,'#c6b694',.3,2.68,-3.53);
  textPlane('AFTER\nHOURS',.92,1.04,'#314c4d','#cbcfad',.3,2.68,-3.475);
  // Bed and folded clothes.
  const b=group(-3.43,0,-1.43);box(b,1.92,.32,3.32,'#715b45',0,.26,0);box(b,1.85,.24,3.24,'#e1d5bb',0,.53,0);
  box(b,1.9,.18,2.18,'#70877b',0,.73,.49);box(b,1.93,.22,.26,'#8ba094',0,.77,-.51);
  box(b,1.91,1.12,.15,'#92775a',0,.6,-1.7);box(b,1.25,.2,.6,'#ebe3cc',0,.79,-1.06);
  for(let i=0;i<5;i++)box(b,.035,.012,2.14,'#8d9f90',-.7+i*.35,.827,.5);
  const shirt=box(b,.54,.08,.48,'#d4a371',.45,.89,1.12);shirt.rotation.y=.1;
  solid(-3.43,-1.43,1.96,3.4);station('bed','REST & RESET',-2.15,-.7,[-3.35,1.18,-.5],b);
  // Desk with workstation and writing station.
  const desk=group(-.65,0,-2.71);box(desk,3.22,.16,1.35,'#b8946b',0,1.12,0);
  for(const x of [-1.4,1.4])for(const z of [-.48,.48])box(desk,.085,1.08,.085,'#414d47',x,.53,z);
  box(desk,1.13,.16,.86,'#777d62',.92,.72,.05);box(desk,1.03,.45,.78,'#a68e69',.92,.89,.05);
  solid(-.65,-2.71,3.25,1.4);
  const pc=group(.13,1.2,-2.75);box(pc,.15,.37,.12,'#303d3a',0,.17,0);box(pc,.54,.045,.38,'#3a4440',0,.02,.06);
  box(pc,1.03,.67,.09,'#252f32',0,.57,0);monitorScreen=box(pc,.92,.55,.015,'#314c50',0,.57,.055,{emissive:'#305867',emissiveIntensity:.55});
  for(let i=0;i<12;i++){const h=.06+Math.sin(i*1.9)**2*.21;box(pc,.035,h,.02,i<8?'#aec8a5':'#d9a56d',-.38+i*.067,.54,.068);}
  for(let i=0;i<3;i++)box(pc,.72,.014,.02,'#60818a',0,.35+i*.045,.07);
  const keyboard=box(pc,.85,.045,.3,'#e0d8bf',0,.016,.50);keyboard.rotation.x=.05;
  for(let i=0;i<11;i++)box(pc,.012,.005,.21,'#a4ab9a',-.36+i*.071,.042,.50);
  cylinder(pc,.075,.075,.02,'#d7d4bd',.59,.015,.49);
  station('computer','COMPUTER · RELEASE & GROW',.35,-1.53,[.16,2.1,-2.6],pc);
  const note=group(-1.55,1.24,-2.37);const book=box(note,.52,.06,.66,'#d1b477');book.rotation.y=-.15;
  const paper=box(note,.46,.012,.6,'#e8dfc6',0,.038,0);paper.rotation.y=-.15;
  for(let i=0;i<5;i++)box(note,.29,.005,.008,'#948d76',-.015,.05,-.15+i*.07);
  const pen=box(note,.026,.026,.36,'#364c4a',.33,.026,.01);pen.rotation.y=-.35;
  station('notebook','NOTEBOOK · WRITE A VERSE',-1.38,-1.53,[-1.5,1.9,-2.3],note);
  // Studio speakers, coffee cup and MIDI controller.
  for(const x of [-.8,.94]){box(pc,.29,.43,.25,'#36433d',x,.2,-.08);const speaker=cylinder(pc,.082,.082,.025,'#bbb88d',x,.20,.055);speaker.rotation.x=Math.PI/2;}
  cylinder(desk,.095,.074,.17,'#d9d6bc',-.16,1.30,.38);cylinder(desk,.078,.078,.01,'#594133',-.16,1.39,.38);
  const midi=group(-.8,1.23,-2.36);box(midi,.5,.07,.23,'#394b45');for(let i=0;i<7;i++)box(midi,.054,.012,.15,'#e4dfc7',-.21+i*.069,.04,.01);
  // Rolling stool stays tucked under desk and is not an invisible obstacle.
  const stool=group(-.35,0,-1.92);cylinder(stool,.30,.30,.10,'#bd8c62',0,.72,0);cylinder(stool,.045,.045,.67,'#47534e',0,.35,0);for(let i=0;i<4;i++){const leg=box(stool,.65,.05,.055,'#46524c',0,.1,0);leg.rotation.y=i*Math.PI/2;}
  // Vocal recording corner.
  const mic=group(2.25,0,-.7);cylinder(mic,.30,.32,.055,'#384641',0,.08,0);cylinder(mic,.025,.035,1.66,'#40514a',0,.90,0);
  const boom=box(mic,.033,.033,.65,'#45584e',0,1.70,-.25);boom.rotation.x=-.24;
  cylinder(mic,.075,.075,.22,'#b9c2aa',0,1.65,-.56);sphere(mic,.082,'#d0d2bd',0,1.80,-.56,[1,.55,1]);
  const pop=cylinder(mic,.14,.14,.025,'#253b36',0,1.70,-.36);pop.rotation.x=Math.PI/2;
  micGlow=sphere(mic,.026,'#bc684f',.07,1.59,-.5);micGlow.material=material('#bc684f',{emissive:'#ed7957',emissiveIntensity:.5});
  const cablePoints=[new THREE.Vector3(0,.1,0),new THREE.Vector3(.35,.08,.15),new THREE.Vector3(.55,.08,-.4),new THREE.Vector3(.5,.08,-2.4)];
  const cable=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cablePoints),24,.012,5,false),material('#3f4d41'));mic.add(cable);
  solid(2.25,-.7,.47,.47);station('mic','MICROPHONE · RECORD',2.23,.12,[2.25,2.08,-.6],mic);
  // Acoustic panels are added as the studio improves.
  for(const x of [1.38,2.10]){const panel=box(room,.58,1.28,.16,'#3c5048',x,2.16,-3.48);gearMeshes.push(panel);for(let i=0;i<5;i++){const groove=box(room,.024,1.2,.025,'#56685a',x-.22+i*.11,2.16,-3.385);gearMeshes.push(groove);}}
  // Door on the rear wall: paid day job.
  const entry=group(3.59,0,-3.50);box(entry,1.46,2.63,.17,'#d0c3a7',0,1.36,0);box(entry,1.23,2.48,.19,'#8b7960',0,1.30,.055);
  box(entry,.93,.78,.04,'#9a876b',0,1.93,.165);box(entry,.93,1.05,.04,'#9a876b',0,.75,.165);
  sphere(entry,.058,'#d4b579',.46,1.18,.24);textPlane('DAY JOB',.67,.27,'#ded5b8','#47544a',0,2.1,.198,entry);
  station('door','DOOR · WORK A SHIFT',3.59,-2.38,[3.59,2.86,-3.35],entry);
  // Rug, beanbag, records, sneakers and greenery make the room lived-in.
  box(room,3.68,.023,2.71,'#c4b58e',.12,.09,1.3);box(room,3.47,.01,2.5,'#73877a',.12,.108,1.3);
  for(let i=0;i<7;i++)box(room,3.47,.004,.025,'#94a18a',.12,.116,.27+i*.34);
  const bean=group(3.38,0,1.55);sphere(bean,.75,'#c28863',0,.43,0,[1,.68,1]);sphere(bean,.66,'#bc805f',0,.76,-.22,[.96,.63,.73]);solid(3.38,1.55,1.4,1.35);
  const table=group(2.52,0,2.92);cylinder(table,.42,.42,.09,'#b49570',0,.56,0);for(let i=0;i<3;i++){const a=i*2.094;box(table,.06,.52,.06,'#5d6c58',Math.sin(a)*.25,.28,Math.cos(a)*.25);}cylinder(table,.095,.09,.12,'#dcd0ac',.1,.66,0);solid(2.52,2.92,.65,.65);
  const shelf=group(-4.22,0,2.25);box(shelf,.89,1.4,1.34,'#8c785a',0,.72,0);box(shelf,.04,1.21,1.12,'#514f3e',.47,.76,0);for(let i=0;i<2;i++)box(shelf,.94,.09,1.4,'#b69870',0,.13+i*.67,0);
  for(let i=0;i<8;i++)box(shelf,.17,.45,.07,['#d9ac75','#788b75','#b8654e','#c1b99a'][i%4],.4,.41,-.45+i*.12);
  solid(-4.22,2.25,.98,1.48);plant(-3.95,3.02,.8);plant(1.59,-3.05,1.1);
  const crate=group(-2.67,0,2.72);box(crate,.71,.45,.61,'#647362',0,.25,0);for(let i=0;i<5;i++)box(crate,.56,.5,.035,['#b79763','#3f6864','#d3c6a1','#b6775b','#84947a'][i],0,.37,-.20+i*.085);solid(-2.67,2.72,.74,.65);
  for(const x of [-1.64,-1.35]){const shoe=box(room,.19,.14,.40,'#dfdbc8',x,.15,2.89);shoe.rotation.y=-.3;box(room,.16,.10,.18,'#52605a',x,.24,2.81);}
  // Warm practical light.
  const lamp=group(-2.15,0,-3.1);cylinder(lamp,.18,.2,.06,'#46574a',0,.13,0);cylinder(lamp,.018,.018,1.35,'#a3a98b',0,.8,0);cylinder(lamp,.19,.30,.30,'#ddc69a',0,1.56,0);
  const practical=new THREE.PointLight('#ffd698',2.4,4,2);practical.position.set(-2.15,1.6,-2.9);room.add(practical);
  // Low silhouette ceiling string lights, visible without obstructing play.
  for(let i=0;i<13;i++){const x=-4.35+i*.68;const y=3.39-Math.sin(i/12*Math.PI)*.22;sphere(room,.043,'#f3d89b',x,y,-3.34);}
  updateGear();
}
function updateGear() {gearMeshes.forEach(m=>m.visible=state.gear>=2);if(monitorScreen)monitorScreen.material=material(state.gear>=3?'#426d71':'#314c50',{emissive:state.gear>=3?'#3c8284':'#305867',emissiveIntensity:.55});}
function buildAvatar() {
  avatar=group(.2,.1,.72,scene);
  const rig=new THREE.Group();avatar.add(rig);
  // Oversized sage hoodie, charcoal cargos, cream sneakers and a rust beanie.
  box(rig,.49,.48,.29,'#8b9a79',0,.96,0);box(rig,.37,.10,.27,'#728367',0,.69,0);
  box(rig,.25,.12,.05,'#778969',0,.86,.168);box(rig,.02,.2,.025,'#c5c7a6',-.07,1.06,.17);box(rig,.02,.2,.025,'#c5c7a6',.07,1.06,.17);
  sphere(rig,.19,'#788a6c',0,1.19,-.03,[1.17,.65,.8]);
  cylinder(rig,.068,.073,.12,'#a97653',0,1.27,0);
  const head=group(0,1.44,0,rig);box(head,.29,.31,.27,'#ad7d59');box(head,.30,.13,.29,'#bc744c',0,.16,0);box(head,.33,.065,.31,'#a56142',0,.09,0);
  box(head,.031,.036,.012,'#35312a',-.069,.009,.14);box(head,.031,.036,.012,'#35312a',.069,.009,.14);box(head,.055,.046,.043,'#aa7350',0,-.052,.149);
  const leftArm=group(-.31,1.15,0,rig),rightArm=group(.31,1.15,0,rig);
  for(const arm of [leftArm,rightArm]){box(arm,.17,.36,.21,'#8b9a79',0,-.15,0);box(arm,.13,.18,.15,'#ad7d59',0,-.40,0);}
  const leftLeg=group(-.132,.68,0,rig),rightLeg=group(.132,.68,0,rig);
  for(const leg of [leftLeg,rightLeg]){box(leg,.20,.50,.22,'#3e4c48',0,-.24,0);box(leg,.215,.14,.36,'#e1dbc5',0,-.51,.06);box(leg,.23,.048,.37,'#abafa0',0,-.565,.06);box(leg,.045,.15,.16,'#53615b',leg===leftLeg?-.10:.10,-.21,0);}
  walkRig={rig,leftArm,rightArm,leftLeg,rightLeg};
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(.31,24),new THREE.MeshBasicMaterial({color:'#223129',transparent:true,opacity:.14,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.004;avatar.add(shadow);
}
const radius=.23;
function walkable(x,z) {return x>-4.5+radius&&x<4.5-radius&&z>-3.37+radius&&z<3.4-radius&&!solids.some(s=>Math.abs(x-s.x)<s.w/2+radius && Math.abs(z-s.z)<s.d/2+radius);}
// A compact grid search lets tap-to-walk find its way around furniture.
const cell=.23, cols=40, rows=30;
const gridToWorld=(x,z)=>({x:-4.5+x*cell,z:-3.3+z*cell});
function nearestCell(x,z) {
  let best=null,dist=Infinity;
  for(let gz=0;gz<rows;gz++)for(let gx=0;gx<cols;gx++){const p=gridToWorld(gx,gz);if(!walkable(p.x,p.z))continue;const d=(p.x-x)**2+(p.z-z)**2;if(d<dist){dist=d;best=gz*cols+gx;}}
  return best;
}
function findPath(x,z) {
  const start=nearestCell(avatar.position.x,avatar.position.z),end=nearestCell(x,z);if(start===null||end===null)return [];
  const queue=[start],from=new Map([[start,null]]);
  for(let i=0;i<queue.length;i++){const cur=queue[i];if(cur===end)break;const gx=cur%cols,gz=Math.floor(cur/cols);
    for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=gx+dx,nz=gz+dz;if(nx<0||nx>=cols||nz<0||nz>=rows)continue;const n=nz*cols+nx,p=gridToWorld(nx,nz);if(from.has(n)||!walkable(p.x,p.z))continue;from.set(n,cur);queue.push(n);}}
  if(!from.has(end))return [];
  const result=[];for(let n=end;n!==start;n=from.get(n))result.push(gridToWorld(n%cols,Math.floor(n/cols)));
  return result.reverse();
}
function move(dx,dz) {const p=avatar.position;let moved=false;if(walkable(p.x+dx,p.z)){p.x+=dx;moved ||= Math.abs(dx)>.00001;}if(walkable(p.x,p.z+dz)){p.z+=dz;moved ||= Math.abs(dz)>.00001;}return moved;}
function resize() {if(!renderer)return;const rect=$('stage').getBoundingClientRect();const aspect=rect.width/Math.max(1,rect.height);const h=Math.max(10.7,12.3/aspect);camera.left=-h*aspect/2;camera.right=h*aspect/2;camera.top=h/2;camera.bottom=-h/2;camera.updateProjectionMatrix();renderer.setSize(rect.width,rect.height,false);}
function init() {
  renderer=new THREE.WebGLRenderer({canvas:$('game'),antialias:true,alpha:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,touchDevice?1.5:2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
  scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-8,8,6,-6,.1,100);camera.position.set(11,13,16);camera.lookAt(0,.7,-.25);
  scene.add(new THREE.HemisphereLight('#f0e8cd','#65716a',2.15));
  const sun=new THREE.DirectionalLight('#ffe4bd',3.1);sun.position.set(-3,10,7);sun.castShadow=true;sun.shadow.mapSize.set(touchDevice?1024:2048,touchDevice?1024:2048);sun.shadow.camera.left=-8;sun.shadow.camera.right=8;sun.shadow.camera.top=8;sun.shadow.camera.bottom=-8;sun.shadow.normalBias=.025;sun.shadow.bias=-.0002;scene.add(sun);
  const fill=new THREE.DirectionalLight('#b8d3da',1.1);fill.position.set(6,5,-3);scene.add(fill);
  buildRoom();buildAvatar();rememberLocation('home');decorateLoft();if(state.loft){room.scale.y=1.16;$('location-name').textContent='SKYLINE LOFT';}applyQuality();resize();new ResizeObserver(resize).observe($('stage'));
  setupInput();save();$('loading').style.display='none';
  requestAnimationFrame(frame);
}
const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2(), floorPlane=new THREE.Plane(new THREE.Vector3(0,1,0),-.09);
function tapScene(clientX,clientY) {
  if(!$('modal').hidden)return;
  const r=$('game').getBoundingClientRect();pointer.set((clientX-r.left)/r.width*2-1,-(clientY-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);
  const hits=raycaster.intersectObjects(selectable,false);
  if(hits.length){const s=stations.find(s=>s.id===hits[0].object.userData.station);if(s){if(Math.hypot(avatar.position.x-s.x,avatar.position.z-s.z)<.85){stationActions[s.id]();return;}path=findPath(s.x,s.z);pendingStation=s.id;return;}}
  const p=new THREE.Vector3();if(raycaster.ray.intersectPlane(floorPlane,p)&&Math.abs(p.x)<4.7&&Math.abs(p.z)<3.5){path=findPath(p.x,p.z);pendingStation=null;}
}
function setupInput() {
  $('action-key').textContent=touchDevice?'TAP':'E';
  const updateViewport=()=>{
    const viewport=window.visualViewport;
    document.documentElement.style.setProperty('--visible-height',(viewport?.height || window.innerHeight)+'px');
    document.documentElement.style.setProperty('--visible-top',(viewport?.offsetTop || 0)+'px');
  };
  updateViewport();
  window.visualViewport?.addEventListener('resize',updateViewport);
  window.visualViewport?.addEventListener('scroll',updateViewport);
  window.addEventListener('resize',()=>{resetInput();updateViewport();});
  window.addEventListener('orientationchange',()=>{resetInput();path=[];pendingStation=null;});
  document.addEventListener('keydown',e=>{
    if(!$('modal').hidden){
      if(e.key==='Escape'){e.preventDefault();closeModal();}
      if(e.key==='Tab'){const focus=[...$('modal').querySelectorAll('button:not(:disabled),input,select')];const first=focus[0],last=focus.at(-1);if(e.shiftKey&&document.activeElement===first){last.focus();e.preventDefault();}else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault();}}
      return;
    }
    if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
    const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','e',' '].includes(k))e.preventDefault();
    if(k==='e'&&!e.repeat&&nearest){stationActions[nearest.id]();return;}
    keys.add(k);
  });
  document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
  window.addEventListener('blur',()=>{resetInput();path=[];pendingStation=null;});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){resetInput();path=[];pendingStation=null;}});
  const j=$('joystick');
  j.addEventListener('contextmenu',e=>e.preventDefault());
  $('game').addEventListener('contextmenu',e=>e.preventDefault());
  const updateJoy=e=>{const r=j.getBoundingClientRect();const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);const max=r.width*.31;const len=Math.hypot(dx,dy);const scale=len>max?max/len:1;joy={x:dx*scale/max,y:dy*scale/max};$('stick').style.transform=`translate(${dx*scale}px, ${dy*scale}px)`;};
  j.addEventListener('pointerdown',e=>{if(joyPointer!==null||!$('modal').hidden)return;e.preventDefault();joyPointer=e.pointerId;j.setPointerCapture(e.pointerId);path=[];pendingStation=null;updateJoy(e);});
  j.addEventListener('pointermove',e=>{if(e.pointerId===joyPointer)updateJoy(e);});
  const releaseJoy=e=>{if(e.pointerId!==joyPointer)return;joyPointer=null;joy={x:0,y:0};$('stick').style.transform='';};
  j.addEventListener('pointerup',releaseJoy);j.addEventListener('pointercancel',releaseJoy);j.addEventListener('lostpointercapture',releaseJoy);
  $('game').addEventListener('pointerdown',e=>{if(floorPointer!==null||joyPointer!==null||!$('modal').hidden)return;floorPointer={id:e.pointerId,x:e.clientX,y:e.clientY};$('game').setPointerCapture(e.pointerId);});
  $('game').addEventListener('pointerup',e=>{if(!floorPointer||floorPointer.id!==e.pointerId)return;const start=floorPointer;floorPointer=null;if(Math.hypot(start.x-e.clientX,start.y-e.clientY)<14)tapScene(e.clientX,e.clientY);});
  const clearFloor=e=>{if(floorPointer?.id===e.pointerId)floorPointer=null;};$('game').addEventListener('pointercancel',clearFloor);$('game').addEventListener('lostpointercapture',clearFloor);
}
let last=0,walkTime=0;
const projected=new THREE.Vector3();
function frame(time) {
  requestAnimationFrame(frame);if(document.hidden || (quality==='battery' && time-last<32))return;const dt=Math.min((time-last)/1000||.016,.045);last=time;
  let vx=0,vz=0,moving=false;
  if($('modal').hidden){
    const x=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+joy.x;
    const y=(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0)+joy.y;
    if(Math.hypot(x,y)>.12){path=[];pendingStation=null;const len=Math.max(1,Math.hypot(x,y));vx=(x*.824+y*.566)/len;vz=(-x*.566+y*.824)/len;}
    else if(path.length){const p=path[0],dx=p.x-avatar.position.x,dz=p.z-avatar.position.z,d=Math.hypot(dx,dz);if(d<.08)path.shift();else {vx=dx/d;vz=dz/d;}}
    moving=move(vx*dt*2.3,vz*dt*2.3);
    if(moving && state.tutorial===0){tutorialDistance+=dt*2.3;if(tutorialDistance>1){state.tutorial=1;save();}}
    if(moving){const angle=Math.atan2(vx,vz);let delta=angle-avatar.rotation.y;delta=Math.atan2(Math.sin(delta),Math.cos(delta));avatar.rotation.y+=delta*Math.min(1,dt*12);walkTime+=dt*10;}
    if(!path.length&&pendingStation){const s=stations.find(s=>s.id===pendingStation);pendingStation=null;if(s&&Math.hypot(avatar.position.x-s.x,avatar.position.z-s.z)<.9)stationActions[s.id]();}
  }
  const swing=moving?Math.sin(walkTime)*.48:0;
  walkRig.leftLeg.rotation.x=THREE.MathUtils.lerp(walkRig.leftLeg.rotation.x,swing,.28);walkRig.rightLeg.rotation.x=THREE.MathUtils.lerp(walkRig.rightLeg.rotation.x,-swing,.28);
  walkRig.leftArm.rotation.x=THREE.MathUtils.lerp(walkRig.leftArm.rotation.x,-swing*.72,.28);walkRig.rightArm.rotation.x=THREE.MathUtils.lerp(walkRig.rightArm.rotation.x,swing*.72,.28);
  walkRig.rig.position.y=moving?Math.abs(Math.sin(walkTime))*.035:Math.sin(time*.002)*.008;
  let closest=null,best=1.0;
  for(const s of stations){const d=Math.hypot(avatar.position.x-s.x,avatar.position.z-s.z);if(d<best){closest=s;best=d;}}
  nearest=closest;
  $('interact').disabled=!nearest;$('interaction-text').textContent=nearest?({notebook:'WRITE A VERSE',computer:'OPEN COMPUTER',mic:'RECORD A TRACK',bed:'GET SOME REST',door:'EXPLORE CITY'}[nearest.id] || nearest.label.toUpperCase()):'GET CLOSER';
  const label=$('world-label');label.hidden=!nearest||!$('modal').hidden;
  if(nearest){projected.copy(nearest.anchor).project(camera);const rect=$('stage').getBoundingClientRect();label.style.left=((projected.x*.5+.5)*rect.width)+'px';label.style.top=((-projected.y*.5+.5)*rect.height)+'px';label.textContent=nearest.label;}
  if(micGlow)micGlow.material.emissiveIntensity=time<pulseUntil&&pulseStation==='mic'?1+Math.sin(time*.02)*.8:.35;
  renderer.render(scene,camera);
}
// Career expansion. All rewards and unlocks use the same device save.
let locationId='home', tutorialDistance=0, celebrationTimer, countFrame=0;
const locations=new Map();
let quality='balanced';
try { const q=localStorage.getItem(KEY+'Quality');if(['battery','balanced','high'].includes(q))quality=q; } catch {}
function applyQuality() {
  if(!renderer)return;
  const settings={battery:[1,512,false],balanced:[1.5,1024,true],high:[2,2048,true]}[quality];
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,settings[0]));
  renderer.shadowMap.enabled=settings[2];
  scene.traverse(o=>{if(o.isDirectionalLight&&o.castShadow){o.shadow.mapSize.set(settings[1],settings[1]);if(o.shadow.map){o.shadow.map.dispose();o.shadow.map=null;}}});
  matCache.forEach(m=>m.needsUpdate=true);resize();
}
function updateTutorial() {
  if(state.tutorial<5){
    if(state.tracks.length)state.tutorial=5;
    else if(state.draft?.recorded)state.tutorial=Math.max(state.tutorial,3);
    else if(state.draft)state.tutorial=Math.max(state.tutorial,2);
  }
  $('tutorial').hidden=state.tutorial>=5;
  const steps=[['01 / MOVE AROUND',touchDevice?'Drag the round joystick at the bottom left. You can also tap an empty spot on the floor.':'Walk with WASD or the arrow keys. You can also click the floor.'],['02 / WRITE YOUR FIRST VERSE','Tap the notebook on your desk to walk to it. Or get close and use the orange action button. Write a verse.'],['03 / RECORD IT','Tap the microphone, then choose Record the track.'],['04 / RELEASE IT','Tap the computer and release your recording. Sleep in bed to grow streams.']];
  const step=steps[Math.min(state.tutorial,3)];$('tutorial-title').textContent=step[0];$('tutorial-text').textContent=step[1];
  $('joystick').classList.toggle('tutorial-glow',state.tutorial===0);$('interact').classList.toggle('tutorial-glow',state.tutorial===1);
}
$('tutorial-skip').onclick=()=>{state.tutorial=5;save();};
function settings() {
  openModal(heading('YOUR CAREER','Help & settings','Changes save on this browser. You can return to your room from here at any time.')+
    '<label for="quality">GRAPHICS<select id="quality"><option value="battery">Battery · 30 fps, no shadows</option><option value="balanced">Balanced · 60 fps, medium shadows</option><option value="high">High · 60 fps, sharper shadows</option></select></label><p class="small">Frame rates are targets and depend on your device.</p>'+
    button('controls','Controls & how to play',false,true)+button('replay','Replay movement tutorial',false,true)+button('home','Return home',false,true)+button('reset-career','Start a new career',false,true));
  $('quality').value=quality;
  $('quality').onchange=()=>{quality=$('quality').value;applyQuality();try{localStorage.setItem(KEY+'Quality',quality);}catch{toast('Graphics changed for this session. Saving is unavailable.');}};
  $('controls').onclick=help;
  $('home').onclick=()=>travel('home');
  $('replay').onclick=()=>{state.tutorial=0;tutorialDistance=0;travel('home');showMovementTutorial();};
  $('reset-career').onclick=confirmReset;
}
function showMovementTutorial(){
  // Existing artists can replay the controls without discarding their catalog.
  openModal(heading('MOVEMENT TUTORIAL','Your room, your pace.',touchDevice?'Drag the bottom-left joystick to walk. Tap the floor to walk there automatically.':'Use WASD or arrows to walk. Click the floor to walk there automatically.')+'<p>Tap furniture to walk over and use it. The orange button becomes active near a station. Write at the notebook, record at the microphone, and release at the computer.</p>'+button('practice','Practice moving'));
  $('practice').onclick=closeModal;
}
function confirmReset() {
  openModal(heading('NEW CAREER','Start from day one?',`This replaces your current career: day ${state.day}, ${state.tracks.length} releases and ${format(state.followers)} followers. A backup will be saved first; restarting is blocked if that backup fails.`)+button('cancel-reset','Keep my career')+button('confirm-reset','Back up & start new',false,true));
  $('cancel-reset').onclick=settings;
  $('confirm-reset').onclick=()=>{
    try{localStorage.setItem(KEY+'Backup',JSON.stringify(state));}catch{toast('Could not save a backup. Your career was kept.');return;}
    state=fresh();tutorialDistance=0;updateGear();syncLoft();travel('home');save();settings();toast('New career started. Your previous career can be restored here.');
  };
}
const basicSettings=settings;
settings=()=>{
  basicSettings();let backup=false;try{backup=!!localStorage.getItem(KEY+'Backup');}catch{}
  if(backup){$('dialog-body').insertAdjacentHTML('beforeend',button('restore','Restore previous career',false,true));$('restore').onclick=()=>{
    openModal(heading('RESTORE BACKUP','Return to your previous career?','Your current career will be replaced by the backup made before the last reset.')+button('cancel-restore','Cancel')+button('confirm-restore','Restore backup',false,true));
    $('cancel-restore').onclick=settings;
    $('confirm-restore').onclick=()=>{try{const b=localStorage.getItem(KEY+'Backup');if(!b||!JSON.parse(b)?.tracks)throw Error();localStorage.setItem(KEY,b);state=load();updateGear();syncLoft();travel('home');save();toast('Previous career restored.');}catch{toast('Backup could not be restored.');}};
  };}
};
$('help').onclick=()=>settings();
function cover(t) {
  const colors=['#925746','#3a7678','#675489','#786b38'];let hash=0;for(const c of t.title)hash=(hash+c.charCodeAt(0))%4;
  return `<div class="cover-art" style="--cover:${colors[hash]}" aria-label="Cover art for ${esc(t.title)}"><span>BEDROOM TAPES / ${String(t.releasedDay).padStart(2,'0')}</span><b>${esc(t.title)}</b><small>${esc(t.sound)}</small></div>`;
}
function fanComment(t) {
  if(!t.streams)return 'Your first listeners arrive after you sleep.';
  const comments=t.quality>=75?['“The production on this is unreal.” — nightdrive','“Been looping this all day.” — maya.fm','“How is this still underground?” — tapedeck']:['“This has potential. Keep dropping.” — jay.wav','“Love the bedroom energy.” — moonradio','“Found this before everyone else.” — lilac'];
  return comments[Math.floor(t.streams/100)%comments.length];
}
function animateStreams(from,to) {
  const token=++countFrame;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const start=performance.now();function tick(t){if(token!==countFrame || state.streams!==to)return;const p=Math.min(1,(t-start)/850);$('streams').textContent=format(from+(to-from)*(1-(1-p)**3));if(p<1)requestAnimationFrame(tick);}
  requestAnimationFrame(tick);
}
function celebrate() {
  const reached=[1000,10000,100000].filter(n=>state.streams>=n&&!state.milestones.includes(n));if(!reached.length)return;
  state.milestones.push(...reached);save();$('celebration').textContent=`✦ ${format(reached.at(-1))} STREAMS · YOUR MUSIC IS MOVING ✦`;$('celebration').hidden=false;
  clearTimeout(celebrationTimer);celebrationTimer=setTimeout(()=>$('celebration').hidden=true,6500);
}
function rememberLocation(id){locations.set(id,{room,solids:[...solids],selectable:[...selectable],stations:[...stations]});}
function travel(id) {
  if(id==='studio'&&!state.tracks.length){toast('Release your first track to meet the producer.');return;}
  closeModal();resetInput();path=[];pendingStation=null;nearest=null;
  room.visible=false;
  solids.length=0;selectable.length=0;stations.length=0;
  const cached=locations.get(id);
  if(cached){room=cached.room;solids.push(...cached.solids);selectable.push(...cached.selectable);stations.push(...cached.stations);}
  else{buildDistrict(id);rememberLocation(id);}
  room.visible=true;locationId=id;avatar.position.set(.2,.1,2.3);
  $('location-name').textContent=({home:state.loft?'SKYLINE LOFT':'YOUR STUDIO',city:'EASTSIDE BLOCK',venue:'THE BASEMENT',studio:'AFTERHOURS STUDIO'})[id];
  if(id==='home')room.scale.y=state.loft?1.16:1;
  $('world-label').hidden=true;
}
function districtStation(id,label,x,z,color,sign) {
  const g=group(x,0,z);box(g,1.55,2.5,.4,color,0,1.25,0);textPlane(sign||label,1.4,.65,'#202a32','#f5e8cd',0,1.8,.23,g);
  solid(x,z,1.55,.4);station(id,label,x,z+.95,[x,2.8,z],g);return g;
}
function buildDistrict(id) {
  room=new THREE.Group();scene.add(room);
  const city=id==='city';box(room,9.8,.18,7.6,city?'#555e61':'#5b4a58',0,0,0);
  box(room,9.8,3.7,.18,city?'#817064':'#292f41',0,1.8,-3.6);box(room,.15,3.7,7.6,city?'#766b63':'#373444',-4.9,1.8,0);
  if(city){
    box(room,9.5,.04,1.2,'#333e47',0,.11,1.5);for(let i=-4;i<=4;i++)box(room,.55,.02,.06,'#d4ba78',i,.15,1.5);
    districtStation('enter-venue','Local venue',-2.8,-2.6,'#ad654e','THE BASEMENT\nLIVE TONIGHT');
    districtStation('enter-studio','Producer studio',0,-2.6,'#487e83','AFTERHOURS\nRECORDS');
    districtStation('rival','Meet your rival',2.8,-2.6,'#766093','NOVA\nOPEN CYPHER');
    districtStation('housing','Apartment office',-3,2.65,'#bc995f','SKYLINE\nLEASING');
    // Front stations face the camera, with their walk targets placed inside the block.
    stations.at(-1).z=1.75;
    districtStation('return-home','Go home',3,2.65,'#56765e','HOME');stations.at(-1).z=1.75;
    for(const x of [-4.1,4.1]){cylinder(room,.055,.08,2.8,'#303c43',x,1.4,-.2);sphere(room,.18,'#ffd994',x,2.85,-.2);}
  }else{
    box(room,6,.22,1.6,'#332a35',0,.18,-2.5);
    textPlane(id==='venue'?'THE BASEMENT\nMAKE SOME NOISE':'AFTERHOURS\nMAKE YOUR MARK',3.2,1.2,'#333044','#f0b57c',0,2.5,-3.45);
    districtStation(id==='venue'?'show':'collab',id==='venue'?'Play a show':'Collaborate',0,-2.2,id==='venue'?'#855266':'#42767b',id==='venue'?'OPEN MIC':'PRODUCER KAI');
    for(const x of [-3,3]){box(room,.65,1.4,.6,'#1d2530',x,.8,-2.4);cylinder(room,.24,.24,.08,'#69717a',x,.95,-2.03).rotation.x=Math.PI/2;}
    if(id==='studio'){
      districtStation('mic','Record a track',-2.6,.1,'#685879','VOCAL BOOTH\n+8 QUALITY');
      districtStation('computer','Open computer',2.6,.1,'#526b73','RELEASE DESK');
    }else{
      for(let i=0;i<6;i++){const x=-2.5+(i%3)*2.4,z=.1+Math.floor(i/3)*1.35;box(room,.38,.8,.3,['#69887f','#a26f57','#777395'][i%3],x,.65,z);sphere(room,.17,'#bc9272',x,1.25,z);solid(x,z,.4,.35);}
    }
    districtStation('exit-city','Back to city',3,2.6,'#597c68','EXIT');stations.at(-1).z=1.65;
  }
}
function show() {
  const tracks=state.tracks;
  openModal(heading('THE BASEMENT','Win the room.',`One show per day. Performance skill: ${state.performance}/100. Choose a released track and how to deliver it.`)+
    (tracks.length?`<label for="setlist">SETLIST<select id="setlist">${tracks.map((t,i)=>`<option value="${i}">${esc(t.title)} · ${Math.round(t.quality)} quality</option>`).join('')}</select></label><label for="approach">PERFORMANCE<select id="approach"><option value="crowd">Work the crowd · more fans</option><option value="polished">Polished set · more cash</option></select></label>`:'<p>Release a track before booking your first show.</p>')+
    cost('Local show','40 energy · $80–$220 + new fans')+button('play-show',state.showDay===state.day?'Already performed today':'Take the stage',!tracks.length||state.showDay===state.day||state.energy<40));
  $('play-show').onclick=()=>{
    const t=state.tracks[Number($('setlist').value)];if(!t||state.showDay===state.day||!spend(40))return;
    const crowd=$('approach').value==='crowd',score=t.quality+state.performance*.5;
    const cash=Math.min(220,Math.floor(80+score*(crowd?.6:.95))),fans=Math.floor(12+score*(crowd?.5:.28));
    state.showDay=state.day;state.cash+=cash;state.followers+=fans;state.performance=Math.min(100,state.performance+8);save();
    openModal(heading('SET COMPLETE','They know your name.',`You performed <strong>${esc(t.title)}</strong>. ${crowd?'The crowd sang the hook back.':'You delivered a tight, polished set.'}`)+cost('Show payment',money(cash))+cost('New followers','+'+fans)+button('show-done','Back to the venue'));$('show-done').onclick=closeModal;
  };
}
function collab() {
  openModal(heading('PRODUCER KAI','Build something together.','Kai adds 12 quality to your current draft and introduces you to 25 followers. One collaboration per day. You can also record here for a free +8 studio quality bonus.')+cost('Collaboration','$100 + 20 energy')+button('do-collab','Collaborate on current draft',!state.draft||state.collabDay===state.day||state.cash<100||state.energy<20)+(!state.draft?'<p class="small">Write a new verse at home first.</p>':''));
  $('do-collab').onclick=()=>{if(!state.draft||state.collabDay===state.day||!spend(20,100))return;state.draft.quality=Math.min(100,state.draft.quality+12);state.followers+=25;state.collabDay=state.day;save();closeModal();toast('Kai joined the session. +12 quality · +25 followers.');};
}
function rival() {
  openModal(heading('THE OPEN CYPHER','You vs. Nova',`Nova has ${format(state.rivalFans)} followers. You have ${format(state.followers)}. Win by matching their following in a daily challenge. Nova gains fans every night.`)+cost('Challenge','15 energy · win $150 and 35 followers')+button('challenge','Challenge Nova',!state.tracks.length||state.rivalDay===state.day||state.energy<15)+(!state.tracks.length?'<p class="small">Release your first track to enter.</p>':''));
  $('challenge').onclick=()=>{if(!state.tracks.length||state.rivalDay===state.day||!spend(15))return;state.rivalDay=state.day;const won=state.followers>=state.rivalFans;if(won){state.cash+=150;state.followers+=35;}else state.performance=Math.min(100,state.performance+5);save();closeModal();toast(won?'Cypher won! +$150 · +35 followers.':'Nova takes this round. +5 performance skill. Build your following and return tomorrow.');};
}
function housing() {
  openModal(heading('SKYLINE LEASING',state.loft?'The loft is yours.':'Room to grow.',state.loft?'Your home has a taller loft ceiling, a city view, and a permanent +4 recording quality bonus.':'Buy the skyline loft upgrade for your home studio. Includes a city-view art wall, taller ceiling and +4 quality on future recordings.')+cost('Unlock requirement','500 followers · $2,000')+button('buy-loft',state.loft?'Already owned':'Buy the loft',state.loft||state.followers<500||state.cash<2000));
  $('buy-loft').onclick=()=>{if(state.loft||state.followers<500||!spend(0,2000))return;state.loft=true;decorateLoft();save();travel('home');toast('Welcome to the skyline loft. +4 recording quality.');};
}
let loftDecorated=false;
function syncLoft(){const home=locations.get('home')?.room,decor=home?.getObjectByName('loft-decor');if(decor)decor.visible=state.loft;decorateLoft();}
function decorateLoft(){if(!state.loft||loftDecorated)return;const home=locations.get('home')?.room;if(!home)return;const skyline=group(0,0,0,home);skyline.name='loft-decor';textPlane('SKYLINE\nINDEPENDENT RECORDS',1.5,.65,'#344960','#e6c87f',2,2.8,-3.35,skyline);for(let i=0;i<7;i++)box(skyline,.2,.3+i%3*.12,.06,'#a8b6bd',1.3+i*.23,2.15,-3.3);loftDecorated=true;}
Object.assign(stationActions,{'enter-venue':()=>travel('venue'),'enter-studio':()=>travel('studio'),'return-home':()=>travel('home'),'exit-city':()=>travel('city'),show,collab,rival,housing});
try { init(); } catch(error) {
  console.error(error);
  $('loading').innerHTML='<strong>Your studio could not open</strong><p>This room needs WebGL. Try reloading or use a browser with hardware acceleration enabled.</p><button id="retry">Reload studio</button>';
  $('retry').onclick=()=>location.reload();
}
