(()=>{
 const b=document.getElementById('fullscreenBtn');
 if(!b)return;
 const sync=()=>{const on=!!(document.fullscreenElement||document.webkitFullscreenElement);b.textContent=on?'⛶ Wyjdź z pełnego ekranu':'⛶ Pełny ekran';b.setAttribute('aria-label',on?'Wyjdź z pełnego ekranu':'Włącz pełny ekran');b.title=on?'Wyjdź z pełnego ekranu':'Włącz pełny ekran';};
 b.addEventListener('click',async()=>{
  try{
   if(document.fullscreenElement||document.webkitFullscreenElement){
    if(document.exitFullscreen)await document.exitFullscreen();else if(document.webkitExitFullscreen)document.webkitExitFullscreen();
   }else{
    const el=document.documentElement;
    if(el.requestFullscreen)await el.requestFullscreen();
    else if(el.webkitRequestFullscreen)el.webkitRequestFullscreen();
    else{b.textContent='Pełny ekran niedostępny';setTimeout(sync,1800);return;}
   }
  }catch(e){b.textContent='Nie można włączyć';setTimeout(sync,1800);}
  sync();
 });
 document.addEventListener('fullscreenchange',sync);
 document.addEventListener('webkitfullscreenchange',sync);
 sync();
})();
