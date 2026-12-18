(()=>{
 const $=id=>document.getElementById(id);
 const visible=el=>!!el&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden';
 const screen=()=>visible($('customMenu'))?'custom':visible($('driverMenu'))?'driver':visible($('setMenu'))?'settings':visible($('mainMenu'))?'main':null;
 const selectors={main:'#mainMenu button',driver:'#driverChoices .driverChoice, #driverNextBtn',custom:'#customMenu button',settings:'#setMenu button, #setMenu input, #setMenu select'};
 const items=name=>[...(document.querySelectorAll(selectors[name]||''))].filter(el=>visible(el)&&!el.disabled&&el.getAttribute('tabindex')!=='-1');
 const focus=(a,i)=>{if(!a.length)return;const n=(i+a.length)%a.length;a[n].focus();a[n].scrollIntoView({block:'nearest',inline:'nearest'});return n};
 let indices={main:0,driver:0,custom:0,settings:0};
 document.addEventListener('keydown',e=>{
  const name=screen(); if(!name)return;
  const tag=(e.target?.tagName||'').toLowerCase(); if(['input','textarea','select'].includes(tag)&&!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','Escape','Backspace'].includes(e.key))return;
  if(e.key==='Escape'||e.key==='Backspace'){
   if(name==='custom'){e.preventDefault();e.stopImmediatePropagation();window.backToCharacterSelect?.();return;}
   if(name==='driver'){e.preventDefault();e.stopImmediatePropagation();$('driverMenu').style.display='none';$('mainMenu').style.display='block';$('mainMenu').querySelector('button')?.focus();return;}
   if(name==='settings'){e.preventDefault();e.stopImmediatePropagation();window.closeSetMenu?.();return;}
  }
  const a=items(name);if(!a.length)return;
  let cur=a.indexOf(document.activeElement);if(cur<0)cur=indices[name]||0;
  if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.key)){
   e.preventDefault();e.stopImmediatePropagation();
   const delta=(e.key==='ArrowRight'||e.key==='ArrowDown')?1:-1;
   indices[name]=focus(a,cur+delta);return;
  }
  if(e.key==='Enter'||e.key===' '){
   if(tag==='input'||tag==='select')return;
   e.preventDefault();e.stopImmediatePropagation();a[cur]?.click();indices[name]=cur;
  }
 },true);
 // Focus the first main-menu option when the page opens; mouse users remain unaffected.
 window.addEventListener('load',()=>{if(screen()==='main')items('main')[0]?.focus();});
 const obs=new MutationObserver(()=>{const n=screen();if(n){const a=items(n);if(a.length&& !a.includes(document.activeElement))indices[n]=Math.min(indices[n]||0,a.length-1);}});
 ['mainMenu','driverMenu','customMenu','setMenu'].forEach(id=>{const el=$(id);if(el)obs.observe(el,{attributes:true,attributeFilter:['style','class']});});
})();
