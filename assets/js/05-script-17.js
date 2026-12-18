(function(){
 let active=null, tick=0;
 const names=['Szymon','Wojtek','Grzegorz','Czesław'];
 window.openHelperPanel=function(){
  const box=document.getElementById('helperChoices');
  box.innerHTML='';
  names.forEach((name,i)=>{const w=WK[i];const b=document.createElement('button');b.className='sel';b.textContent=(active===w?'✓ ':'')+name+(w===active?' — pomaga':'');b.onclick=()=>chooseHelper(i);box.appendChild(b)});
  document.getElementById('helperPanel').style.display='block';
 };
 window.closeHelperPanel=function(){document.getElementById('helperPanel').style.display='none'};
 window.chooseHelper=function(i){
  if(active){active.helperMode=false;active.helpFollow=false;if(active.job&&typeof endJob==='function')endJob(active)}
  active=WK[i];active.helperMode=true;active.helpFollow=true;active.helpWait=0;active.jobCd=0;active.path=null;active.pathIndex=0;
  if(typeof setCarry==='function')setCarry(active.o,null);
  document.getElementById('helperStatus').textContent=active.name+' dołącza do Ciebie. Gdy jest praca, pomaga w rozładunku TIR-a, kompletowaniu WZ i przenoszeniu obróbek; gdy nie ma zadania, idzie za Tobą.';
  openHelperPanel();
 };
 window.dismissHelper=function(){if(active){active.helperMode=false;active.helpFollow=false;if(active.job&&typeof endJob==='function')endJob(active);if(typeof setCarry==='function')setCarry(active.o,null);active=null;}document.getElementById('helperStatus').textContent='Pomocnik został odesłany.';openHelperPanel()};
 (window.__ANIM=window.__ANIM||[]).push(function(dt){
  if(!active||!active.helpFollow||!P||!active.o||active.job)return;
  tick-=dt;if(tick>0)return;tick=.22;
  const dx=P.x-active.o.position.x,dz=P.z-active.o.position.z,d=Math.hypot(dx,dz);
  if(d>2.6){active.tx=P.x-(dx/d)*1.8;active.tz=P.z-(dz/d)*1.8;workerGo(active,.22,1.8)}
  else {active.o.position.y=0;active.o.rotation.y=Math.atan2(dx,dz);}
 });
})();
