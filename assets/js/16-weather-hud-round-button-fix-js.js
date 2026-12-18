(function(){
 const panel=document.getElementById('weatherPanel');
 if(!panel)return;
 const btn=document.createElement('button');
 btn.id='weatherHudBtn';btn.type='button';btn.textContent='🌦️';
 btn.title='Pogoda';btn.setAttribute('aria-label','Otwórz ustawienia pogody');
 const stock=document.getElementById('stockBtn');
 (stock&&stock.parentNode?stock.parentNode:document.body).appendChild(btn);
 btn.addEventListener('click',function(ev){
   ev.preventDefault();ev.stopPropagation();
   if(panel.style.display==='block'){panel.style.display='none';}
   else{panel.style.display='block';if(document.exitPointerLock)document.exitPointerLock();}
 });
 btn.addEventListener('touchend',function(ev){ev.preventDefault();btn.click();},{passive:false});
})();
