/* DachEkspert — ekran startowy, wskazowki i rzeczywisty postep modeli */
(function(){
  const root=document.getElementById("deGtaLoading");
  if(!root)return;
  const bar=root.querySelector(".de-load-fill");
  const pct=root.querySelector(".de-load-percent");
  const status=root.querySelector(".de-load-status");
  const tipText=root.querySelector(".de-load-tip-text");
  const tips=[
    "Sprawdzaj zamowienie klienta przed rozpoczeciem kompletacji.",
    "Ciezkie palety przewoz wozkiem widlowym, a nie recznie.",
    "Dokument WZ potwierdza wydanie towaru klientowi.",
    "Uklad blach i profili dobieraj zgodnie z zamowieniem.",
    "Odkladaj materialy na wyznaczone miejsca, aby nie blokowac przejazdow.",
    "Rozmawiaj z pracownikami — moga przekazac dodatkowe zadania.",
    "Wykonuj misje, aby zdobywac doswiadczenie i awansowac.",
    "Przed wyjazdem dostawcy upewnij sie, ze ladunek jest kompletny."
  ];
  let tipIndex=Math.floor(Math.random()*tips.length);
  if(tipText)tipText.textContent=tips[tipIndex];
  const checkbox=document.getElementById("setLoadingTips");
  let tipsEnabled=true;
  try{tipsEnabled=localStorage.getItem("de_loading_tips")!=="0"}catch(e){}
  function setTips(on){
    tipsEnabled=!!on;
    root.classList.toggle("deGtaLoadingTipsOff",!tipsEnabled);
    try{localStorage.setItem("de_loading_tips",tipsEnabled?"1":"0")}catch(e){}
    if(checkbox)checkbox.checked=tipsEnabled;
  }
  setTips(tipsEnabled);
  if(checkbox){
    checkbox.checked=tipsEnabled;
    checkbox.addEventListener("change",()=>setTips(checkbox.checked));
  }
  let shown=3,finished=false;
  function paint(value,label){
    shown=Math.max(shown,Math.min(99,Math.round(value)));
    if(bar)bar.style.width=shown+"%";
    if(pct)pct.textContent=shown+"%";
    if(label&&status)status.textContent=label;
  }
  paint(4,"Ladowanie gry...");
  const started=Date.now();
  const ticker=setInterval(()=>{
    if(finished)return;
    const source=Number(window.GH_BOOT_PROGRESS||0);
    const elapsed=Date.now()-started;
    const gentle=Math.min(82,4+elapsed/550);
    paint(Math.max(shown,source?source:gentle),source>=94?"Finalizowanie modeli 3D...":"Wczytywanie modeli i otoczenia...");
  },150);
  function close(){
    if(finished)return;
    finished=true;
    clearInterval(ticker);
    if(bar)bar.style.width="100%";
    if(pct)pct.textContent="100%";
    if(status)status.textContent="Gotowe — witaj w DachEkspert!";
    root.classList.add("de-load-done");
    setTimeout(()=>root.remove(),700);
  }
  const minTime=new Promise(resolve=>setTimeout(resolve,1300));
  const ready=window.GH_BOOT_READY;
  let gameReady;
  if(ready&&typeof ready.then==="function")gameReady=ready.catch(e=>{console.warn("Preload modeli:",e);});
  else gameReady=new Promise(resolve=>{
    if(document.readyState==="complete")resolve();
    else window.addEventListener("load",resolve,{once:true});
  });
  Promise.race([
    Promise.all([minTime,gameReady]),
    new Promise(resolve=>setTimeout(resolve,30000))
  ]).then(close);
})();