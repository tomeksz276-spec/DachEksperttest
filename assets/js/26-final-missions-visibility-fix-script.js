(function(){
 function ensureMissionHud(){
  const panel=document.getElementById('miniPanel');
  const day=document.getElementById('miniDay');
  if(!panel||!day)return;
  let hud=document.getElementById('miniCurrentWz');
  if(!hud){hud=document.createElement('div');hud.id='miniCurrentWz';day.insertAdjacentElement('afterend',hud);}
  if(hud.parentElement!==panel)panel.appendChild(hud);
  if(hud.style.display!=='flex')hud.style.setProperty('display','flex','important');
  if(hud.style.visibility!=='visible')hud.style.setProperty('visibility','visible','important');
  if(hud.style.opacity!=='1')hud.style.setProperty('opacity','1','important');
 }
 function refreshMissionInventory(){
  const panel=document.getElementById('inventoryPanel');
  if(!panel||!panel.classList.contains('workspace-tasks'))return;
  const slot=document.getElementById('inventoryTasksSlot');
  if(!slot)return;
  if(document.hidden)return;let sg='';try{sg=JSON.stringify([S.orders.map(function(o){return[o.id,(o.lines||[]).map(function(l){return[l.k,l.d,l.n]})]}),S.pendingWzSign,S.signedWz])}catch(e){sg=String(Math.random())}
  if((slot.dataset.sig!==sg||!slot.firstChild)&&typeof window.renderCustomerOrders==='function'){slot.dataset.sig=sg;window.renderCustomerOrders();}
  slot.style.setProperty('display','block','important');
  slot.style.setProperty('visibility','visible','important');
 }
 ensureMissionHud();
 setInterval(function(){if(document.hidden)return;ensureMissionHud();refreshMissionInventory();},900);
 const original=window.showInventoryView;
 if(typeof original==='function'&&!original.__missionFix){
  const wrapped=function(view){const out=original.apply(this,arguments);if(view==='tasks'){setTimeout(refreshMissionInventory,0);}return out;};
  wrapped.__missionFix=true;window.showInventoryView=wrapped;
 }
})();
