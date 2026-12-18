(function(){
  document.addEventListener('keydown',function(e){
    if(e.code!=='Escape'||e.repeat||!window.gameStarted)return;
    const tag=(e.target&&e.target.tagName||'').toLowerCase();
    if(['input','textarea','select'].includes(tag))return;
    const menu=document.getElementById('mainMenu');
    if(!menu)return;
    const visible=getComputedStyle(menu).display!=='none';
    if(!visible){
      // Jeśli otwarte jest inne okno gry, pozwól jego własnej obsłudze ESC je zamknąć.
      if(window.shopOpen||window.bigOpen||window.bendOpen)return;
      const inv=document.getElementById('inventoryPanel');
      if(inv&&getComputedStyle(inv).display!=='none')return;
      e.preventDefault();e.stopImmediatePropagation();
      if(document.exitPointerLock)document.exitPointerLock();
      menu.style.display='block';
      const back=document.getElementById('backBtn');if(back)back.style.display='';
      if(window.keys)Object.keys(window.keys).forEach(k=>window.keys[k]=0);
    }else{
      e.preventDefault();e.stopImmediatePropagation();
      menu.style.display='none';
      if(document.body.classList.contains('started')){try{window.focus();}catch(_){}}
    }
  },true);
})();
