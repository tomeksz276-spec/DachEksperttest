/* DachEkspert – 38: ekwipunek w stylu Assassin's Creed x GTA VI + ładniejsza dłoń z widoku FPP.
   Plik tylko NAKŁADA wygląd: nie zmienia logiki gry. Usuń wpis <script> z index.html, a wszystko wraca do starego stanu. */
(function(){
'use strict';
if(window.__DX_AC_GTA)return;window.__DX_AC_GTA=1;

/* ───────────────────────── 1. WYGLĄD EKWIPUNKU ───────────────────────── */
var PINK='#ff3d81',ORANGE='#ff8a3c',GOLD='#ffd36b',TEAL='#19d3da',PURPLE='#7b2cff';
var CUT10='polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)';
var SLANT='polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)';
var P='html body #inventoryPanel';

var css=[
/* baza panelu */
P+'{border:1px solid rgba(255,255,255,.16)!important;border-radius:0!important;isolation:isolate;'+
 'background:radial-gradient(1200px 520px at 88% -12%,rgba(255,61,129,.30),transparent 62%),'+
 'radial-gradient(900px 620px at -5% 112%,rgba(123,44,255,.34),transparent 62%),'+
 'radial-gradient(700px 420px at 52% 125%,rgba(255,138,60,.20),transparent 70%),'+
 'linear-gradient(180deg,#0c0916,#07060d)!important;color:#f3eefc!important;'+
 'font-family:"Barlow Condensed","Rajdhani","Arial Narrow",Arial,sans-serif!important;letter-spacing:.02em;'+
 'box-shadow:0 0 0 100vmax rgba(3,2,8,.86),0 20px 70px #000c!important}',
/* siatka "Animusa" w tle + narożniki HUD */
P+'::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.9;'+
 'background:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 46px),'+
 'repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 46px),'+
 'linear-gradient(115deg,transparent 58%,rgba(255,61,129,.07) 58.2%,rgba(255,138,60,.05) 72%,transparent 72.2%)}',
P+'::after{content:"";position:absolute;inset:8px;z-index:6;pointer-events:none;opacity:.7;'+
 'background:linear-gradient(#fff,#fff) 0 0/24px 2px no-repeat,linear-gradient(#fff,#fff) 0 0/2px 24px no-repeat,'+
 'linear-gradient(#fff,#fff) 100% 0/24px 2px no-repeat,linear-gradient(#fff,#fff) 100% 0/2px 24px no-repeat,'+
 'linear-gradient(#fff,#fff) 0 100%/24px 2px no-repeat,linear-gradient(#fff,#fff) 0 100%/2px 24px no-repeat,'+
 'linear-gradient(#fff,#fff) 100% 100%/24px 2px no-repeat,linear-gradient(#fff,#fff) 100% 100%/2px 24px no-repeat}',
P+' *{scrollbar-width:thin;scrollbar-color:'+PINK+' rgba(255,255,255,.06)}',
/* nagłówek i zakładki */
P+' .invHeader{height:auto!important;min-height:68px;padding:0 26px!important;gap:6px!important;position:relative!important;'+
 'background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,0))!important;border:0!important}',
P+' .invHeader::after{content:""!important;position:absolute!important;left:0!important;right:0!important;top:auto!important;bottom:0!important;'+
 'height:2px!important;opacity:1!important;background:linear-gradient(90deg,'+PINK+','+ORANGE+' 45%,'+GOLD+' 62%,transparent)!important}',
P+' .invBrand{flex:none!important;white-space:nowrap!important;font:italic 800 21px "Barlow Condensed",sans-serif!important;letter-spacing:.12em!important;text-transform:uppercase;margin-right:18px!important;'+
 'color:#fff!important;background:none!important;-webkit-text-fill-color:#fff;text-shadow:0 0 16px rgba(255,61,129,.8)}',
P+' .invTab{height:48px!important;min-width:0!important;padding:0 8px!important;border:0!important;border-radius:0!important;background:transparent!important;'+
 'color:#b9aecf!important;font:800 16px "Barlow Condensed",sans-serif!important;letter-spacing:.1em!important;text-transform:uppercase;position:relative;transition:color .12s,background .12s}',
P+' .invTab:hover{color:#fff!important;background:rgba(255,255,255,.07)!important}',
P+' .invTab.active{color:#fff!important;clip-path:'+SLANT+';background:linear-gradient(180deg,rgba(255,61,129,.34),rgba(255,138,60,.06))!important;border:0!important}',
P+' .invTab.active::after{content:"";position:absolute;left:10px;right:10px;bottom:0;height:3px;background:linear-gradient(90deg,'+PINK+','+ORANGE+');box-shadow:0 0 14px '+PINK+'}',
P+' .invClose{margin-left:auto!important;padding:12px 26px!important;border:0!important;border-radius:0!important;color:#fff!important;clip-path:'+SLANT+';'+
 'background:linear-gradient(90deg,'+PINK+',#ff6a3c)!important;font:800 15px "Barlow Condensed",sans-serif!important;letter-spacing:.12em!important;text-transform:uppercase;cursor:pointer}',
P+' .invClose:hover{filter:brightness(1.15)}',
/* układ główny */
P+' .invMain{gap:20px!important;padding:20px 28px!important}',
P+' .invCats{background:transparent!important;border:0!important;padding:0!important;gap:8px!important}',
P+' .invCat{min-height:44px;border:0!important;border-left:3px solid transparent!important;border-radius:0!important;background:rgba(255,255,255,.045)!important;'+
 'color:#cbbfe0!important;font:800 15px "Barlow Condensed",sans-serif!important;letter-spacing:.1em!important;text-transform:uppercase;text-align:left;cursor:pointer;'+
 'clip-path:polygon(0 0,100% 0,calc(100% - 10px) 100%,0 100%);transition:background .12s,color .12s}',
P+' .invCat:hover{background:rgba(255,255,255,.1)!important;color:#fff!important}',
P+' .invCat.active{color:#fff!important;border-left-color:'+PINK+'!important;box-shadow:none!important;background:linear-gradient(90deg,rgba(255,61,129,.40),rgba(255,138,60,.05))!important}',
/* siatka przedmiotów */
P+' .invGrid{gap:10px!important;padding:16px!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:0!important;background:rgba(8,6,16,.58)!important;'+
 'clip-path:polygon(18px 0,100% 0,100% calc(100% - 18px),calc(100% - 18px) 100%,0 100%,0 18px)}',
P+' .invTile{position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.15)!important;border-radius:0!important;clip-path:'+CUT10+';color:#fff!important;'+
 'background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.02) 62%),#130e22!important;box-shadow:none!important;outline:0!important;transition:transform .12s,background .12s}',
P+' .invTile>span:first-child{display:block;transform:translateY(-9px);filter:drop-shadow(0 3px 5px #000a)}',
P+' .invTile::before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:rgba(255,255,255,.18)}',
P+' .invTile[data-kind="Zwykły"]::before{background:linear-gradient(90deg,'+TEAL+',rgba(25,211,218,.15))}',
P+' .invTile[data-kind="Specjalny"]::before{background:linear-gradient(90deg,'+GOLD+','+PINK+')}',
P+' .invTile[data-kind="Specjalny"]{background:linear-gradient(160deg,rgba(255,211,107,.16),rgba(255,61,129,.05) 62%),#161026!important}',
P+' .invTile::after{content:attr(title);position:absolute;left:5px;right:5px;bottom:4px;font:700 10px/1.1 "Barlow Condensed",sans-serif;letter-spacing:.06em;'+
 'text-transform:uppercase;color:#d8cdee;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;pointer-events:none}',
P+' .invTile .qty{right:6px!important;top:7px!important;bottom:auto!important;left:auto!important;min-width:20px;height:18px;padding:0 5px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;'+
 'border-radius:9px;background:linear-gradient(90deg,'+PINK+','+ORANGE+');font:800 12px "Barlow Condensed",sans-serif!important;color:#fff;text-shadow:none!important}',
P+' .invTile.empty{opacity:.42;filter:saturate(.25)}',
P+' .invTile:hover{transform:translateY(-2px);border-color:'+TEAL+'!important;background:linear-gradient(160deg,rgba(25,211,218,.2),rgba(255,255,255,.03) 62%),#130e22!important}',
P+' .invTile.selected{opacity:1;filter:none;border-color:#fff!important;'+
 'background:linear-gradient(160deg,rgba(255,61,129,.45),rgba(255,138,60,.12) 70%),#1a1030!important;box-shadow:inset 0 0 0 2px #fff,inset 0 0 26px rgba(255,61,129,.6)!important}',
/* opis przedmiotu */
P+' .invDetail{min-height:96px;padding:14px 20px!important;border:1px solid rgba(255,255,255,.12)!important;border-left:4px solid '+PINK+'!important;border-radius:0!important;'+
 'background:linear-gradient(100deg,rgba(255,61,129,.18),rgba(20,12,36,.88) 48%)!important;color:#e6dcf5!important;font:600 16px/1.35 "Barlow Condensed",sans-serif!important}',
P+' .invDetail b{display:block;margin-bottom:6px!important;font:italic 800 28px "Barlow Condensed",sans-serif!important;letter-spacing:.06em;text-transform:uppercase;color:#fff!important;text-shadow:0 0 18px rgba(255,61,129,.75)}',
P+' .invDetail button{margin-top:10px;padding:9px 26px!important;border:0!important;border-radius:0!important;color:#fff!important;clip-path:'+SLANT+';cursor:pointer;'+
 'background:linear-gradient(90deg,'+PINK+','+ORANGE+')!important;font:800 15px "Barlow Condensed",sans-serif!important;letter-spacing:.12em;text-transform:uppercase}',
P+' .invDetail button:hover{filter:brightness(1.15)}',
/* stan magazynu */
P+' #inventoryStockArea{padding:10px 16px!important;border:1px solid rgba(255,255,255,.1)!important;border-left:4px solid '+TEAL+'!important;border-radius:0!important;'+
 'background:rgba(8,6,16,.62)!important;color:#d7cdea!important;font:600 14px/1.3 "Barlow Condensed",sans-serif!important}',
P+' .stockTitle{color:'+TEAL+'!important;font:italic 800 17px "Barlow Condensed",sans-serif!important;letter-spacing:.12em}',
/* prawa kolumna: wyposażenie */
P+' .invEquipTitle{display:flex;align-items:center;gap:12px;color:#fff!important;font:italic 800 19px "Barlow Condensed",sans-serif!important;letter-spacing:.16em!important;text-transform:uppercase}',
P+' .invEquipTitle::before{content:"";width:10px;height:10px;flex:none;transform:rotate(45deg);background:linear-gradient(135deg,'+PINK+','+ORANGE+')}',
P+' .invEquipTitle::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.4),transparent)}',
P+' .invEquipGrid{gap:10px!important}',
P+' .invSlot{min-height:96px;padding:10px 8px!important;border:1px solid rgba(255,255,255,.13)!important;border-radius:0!important;clip-path:'+CUT10+';'+
 'background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.015)),rgba(14,9,26,.82)!important;color:#d6caec!important;'+
 'font:800 14px "Barlow Condensed",sans-serif!important;letter-spacing:.09em;text-transform:uppercase;transition:transform .12s,border-color .12s}',
P+' .invSlot:hover{transform:translateY(-2px);border-color:'+TEAL+'!important}',
P+' .invSlot .slotIcon{display:block;width:48px;height:48px;line-height:48px;margin:0 auto 6px!important;border-radius:50%;font-size:26px!important;'+
 'background:radial-gradient(circle,rgba(255,255,255,.16),rgba(255,255,255,.02) 70%);border:1px solid rgba(255,255,255,.22)}',
P+' .invSlot small{color:#9d92b4;font-weight:600;font-size:13px;letter-spacing:.02em;text-transform:none}',
P+' .invSlot button{margin-top:5px;padding:5px 18px!important;border:0!important;border-radius:0!important;color:#fff!important;clip-path:'+SLANT+';cursor:pointer;'+
 'background:linear-gradient(90deg,'+PINK+','+ORANGE+')!important;font:800 13px "Barlow Condensed",sans-serif!important;letter-spacing:.1em;text-transform:uppercase}',
P+' .invSlot button:hover{filter:brightness(1.15)}',
/* stopka z klawiszami */
P+' .invFooter{border:0!important;border-top:1px solid rgba(255,255,255,.1)!important;background:linear-gradient(0deg,rgba(255,255,255,.06),transparent)!important;'+
 'color:#bfb3d6!important;font:700 14px "Barlow Condensed",sans-serif!important;letter-spacing:.1em;text-transform:uppercase}',
P+' .invFooter kbd{margin-right:6px;padding:2px 9px!important;border:0!important;border-radius:4px!important;background:#fff!important;color:#0b0813!important;font:800 13px "Barlow Condensed",sans-serif}',
P+' .invFooter b{color:'+ORANGE+'}',
/* pozostałe widoki (mapa, misje, postać, magazyn) – spójna ramka */
P+' .workspaceTop{background:linear-gradient(90deg,rgba(255,61,129,.22),transparent)!important;border-bottom:1px solid rgba(255,255,255,.14)!important;color:#fff!important;font-family:"Barlow Condensed",sans-serif!important;font-size:20px;letter-spacing:.08em;text-transform:uppercase}',
P+' .workspaceTop button{border:0!important;border-radius:0!important;color:#fff!important;clip-path:'+SLANT+';background:linear-gradient(90deg,'+PINK+','+ORANGE+')!important;font:800 14px "Barlow Condensed",sans-serif!important;letter-spacing:.1em;text-transform:uppercase;padding:8px 20px!important}',
/* pasek narzędzi na dole nie nachodzi na menu */
'body:has(#inventoryPanel[style*="display: block"]) #quickInventory{display:none!important}',
'@media (min-width:1000px){'+P+' .invTab{flex:1 1 0!important;white-space:nowrap}}',
'@media (max-width:999px){'+P+' .invHeader{flex-wrap:wrap!important;padding:6px 10px!important;gap:4px!important;justify-content:center}'+
 P+' .invBrand{display:none!important}'+
 P+' .invTab{flex:1 1 28%!important;height:40px!important;padding:0 4px!important;font-size:13px!important;white-space:normal!important;line-height:1}'+
 P+' .invClose{margin-left:0!important;padding:10px 18px!important}'+
 P+' .invMain{padding:10px!important;gap:10px!important}'+P+' .invGrid{padding:8px!important;gap:6px!important}'+P+' .invFooter{flex-wrap:wrap;font-size:12px!important}}'
].join('\n');

function injectCss(){
  if(document.getElementById('dxAcGtaCss'))return;
  var f=document.createElement('link');f.rel='stylesheet';
  f.href='https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,800&display=swap';
  document.head.appendChild(f);
  var s=document.createElement('style');s.id='dxAcGtaCss';s.textContent=css;document.head.appendChild(s);
}

/* Kafelki dostają rodzaj przedmiotu (pasek rzadkości) i znacznik "pusty". */
function decorateTiles(){
  var grid=document.getElementById('invItems');if(!grid)return;
  var items=[];
  try{
    var st=JSON.parse(localStorage.getItem('dach_character_inventory_v1')||'{}');
    var nm=(document.getElementById('invName')||{}).textContent;
    var c=st[nm]||st.Marcel||{};items=c.items||[];
  }catch(e){}
  var kind={};items.forEach(function(it){kind[it.id]=it.kind});
  grid.querySelectorAll('.invTile').forEach(function(t){
    var k=kind[t.dataset.select];if(k)t.dataset.kind=k;
    var q=t.querySelector('.qty');t.classList.toggle('empty',!!q&&q.textContent.trim()==='0');
  });
}
function watchInventory(){
  var grid=document.getElementById('invItems');
  if(!grid||typeof MutationObserver==='undefined')return;
  new MutationObserver(decorateTiles).observe(grid,{childList:true});
  decorateTiles();
}

/* ───────────────────────── 2. RĘKAWICA ROBOCZA (widok FPP) ───────────────────────── */
function buildHand(){
  if(typeof THREE==='undefined'||typeof fist==='undefined')return false;
  if(fist.userData&&fist.userData.dxHand)return true;

  var keep=(typeof heldToolGroup!=='undefined')?heldToolGroup:null;
  fist.children.slice().forEach(function(c){
    if(c===keep)return;
    fist.remove(c);
    c.traverse(function(o){if(o.geometry)o.geometry.dispose()});
  });

  /* gra po ciosie nadpisuje materiał wszystkich siatek w "fist" kolorem skóry – ten zamek to blokuje */
  function lock(m){var mat=m.material;Object.defineProperty(m,'material',{get:function(){return mat},set:function(){},configurable:true})}
  function M(c,r,mt){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:mt||0})}
  var fabric=M(0x3a3f48,.96), fabricDark=M(0x2a2e35,.96), rubber=M(0x14161a,.85,.05),
      accent=M(0xf2a31b,.8), orange=M(0xd4621a,.7,.05), sleeveMat=M(0x2a313c,.9);
  sleeveMat.side=THREE.DoubleSide;

  function add(geo,mat,x,y,z){var m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.frustumCulled=false;fist.add(m);lock(m);return m}
  function sph(mat,x,y,z,sx,sy,sz,seg){var m=add(new THREE.SphereGeometry(1,seg||22,16),mat,x,y,z);m.scale.set(sx,sy,sz);return m}

  /* człon palca: walec wzdłuż -Z + kulista końcówka; opcjonalnie kolorowa końcówka i szew na stawie */
  function seg(len,r1,r2,tipMat,seam){
    var g=new THREE.Group();
    var shaft=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,len,16),fabric);
    shaft.rotation.x=-Math.PI/2;shaft.position.z=-len/2;g.add(shaft);lock(shaft);
    var tip=new THREE.Mesh(new THREE.SphereGeometry(r2,16,12),tipMat||fabric);tip.position.z=-len;g.add(tip);lock(tip);
    if(seam){var ring=new THREE.Mesh(new THREE.TorusGeometry(r1*1.03,r1*.16,6,16),fabricDark);ring.position.z=-.002;g.add(ring);lock(ring)}
    return g;
  }
  function finger(x,z,len,r,curls,yaw){
    var root=new THREE.Group();root.position.set(x,.016,z);root.rotation.y=yaw||0;
    var j=new THREE.Mesh(new THREE.SphereGeometry(r*1.02,16,12),fabric);root.add(j);lock(j);
    var parent=root,lens=[len,len*.74,len*.6],rad=[r,r*.95,r*.9];
    for(var i=0;i<3;i++){
      var piv=new THREE.Group();piv.rotation.x=curls[i];if(i>0)piv.position.z=-lens[i-1];
      piv.add(seg(lens[i],rad[i],rad[i]*.95,i===2?accent:null,i>0));
      parent.add(piv);parent=piv;
    }
    fist.add(root);return root;
  }

  /* dłoń i grzbiet rękawicy */
  sph(fabric,0,.002,-.1,.104,.046,.112,28);                 /* wnętrze dłoni */
  sph(fabric,0,.02,-.1,.096,.032,.104,24);                  /* grzbiet */
  sph(fabric,.012,-.004,-.03,.078,.04,.062,20);             /* nasada */
  sph(fabricDark,.072,-.004,-.11,.03,.028,.084,16);         /* krawędź dłoni */
  /* gumowe wypustki nad kostkami + żółta wstawka na grzbiecie */
  [-.066,-.022,.022,.064].forEach(function(x,i){sph(rubber,x,.04,-.165+(i===3?.008:0),.024,.012,.028,14)});
  sph(accent,0,.049,-.088,.05,.008,.024,16);

  var kz=-.186;
  finger(-.066,kz,.062,.0235,[-.34,-.82,-.62],-.025);
  finger(-.022,kz-.004,.068,.0245,[-.30,-.78,-.60],-.008);
  finger( .022,kz-.002,.064,.0235,[-.36,-.82,-.64], .010);
  finger( .064,kz+.006,.052,.0215,[-.46,-.90,-.66], .032);

  /* kciuk */
  var tr=new THREE.Group();tr.position.set(-.088,-.006,-.108);tr.rotation.set(-.12,-.62,0);
  var t1=new THREE.Group();t1.rotation.x=-.10;t1.add(seg(.052,.03,.027,null,false));
  var t2=new THREE.Group();t2.position.z=-.052;t2.rotation.x=-.30;t2.add(seg(.046,.026,.024,accent,true));
  t1.add(t2);tr.add(t1);fist.add(tr);
  sph(fabric,-.07,-.012,-.092,.04,.034,.056,16);

  /* mankiet rękawicy: ściągacz + pomarańczowy pasek na rzep */
  var cuff=add(new THREE.CylinderGeometry(.064,.060,.11,22),fabricDark,0,0,.044);cuff.rotation.x=Math.PI/2;cuff.scale.set(1,1,.82);
  var strap=add(new THREE.CylinderGeometry(.069,.069,.032,22,1,true),orange,0,0,.05);strap.rotation.x=Math.PI/2;strap.scale.set(1,1,.84);strap.material.side=THREE.DoubleSide;
  add(new THREE.BoxGeometry(.04,.008,.026),rubber,0,.062,.05);

  /* rękaw bluzy roboczej z pomarańczowym mankietem */
  add(new THREE.TorusGeometry(.082,.016,10,28),orange,0,0,.118);
  var sleeve=add(new THREE.CylinderGeometry(.122,.084,.52,24,1,true),sleeveMat,0,0,.38);sleeve.rotation.x=Math.PI/2;

  /* narzędzia z paska: ta sama ochrona – po ciosie nie zmieniają koloru */
  if(keep)keep.traverse(function(o){if(o.isMesh)lock(o)});

  fist.userData=fist.userData||{};fist.userData.dxHand=true;
  return true;
}

/* Widoczność dłoni w FPP: pusta ręka jest schowana (na starcie, po wyborze pustego slotu / X),
   rękawica pojawia się dopiero gdy trzymasz narzędzie z paska ALBO uderzasz (F).
   Zmień na true, jeśli chcesz mieć rękawicę widoczną także z pustą ręką. */
var SHOW_HAND_WHEN_EMPTY=false;
function handWanted(){
  try{
    if(typeof thirdPerson!=='undefined'&&thirdPerson)return false;
    if(SHOW_HAND_WHEN_EMPTY)return true;
    var holding=(typeof selectedQuickTool!=='undefined'&&!!selectedQuickTool);
    var punching=(typeof punchT!=='undefined'&&punchT>0);
    return holding||punching;
  }catch(e){return false}
}
/* Gra sama ustawia fist.visible w wielu miejscach (start, wybór slotu, koniec ciosu) – przez to ręka mrugała lub
   zostawała widoczna. Podmieniamy więc właściwość "visible" na wyliczaną: każda klatka renderu pyta o aktualną regułę. */
function lockHandVisibility(){
  if(typeof fist==='undefined')return false;
  if(fist.__dxVisLock)return true;
  try{
    Object.defineProperty(fist,'visible',{get:handWanted,set:function(){},configurable:true});
    fist.__dxVisLock=true;
    return true;
  }catch(e){console.warn('[DX dłoń widoczność]',e);return false}
}

/* Rozgrzewka aut: pierwsze pokazanie modelu (np. Forda Marcina) wymuszało kompilację shaderów i wgranie tekstur
   do GPU w jednej klatce = ok. 2 s lagu przy podjeździe. Robimy to wcześniej, po jednym aucie na raz, gdy tylko pojawi się w scenie. */
var DX_TEX_KEYS=['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap','alphaMap','bumpMap','lightMap'];
function warmRig(rig){
  var seen=[];
  rig.traverse(function(o){
    var ms=o.material;if(!ms)return;
    (Array.isArray(ms)?ms:[ms]).forEach(function(m){
      DX_TEX_KEYS.forEach(function(k){var t=m[k];if(t&&t.isTexture&&seen.indexOf(t)<0){seen.push(t);try{R.initTexture(t)}catch(e){}}});
    });
  });
  try{R.compile(scene,cam)}catch(e){}
}
function startCarWarmup(){
  if(typeof scene==='undefined'||typeof R==='undefined'||typeof cam==='undefined')return;
  setInterval(function(){
    if(document.hidden)return;
    try{
      for(var i=0;i<scene.children.length;i++){
        var o=scene.children[i];
        if(o.userData&&o.userData.__rigged&&!o.userData.__dxWarm){o.userData.__dxWarm=1;warmRig(o);return}
      }
    }catch(e){}
  },400);
}

/* Obicie ścianki przy werandzie GEBELS (ścianka z=-9,9, od x=-11,15 do -8,3, wys. 2,8 m) blachą trapezową jak w Blacharni 1,
   w 4 połączonych polach: czarny, grafitowy, kasztanowy, ceglasty. Obite są obie strony ścianki (od południa i od strony werandy);
   z prawej strony (patrząc na ściankę) jest kolor czarny. Żeby odwrócić kolejność, zmień GEB_CLAD_REVERSE na true. */
var GEB_CLAD_REVERSE=false;
var GEB_CLAD_COLORS=[[27,28,30],[66,71,77],[98,44,32],[150,66,48]];/* czarny, grafit, kasztan, cegła */
function ribbedSheetMat(rgb,len,h){
  var PW=.234,cv=document.createElement('canvas');cv.width=108;cv.height=64;
  var g=cv.getContext('2d');
  for(var y=0;y<64;y++){
    var vg=.93+.14*(1-y/63);/* delikatny pionowy gradient jak w oryginale */
    for(var x=0;x<108;x++){
      var u=x/108,m=u<.1?.84:u<.2?1.1:1,k=m*vg;
      g.fillStyle='rgb('+rgb.map(function(v){return Math.max(0,Math.min(255,Math.round(v*k)))}).join(',')+')';
      g.fillRect(x,y,1,1);
    }
  }
  var t=new THREE.CanvasTexture(cv);t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;
  t.repeat.set(len/PW,1);
  return new THREE.MeshBasicMaterial({map:t});
}
function buildGebelsCladding(){
  if(typeof scene==='undefined'||typeof THREE==='undefined'||window.__dxGebCladDone)return;
  window.__dxGebCladDone=1;
  var xA=-11.15,xB=-8.3,H=2.8,N=4,seg=(xB-xA)/N,cols=GEB_CLAD_COLORS.slice();
  if(GEB_CLAD_REVERSE)cols.reverse();
  /* strona południowa (z=-9,75): patrząc od południa prawa strona = wschód (większe x) → czarny od wschodu */
  var faces=[{z:-9.75+.011,east:true},{z:-10.05-.011,east:false}];
  faces.forEach(function(f){
    for(var i=0;i<N;i++){
      var m=new THREE.Mesh(new THREE.BoxGeometry(seg,H,.02),ribbedSheetMat(cols[f.east?N-1-i:i],seg,H));
      m.position.set(xA+seg*i+seg/2,H/2,f.z);
      scene.add(m);
    }
  });
}

/* ───────────────────────── start ───────────────────────── */
function start(){
  try{injectCss();watchInventory()}catch(e){console.warn('[DX ekwipunek]',e)}
  try{buildHand()}catch(e){console.warn('[DX dłoń]',e)}
  lockHandVisibility();
  try{buildGebelsCladding()}catch(e){console.warn('[DX obicie Gebels]',e)}
  try{startCarWarmup()}catch(e){console.warn('[DX rozgrzewka aut]',e)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
