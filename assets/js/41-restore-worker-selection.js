/* Przywrócenie kafelków wyboru pracownika po inicjalizacji menu. */
(function(){
  function restore(){
    const host=document.getElementById('driverChoices');
    if(!host)return;
    if(host.querySelector('.driverChoice'))return;
    const people=[
      ['Wojtek','38 lat • pracownik hurtowni','img_c3850558.webp'],
      ['Monika','Pracownica hurtowni','img_887b5680.webp'],
      ['Szymon','21 lat • blacharz','img_b4199e8a.webp'],
      ['Czesław','Starszy pracownik','img_a35f4806.webp'],
      ['Marcin','Pracownik hurtowni','img_acce9cba.webp'],
      ['Tomek','Pracownik hurtowni','img_9e3c9c14.webp'],
      ['Grzegorz','Starszy pracownik','img_1a218543.webp'],
      ['Marcel','Magazynier','img_4f288f37.webp']
    ];
    const base='https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/';
    host.innerHTML=people.map((p,i)=>'<button type="button" class="sel driverChoice'+(i===5?' on':'')+'" data-worker="'+i+'" onclick="if(window.chooseDriver)window.chooseDriver('+i+');this.parentNode.querySelectorAll(\'.driverChoice\').forEach(x=>x.classList.toggle(\'on\',x===this))"><span class="avatar"><img loading="eager" src="'+base+p[2]+'" alt="'+p[0]+'"></span><b>'+p[0]+'</b><small>'+p[1]+'</small></button>').join('');
    host.style.display='grid';
    host.style.visibility='visible';
    host.style.opacity='1';
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',restore,{once:true});else restore();
  window.addEventListener('pageshow',restore);
  const menu=document.getElementById('driverMenu');
  if(menu&&window.MutationObserver){new MutationObserver(()=>{if(getComputedStyle(menu).display!=='none')restore();}).observe(menu,{attributes:true,childList:true,subtree:true});}
  setInterval(()=>{if(menu&&getComputedStyle(menu).display!=='none')restore();},400);
  setTimeout(restore,500);
})();
