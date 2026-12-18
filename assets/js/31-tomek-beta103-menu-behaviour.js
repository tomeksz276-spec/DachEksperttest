(function(){
 const $=id=>document.getElementById(id);
 window.exitGameMenu=function(){
   try{window.close();}catch(e){}
   setTimeout(()=>{if(!document.hidden){const s=$('menuStatus');if(s)s.textContent='Przeglądarka nie pozwala zamknąć tej karty automatycznie. Możesz ją zamknąć ręcznie.';}},120);
 };
 // Start na parkingu zewnętrznym: POMÓŻ pokazuje się dopiero po załadowaniu gry
 // i tylko wtedy, gdy postać rzeczywiście znajduje się w strefie parkingowej.
 function updateHelperParking(){
   const btn=$('helpCallBtn');
   const menu=$('mainMenu');
   const menuVisible=!!(menu&&getComputedStyle(menu).display!=='none'&&getComputedStyle(menu).visibility!=='hidden');
   const started=document.body.classList.contains('started');
   let onParking=false;
   try{onParking=!!(started&&!menuVisible);}catch(e){}
   document.body.classList.toggle('helper-parking-ready',onParking);
   // Przycisk ma własny styl inline z !important, więc wymuszamy stan również inline.
   if(btn){
     const show=onParking;
     btn.style.setProperty('display',show?'block':'none','important');
     btn.style.setProperty('visibility',show?'visible':'hidden','important');
     btn.style.setProperty('opacity',show?'1':'0','important');
     btn.style.setProperty('pointer-events',show?'auto':'none','important');
   }
 }
 /* Widoczność i pozycję obu ikon ustawia jeden końcowy kontroler poniżej. */
 // Strzałki wybierają elementy menu, Enter uruchamia zaznaczoną pozycję.
 let menuIndex=0;
 const visibleButtons=()=>[...($('mainMenu')?.querySelectorAll('button')||[])].filter(b=>getComputedStyle(b).display!=='none'&&getComputedStyle(b).visibility!=='hidden'&&!b.disabled);
 document.addEventListener('keydown',e=>{
   if(!document.body.classList.contains('started')&&getComputedStyle($('mainMenu')).display!=='none'){
     const a=visibleButtons();if(!a.length)return;
     if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.key)){
       e.preventDefault();e.stopImmediatePropagation();
       const cur=a.indexOf(document.activeElement);if(cur>=0)menuIndex=cur;
       menuIndex=(menuIndex+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+a.length)%a.length;
       a[menuIndex].focus();return;
     }
     if(e.key==='Enter'){
       const cur=a.indexOf(document.activeElement),target=a[cur>=0?cur:menuIndex];
       if(target){e.preventDefault();e.stopImmediatePropagation();target.click();}return;
     }
   }
 },true);
})();
