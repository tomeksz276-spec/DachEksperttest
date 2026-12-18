(function(){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function refresh(){
  const panel=document.getElementById('miniPanel');
  const day=document.getElementById('miniDay');
  if(!panel||!day)return;
  let hud=document.getElementById('miniCurrentWz');
  if(!hud){hud=document.createElement('div');hud.id='miniCurrentWz';day.insertAdjacentElement('afterend',hud);}
  const orders=Array.isArray(window.S&&S.orders)?S.orders:[];
  const current=orders.find(o=>(Array.isArray(o.lines)?o.lines:[]).some(l=>(Number(l.d)||0)<(Number(l.n)||0)));
  if(!current){
   if(hud.dataset.label==='none')return;hud.dataset.label='none';
   hud.innerHTML='<span class="wzHudLabel">📄 WZ:</span><span class="wzHudText">Brak aktywnej misji</span>';
   hud.title='Brak aktywnej misji WZ';
   return;
  }
  const client=current.klient||current.from||'Klient';
  const lines=Array.isArray(current.lines)?current.lines:[];
  const total=lines.reduce((a,l)=>a+(Number(l.n)||0),0);
  const done=lines.reduce((a,l)=>a+Math.min(Number(l.d)||0,Number(l.n)||0),0);
  const pct=total?Math.round(done/total*100):0;
  const label='WZ-'+current.id+' · '+client+' · '+pct+'%';
  if(hud.dataset.label!==label){
   hud.innerHTML='<span class="wzHudLabel">🎯 AKTUALNA WZ:</span><span class="wzHudText">'+esc(label)+'</span>';
   hud.dataset.label=label;
   hud.title='Aktualna misja: '+label;
  }
 }
 refresh();
 setInterval(function(){if(!document.hidden)refresh()},700);
})();
