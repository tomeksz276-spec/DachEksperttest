(function(){
 const panel=document.getElementById('inventoryPanel');
 const workspace=document.getElementById('inventoryWorkspace');
 const characterSlot=document.getElementById('inventoryCharacterSlot');
 const mapSlot=document.getElementById('inventoryMapSlot');
 const tasksSlot=document.getElementById('inventoryTasksSlot');
 const warehouseSlot=document.getElementById('inventoryWarehouseSlot');
 const map=document.getElementById('bigmap');
 const tasks=document.getElementById('gameTasksPanel');
 const title=document.getElementById('workspaceTitle');
 if(!panel||!workspace||!mapSlot||!tasksSlot||!warehouseSlot||!map||!tasks||!characterSlot)return;

 mapSlot.appendChild(map);
 tasksSlot.appendChild(tasks);
 const baseToggleMap=window.toggleMap;
 let activeView='inventory';

 function escHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
 window.renderCustomerOrders=function(){
  if(!tasksSlot)return;
  const all=Array.isArray(S.orders)?S.orders:[];
  const active=all.filter(o=>{
   const lines=Array.isArray(o.lines)?o.lines:[];
   return lines.some(l=>(Number(l.d)||0)<(Number(l.n)||0));
  });
  if(!active.length){
   tasksSlot.innerHTML='<section class="wzMissionIntro"><h2>📜 MISJE SPECJALNE · DOKUMENTY WZ</h2><div class="orderEmpty">Brak aktywnych misji WZ.<br><small>Nowa misja pojawi się tutaj, gdy klient złoży zamówienie.</small></div></section>';
   return;
  }
  const cards=active.map((o,index)=>{
   const lines=Array.isArray(o.lines)?o.lines:[];
   const total=lines.reduce((a,l)=>a+(Number(l.n)||0),0);
   const done=lines.reduce((a,l)=>a+Math.min(Number(l.d)||0,Number(l.n)||0),0);
   const pct=total?Math.round(done/total*100):0;
   const rows=lines.map(l=>{
    const nm=(typeof SN!=='undefined'&&SN[l.k])?SN[l.k]:(typeof N!=='undefined'&&N[l.k])?N[l.k]:l.k;
    const d=Math.min(Number(l.d)||0,Number(l.n)||0),n=Number(l.n)||0;
    return '<div class="orderLine '+(d>=n?'done':'')+'">'+(d>=n?'☑':'☐')+' <b>'+escHtml(nm)+'</b> — '+d+' / '+n+' szt.</div>';
   }).join('');
   return '<article class="orderCard wzMissionCard '+(index===0?'wzMissionCurrent':'wzMissionQueued')+'"><div class="orderHead"><h3>'+(index===0?'🎯 AKTUALNA MISJA':'🕒 MISJA W KOLEJCE')+' · WZ-'+escHtml(o.id)+'</h3><span class="orderMeta">Klient: <b>'+escHtml(o.klient||o.from||'Klient')+'</b></span></div><div class="orderProgress"><i style="width:'+pct+'%"></i></div><div class="orderMeta">Postęp: '+done+' / '+total+' szt. · '+pct+'%</div><div class="orderLines">'+rows+'</div></article>';
  }).join('');
  tasksSlot.innerHTML='<section class="wzMissionIntro"><h2>📜 MISJE SPECJALNE · DOKUMENTY WZ</h2><p>Każdy dokument WZ jest osobną misją przypisaną do konkretnego klienta. Misje są realizowane po kolei — najpierw aktualna, następne czekają w kolejce.</p><div class="wzMissionQueue">'+cards+'</div></section>';
 };
 window.renderWarehouseSummary=function(){
  if(!warehouseSlot)return;
  const stock=(typeof S!=='undefined'&&S.stock)||{},keys=Object.keys(stock),total=keys.reduce((a,k)=>a+(Number(stock[k])||0),0);
  const rows=keys.map(k=>'<tr><td>'+escHtml((typeof SN!=='undefined'&&SN[k])||k)+'</td><td><b>'+Math.max(0,Number(stock[k])||0)+'</b> szt.</td></tr>').join('');
  const issued=Number(S.issuedGoods)||0,served=Number(S.customersServed)||0,completed=Number(S.completedOrders)||0,active=(S.orders||[]).length;
  warehouseSlot.innerHTML='<section class="whSection"><h3>📊 Stan gracza</h3><div id="warehousePlayerStats" class="orderMeta">Dane dnia gry</div></section><div class="whStats"><div class="whStat"><b>'+total+'</b><span>towarów na stanie</span></div><div class="whStat"><b>'+issued+'</b><span>wydanych sztuk</span></div><div class="whStat"><b>'+served+'</b><span>obsłużonych klientów</span></div><div class="whStat"><b>'+completed+'</b><span>zrealizowanych WZ</span></div></div><section class="whSection"><h3>📦 Aktualny stan towarów</h3><table class="whTable"><thead><tr><th>Towar</th><th>Ilość w magazynie</th></tr></thead><tbody>'+rows+'</tbody></table></section><section class="whSection"><h3>📋 Bieżąca praca</h3><div class="orderMeta">Aktywne zamówienia WZ: <b>'+active+'</b> · Łącznie wydano: <b>'+issued+'</b> sztuk · Obsłużono: <b>'+served+'</b> klientów.</div></section>';
 };
 window.refreshInventoryWorkspaces=function(){if(panel.classList.contains('workspace-tasks'))renderCustomerOrders();if(panel.classList.contains('workspace-stock'))renderWarehouseSummary();};
 window.showInventoryView=function(view){
  if(view==='map' && map.parentNode!==mapSlot) mapSlot.appendChild(map);
  if(panel.style.display!=='block'){
   if(typeof oldToggleInventory==='function')oldToggleInventory();
   else panel.style.display='block';
   if(document.exitPointerLock)document.exitPointerLock();
  }
  activeView=view;
  panel.classList.toggle('workspace-map',view==='map');
  panel.classList.toggle('workspace-tasks',view==='tasks');
  panel.classList.toggle('workspace-character',view==='character');
  panel.classList.toggle('workspace-stock',view==='stock');
  title.textContent=view==='map'?'🗺️ MAPA I PARKING':view==='tasks'?'📜 ZAMÓWIENIA KLIENTÓW':view==='character'?'👤 TWOJA POSTAĆ':view==='stock'?'📦 STAN MAGAZYNU':'🎒 EKWIPUNEK';
  map.classList.toggle('inInventoryMap',view==='map');
  tasks.classList.toggle('inInventoryTasks',view==='tasks');
  warehouseSlot.style.display=view==='stock'?'block':'none';
  mapSlot.style.display=view==='map'?'block':'none';
  tasksSlot.style.display=view==='tasks'?'block':'none';
  characterSlot.style.display=view==='character'?'block':'none';
  if(view==='stock')renderWarehouseSummary();
  if(view==='tasks')renderCustomerOrders();
  map.style.display=view==='map'?'block':'none';
  tasks.style.display=view==='tasks'?'block':'none';
  if(view==='map'){
   if(typeof bigOpen!=='undefined')bigOpen=1;
   const dpr=Math.min(window.devicePixelRatio||1,2);
   const maxH=Math.max(320,mapSlot.clientHeight-12),maxW=Math.max(320,mapSlot.clientWidth-16);
   const ratio=MW/MH,cssH=Math.min(maxH,maxW/ratio),cssW=cssH*ratio;
   bigC.style.width=cssW+'px';bigC.style.height=cssH+'px';
   bigC.width=Math.round(cssW*dpr);bigC.height=Math.round(cssH*dpr);
   bigC.style.display='block';bigC.style.margin='0 auto';
   if(typeof drawBig==='function')drawBig();
   if(document.exitPointerLock)document.exitPointerLock();
  }else if(typeof bigOpen!=='undefined'){
   bigOpen=0;
  }
  if(view==='inventory'){
   panel.classList.remove('workspace-map','workspace-tasks','workspace-character','workspace-stock');
  }else if(view==='character'){
   if(window.renderCharacterSkills)renderCharacterSkills();
   if(document.exitPointerLock)document.exitPointerLock();
  }
 };

 window.toggleMap=function(){
  if(panel.style.display==='block'){
   if(activeView==='map')window.showInventoryView('inventory');
   else window.showInventoryView('map');
   return;
  }
  // Poza ekwipunkiem duża mapa jest osobnym oknem HUD, nie dzieckiem ukrytego panelu.
  if(map.parentNode!==document.body) document.body.appendChild(map);
  map.classList.remove('inInventoryMap');
  if(typeof baseToggleMap==='function')baseToggleMap();
 };
 const mapBtn=document.getElementById('mapBtn2');
 if(mapBtn)mapBtn.onclick=window.toggleMap;
 const bigCanvas=document.getElementById('bm');
 if(bigCanvas)bigCanvas.onclick=function(){
  if(panel.style.display==='block')window.showInventoryView('inventory');
  else window.toggleMap();
 };
 window.addEventListener('resize',function(){
  if(panel.style.display==='block'&&activeView==='map'){
   const dpr=Math.min(window.devicePixelRatio||1,2);
   const maxH=Math.max(320,mapSlot.clientHeight-12),maxW=Math.max(320,mapSlot.clientWidth-16);
   const ratio=MW/MH,cssH=Math.min(maxH,maxW/ratio),cssW=cssH*ratio;
   bigC.style.width=cssW+'px';bigC.style.height=cssH+'px';
   bigC.width=Math.round(cssW*dpr);bigC.height=Math.round(cssH*dpr);
   if(typeof drawBig==='function')drawBig();
  }
 });
 const oldToggleInventory=window.toggleInventory;
 window.toggleInventory=function(){
  const closing=panel.style.display==='block';
  if(closing){
   activeView='inventory';
   panel.classList.remove('workspace-map','workspace-tasks','workspace-character','workspace-stock');
   map.classList.remove('inInventoryMap');
   tasks.classList.remove('inInventoryTasks');
   map.style.display='none';
   tasks.style.display='none';
   if(typeof bigOpen!=='undefined')bigOpen=0;
  }
  if(typeof oldToggleInventory==='function')oldToggleInventory();
  // Przy zamykaniu ekwipunku przywróć mapę do warstwy gry,
  // żeby klawisz M mógł ją otworzyć niezależnie od ekwipunku.
  if(closing && map.parentNode!==document.body) document.body.appendChild(map);
 };
 // Jawna obsługa M w fazie capture: działa także po przenoszeniu mapy
 // pomiędzy HUD-em i ekwipunkiem; zapobiega podwójnemu przełączaniu.
 window.addEventListener('keydown',function(e){
  if(e.code!=='KeyM' || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
  const t=e.target;
  if(t && (t.tagName==='INPUT' || t.tagName==='TEXTAREA' || t.isContentEditable)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  window.toggleMap();
 },true);
})();
