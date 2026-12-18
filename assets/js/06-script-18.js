(function(){
 const taunts=[
 'Tomek, ty pilnujesz tego magazynu czy towar pilnuje ciebie?',
 'Znowu liczysz palety? One chyba same się nie rozmnożą!',
 'Magazynierze, masz tu GPS? Bo ja już trzeci raz widzę tę samą paletę.',
 'Tomek, słyszałem, że masz wszystko pod kontrolą. Nawet tę jedną zagubioną paczkę?',
 'Ty tu pracujesz czy tylko robisz inspekcję regałów?',
 'Jak tak dalej będziesz pilnował magazynu, to zaraz dostaniesz klucze do całego placu.',
 'Tomek, gdzie trzymacie zapas cierpliwości? Przyda mi się na dzisiaj.',
 'Widzę, że magazyn błyszczy. Aż strach coś dotknąć!',
 'Ile razy można sprawdzać ten sam regał? Chcesz mu nadać imię?',
 'Tomek, kawa już była czy dopiero czekasz na dostawę energii?'
 ];
 const replies=[
 'Pilnuję. Ktoś musi, skoro ty pilnujesz głównie własnych żartów.',
 'Palety są policzone. Teraz liczę, ile razy jeszcze mnie zaczepisz.',
 'Mam GPS. Pokazuje, że stoisz dokładnie tam, gdzie przeszkadzasz.',
 'To nie inspekcja, tylko kontrola jakości twoich dowcipów. Wynik: do poprawy.',
 'Regal ma imię. Nazywa się „Nie dotykaj, Szymon”.',
 'Kawa będzie, jak skończysz gadać i pomożesz.',
 'Spokojnie, towar jest na miejscu. Twoje poczucie humoru chyba nie.',
 'Zamiast pytać, weź paletę. Zobaczymy, czy dowcipy też mają udźwig.'
 ];
 let current='',next=0,inside=false;
 const $=id=>document.getElementById(id);
 window.openTomekReplies=function(){
  $('szymonTaunt').textContent='Szymon: „'+current+'”';const box=$('replyChoices');box.innerHTML='';
  replies.forEach(t=>{const b=document.createElement('button');b.textContent='Tomek: „'+t+'”';b.onclick=()=>{toast('Tomek: '+t);$('replyPanel').style.display='none';next=performance.now()/1000+24+Math.random()*18};box.appendChild(b)});
  $('replyPanel').style.display='block';
 };
 window.closeTomekReplies=function(){$('replyPanel').style.display='none'};
 (window.__ANIM=window.__ANIM||[]).push(function(dt){
  if(!window.P||!window.SZY||!window.SZY.o||!document.body.classList.contains('started'))return;
  // Strefa magazynu zewnętrznego, przy regałach Budmat/Lemar.
  const x=P.x,z=P.z,zone=x>7&&x<27&&z>-14&&z<1;
  $('replyBtn').style.display=zone?'block':'none';
  if(!zone){inside=false;return}
  if(!inside){inside=true;next=0}
  const now=performance.now()/1000;
  if(now>=next){current=taunts[Math.floor(Math.random()*taunts.length)];toast('Szymon: '+current);next=now+28+Math.random()*24}
 });
})();
