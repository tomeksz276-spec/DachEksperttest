/* DachEkspert — pelnoekranowy ekran ladowania w stylu gier open-world */
(function(){
  const root=document.getElementById("deGtaLoading");
  if(!root)return;
  const bar=root.querySelector(".de-load-fill");
  const pct=root.querySelector(".de-load-percent");
  const status=root.querySelector(".de-load-status");
  const tips=[
    "Wskazowka: ciezkie palety przewoz wozkiem widlowym.",
    "Pamietaj o dokumentach WZ przy wydawaniu towaru.",
    "Sprawdzaj zamowienie klienta przed zaladunkiem.",
    "Dbaj o porzadek na placu i nie blokuj przejazdow."
  ];
  const tip=root.querySelector(".de-load-tip");
  if(tip)tip.textContent=tips[Math.floor(Math.random()*tips.length)];
  let shown=4, finished=false;
  function paint(value,label){
    shown=Math.max(shown,Math.min(100,Math.round(value)));
    if(bar)bar.style.width=shown+"%";
    if(pct)pct.textContent=shown+"%";
    if(label&&status)status.textContent=label;
  }
  paint(6,"Przygotowywanie hurtowni...");
  const started=performance.now();
  const ticker=setInterval(()=>{
    if(finished)return;
    const source=Number(window.GH_BOOT_PROGRESS||0);
    const elapsed=performance.now()-started;
    const gentle=Math.min(88,6+elapsed/180);
    paint(Math.max(shown,source?source:gentle),source>=95?"Finalizowanie modeli 3D...":"Wczytywanie modeli i otoczenia...");
  },120);
  function close(){
    if(finished)return;
    finished=true;
    clearInterval(ticker);
    paint(100,"Gotowe — witaj w DachEkspert!");
    root.classList.add("de-load-done");
    setTimeout(()=>root.remove(),650);
  }
  const ready=window.GH_BOOT_READY;
  if(ready&&typeof ready.then==="function"){
    ready.then(()=>setTimeout(close,350)).catch(()=>setTimeout(close,7000));
  }else{
    window.addEventListener("load",()=>setTimeout(close,1600),{once:true});
    setTimeout(close,12000);
  }
})();