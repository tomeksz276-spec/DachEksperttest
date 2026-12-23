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
  const staticLimit=$('dxRendererLimit');
  if(!limitRow&&!staticLimit){
   limitRow=document.createElement('label');
   limitRow.id='dxRendererLimitRow';
   limitRow.style.cssText='display:block;margin:14px 0;padding:10px;border:1px solid rgba(255,255,255,.18);border-radius:9px';
   limitRow.innerHTML='<b>Limit skalowania renderera:</b> <span id="dxRendererLimitValue"></span><select id="dxRendererLimit" class="setSelect" style="width:100%;margin-top:7px"></select><small style="display:block;opacity:.8;margin-top:5px">Wyższa wartość zwiększa ostrość obrazu, ale mocniej obciąża kartę graficzną. Maksymalny limit to 6×.</small>';
   host.parentElement.insertBefore(limitRow,host.nextSibling);
  }
  const limitSelect=$('dxRendererLimit');
  if(limitSelect){
   if(!limitSelect.options.length)limitSelect.innerHTML=[1,2,3,4,5,6].map(v=>'<option value="'+v+'">'+v+'×</option>').join('');
   limitSelect.value=String(rendererLimit);
   limitSelect.onchange=()=>window.setDXRendererLimit(limitSelect.value);
  }
  window.setDXRendererLimit=function(v){
   rendererLimit=Math.max(1,Math.min(6,Number(v)||1));
   save({rendererLimit});
   const val=$('dxRendererLimitValue');if(val)val.textContent='Aktualnie: '+rendererLimit+'×';
   apply(profile);
  };
  const savedGraphics=read();
  const sync=(id,v)=>{const e=$(id);if(e)e.value=String(v)};
  sync('dxTextureQuality',savedGraphics.textureQuality??2);
  sync('dxShadowQuality',savedGraphics.shadowQuality??1);
  sync('dxReflectionQuality',savedGraphics.reflectionQuality??2);
  sync('dxAA',savedGraphics.antialias??'on');
  sync('dxLighting',savedGraphics.lighting??0);
  sync('dxBloom',savedGraphics.bloom??1);
  const sh=$('dxShadowEnabled');if(sh)sh.checked=!!savedGraphics.shadow;
  const ao=$('dxAO');if(ao)ao.checked=savedGraphics.ao!==0;
  let desc=$('dxQualityDescription');
  if(!desc){desc=document.createElement('small');desc.id='dxQualityDescription';desc.style.cssText='display:block;opacity:.8;margin-top:7px';host.appendChild(desc)}
  desc.textContent=levels[profile].label;
  // Nie ukrywamy istniejących ustawień grafiki ani trybu ekranu.
  const graphics=select.closest('.setGroup');
  if(graphics){
   let advanced=$('dxAdvancedGraphics');
   if(!advanced&&!$('dxGraphicsControls')){
    advanced=document.createElement('div');advanced.id='dxAdvancedGraphics';
    advanced.style.cssText='display:grid;gap:11px;margin:14px 0;padding:12px;border:1px solid rgba(255,255,255,.2);border-radius:10px';
    const make=(id,title,options,fn)=>{const w=document.createElement('label');w.style.cssText='display:block;font-size:14px';w.innerHTML='<b>'+title+'</b>';const s=document.createElement('select');s.id=id;s.className='setSelect';s.style.cssText='width:100%;margin-top:6px';s.innerHTML=options.map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('');s.onchange=()=>fn(s.value);w.appendChild(s);advanced.appendChild(w);return s};
    const makeToggle=(id,title,fn)=>{const w=document.createElement('label');w.style.cssText='display:flex;gap:9px;align-items:center;font-size:14px';const s=document.createElement('input');s.type='checkbox';s.id=id;s.onchange=()=>fn(s.checked);w.appendChild(s);w.appendChild(document.createTextNode(title));advanced.appendChild(w);return s};
    make('dxTextureQuality','Tekstury – jakość',[['0','Niska'],['1','Średnia'],['2','Wysoka'],['3','Ultra']],v=>window.setTextureQuality&&window.setTextureQuality(v));
    make('dxShadowQuality','Cienie – jakość',[['0','Niska'],['1','Średnia'],['2','Wysoka']],v=>window.setShadowQuality&&window.setShadowQuality(v));
    makeToggle('dxShadowEnabled','Włącz cienie',v=>window.setShadow&&window.setShadow(v));
    makeToggle('dxAO','Ambient Occlusion',v=>window.setAmbientOcclusion&&window.setAmbientOcclusion(v));
    make('dxReflectionQuality','Odbicia',[['0','Wyłączone'],['1','Niskie'],['2','Średnie'],['3','Wysokie']],v=>window.setReflectionQuality&&window.setReflectionQuality(v));
    make('dxAA','Antyaliasing',[['off','Wyłączony'],['on','FXAA / wygładzanie przeglądarki']],v=>window.setAntialiasQuality&&window.setAntialiasQuality(v));
    make('dxLighting','Oświetlenie',[['0','Naturalne'],['1','Wysokie'],['2','Ultra']],v=>window.setLighting&&window.setLighting(v));
    make('dxBloom','Bloom',[['0','Wyłączony'],['1','Delikatny'],['2','Mocny']],v=>window.setBloomQuality&&window.setBloomQuality(v));
    const note=document.createElement('small');note.id='dxAANote';note.style.cssText='opacity:.75';note.textContent='Antyaliasing: zmiana może wymagać ponownego uruchomienia gry.';advanced.appendChild(note);
    const limitRowNow=$('dxRendererLimitRow');if(limitRowNow)limitRowNow.after(advanced);else select.parentElement.after(advanced);
   }
   const savedNow=read();
   const setVal=(id,v)=>{const e=$(id);if(e)e.value=String(v)};
   setVal('dxTextureQuality',savedNow.textureQuality??2);
   setVal('dxShadowQuality',savedNow.shadowQuality??1);
   setVal('dxReflectionQuality',savedNow.reflectionQuality??2);
   setVal('dxAA',savedNow.antialias??'on');
   setVal('dxLighting',savedNow.lighting??0);
   setVal('dxBloom',savedNow.bloom??1);
   const sh=$('dxShadowEnabled');if(sh)sh.checked=!!savedNow.shadow;
   const ao=$('dxAO');if(ao)ao.checked=savedNow.ao!==0;
  }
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