/* DachEkspert — ekran ładowania uruchamiany po personalizacji postaci */
(function(){
  const root=document.getElementById("deGtaLoading");
  if(!root)return;
  /* Start strony i personalizacja nigdy nie pokazuja ekranu ladowania. */
  root.classList.remove("de-load-active","de-load-done");
  root.style.setProperty("display","none","important");
  window.DE_ALLOW_POST_CUSTOM_LOAD=false;
  const bar=root.querySelector(".de-load-fill");
  const pct=root.querySelector(".de-load-percent");
  const status=root.querySelector(".de-load-status");
  const tipText=root.querySelector(".de-load-tip-text");
  const tips=[
    "Sprawdzaj zamówienie klienta przed rozpoczęciem kompletacji.",
    "Ciężkie palety przewoź wózkiem widłowym, a nie ręcznie.",
    "Dokument WZ potwierdza wydanie towaru klientowi.",
    "Dobieraj blachy i profile zgodnie z zamówieniem.",
    "Odkładaj materiały na wyznaczone miejsca, aby nie blokować przejazdów.",
    "Rozmawiaj z pracownikami — mogą przekazać dodatkowe zadania.",
    "Wykonuj misje, aby zdobywać doświadczenie i awansować.",
    "Przed wyjazdem dostawcy upewnij się, że ładunek jest kompletny."
  ];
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
  if(checkbox){checkbox.checked=tipsEnabled;checkbox.addEventListener("change",()=>setTips(checkbox.checked));}
  let running=false;
  window.DE_START_GAME_LOADING=async function(){
    /* Wywołanie jest dozwolone wyłącznie po kliknięciu rozpoczęcia gry po personalizacji. */
    if(window.DE_ALLOW_POST_CUSTOM_LOAD!==true)return false;
    if(running)return false;
    running=true;
    if(tipText)tipText.textContent=tips[Math.floor(Math.random()*tips.length)];
    root.classList.remove("de-load-done");
    root.style.removeProperty("display");
    root.classList.add("de-load-active");
    if(bar)bar.style.width="3%";
    if(pct)pct.textContent="3%";
    if(status)status.textContent="Ładowanie świata gry...";
    const started=Date.now(),minimumMs=12000;
    let completed=0,total=0,shown=3;
    const pending=(window.__DE_PENDING_GLB||[]).length;
    const ghCount=(window.GH_LISTS?((window.GH_LISTS.dostawcy.length?1:0)+(window.GH_LISTS.klient_auto.length?1:0)):0);
    total=pending+ghCount;
    const tick=setInterval(()=>{
      const elapsed=Math.min(1,(Date.now()-started)/minimumMs);
      const timePart=elapsed*68;
      const assetPart=total?Math.min(27,(completed/total)*27):27;
      const value=Math.min(96,Math.max(shown,3+timePart+assetPart));
      shown=value;
      if(bar)bar.style.width=value+"%";
      if(pct)pct.textContent=Math.floor(value)+"%";
      if(status){
        if(completed<total&&pending>0)status.textContent="Wczytywanie samochodów na parkingu...";
        else if(completed<total)status.textContent="Wczytywanie pojazdów klientów i dostawców...";
        else if(Date.now()-started<minimumMs)status.textContent="Przygotowywanie świata gry...";
        else status.textContent="Finalizowanie świata gry...";
      }
    },100);
    const progress=()=>{completed++;};
    const tasks=[];
    if(window.GH_BOOT_READY)tasks.push(Promise.resolve(window.GH_BOOT_READY).catch(()=>false));
    tasks.push(Promise.resolve().then(()=>window.__DE_LOAD_WORLD_MODELS?window.__DE_LOAD_WORLD_MODELS(progress):null));
    tasks.push(Promise.resolve().then(()=>window.GH_PRELOAD_WORLD_MODELS?window.GH_PRELOAD_WORLD_MODELS(progress):null));
    const loadPromise=Promise.all(tasks).catch(e=>{console.warn("Błąd wczytywania świata:",e);});
    const waitPromise=new Promise(resolve=>setTimeout(resolve,minimumMs));
    await Promise.all([loadPromise,waitPromise]);
    clearInterval(tick);
    if(bar)bar.style.width="100%";
    if(pct)pct.textContent="100%";
    if(status)status.textContent="Gotowe — witaj w DachEkspert!";
    await new Promise(resolve=>setTimeout(resolve,350));
    root.classList.add("de-load-done");
    await new Promise(resolve=>setTimeout(resolve,700));
    root.classList.remove("de-load-active");
    root.style.setProperty("display","none","important");
    window.DE_ALLOW_POST_CUSTOM_LOAD=false;
    running=false;
    return true;
  };
})();