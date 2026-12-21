/* ===== GITHUB MODEL LOADER ===== */
(function(){
  const REPO="tomeksz276-spec/DachEksperttest";
  const BRANCH="main";
  const BASE="https://raw.githubusercontent.com/"+REPO+"/"+BRANCH+"/";
  const API="https://api.github.com/repos/"+REPO+"/contents/";
  async function fetchModelBuffer(path){
    const urls=[BASE+path,"https://cdn.jsdelivr.net/gh/"+REPO+"@main/"+path];
    let last;
    for(const url of urls){try{const r=await fetch(url+"?v=20261221b");if(!r.ok)throw new Error("HTTP "+r.status+" "+url);return await r.arrayBuffer()}catch(e){last=e;}}
    throw last||new Error("Nie udalo sie pobrac "+path);
  }
  window.GH_LISTS={klient_auto:[],dostawcy:[],klienci:[],pracownicy:[],sztaplarka:[]};
  window.GH_LOADED={klient_auto:{},dostawcy:{},klienci:{},pracownicy:{},sztaplarka:{}};
  window.GH_READY=false;
  async function fetchList(folder){try{const r=await fetch(API+folder+"?ref="+BRANCH,{headers:{"Accept":"application/vnd.github.v3+json"}});if(!r.ok)return[];const data=await r.json();return data.filter(f=>f.name.toLowerCase().endsWith(".glb")).map(f=>f.name);}catch(e){console.warn("GH list error",folder,e);return[];}}
  window.ghLoadGLB=async function(folder,name){if(window.GH_LOADED[folder]&&window.GH_LOADED[folder][name])return window.GH_LOADED[folder][name];try{const buf=await fetchModelBuffer(folder+"/"+encodeURIComponent(name));return new Promise((res,rej)=>{new THREE.GLTFLoader().parse(buf,"",g=>{const b=new THREE.Box3().setFromObject(g.scene);const entry={scene:g.scene,len:b.max.z-b.min.z,height:b.max.y-b.min.y,cx:(b.max.x+b.min.x)/2,cz:(b.max.z+b.min.z)/2,miny:b.min.y,animations:g.animations||[]};window.GH_LOADED[folder][name]=entry;console.log("GLB ["+folder+"/"+name+"] animacje ("+g.animations.length+"):",g.animations.map(function(a){return a.name}));res(entry);},rej);});}catch(e){console.warn("GH load error",folder,name,e);return null;}};
  window.ghLoadGLBRaw=async function(folder,name){try{const buf=await fetchModelBuffer(folder+"/"+encodeURIComponent(name));return await new Promise((res,rej)=>{new THREE.GLTFLoader().parse(buf,"",g=>res(g),rej);});}catch(e){console.warn("GH raw load error",folder,name,e);return null;}};
  window.ghRandom=function(folder){const list=window.GH_LISTS[folder];if(!list||!list.length)return null;return list[Math.floor(Math.random()*list.length)];};
window.__NPC_MIXERS=new Map();
window.__ANIM=window.__ANIM||[];
window.__ANIM.push(function(dt){var now=performance.now();window.__NPC_MIXERS.forEach(function(mx,id){
  /* LAGI: mikser usuniętego z gry modelu (klient, kierowca) żył dalej i animował niewidoczną postać w nieskończoność – teraz jest zwalniany */
  var r=null,o=null,alive=false;try{r=mx.getRoot();o=r;while(o){if(o===scene){alive=true;break}o=o.parent}}catch(e){alive=true}
  if(!alive){if(!mx.__gone)mx.__gone=now;else if(now-mx.__gone>3000){window.__NPC_MIXERS.delete(id);try{mx.stopAllAction();mx.uncacheRoot(r)}catch(e){}return}}else mx.__gone=0;
  var far=false;try{if(r&&r.matrixWorld){var me=r.matrixWorld.elements,ddx=me[12]-cam.position.x,ddz=me[14]-cam.position.z;far=ddx*ddx+ddz*ddz>1600}}catch(e2){}
  mx.__f=(mx.__f||0)+1;if(far&&(mx.__f&3)){mx.__acc=(mx.__acc||0)+dt;return}
  mx.update(dt+(mx.__acc||0));mx.__acc=0})});
window.npcSetupMixer=function(group,animations,sceneNode){
  if(!animations||!animations.length){console.warn("npcSetupMixer: brak animacji dla",group.uuid);return;}
  var root=sceneNode||group;var mx=new THREE.AnimationMixer(root);
  var clips={idle:null,walk:null,run:null,jump:null,punch:null,pickup:null};
  animations.forEach(function(clip,i){
    var n=clip.name.toLowerCase();
    if(n.includes("walk"))clips.walk=clip;
    else if(n.includes("run")||n.includes("sprint"))clips.run=clip;
    else if(n.includes("idle")||n.includes("stand")||n.includes("tpose"))clips.idle=clip;
    else if(n.includes("jump")||n.includes("leap")||n.includes("skok"))clips.jump=clip;
    else if(n.includes("punch")||n.includes("hit")||n.includes("attack")||n.includes("bic"))clips.punch=clip;
    else if(n.includes("pick")||n.includes("grab")||n.includes("use")||n.includes("podnie"))clips.pickup=clip;
    if(!clips.idle&&i===0)clips.idle=clip;
    if(!clips.walk&&i===1)clips.walk=clip;
  });
  if(!clips.walk&&clips.run)clips.walk=clips.run;
  if(!clips.idle&&animations.length)clips.idle=animations[0];
  group.userData.mixer=mx;group.userData.mixerRoot=root;
  group.userData.clips=clips;
  group.userData.animState=null;
  window.__NPC_MIXERS.set(group.uuid,mx);
  window.__dbg&&console.log("Mixer setup dla",group.uuid,"klipy:",Object.keys(clips).filter(function(k){return clips[k]}).join(", "));
};
window.npcPlayAnim=function(group,name,onFinish){
  if(!group||!group.userData||!group.userData.mixer||!group.userData.clips)return;
  if(group.userData.animState===name&&!onFinish)return;
  var oneShot=name==="jump"||name==="punch"||name==="pickup";
  if(oneShot&&group.userData.animState===name)return;
  group.userData.animState=name;
  var clip=group.userData.clips[name];
  if(!clip){
    if(name==="run")clip=group.userData.clips.walk;
    if(!clip)clip=group.userData.clips.walk||group.userData.clips.idle;
    if(!clip)return;
  }
  group.userData.mixer.stopAllAction();
  var action=group.userData.mixer.clipAction(clip);
  if(oneShot){
    action.setLoop(THREE.LoopOnce,1);
    action.clampWhenFinished=true;
    action.reset().play();
    if(onFinish){
      group.userData.mixer.addEventListener("finished",function cb(){
        group.userData.mixer.removeEventListener("finished",cb);
        group.userData.animState=null;
        if(onFinish)onFinish();
      });
    }
  } else {
    action.setLoop(THREE.LoopRepeat,Infinity);
    action.reset().play();
  }
};
window.npcRemoveMixer=function(group){if(group&&group.uuid)window.__NPC_MIXERS.delete(group.uuid);};
  window.ghLoadRandom=function(folder){const name=window.ghRandom(folder);if(!name)return Promise.resolve(null);return window.ghLoadGLB(folder,name);};
  window.__GH_DELIVERY_GRP=null;
  window.GH_BOOT_PROGRESS=5;
  /* Listy modeli pobierane na starcie; kazdy model jest pobierany na zadanie gry, bez ekranu ladowania. */
  window.GH_BOOT_READY=Promise.all([fetchList("klient_auto"),fetchList("dostawcy"),fetchList("klienci"),fetchList("pracownicy")]).then(([ka,d,kl,pr])=>{
    window.GH_LISTS.klient_auto=ka;window.GH_LISTS.dostawcy=d;window.GH_LISTS.klienci=kl;
    window.GH_READY=true;window.GH_BOOT_PROGRESS=15;
    window.__dbg&&console.log("GH listy modeli:",ka.length,"| dostawcy:",d.length,"| klienci:",kl.length,"| pracownicy:",pr.length);
    return true;
  }).catch(e=>{console.warn("GH startup lists:",e);window.GH_READY=true;return false;});
  window.GH_PRELOAD_WORLD_MODELS=async function(onProgress){
    await window.GH_BOOT_READY;
    const jobs=[];
    if(window.GH_LISTS.dostawcy.length)jobs.push(window.ghLoadRandom("dostawcy"));
    if(window.GH_LISTS.klient_auto.length)jobs.push(window.ghLoadRandom("klient_auto"));
    let done=0;
    await Promise.all(jobs.map(p=>Promise.resolve(p).catch(e=>{console.warn("Model klienta/dostawcy:",e);return null;}).then(v=>{
      done++;if(onProgress)onProgress(done,jobs.length);return v;
    })));
    return {done:done,total:jobs.length};
  };
})();
