(function(){
 const defs={
  Marcel:{items:[['clipboard','📋','Lista zamówień','Zwykły','Przydatna do sprawdzania dostaw.',1],['coffee','☕','Kawa','Zwykły','Mała przerwa w pracy.',2],['keys','🔑','Klucze do biura','Specjalny','Pęk kluczy pracownika.',1]]},
  Monika:{items:[['documents','📁','Dokumenty WZ','Zwykły','Dokumenty do wydań.',3],['phone','📱','Telefon służbowy','Specjalny','Kontakt z klientami.',1],['lipbalm','💄','Pomadka','Zwykły','Drobiazg z torebki.',1],['chocolate','🍫','Czekolada','Zwykły','Słodka przekąska.',2]]},
  Szymon:{items:[['gloves2','🧤','Rękawice robocze','Zwykły','Zapasowa para rękawic.',2],['measure','📏','Miarka','Specjalny','Do szybkiego pomiaru.',1],['energy','🥤','Napój energetyczny','Zwykły','Na długą zmianę.',1],['marker','🖊️','Marker budowlany','Zwykły','Do opisywania paczek.',2]]},
  Czesław:{items:[['thermos','🫖','Termos','Zwykły','Herbata na przerwę.',1],['oldkey','🗝️','Stary klucz','Specjalny','Podobno pasuje do wszystkiego.',1],['tapeMeasure','📐','Miarka składana','Zwykły','Klasyczne narzędzie.',1],['radio','📻','Małe radio','Specjalny','Do słuchania wiadomości.',1]]},
  Marcin:{items:[['briefcase','💼','Teczka kierownika','Specjalny','Dokumenty i ważne sprawy.',1],['phoneBoss','📱','Telefon kierownika','Zwykły','Telefon służbowy.',1],['stamp','🔖','Pieczątka firmowa','Specjalny','Do zatwierdzania papierów.',1],['coffeeBoss','☕','Espresso','Zwykły','Kierownicza dawka kofeiny.',2]]},
  Tomek:{items:[['tape','🧻','Taśma klejąca','Zwykły','Do pakowania i zabezpieczania paczek.',0],['stretch','🎞️','Folia stretch','Zwykły','Do owijania palet.',0],['pepsi','🥤','Pepsi','Specjalny','Zimna Pepsi na przerwę. Po użyciu znika.',0],['markerT','🖊️','Marker permanentny','Zwykły','Do opisywania kartonów.',2],['lucky','🍀','Szczęśliwa zawieszka','Specjalny','Mały talizman Tomka.',1],['pocketTool','🛠️','Multitool','Specjalny','Podstawowe narzędzie kieszonkowe.',1]]},
  Grzegorz:{items:[['wrench','🔧','Klucz płaski','Zwykły','Podstawowe narzędzie.',1],['bolts','🔩','Zestaw śrub','Zwykły','Kilka zapasowych śrub.',5],['cap','🧢','Czapka z daszkiem','Specjalny','Czapka na słoneczny dzień.',1],['water','💧','Woda','Zwykły','Butelka wody.',2]]}
 };
 // Przedmioty, które można odnaleźć na placu i podnieść klawiszem E.
 const collectibleDefs=[
  ['find_stretch','🎞️','Folia stretch','Zwykły','Znaleziono rolkę folii stretch.',0],
  ['find_tape','🧻','Taśma klejąca','Zwykły','Znaleziono rolkę taśmy klejącej.',0],
  ['find_measure','📏','Miarka','Zwykły','Przyrząd do mierzenia towaru.',0],
  ['find_pen','🖊️','Długopis','Zwykły','Długopis do wypełniania dokumentów.',0],
  ['find_wz','📄','Dokument WZ','Specjalny','Dokument wydania zewnętrznego.',0],
  ['find_waybill','🧾','List przewozowy','Specjalny','Dokument przewozowy do przesyłki.',0],
  ['find_pepsi','🥤','Pepsi','Specjalny','Napój znaleziony na terenie firmy.',0]
 ];
 Object.keys(defs).forEach(name=>collectibleDefs.forEach(a=>defs[name].items.push(a)));
 const clothes=[
  {id:'shirt',slot:'Bluza',name:'Bluza robocza',icon:'🦺',color:0xd4621a,field:'shirt'},
  {id:'blue',slot:'Bluza',name:'Bluza niebieska',icon:'🔵',color:0x2255aa,field:'shirt'},
  {id:'green',slot:'Bluza',name:'Bluza zielona',icon:'🟢',color:0x2a7a2a,field:'shirt'},
  {id:'black',slot:'Bluza',name:'Bluza czarna',icon:'⚫',color:0x1a1a1a,field:'shirt'},
  {id:'pants',slot:'Spodnie',name:'Spodnie robocze',icon:'👖',color:0x303744,field:'pants'},
  {id:'jeans',slot:'Spodnie',name:'Dżinsy',icon:'👖',color:0x224488,field:'pants'},
  {id:'greenpants',slot:'Spodnie',name:'Zielone spodnie',icon:'🟢',color:0x556655,field:'pants'},
  {id:'boots',slot:'Buty',name:'Buty robocze',icon:'🥾',color:0x20232a,field:'shoes'},
  {id:'brownboots',slot:'Buty',name:'Brązowe buty',icon:'🥾',color:0x8B4513,field:'shoes'},
  {id:'whiteboots',slot:'Buty',name:'Białe buty',icon:'👟',color:0xeeeeee,field:'shoes'},
  {id:'cap',slot:'Nakrycie głowy',name:'Czapka',icon:'🧢',field:'cap',value:1},
  {id:'helmet',slot:'Nakrycie głowy',name:'Kask ochronny',icon:'⛑️',field:'cap',value:2},
  {id:'vest',slot:'Kamizelka',name:'Kamizelka odblaskowa',icon:'🦺',field:'vest',value:0xff7a00},
  {id:'gloves',slot:'Ręce',name:'Rękawiczki robocze',icon:'🧤',field:'gloves',value:true}
 ];
 const defaultWard={cap:2,shirt:0xd4621a,pants:0x303744,shoes:0x20232a,vest:0xff7a00,gloves:false};
 const state={};
 Object.keys(defs).forEach(name=>{
  const items=defs[name].items.map(a=>({id:a[0],icon:a[1],name:a[2],kind:a[3],desc:a[4],count:a[5]}));
  state[name]={items,ward:{...defaultWard},ownedClothes:clothes.map(c=>c.id),equipped:{shirt:'shirt',pants:'pants',shoes:'boots',cap:'helmet',vest:'vest',gloves:null}};
  if(name==='Tomek'){Object.assign(state[name].ward,{shirt:0x141416,pants:0x141416,vest:null});Object.assign(state[name].equipped,{shirt:null,pants:null,vest:null})}
 });
 let opened=false;
 const activeName=()=>{try{return CHARS[playerChar].n}catch(e){return 'Marcel'}};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function current(){return state[activeName()]||state.Marcel}
 function persist(){try{localStorage.setItem('dach_character_inventory_v1',JSON.stringify(state))}catch(e){}}
 try{const saved=JSON.parse(localStorage.getItem('dach_character_inventory_v1')||'null');if(saved)Object.keys(state).forEach(n=>{if(saved[n]){state[n].items=state[n].items.map(it=>({...it,...(saved[n].items||[]).find(x=>x.id===it.id)}));state[n].ward={...state[n].ward,...saved[n].ward};state[n].equipped={...state[n].equipped,...saved[n].equipped}}})}catch(e){}
 if(state.Tomek&&!state.Tomek.ward.black){Object.assign(state.Tomek.ward,{shirt:0x141416,pants:0x141416,vest:null,black:1});Object.assign(state.Tomek.equipped,{shirt:null,pants:null,vest:null})}
  if(state.Tomek&&!state.Tomek.ward.body2){Object.assign(state.Tomek.ward,{cap:0,body2:1});state.Tomek.equipped.cap=null}
  // Przedmioty do znalezienia zaczynają z pustym stanem; ilości są dodawane wyłącznie po podniesieniu w świecie gry.
 Object.values(state).forEach(st=>st.items.forEach(it=>{if(['find_stretch','find_measure','find_pepsi','find_tape','find_pen','find_wz','find_waybill','tape','stretch','pepsi'].includes(it.id))it.count=0;}));
 function applyWard(w){
  if(!window.__WARD)return;
  Object.assign(window.__WARD,{cap:w.cap,shirt:w.shirt,pants:w.pants,shoes:w.shoes,vest:w.vest,gloves:w.gloves});
  if(typeof playerAvatar!=='undefined')window.__WARD.apply();
 }
 window.applyCharacterInventory=function(i){
  const n=CHARS[i]&&CHARS[i].n,st=state[n];if(!st)return;
  const base=CHARS[i];
  st.ward.skin=base.skin;st.ward.hair=base.hair;
  applyWard(st.ward);
 };
 function equip(id){
  const st=current(),c=clothes.find(x=>x.id===id);if(!c)return;
  const slot=c.field;
  if(st.equipped[slot]===id){
   st.equipped[slot]=null;
   if(slot==='cap')st.ward.cap=0;
   else if(slot==='gloves')st.ward.gloves=false;
   else if(slot==='vest')st.ward.vest=0x2b3a55;
   else st.ward[slot]=({shirt:0x3a6ea5,pants:0x2b3440,shoes:0x1a1d22})[slot];
  }else{
   st.equipped[slot]=id;
   if(slot==='cap')st.ward.cap=c.value;
   else if(slot==='gloves')st.ward.gloves=true;
   else if(slot==='vest')st.ward.vest=c.value;
   else st.ward[slot]=c.color;
  }
  applyWard(st.ward);persist();render();
 }
 function useItem(id){
  const st=current(),it=st.items.find(x=>x.id===id);
  if(!it||it.count<1){toast('Nie masz tego przedmiotu w ekwipunku.');return;}
  const consume=(message)=>{it.count=Math.max(0,it.count-1);persist();render();toast(message);};
  const selectTool=(tool,label)=>{
   if(!window.selectQuickTool)return toast('Nie można teraz aktywować narzędzia.');
   window.selectQuickTool(tool);
   toast('Aktywowano '+label+'. Narzędzie widać w dłoni. Użyj go przy odpowiednim stanowisku.');
  };

  // Narzędzia aktywują rzeczywiste modele trzymane przez postać.
  if(['tape','stretch','find_stretch','find_tape'].includes(id))return selectTool('tape','taśmę / folię');
  if(['markerT','marker','find_pen'].includes(id))return selectTool('pen','marker / długopis');
  if(['measure','tapeMeasure','find_measure'].includes(id))return selectTool('measure','miarkę');
  if(['find_wz','documents','clipboard','find_waybill'].includes(id)){
   if(window.selectQuickTool)window.selectQuickTool('wz');
   if(window.openWzClipboard){window.openWzClipboard();return;}
   return toast('Nie ma teraz dokumentu WZ do otwarcia.');
  }

  // Napoje i jedzenie odnawiają energię poprzez istniejący mnożnik prędkości gracza.
  const boosts={
   pepsi:{time:90,mult:1.3,msg:'Pepsi! Szybszy ruch przez 90 sekund. ⚡'},
   find_pepsi:{time:90,mult:1.3,msg:'Pepsi! Szybszy ruch przez 90 sekund. ⚡'},
   coffee:{time:60,mult:1.18,msg:'Kawa wypita. Szybszy ruch przez 60 sekund. ☕'},
   coffeeBoss:{time:75,mult:1.2,msg:'Espresso wypite. Szybszy ruch przez 75 sekund. ☕'},
   energy:{time:90,mult:1.25,msg:'Energetyk wypity. Szybszy ruch przez 90 sekund. ⚡'},
   water:{time:45,mult:1.1,msg:'Woda wypita. Lekki zastrzyk energii na 45 sekund. 💧'},
   chocolate:{time:50,mult:1.12,msg:'Czekolada zjedzona. Mały bonus do ruchu przez 50 sekund. 🍫'},
   thermos:{time:60,mult:1.15,msg:'Herbata z termosu wypita. Bonus do ruchu przez 60 sekund. 🫖'}
  };
  if(boosts[id]){
   const b=boosts[id];S.buffT=Math.max(Number(S.buffT)||0,b.time);S.buffM=Math.max(Number(S.buffM)||1,b.mult);
   if(id==='pepsi'||id==='find_pepsi')S.pepsiT=90;
   consume(b.msg);return;
  }

  // Ubrania i środki ochrony zakłada się na postać, bez zużywania przedmiotu.
  if(id==='gloves2'){equip('gloves');toast('Rękawice robocze założone. 🧤');return;}
  if(id==='cap'){equip('cap');toast('Czapka założona. 🧢');return;}

  // Akcesoria uruchamiają konkretne systemy gry.
  if(id==='radio'){radioToggle();return;}
  if(id==='phone'||id==='phoneBoss'){
   if(typeof window.openStaffTalk==='function'){window.openStaffTalk();return;}
   return toast('Panel rozmów jest teraz niedostępny.');
  }
  if(id==='keys'){
   if(window.__gebelsDoor&&window.__gebelsDoor(P))return;
    if(window.__deDoor&&window.__deDoor(P))return;
   if(window.__door2&&window.__door2(P))return;
   toast('Klucze do biura. Podejdź do drzwi biura i naciśnij E, aby je otworzyć. 🔑');return;
  }
  if(id==='oldkey'){
   toast('Stary klucz nie pasuje do zamków hurtowni. Możesz go zachować jako przedmiot kolekcjonerski. 🗝️');return;
  }
  if(id==='briefcase'){
   if(window.openWzClipboard){window.openWzClipboard();return;}
   return toast('Teczka jest pusta. Wróć, gdy będzie dostępny dokument WZ.');
  }
  if(id==='stamp'){
   const modal=document.getElementById('wzPaperwork');
   if(modal&&modal.style.display==='flex'){toast('Pieczątka przyłożona do dokumentu. Podpis klienta nadal jest wymagany. 🔖');return;}
   if(window.openWzClipboard){window.openWzClipboard();toast('Otworzono dokumenty. Pieczątki użyj przy otwartym WZ.');return;}
   return toast('Brak dokumentu do opieczętowania.');
  }
  if(id==='pocketTool'||id==='wrench'){
   selectTool('measure','narzędzie pomiarowe');return;
  }
  if(id==='bolts'){
   const z=near();
   if(z&&z.kind==='shelf'&&S.stock[z.k]>0){toast('Zestaw śrub: podejdź do stanowiska naprawczego, aby wykonać montaż.');return;}
   toast('Zestaw śrub zachowany w ekwipunku. Przyda się przy naprawach stanowisk. 🔩');return;
  }
  if(id==='lucky'){
   // Talizman daje jednorazowy, rzeczywisty bonus reputacji.
   S.rep=Math.min(100,(Number(S.rep)||0)+2);consume('Szczęśliwa zawieszka: reputacja hurtowni +2. 🍀');return;
  }
  if(id==='lipbalm'){consume('Użyto pomadki.');return;}
  toast(it.name+' nie ma jeszcze przypisanej czynności w tej wersji gry.');
 }
 // Rozmieszczone na placu paczki i przybory. Każdy przedmiot można zebrać tylko raz.
 const pickupSpots=[
  // Blacharnia 1: po jednej rolce stretch, jednym długopisie i jednej Pepsi.
  {id:'find_stretch',x:16.6,z:14.2,color:0x42a5a5,shape:'roll',amount:1},
  {id:'find_pen',x:18.25,z:12.15,color:0xe5c84b,shape:'pen',amount:1},
  {id:'find_pepsi',x:18.25,z:17.1,color:0x2875c7,shape:'can',amount:1},
  // Magazyn: dodatkowy długopis i dodatkowa rolka stretch.
  {id:'find_pen',x:19.2,z:-4.6,color:0xe5c84b,shape:'pen',amount:1},
  {id:'find_stretch',x:17.3,z:-7.1,color:0x42a5a5,shape:'roll',amount:1}
 ];
 const pickups=[];
 pickupSpots.forEach((sp,i)=>{
  const g=new THREE.Group();
  const mat=new THREE.MeshStandardMaterial({color:sp.color,roughness:.72,metalness:.08,emissive:sp.color,emissiveIntensity:.12});
  let mesh;
  if(sp.shape==='roll'){
   mesh=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.34,16),mat);mesh.rotation.z=Math.PI/2;
  }else if(sp.shape==='can'){
   mesh=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.38,16),mat);
  }else if(sp.shape==='tool'){
   mesh=new THREE.Mesh(new THREE.BoxGeometry(.52,.08,.13),mat);
  }else if(sp.shape==='pen'){
   mesh=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.62,8),mat);mesh.rotation.z=Math.PI/2;
  }else{
   mesh=new THREE.Mesh(new THREE.BoxGeometry(.48,.045,.34),mat);
  }
  mesh.position.y=.24;g.add(mesh);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.34,.025,6,24),new THREE.MeshBasicMaterial({color:0xffd45c}));ring.rotation.x=Math.PI/2;ring.position.y=.06;g.add(ring);
  g.position.set(sp.x,0,sp.z);scene.add(g);pickups.push({...sp,obj:g,found:false,phase:i*.8});
 });
 function closestPickup(){let best=null,bd=1.65;for(const q of pickups){if(q.found)continue;const d=Math.hypot(P.x-q.x,P.z-q.z);if(d<bd){bd=d;best=q}}return best}
 function collectPickup(q){if(!q||q.found)return;const st=current(),it=st.items.find(x=>x.id===q.id);if(!it)return;it.count+=(q.amount||1);q.found=true;q.obj.visible=false;persist();render();const nm=it.name;toast('Znaleziono: '+nm+'! Dodano do ekwipunku.');}
 document.addEventListener('keydown',e=>{if(e.code!=='KeyE'||e.repeat)return;const q=closestPickup();if(q){e.preventDefault();e.stopImmediatePropagation();collectPickup(q);}},true);
 (window.__ANIM=window.__ANIM||[]).push(dt=>{
  const t=performance.now()*.002;let q=closestPickup();
  pickups.forEach(sp=>{if(!sp.found){sp.obj.position.y=.035+Math.sin(t+sp.phase)*.055;sp.obj.rotation.y+=dt*.45;}});
  const hint=document.getElementById('hint');
  if(q&&hint){const label=({find_stretch:'Folia stretch',find_tape:'Taśma klejąca',find_measure:'Miarka',find_pen:'Długopis',find_wz:'Dokument WZ',find_waybill:'List przewozowy',find_pepsi:'Pepsi'})[q.id];hint.textContent='[E] Znajdź i podnieś: '+label;hint.style.display='block';}
 });
 let selectedItem=null,activeFilter='all';
 function render(){
  const n=activeName(),st=current();
  document.getElementById('invName').textContent=n;
  document.getElementById('invAvatar').textContent=(CHARS[playerChar]&&CHARS[playerChar].e)||'👷';
  const owned=st.items.filter(it=>it.count>0);
  const filtered=st.items.filter(it=>activeFilter==='all'||(activeFilter==='Ubrania'?clothes.some(c=>c.id===it.id):it.kind===activeFilter));
  document.getElementById('invCount').textContent=owned.reduce((a,b)=>a+b.count,0);
  document.getElementById('invItems').innerHTML=filtered.map(it=>'<button class="invTile '+(selectedItem===it.id?'selected':'')+'" data-select="'+it.id+'" title="'+esc(it.name)+'"><span>'+it.icon+'</span><span class="qty">'+it.count+'</span></button>').join('');
  const sel=st.items.find(it=>it.id===selectedItem)||owned[0];if(sel&&!selectedItem)selectedItem=sel.id;
  const active=st.items.find(it=>it.id===selectedItem);
  document.getElementById('invDetail').innerHTML=active?'<b>'+esc(active.name)+'</b>'+esc(active.kind)+' · Ilość: '+active.count+'<br>'+esc(active.desc)+(active.count>0?'<br><button class="sel" data-use="'+active.id+'">Użyj przedmiotu</button>':''):'<b>Brak przedmiotów</b>Znajdź rzeczy na placu i podnieś je klawiszem E.';
  document.getElementById('invEquipped').innerHTML=Object.entries(st.equipped).map(([k,v])=>{const c=clothes.find(x=>x.id===v);return '<div class="invSlot"><span class="slotIcon">'+(c?c.icon:({shirt:'👕',pants:'👖',shoes:'🥾',cap:'🪖',vest:'🦺',gloves:'🧤'}[k]||'◇'))+'</span>'+({shirt:'Bluza',pants:'Spodnie',shoes:'Buty',cap:'Głowa',vest:'Kamizelka',gloves:'Ręce'}[k]||k)+'<br><small>'+(c?esc(c.name):'Puste')+'</small></div>'}).join('');
  document.getElementById('invClothes').innerHTML=clothes.map(c=>{const on=st.equipped[c.field]===c.id;return '<div class="invSlot"><span class="slotIcon">'+c.icon+'</span>'+esc(c.name)+'<br><button data-equip="'+c.id+'">'+(on?'Zdejmij':'Załóż')+'</button></div>'}).join('');
 }
 document.querySelectorAll('#inventoryPanel .invCat').forEach(b=>b.addEventListener('click',()=>{activeFilter=b.dataset.filter;document.querySelectorAll('#inventoryPanel .invCat').forEach(x=>x.classList.toggle('active',x===b));render()}));

 document.getElementById('inventoryPanel').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.equip) equip(b.dataset.equip);
  if(b.dataset.select){selectedItem=b.dataset.select;render();}
  if(b.dataset.use) useItem(b.dataset.use);
 });
 window.toggleInventory=function(){
  const panel=document.getElementById('inventoryPanel');opened=panel.style.display!=='block';
  panel.style.display=opened?'block':'none';
  /* Ukryj dolny pasek narzędzi podczas przeglądania ekwipunku. */
  const quickbar=document.getElementById('quickInventory');
  if(quickbar) quickbar.style.display=opened?'none':'';
  if(opened){render();if(document.exitPointerLock)document.exitPointerLock();}
 };
 window.__INV_READY=true;
 applyCharacterInventory(playerChar);
 render();
})();
