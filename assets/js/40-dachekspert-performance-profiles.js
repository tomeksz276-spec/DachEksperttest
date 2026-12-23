/* DachEkspert – bezpieczny pakiet ustawień jakości i wydajności.
   Nie zmienia modeli, tras NPC ani geometrii świata. */
(function(){
 'use strict';
 if(window.__DX_PERFORMANCE_PATCH__) return;
 window.__DX_PERFORMANCE_PATCH__=true;
 const $=id=>document.getElementById(id);
 const KEY='dachSet';
 const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(_){return{}}};
 const save=p=>{const s=Object.assign(read(),p);try{localStorage.setItem(KEY,JSON.stringify(s))}catch(_){}if(window.__SET)Object.assign(window.__SET,p)};
 const levels={
  low:{label:'Niska – maksymalna płynność',scale:.62,shadow:0,shadowQuality:0,view:1},
  medium:{label:'Średnia – płynność i wygląd',scale:.78,shadow:0,shadowQuality:0,view:1},
  high:{label:'Wysoka – lepsza grafika',scale:.92,shadow:1,shadowQuality:1,view:0},
  ultra:{label:'Ultra – najwyższa jakość',scale:1.0,shadow:1,shadowQuality:2,view:0}
 };
 const saved=read();
 // Bezpieczny start: nigdy nie odtwarzaj wysokiego limitu 5–6× automatycznie,
 // bo może zabraknąć pamięci GPU zanim użytkownik zdąży wejść do ustawień.
 let rendererLimit=Math.max(1,Math.min(6,Number(saved.rendererLimit)||1));
 let profile=saved.qualityProfile||((saved.quality===0)?'low':(saved.quality===1)?'medium':'high');
 if(!levels[profile])profile='medium';
 function apply(name){
  const p=levels[name]||levels.medium;profile=name;
  const selector=$('setQuality');if(selector&&selector.value!==name)selector.value=name;
  const s=window.__SET||{};
  s.quality=name==='low'?0:name==='medium'?1:2;
  s.shadow=p.shadow;s.shadowQuality=p.shadowQuality;s.view=p.view;
  s.qualityProfile=name;
  try{if(typeof setQuality==='function')setQuality(s.quality);if(typeof setShadow==='function')setShadow(!!p.shadow);if(typeof setShadowQuality==='function')setShadowQuality(p.shadowQuality);if(typeof setView==='function')setView(p.view)}catch(e){console.warn('DX quality profile:',e)}
  save({quality:s.quality,qualityProfile:name,shadow:p.shadow,shadowQuality:p.shadowQuality,view:p.view});
  function resize(){
   try{
    if(typeof R==='undefined'||!R||!R.setPixelRatio)return;
    const effectiveLimit=Math.max(1,Math.min(6,Number(rendererLimit)||1));
    // Ustawiamy rzeczywisty pixel ratio renderera. Wartość 1–6 nie jest
    // mnożona przez profil jakości ani ograniczana przez DPR monitora.
    R.setPixelRatio(effectiveLimit);
    R.setSize(window.innerWidth,window.innerHeight,false);
    if(typeof cam!=='undefined'&&cam){cam.aspect=window.innerWidth/Math.max(1,window.innerHeight);cam.updateProjectionMatrix()}
   }catch(e){console.warn('DX render scale:',e)}
  }
  resize();
  clearTimeout(window.__dxResizeTimer);
  window.__dxResizeTimer=setTimeout(resize,120);
  const out=$('dxQualityDescription');if(out)out.textContent=p.label;
  const limitOut=$('dxRendererLimitValue');if(limitOut)limitOut.textContent=rendererLimit+'×';
  const limitSelect=$('dxRendererLimit');if(limitSelect&&limitSelect.value!==String(rendererLimit))limitSelect.value=String(rendererLimit);
 }
 window.setDXQualityProfile=apply;
 function build(){
  const menu=$('setMenu'),select=$('setQuality');if(!menu||!select)return;
  select.innerHTML='<option value="low">Niska – maksymalna płynność</option><option value="medium">Średnia – płynność i wygląd</option><option value="high">Wysoka – lepsza grafika</option><option value="ultra">Ultra – najwyższa jakość</option>';
  select.value=profile;
  select.onchange=()=>apply(select.value);
  const host=select.parentElement;
  let limitRow=$('dxRendererLimitRow');
  if(!limitRow){
   limitRow=document.createElement('label');
   limitRow.id='dxRendererLimitRow';
   limitRow.style.cssText='display:block;margin:14px 0;padding:10px;border:1px solid rgba(255,255,255,.18);border-radius:9px';
   limitRow.innerHTML='<b>Limit skalowania renderera:</b> <span id="dxRendererLimitValue"></span><select id="dxRendererLimit" class="setSelect" style="width:100%;margin-top:7px"></select><small style="display:block;opacity:.8;margin-top:5px">Wyższa wartość zwiększa ostrość obrazu, ale mocniej obciąża kartę graficzną. Maksymalny limit to 6×.</small>';
   host.parentElement.insertBefore(limitRow,host.nextSibling);
  }
  const limitSelect=$('dxRendererLimit');
  if(limitSelect){
   limitSelect.innerHTML=[1,2,3,4,5,6].map(v=>'<option value="'+v+'">'+v+'×</option>').join('');
   limitSelect.value=String(rendererLimit);
   limitSelect.onchange=()=>{
    rendererLimit=Math.max(1,Math.min(6,Number(limitSelect.value)||2));
    save({rendererLimit});
    apply(profile);
   };
  }
  let desc=$('dxQualityDescription');
  if(!desc){desc=document.createElement('small');desc.id='dxQualityDescription';desc.style.cssText='display:block;opacity:.8;margin-top:7px';host.appendChild(desc)}
  desc.textContent=levels[profile].label;
  // W sekcji Grafika zostawiamy profil jakości i pełny ekran.
  const graphics=select.closest('.setGroup');
  if(graphics){
   [...graphics.children].forEach(el=>{
    if(el===select.parentElement||el.id==='dxRendererLimitRow')return;
    if(el.querySelector&&el.querySelector('#setWindowMode'))return;
    if(el.id==='setWindowMode')return;
    el.hidden=true;
   });
   graphics.querySelectorAll('label,div').forEach(el=>{
    if(el.querySelector&&el.querySelector('#setWindowMode'))el.hidden=false;
   });
  }
  const screen=$('setWindowMode');
  if(screen){
   let p=screen.parentElement;
   while(p&&p!==graphics){p.hidden=false;p=p.parentElement}
   const wrap=screen.closest('div');if(wrap)wrap.hidden=false;
  }
  // Usuń pustą przestrzeń po ukrytych kontrolkach.
  menu.querySelectorAll('.setGroup').forEach(g=>{if(g!==graphics&&g.textContent.toLowerCase().includes('grafika'))return});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build,{once:true});else build();
 const oldOpen=window.openSetMenu;
 if(typeof oldOpen==='function')window.openSetMenu=function(){oldOpen();build()};
 window.addEventListener('resize',()=>{clearTimeout(window.__dxResizeTimer);window.__dxResizeTimer=setTimeout(()=>apply(profile),180)},{passive:true});
 // Ochrona przed nadmiernym obciążeniem na urządzeniach dotykowych.
 if(('ontouchstart'in window)||navigator.maxTouchPoints>0){
  if(profile==='ultra'||profile==='high')profile='medium';
 }
 // Wymuś wybrany limit również wtedy, gdy główny silnik ponownie wywoła applyQuality()
 // (np. po zmianie jakości, HD, rozmiaru okna lub pełnego ekranu).
 // Wcześniejszy applyQuality() nadpisywał ustawienie limitami 1.5×/3×.
 if(typeof R!=='undefined'&&R&&typeof R.setPixelRatio==='function'&&!R.__dxPixelRatioHook){
  const nativeSetPixelRatio=R.setPixelRatio.bind(R);
  R.setPixelRatio=function(){return nativeSetPixelRatio(Math.max(1,Math.min(6,Number(rendererLimit)||1)))};
  R.__dxPixelRatioHook=true;
 }
 apply(profile);
})();