(function(){
  const SAVE_VERSION=2;
  const cloneData=o=>JSON.parse(JSON.stringify(o,function(k,v){const r=this&&this[k];if(r&&typeof r==='object'&&(r.isObject3D||r.isMaterial||r.isBufferGeometry||r.isTexture||(typeof Node!=='undefined'&&r instanceof Node)))return undefined;return typeof v==='function'?undefined:v}));
  function captureGame(){
    const forkliftStates=(FKS||[]).map(f=>({x:f.x,z:f.z,h:f.h,v:f.v,on:f.on,lift:f.lift,load:cloneData(f.load||{})}));
    const currentForklift=Math.max(0,(FKS||[]).indexOf(FK));
    return {format:'DachEkspertSave',version:SAVE_VERSION,createdAt:new Date().toISOString(),
      S:cloneData((({npcs:_n,...r})=>r)(S)),P:{x:P.x,z:P.z},player:{yaw:yaw||0,pitch:pitch||0,jv:cloneData(jv||{x:0,y:0}),
      selectedDriver:selectedDriver,playerChar:playerChar,thirdPerson:!!thirdPerson,frontView:!!frontView,camDist:camDist},
      forklifts:forkliftStates,currentForklift,
      palletTruck:cloneData(PJ||{}),manager:cloneData(mar||{}),gameStarted:!!gameStarted};
  }
  function applyGame(d){
    if(!d||!d.S||!d.P)throw new Error('Nieprawidłowy plik zapisu.');
    const _sv={...d.S};delete _sv.npcs;/* NPC to obiekty 3D – zostają żywe, nie z pliku */
    Object.keys(S).forEach(k=>{if(k!=='npcs'&&!(k in _sv))delete S[k];});
    Object.assign(S,_sv);
    if(!Array.isArray(S.npcs))S.npcs=[];
    P.x=Number(d.P.x)||0;P.z=Number(d.P.z)||0;
    const pl=d.player||d;
    if(Array.isArray(d.forklifts))d.forklifts.forEach((v,i)=>{const f=FKS[i];if(!f||!v)return;['x','z','h','v','on','lift'].forEach(k=>{if(Number.isFinite(v[k]))f[k]=v[k];});if(v.load)f.load=cloneData(v.load);
      /* stare zapisy mogły trzymać wózek w regale – wolny, nieużywany wózek wraca na wyznaczone miejsce */
      if(!f.on&&!f.npc&&i<2){const p=i===0?{x:18.3,z:1.15,h:0}:{x:20.7,z:1.15,h:0};f.x=p.x;f.z=p.z;f.h=p.h;}
      f.fk.position.set(f.x,0,f.z);f.fk.rotation.y=f.h;});
    if(Number.isInteger(d.currentForklift)&&FKS[d.currentForklift])FK=FKS[d.currentForklift];
    if(d.palletTruck&&PJ){Object.assign(PJ,d.palletTruck);if(PJ.x!==undefined&&pjG){pjG.position.set(PJ.x,0,PJ.z);pjG.rotation.y=PJ.h||0;}}
    /* wizyta szefa zawiera obiekty 3D – nie przywracamy jej z zapisu */
    if(Number.isInteger(pl.playerChar))setDriver(pl.playerChar);
    if(Number.isInteger(pl.selectedDriver))selectedDriver=pl.selectedDriver;
    if(typeof pl.thirdPerson==='boolean')thirdPerson=pl.thirdPerson;
    if(typeof pl.frontView==='boolean')frontView=pl.frontView;
    if(Number.isFinite(pl.camDist))camDist=pl.camDist;
    if(Number.isFinite(pl.yaw))yaw=pl.yaw;if(Number.isFinite(pl.pitch))pitch=pl.pitch;
    gameStarted=d.gameStarted!==false;document.body.classList.toggle('started',gameStarted);menuInGame(gameStarted);
    $('mainMenu').style.display='none';$('driverMenu').style.display='none';
    if(window.refreshInventoryWorkspaces)window.refreshInventoryWorkspaces();
    if(typeof pjSyncLoad==='function')pjSyncLoad();
    toast('Cały zapis gry został wczytany.');
  }
  window.saveGameMenu=function(){
    try{const data=captureGame();const json=JSON.stringify(data);localStorage.setItem('dachekspert_save_v1',json);$('menuStatus').textContent='Cała gra została zapisana w tej przeglądarce.';}
    catch(e){$('menuStatus').textContent='Nie udało się zapisać gry: '+(e.message||'brak miejsca w pamięci');}
  };
  window.loadGameMenu=function(){
    try{const raw=localStorage.getItem('dachekspert_save_v1');if(!raw){$('menuStatus').textContent='Brak zapisu w tej przeglądarce. Użyj „Wczytaj z pliku”.';return;}applyGame(JSON.parse(raw));}
    catch(e){$('menuStatus').textContent='Nie udało się wczytać zapisu: '+(e.message||'błędny plik');}
  };
  window.exportGameToFile=function(){
    try{const data=captureGame(),blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='DachEkspert_zapis_gry.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);$('menuStatus').textContent='Zapis całej gry został pobrany do pliku.';}
    catch(e){$('menuStatus').textContent='Nie udało się utworzyć pliku zapisu: '+(e.message||'błąd');}
  };
  window.importGameFromFile=function(file){
    if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const d=JSON.parse(reader.result);applyGame(d);localStorage.setItem('dachekspert_save_v1',JSON.stringify(d));$('menuStatus').textContent='Wczytano całą grę z pliku i zapisano kopię w przeglądarce.';}catch(e){$('menuStatus').textContent='Plik jest nieprawidłowy albo uszkodzony: '+(e.message||'błąd odczytu');}};reader.onerror=()=>$('menuStatus').textContent='Nie udało się odczytać wybranego pliku.';reader.readAsText(file);
  };
  function addFileControls(){
    const menu=$('mainMenu');if(!menu||$('saveFileBtn'))return;
    const save=$('saveBtn');const row=document.createElement('div');row.id='saveFileControls';row.style.cssText='display:flex;flex-wrap:wrap;gap:7px;margin:8px 0;';
    row.innerHTML='<button class="sel" id="saveFileBtn" type="button" onclick="exportGameToFile()">⇩ Zapisz całą grę do pliku</button><button class="sel" id="loadFileBtn" type="button" onclick="document.getElementById(\'loadGameFileInput\').click()">⇧ Wczytaj całą grę z pliku</button><input id="loadGameFileInput" type="file" accept=".json,application/json" style="display:none">';
    if(save&&save.parentNode)save.parentNode.insertBefore(row,save.nextSibling);else menu.appendChild(row);
    $('loadGameFileInput').addEventListener('change',e=>{importGameFromFile(e.target.files&&e.target.files[0]);e.target.value='';});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addFileControls);else addFileControls();
  setTimeout(addFileControls,500);
})();
