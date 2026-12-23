(function(){
'use strict';
/* Panel informacji o pracowniku nie może zakładać dostępu do prywatnego CHARS z innego skryptu. */
const T={0:[70,70,75,80],1:[60,80,80,85],2:[65,75,90,70],3:[55,50,95,95],4:[75,75,65,70],5:[85,65,75,70],6:[60,55,90,95],7:[80,70,65,80]};
const PEOPLE=[
 {n:'Wojtek',sub:'38 lat • łysy'},
 {n:'Monika',sub:'Pracownica hurtowni'},
 {n:'Szymon',sub:'21 lat • blacharz – obróbki dekarskie'},
 {n:'Czesław',sub:'Dziadek • starszy pracownik'},
 {n:'Marcin',sub:'Pracownik hurtowni'},
 {n:'Tomek',sub:'Pracownik hurtowni'},
 {n:'Grzegorz',sub:'Dziadek • starszy pracownik'},
 {n:'Marcel',sub:'Pracownik hurtowni • magazynier'}
];
const L=['Siła (załadunek / rozładunek)','Szybkość pracy','Precyzja montażu','Znajomość asortymentu'];
function selectedIndex(){
 const active=document.querySelector('#driverChoices .driverChoice.on');
 if(active){const n=Number(active.dataset.worker);if(Number.isInteger(n)&&n>=0&&n<PEOPLE.length)return n;}
 const n=Number(window.playerChar);
 return Number.isInteger(n)&&n>=0&&n<PEOPLE.length?n:5;
}
function info(){
 const c=PEOPLE[selectedIndex()];
 const values=T[selectedIndex()]||T[5];
 const h='<h3>Wybrany pracownik</h3><h1>'+c.n+'</h1><p>'+c.sub+'</p>'+
 L.map((l,i)=>{const v=values[i];return '<div class="nm-stat">'+l+' — '+v+'/100<i><b style="width:'+v+'%"></b></i></div>';}).join('');
 const top=L[values.indexOf(Math.max(...values))];
 const H=h+'<h4>Cechy specjalne</h4><p class="nm-tag">⚡ Atut: '+top+'</p>';
 document.querySelectorAll('.nm-info').forEach(e=>e.innerHTML=H);
}
function save(){
 const target=document.getElementById('nmSave');
 if(!target)return;
 let t='Brak zapisu. Rozpocznij nową grę.';
 try{
  const d=JSON.parse(localStorage.getItem('dachekspert_save_v1'));
  if(d){
   const raw=(d.player&&Number.isInteger(d.player.playerChar))?d.player.playerChar:d.playerChar;
   const pc=Number(raw),c=PEOPLE[Number.isInteger(pc)?pc:-1];
   t=(c?'Zapisana postać: '+c.n+'. ':'Masz zapisaną grę. ')+'Kliknij „Kontynuuj”.';
  }
 }catch(e){}
 target.textContent=t;
}
function refresh(){try{info();save();}catch(e){console.warn('[DachEkspert] Panel pracownika:',e);}}
const observer=new MutationObserver(refresh);
['driverChoices','driverMenu','customMenu','mainMenu'].forEach(id=>{
 const el=document.getElementById(id);
 if(el)observer.observe(el,{subtree:id==='driverChoices',childList:id==='driverChoices',attributes:true});
});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});else refresh();
})();
