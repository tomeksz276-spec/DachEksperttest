(()=>{
 const menu=document.getElementById('mainMenu');if(!menu)return;
 const eyebrow=menu.querySelector('.menuEyebrow'),h1=menu.querySelector('h1'),h2=menu.querySelector('h2'),intro=menu.querySelector(':scope>p');
 if(!h1||!h2)return;
 const original={eyebrow:eyebrow?.textContent||'',h1:h1.innerHTML,h2:h2.textContent,intro:intro?.textContent||''};
 let wasPause=false;
 function sync(){
  const visible=getComputedStyle(menu).display!=='none';
  const pause=visible&&document.body.classList.contains('started')&&!!window.gameStarted;
  menu.classList.toggle('pause-mode',pause);
  if(pause){
   if(!wasPause){if(eyebrow)eyebrow.textContent='GRA ZAPISANA W TOKU  •  PAUZA';h1.innerHTML='GRA<br>WSTRZYMANA';h2.textContent='MENU PAUZY';if(intro)intro.textContent='Odpocznij chwilę, zmień ustawienia lub wróć do pracy na placu.';}
  }else if(wasPause||!document.body.classList.contains('started')){
   if(eyebrow)eyebrow.textContent=original.eyebrow;h1.innerHTML=original.h1;h2.textContent=original.h2;if(intro)intro.textContent=original.intro;
  }
  wasPause=pause;
 }
 new MutationObserver(sync).observe(menu,{attributes:true,attributeFilter:['style','class']});
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
 document.addEventListener('click',e=>{if(e.target.closest('#backBtn'))setTimeout(sync,0);},true);
 sync();
})();
