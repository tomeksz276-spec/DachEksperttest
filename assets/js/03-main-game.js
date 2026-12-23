window.__errs=[];addEventListener("error",function(e){try{__errs.push(String(e.error&&e.error.stack||e.message||e).slice(0,400))}catch(_){}});
const DACH_PATCH_MAT=(()=>{
 const c=document.createElement('canvas');c.width=256;c.height=128;
 const q=c.getContext('2d');const tex=new THREE.CanvasTexture(c);
 const im=new Image();im.onload=()=>{q.clearRect(0,0,256,128);q.drawImage(im,0,0,256,128);tex.needsUpdate=true;};
 im.src=window.DACHEXPERT_PATCH||'';
 return new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.04,depthWrite:false,side:THREE.DoubleSide});
})();
const $=id=>document.getElementById(id),rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1));
const touch='ontouchstart' in window||navigator.maxTouchPoints>0;
const __set0=(()=>{try{return JSON.parse(localStorage.getItem('dachSet'))||{}}catch(e){return{}}})();
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.1,300),R=new THREE.WebGLRenderer({antialias:__set0.antialias==='off'?false:!touch,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,touch?1.5:2));R.setSize(innerWidth,innerHeight);document.body.prepend(R.domElement);
scene.background=new THREE.Color(0x6fabe8);scene.fog=new THREE.Fog(0xa9cdf0,60,160);
scene.add(cam);const hemi=new THREE.HemisphereLight(0xffffff,0x667788,.95);scene.add(hemi);const dl=new THREE.DirectionalLight(0xffffff,.55);dl.position.set(20,40,15);scene.add(dl);
/* ===== USTAWIENIA GRAFICZNE ===== */
const SETKEY='dachSet';
function getSet(){try{return JSON.parse(localStorage.getItem(SETKEY))||{}}catch(e){return{}}}
function saveSet(){try{localStorage.setItem(SETKEY,JSON.stringify(window.__SET))}catch(e){}}
window.__SET=Object.assign({shadow:0,quality:(touch?1:2),view:0,platform:'auto',shadowQuality:1,fog:1,exposure:100,lighting:0,windowMode:'windowed',resolution:'native',hdMode:0,textureQuality:2,ao:1,reflectionQuality:2,antialias:'on',bloom:1},getSet());
function applyStoredGraphicsOptions(){try{setTextureQuality(window.__SET.textureQuality??2);setAmbientOcclusion(window.__SET.ao!==0);setBloomQuality(window.__SET.bloom??1)}catch(e){console.warn('DX graphics options:',e)}}
function applyHDTextures(root){
 try{
  const maxAniso=R.capabilities.getMaxAnisotropy();
  (root||scene).traverse(o=>{if(!o.isMesh||!o.material)return;
   const mats=Array.isArray(o.material)?o.material:[o.material];
   mats.forEach(m=>{if(!m)return;['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap','alphaMap','bumpMap'].forEach(k=>{const t=m[k];if(t&&t.isTexture){t.anisotropy=window.__SET.hdMode?maxAniso:Math.min(8,maxAniso);t.needsUpdate=true;}})});
  });
 }catch(e){}
}
function applyQuality(){
 const hd=!!window.__SET.hdMode;
 const d=Math.min(devicePixelRatio||1,hd?3:2),qualityScale=window.__SET.quality==0?0.7:window.__SET.quality==1?0.85:1;
 const base=window.__SET.resolution||'native';
 let w=innerWidth,h=innerHeight;
 if(base!=='native'){w=Math.min(innerWidth,Number(base));h=Math.round(w/(innerWidth/Math.max(1,innerHeight)));}
 const pr=(base==='native'?d:Math.min(d,Number(base)/Math.max(1,innerWidth)))*qualityScale;
 R.setPixelRatio(Math.max(.5,Math.min(pr,hd?3:1.5)));
 R.setSize(w,h,false);R.domElement.style.width='100%';R.domElement.style.height='100%';
 if(hd)applyHDTextures(scene);
}
function applyRenderDistance(){cam.far=window.__SET.view?140:300;cam.updateProjectionMatrix();if(scene.fog){scene.fog.far=window.__SET.view?90:160;scene.fog.near=window.__SET.view?40:60}}
function applyShadows(){const on=!!window.__SET.shadow;R.shadowMap.enabled=on;dl.castShadow=on;if(on){const sm=[512,1024,2048][Math.max(0,Math.min(2,window.__SET.shadowQuality|0))];dl.shadow.mapSize.set(sm,sm);dl.shadow.camera.left=-50;dl.shadow.camera.right=50;dl.shadow.camera.top=50;dl.shadow.camera.bottom=-50;dl.shadow.camera.far=140;dl.shadow.bias=-0.0004;dl.shadow.camera.updateProjectionMatrix();if(!window.__shadowed){window.__shadowed=1}scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}}
function applyVisualEffects(){scene.fog=window.__SET.fog?new THREE.Fog(0xa9cdf0,window.__SET.view?40:60,window.__SET.view?90:160):null;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=(window.__SET.exposure||100)/100;hemi.intensity=[.95,1.15,1.35][Math.max(0,Math.min(2,window.__SET.lighting|0))];dl.intensity=[.55,.68,.82][Math.max(0,Math.min(2,window.__SET.lighting|0))]}
function applyPlatform(){const mode=window.__SET.platform||'auto';document.body.classList.toggle('mode-phone',mode==='phone'||(mode==='auto'&&touch));document.body.classList.toggle('mode-pc',mode==='pc'||(mode==='auto'&&!touch));if(mode==='phone'){if(window.__SET.quality===2)window.__SET.quality=1;if(window.__SET.shadow)window.__SET.shadow=0;}applyQuality();applyShadows();saveSet();applyLayout();}
/* układ pion/poziom: z ustawienia, a w trybie automatycznym z kształtu ekranu */
function applyLayout(){const b=document.body,ph=b.classList.contains('mode-phone'),o=window.__SET.orient||(innerWidth>innerHeight?'h':'v');b.classList.toggle('lay-v',ph&&o==='v');b.classList.toggle('lay-h',ph&&o==='h')}
addEventListener('resize',applyLayout);
/* obrót ekranu: działa tylko tam, gdzie przeglądarka na to pozwala (pełny ekran) */
async function turnScreen(o){try{if(!o){screen.orientation.unlock();return}if(!document.fullscreenElement)await document.documentElement.requestFullscreen();await screen.orientation.lock(o==='h'?'landscape':'portrait')}catch(e){if(o&&(innerWidth>innerHeight?'h':'v')!==o)toast('Obróć telefon '+(o==='h'?'poziomo':'pionowo')+'.')}}
function applySettings(){applyPlatform();applyQuality();applyRenderDistance();applyShadows();applyVisualEffects()}
window.setShadow=v=>{window.__SET.shadow=v?1:0;applyShadows();saveSet()};
window.setQuality=v=>{window.__SET.quality=+v;applyQuality();applyShadows();saveSet()};
window.setHDMode=v=>{window.__SET.hdMode=v?1:0;applyQuality();saveSet();};
window.setView=v=>{window.__SET.view=+v;applyRenderDistance();applyVisualEffects();saveSet()};
window.setShadowQuality=v=>{window.__SET.shadowQuality=+v;applyShadows();saveSet()};
window.setFog=v=>{window.__SET.fog=v?1:0;applyVisualEffects();saveSet()};
window.setExposure=v=>{window.__SET.exposure=+v;applyVisualEffects();$('exposureLabel').textContent=v+'%';saveSet()};
window.setLighting=v=>{window.__SET.lighting=+v;applyVisualEffects();saveSet()};
window.setTextureQuality=v=>{
 window.__SET.textureQuality=Math.max(0,Math.min(3,+v||0));
 const aniso=[1,2,4,Math.max(4,R.capabilities.getMaxAnisotropy())][window.__SET.textureQuality];
 scene.traverse(o=>{if(!o.isMesh||!o.material)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap','alphaMap','bumpMap'].forEach(k=>{const t=m[k];if(t&&t.isTexture){t.anisotropy=aniso;t.needsUpdate=true}})})});
 saveSet();
};
window.setAmbientOcclusion=v=>{
 window.__SET.ao=v?1:0;
 // Używaj istniejących map AO modeli; nie wymuszaj kosztownego efektu ekranowego, którego ta wersja silnika nie ma.
 scene.traverse(o=>{if(!o.isMesh||!o.material)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.aoMap){m.aoMapIntensity=window.__SET.ao?1:0;m.needsUpdate=true}})});
 saveSet();
};
window.setReflectionQuality=v=>{
 window.__SET.reflectionQuality=Math.max(0,Math.min(3,+v||0));
 const f=[0,.35,.7,1][window.__SET.reflectionQuality];
 if(window.DE_REFLEX&&window.DE_REFLEX.setQuality)window.DE_REFLEX.setQuality(f);
 else scene.traverse(o=>{if(o.isMesh&&o.material&&'envMapIntensity'in o.material){o.material.envMapIntensity=f;o.material.needsUpdate=true}});
 saveSet();
};
window.setAntialiasQuality=v=>{
 window.__SET.antialias=v;saveSet();
 const note=$('dxAANote');if(note)note.textContent='Zmiana wygładzania wymaga ponownego uruchomienia gry.';
 if(confirm('Wygładzanie krawędzi zmieni się po ponownym uruchomieniu gry. Uruchomić ponownie teraz?'))location.reload();
};
window.setBloomQuality=v=>{
 window.__SET.bloom=Math.max(0,Math.min(2,+v||0));
 // Lekka poświata materiałów świecących (lampy); bez ciężkiego pełnoekranowego post-processingu.
 scene.traverse(o=>{if(!o.isMesh||!o.material)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.emissive){m.emissiveIntensity=[0,1.15,1.45][window.__SET.bloom];m.needsUpdate=true}})});
 saveSet();
};

window.setResolution=v=>{window.__SET.resolution=v;applyQuality();saveSet()};
window.setWindowMode=async v=>{
 window.__SET.windowMode=v;saveSet();
 try{
  if(v==='fullscreen'){
   if(!document.fullscreenElement) await document.documentElement.requestFullscreen();
   $('windowModeHelp').textContent='Pełny ekran włączony.';
  }else{
   if(document.fullscreenElement) await document.exitFullscreen();
   $('windowModeHelp').textContent='Gra działa w oknie przeglądarki.';
  }
 }catch(e){
  window.__SET.windowMode=document.fullscreenElement?'fullscreen':'windowed';
  $('setWindowMode').value=window.__SET.windowMode;
  $('windowModeHelp').textContent='Przeglądarka zablokowała zmianę. Użyj ikony pełnego ekranu lub klawisza F11.';
  saveSet();
 }
};
document.addEventListener('fullscreenchange',()=>{
 if($('setWindowMode')) $('setWindowMode').value=document.fullscreenElement?'fullscreen':'windowed';
 if(window.__SET){window.__SET.windowMode=document.fullscreenElement?'fullscreen':'windowed';saveSet();}
 setTimeout(()=>{if(typeof R!=='undefined'){applyQuality();if(typeof cam!=='undefined'){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();}}},80);
});
window.setPlatform=v=>{const o=v==='phone-v'?'v':v==='phone-h'?'h':'';if(o)v='phone';window.__SET.orient=o;if(touch)turnScreen(o);window.__SET.platform=v;if(v==='phone'){window.__SET.quality=Math.min(window.__SET.quality,1);window.__SET.shadow=0;window.__SET.view=1;if(window.setPhoneControls)window.setPhoneControls(true);if(window.setPhoneIcons)window.setPhoneIcons(true);}else if(v==='pc'){window.__SET.quality=Math.max(window.__SET.quality,1);window.__SET.view=0;if(window.setPhoneControls)window.setPhoneControls(false);}else{const isPhone=('ontouchstart' in window)||navigator.maxTouchPoints>0;if(window.setPhoneControls)window.setPhoneControls(isPhone);}applySettings();syncSetUI()};
window.openSetMenu=()=>{$('setMenu').style.display='block';syncSetUI()};
window.closeSetMenu=()=>{$('setMenu').style.display='none'};
function syncSetUI(){$('setShadow').checked=!!window.__SET.shadow;$('setHDMode').checked=!!window.__SET.hdMode;$('setQuality').value=window.__SET.quality;$('setView').value=window.__SET.view;$('setResolution').value=window.__SET.resolution||'native';$('setWindowMode').value=document.fullscreenElement?'fullscreen':(window.__SET.windowMode||'windowed');$('setPlatform').value=window.__SET.platform==='phone'?'phone-'+(window.__SET.orient||(innerWidth>innerHeight?'h':'v')):window.__SET.platform||'auto';$('setShadowQuality').value=window.__SET.shadowQuality??1;$('setFog').checked=!!window.__SET.fog;$('setExposure').value=window.__SET.exposure||100;$('exposureLabel').textContent=(window.__SET.exposure||100)+'%';$('setLighting').value=window.__SET.lighting??0;$('platformHelp').textContent=window.__SET.platform==='phone'?'Układ dotykowy i oszczędniejsze ustawienia grafiki.':window.__SET.platform==='pc'?'Układ komputerowy i pełniejsze ustawienia grafiki.':'Urządzenie wykrywane automatycznie.'}
applySettings();
addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();applyQuality()});
const M=c=>new THREE.MeshLambertMaterial({color:c});
function box(w,h,d,c,x,y,z,p){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);(p||scene).add(m);return m}
function cyl(r,h,c,x,y,z,p,rx,rz){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),M(c));m.position.set(x,y,z);m.rotation.x=rx||0;m.rotation.z=rz||0;(p||scene).add(m);return m}
function label(t,bg,sc,x,y,z,p){const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');let f=40;g.font='bold '+f+'px system-ui';while(g.measureText(t).width>480&&f>14){f--;g.font='bold '+f+'px system-ui'}
g.fillStyle=bg;g.fillRect(0,0,512,96);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(2,2,508,92);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(t,256,50);
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true}));s.scale.set(sc*5.33,sc,1);s.position.set(x,y,z);(p||scene).add(s);return s}
/* ===== SWIAT ===== */
/* Jedna, równa nawierzchnia na całym terenie. Usunięto osobne betonowe płyty/podwyższenia; kolor podłoża to jasny szary beton. */
box(220,.2,220,0x85817c,0,-.2,0); // Beton obniżony o 10 cm: górna powierzchnia na Y=-0.10.
function fence(x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),a=Math.atan2(x1-x0,z1-z0),n=Math.ceil(L/2.5);for(let i=0;i<=n;i++)box(.15,2,.15,0x444a50,x0+(x1-x0)*i/n,1,z0+(z1-z0)*i/n);[.4,1,1.7].forEach(y=>{box(.06,.12,L,0x8a929a,(x0+x1)/2,y,(z0+z1)/2).rotation.y=a})}
fence(-18.9,-21,29,-21);fence(-17.2,-5.8,-17.2,36);fence(-18.9,-21,-18.9,-5.8);fence(-18.9,-5.8,-17.2,-5.8);fence(28.8,-21,28.8,36);/* Usunięto boczną podwyższoną płytę betonową — teren pozostaje na poziomie 0. */fence(-17.2,36,-14.2,36);fence(-7,36,28.8,36);box(.35,2.8,.35,0x2a2f35,-14.2,1.4,36);box(.35,2.8,.35,0x2a2f35,-7,1.4,36);label('Brama - Firma DachEkspert','#35506b',.95,-10.6,3.5,36);box(.15,.9,.15,0x888888,-6.7,.45,36.15);box(.15,.9,.15,0x888888,-4.7,.45,36.15);box(2.4,2.8,.12,0x1f63ad,-5.7,2,36.15);(function(){const c=document.createElement('canvas');c.width=512;c.height=600;const g=c.getContext('2d');g.fillStyle='#1f63ad';g.fillRect(0,0,512,600);g.fillStyle='#d6212a';g.beginPath();g.moveTo(166,128);g.lineTo(256,36);g.lineTo(346,128);g.lineTo(316,128);g.lineTo(256,68);g.lineTo(196,128);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(206,142);g.lineTo(256,92);g.lineTo(306,142);g.lineTo(306,184);g.lineTo(206,184);g.fill();g.fillStyle='#2c4f9a';g.beginPath();g.moveTo(220,176);g.lineTo(256,122);g.lineTo(292,176);g.fill();g.fillStyle='#fff';g.textAlign='center';g.font='bold 64px system-ui';g.fillText('DACHekspert',256,262);g.font='bold 40px system-ui';g.fillText('hurtownia budowlana',256,325);g.font='bold 36px system-ui';g.fillText('obróbki blacharskie',256,375);g.fillStyle='#c8102e';g.beginPath();g.moveTo(80,440);g.lineTo(150,400);g.lineTo(150,425);g.lineTo(430,425);g.lineTo(430,455);g.lineTo(150,455);g.lineTo(150,480);g.fill();g.fillStyle='#fff';g.font='bold 60px system-ui';g.fillText('zapraszamy',256,555);const mt=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)});[[36.22,0],[36.08,Math.PI]].forEach(([z,r])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.8),mt);m.position.set(-5.7,2,z);m.rotation.y=r;scene.add(m)})})();

const officeFrom=scene.children.length;[[-17.8,-6.3],[-10.8,-6.3],[-17.8,7.3],[-10.8,7.3]].forEach(([x,z])=>box(.25,2.8,.25,0xf2f2f2,x,1.4,z));[1,-1].forEach(d=>{box(4.1,.12,14.4,0x3a3f45,-14.3-d*1.95,3.4,.5).rotation.z=d*.298;box(.14,.14,14,0x222222,-14.3-d*3.9,2.72,.5)});/* detale dachu jak na zdjęciu: biała deska czołowa, czarna rynna, rura spustowa, biała podbitka i wiatrownice */
[[-10.375,1],[-18.225,-1]].forEach(([x,d])=>{box(.05,.2,14.4,0xf4f4f2,x,2.72,.5);box(.13,.1,14.3,0x1b1d20,x+d*.07,2.64,.5)});
box(.42,.03,14.4,0xf4f4f2,-10.6,2.77,.5);box(.42,.03,14.4,0xf4f4f2,-18.0,2.77,.5);
[-6.72,7.72].forEach(z=>[1,-1].forEach(d=>{box(4.15,.17,.05,0xf4f4f2,-14.3-d*1.95,3.4,z).rotation.z=d*.298}));
[-6.35,7.35].forEach(z=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-3.5,0),new THREE.Vector2(3.5,0),new THREE.Vector2(0,1.2)])),new THREE.MeshLambertMaterial({color:0xb3b7bb,side:2}));m.position.set(-14.3,2.8,z);scene.add(m)});cyl(.06,2.7,0x222222,-10.38,1.4,-6.1);label('BIURO SPRZEDAŻY – DACHekspert','#1f3b6b',.8,-14.3,5.3,.5);



{const g=new THREE.Group(),k=.82;scene.children.slice(officeFrom).forEach(o=>g.add(o));g.scale.setScalar(k);g.position.set(-10.8*(1-k),0,.5*(1-k));scene.add(g)}
/* ===== BIURO wg szkicu: wejście od placu (wschód), na wprost 2 biurka,
   po lewej 2 biurka przy oknie, po prawej 2 pomieszczenia: kuchnia (bliżej) i łazienka (w głębi) ===== */
const OFFBL=[],BL=[],RM=[];
(function(){
const H=2.3,WC=0xc9b9a3,EXT=0xb3b7bb,BR=0x4a2c1e,IN=0xf2eee6,FR=0xf4f4f2,GL=0x9fd0f0,PW=0xe9e4da;
function mk(ax,c,a0,a1,inner,ops,t,col){t=t||.2;col=col||WC;ops=(ops||[]).slice().sort((p,q)=>p.a-q.a);
 const B=(th,h,ln,cl,al,y)=>ax=='z'?box(th,h,ln,cl,c,y,al):box(ln,h,th,cl,al,y,c);
 const piece=(a,b,y0,y1)=>{if(b-a<.01||y1-y0<.01)return;const l=b-a,m=(a+b)/2,y=(y0+y1)/2;
  B(t,y1-y0,l,col,m,y);if(inner){ax=='z'?box(.02,y1-y0,l,IN,c+inner*(t/2+.008),y,m):box(l,y1-y0,.02,IN,m,y,c+inner*(t/2+.008))}};
 let cur=a0;
 ops.forEach(o=>{piece(cur,o.a,0,H);piece(o.a,o.b,0,o.y0);piece(o.a,o.b,o.y1,H);cur=o.b;
  const m=(o.a+o.b)/2,l=o.b-o.a,hh=o.y1-o.y0,yy=(o.y0+o.y1)/2;
  B(t+.06,.12,l+.3,FR,m,o.y1+.03);B(t+.06,hh,.12,FR,o.a,yy);B(t+.06,hh,.12,FR,o.b,yy);
  if(o.y0>0)B(t+.14,.08,l+.3,FR,m,o.y0-.01);
  if(o.glass){const g=B(.04,hh,l,GL,m,yy);g.material.transparent=true;g.material.opacity=.3;B(t+.04,hh,.05,BR,m,yy);B(t+.02,.07,l,BR,m,o.y1-.05);B(t+.02,.07,l,BR,m,o.y0+.05);B(t+.02,hh,.07,BR,o.a+.06,yy);B(t+.02,hh,.07,BR,o.b-.06,yy)}});
 piece(cur,a1,0,H)}
const Z0=-5.117,Z1=6.117;
/* ściany zewnętrzne */
mk('z',-10.9,Z0,Z1,-1,[{a:.5,b:2.0,y0:0,y1:2.1},{a:3.2,b:5.2,y0:.85,y1:2.0,glass:1}],.2,EXT);
mk('z',-16.44,Z0,Z1,1,[],.2,EXT);
mk('x',-5.017,-16.34,-11.0,1,[{a:-15.2,b:-14.55,y0:1.2,y1:1.95,glass:1},{a:-12.4,b:-11.6,y0:1.05,y1:1.95,glass:1}],.2,EXT);
mk('x',6.017,-16.34,-11.0,-1,[{a:-13.7,b:-11.66,y0:.9,y1:1.95,glass:1}],.2,EXT);
OFFBL.push([-11.05,-10.75,-5.25,.5],[-11.05,-10.75,2.0,6.25],[-16.7,-16.3,-5.25,6.25],[-16.7,-10.75,-5.25,-4.9],[-16.7,-10.75,5.9,6.25]);
/* elewacja z desek: poziome listwy na ścianach zewnętrznych; przerwy tylko w otworach okien i drzwi (dochodzą do opasek) */
{const LC=0x8e9398,run=(y,a0,a1,gp,seg)=>{gp=gp.filter(g=>y+.02>g[2]&&y-.02<g[3]).sort((p,q)=>p[0]-q[0]);let c=a0;[...gp,[a1,a1]].forEach(([g0,g1])=>{if(g0-c>.01)seg((c+g0)/2,g0-c);c=Math.max(c,g1)})};
 for(let y=.3;y<2.25;y+=.18){
  run(y,Z0,Z1,[[.5,2.0,0,2.13],[3.2,5.2,.825,2.03]],(m,l)=>box(.03,.035,l,LC,-10.8,y,m));
  run(y,Z0,Z1,[],(m,l)=>box(.03,.035,l,LC,-16.54,y,m));
  run(y,-16.34,-11.0,[[-15.2,-14.55,1.175,1.98],[-12.4,-11.6,1.025,1.98]],(m,l)=>box(l,.035,.03,LC,m,y,-5.117));
  run(y,-16.34,-11.0,[[-13.7,-11.66,.875,1.98]],(m,l)=>box(l,.035,.03,LC,m,y,6.117))}}
/* podłoga, sufit, lampy, wycieraczki */
box(5.34,.03,10.83,0xd2cdc4,-13.67,.15,.5);
box(5.34,.05,10.83,0xf6f3ec,-13.67,2.275,.5);
[-3.0,.5,4.0].forEach(z=>box(.9,.03,.35,0xfffbe6,-13.67,2.24,z));
box(1.0,.012,1.5,0x7a2030,-11.5,.172,1.25);box(.9,.012,1.5,0x7a2030,-10.35,.14,1.25);
/* przegrody: pionowa (z=-0,963) z drzwiami oraz pozioma między kuchnią a łazienką (x=-14) */
mk('x',-.963,-16.34,-11.0,0,[{a:-15.2,b:-14.3,y0:0,y1:2.05},{a:-12.45,b:-11.55,y0:0,y1:2.05}],.12,PW);
mk('z',-14.0,-4.917,-1.023,0,[],.1,PW);
OFFBL.push([-16.4,-15.2,-1.03,-.9],[-14.3,-12.45,-1.03,-.9],[-11.55,-10.95,-1.03,-.9],[-14.06,-13.94,-4.95,-1.0]);
/* pomocnicze: krzesło i monitor */
function chair(x,z,fx,fz,cc){cc=cc||0x2b3340;box(.5,.06,.5,cc,x,.52,z);fx?box(.06,.5,.46,cc,x-fx*.24,.82,z):box(.46,.5,.06,cc,x,.82,z-fz*.24);cyl(.04,.35,0x666666,x,.33,z);cyl(.25,.04,0x222222,x,.18,z)}
/* krzesło dla klienta (inne niż obrotowe krzesło obsługi): 4 nogi, drewniana rama, kolorowe siedzisko i oparcie */
function vchair(x,z,fx,cc){const bx=x-fx*.23,W=0x9a7448;box(.5,.04,.5,W,x,.505,z);box(.44,.03,.44,cc,x,.54,z);
 [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>cyl(.022,.49,W,x+a*.21,.245,z+b*.21));
 [-1,1].forEach(b=>box(.04,.4,.04,W,bx,.76,z+b*.2));box(.04,.24,.44,cc,bx,.8,z);box(.04,.04,.46,W,bx,.97,z)}
function mon(x,z,fx,fz){cyl(.04,.2,0x222222,x,.9,z);if(fx){box(.04,.38,.62,0x15181c,x,1.13,z);box(.012,.32,.54,0x4a90d9,x+fx*.025,1.13,z)}else{box(.62,.38,.04,0x15181c,x,1.13,z);box(.54,.32,.012,0x4a90d9,x,1.13,z+fz*.025)}}
/* monitor biurkowy na długim biurku na wprost drzwi: ekran zwrócony na ZACHÓD (do obsługi przy ścianie), tył do klientów od strony drzwi */
let _scrTex;function monW(x,z){if(!_scrTex){const c=document.createElement('canvas');c.width=256;c.height=144;const g=c.getContext('2d');g.fillStyle='#0e2a4a';g.fillRect(0,0,256,144);g.fillStyle='#4a90d9';g.fillRect(0,0,256,26);g.fillStyle='#fff';g.font='bold 17px system-ui';g.textAlign='left';g.fillText('ZAMÓWIENIE',10,19);
  g.fillStyle='#cfe0f5';for(let k=0;k<4;k++){g.fillRect(12,40+k*17,k%2?120:150,6);g.fillRect(200,40+k*17,44,6)}
  g.fillStyle='#16406e';g.fillRect(0,112,256,32);g.fillStyle='#6dff9a';g.font='bold 18px system-ui';g.fillText('DO ZAPŁATY',10,134);g.textAlign='right';g.fillText('0,00 zł',246,134);_scrTex=new THREE.CanvasTexture(c)}
 cyl(.09,.015,0x1b1d21,x+.03,.8125,z);box(.03,.13,.08,0x222428,x+.03,.88,z);box(.035,.34,.58,0x34383f,x+.025,1.13,z);box(.012,.37,.62,0x0b0d10,x+.002,1.13,z);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(.54,.31),new THREE.MeshBasicMaterial({map:_scrTex}));m.position.set(x-.006,1.13,z);m.rotation.y=-Math.PI/2;scene.add(m)}
/* 2 biurka na wprost (zachodnia ściana, z przerwą od ściany jak na szkicu) */
/* jedno długie łączone biurko (zachodnia ściana) + 2 krzesła dla klientów przed nim */
(function(){const xc=-15.255;
 box(.85,.05,3.8,0xc9a36a,xc,.78,1.25);[-.63,1.25,3.13].forEach(z=>box(.78,.61,.04,0x8a6a48,xc,.47,z));
 [1.95,.55].forEach(zc=>{monW(xc+.28,zc);box(.16,.02,.42,0x2a2d33,xc-.12,.82,zc);box(.06,.025,.09,0x2a2d33,xc-.12,.82,zc+.35);box(.22,.45,.45,0x24272c,xc+.3,.39,zc+.45);
  chair(-16.0,zc,1,0);vchair(-14.35,zc,-1,zc>1?0x3f6f9e:0x8a3a4a)})})();
OFFBL.push([-15.72,-14.8,-.7,3.2]);
/* mały stołek z terminalem płatniczym – na środku, od strony drzwi (między krzesłami klientów) */
(function(){const xs=-14.5,zs=1.25;
 cyl(.19,.05,0x8a6a48,xs,.505,zs);[0,1,2].forEach(k=>{const a=k*Math.PI*2/3+.5;cyl(.016,.5,0x5c4630,xs+Math.cos(a)*.12,.25,zs+Math.sin(a)*.12)});cyl(.13,.012,0x5c4630,xs,.2,zs);
 box(.06,.07,.14,0x1b1d21,xs-.03,.565,zs);
 const g=new THREE.Group();g.position.set(xs,.6,zs);g.rotation.z=-.5;scene.add(g);const q=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,g);
 q(.16,.04,.22,0x23272d,0,0,0);
 const cv=document.createElement('canvas');cv.width=260;cv.height=120;const t=cv.getContext('2d');t.fillStyle='#0f2a1c';t.fillRect(0,0,260,120);t.fillStyle='#6dff9a';t.textAlign='center';t.font='bold 22px monospace';t.fillText('DO ZAPŁATY',130,34);t.font='bold 34px monospace';t.fillText('0,00 zł',130,76);t.font='16px monospace';t.fillStyle='#b8f5cc';t.fillText('przyłóż lub włóż kartę',130,104);
 const sg=new THREE.Group();sg.position.set(-.035,.0215,0);sg.rotation.y=Math.PI/2;g.add(sg);const pl=new THREE.Mesh(new THREE.PlaneGeometry(.13,.06),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)}));pl.rotation.x=-Math.PI/2;sg.add(pl);
 [.012,.036].forEach(kx=>[-.045,0,.045].forEach(kz=>q(.02,.006,.03,0xd9dce0,kx,.023,kz)));[[-.045,0xd33b3b],[0,0xe8c040],[.045,0x35b35a]].forEach(([kz,c])=>q(.02,.006,.03,c,.06,.023,kz));
 q(.012,.014,.14,0x050505,.082,.004,0);q(.006,.006,.006,0x35ff7a,-.075,.022,.07);
 OFFBL.push([xs-.2,xs+.2,zs-.2,zs+.2])})();
/* telewizor z reklamami Budmat – na środku ściany na wprost wejścia */
(function(){const W=1024,H=576,cv=document.createElement('canvas');cv.width=W/2;cv.height=H/2;const g=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv);g.scale(.5,.5);tex.generateMipmaps=false;tex.minFilter=THREE.LinearFilter;
 const SL=[['Dachy modułowe','Lekkie, szybkie w montażu','#1f3b6b','dach'],['Blachodachówki','i blachy trapezowe na każdy dach','#8c1d18','blacha'],['Flamingo','System rynnowy','#263238','rynna'],['Zapytaj w biurze','Wycena i doradztwo · DACHekspert','#b3121f','dach']];
 const DUR=5;let t=0,shown=0;
 function draw(){const i=Math.floor(t/DUR)%SL.length,[h,sub,col,ic]=SL[i],k=1;
  const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,col);gr.addColorStop(1,'#101318');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.fillStyle='#fff';g.fillRect(0,0,W,120);g.textBaseline='middle';g.textAlign='left';g.fillStyle='#d3262f';g.beginPath();g.moveTo(40,78);g.lineTo(90,30);g.lineTo(140,78);g.lineTo(118,78);g.lineTo(90,52);g.lineTo(62,78);g.fill();
  g.fillStyle='#1f3b6b';g.font='bold 76px system-ui';g.fillText('Budmat.',162,62);
  g.save();g.translate((1-k)*-420,0);g.fillStyle='#fff';g.font='bold 76px system-ui';g.fillText(h,50,235);g.font='34px system-ui';g.fillStyle='#e8edf2';g.fillText(sub,52,305);g.restore();
  g.save();g.translate((1-k)*500,0);
  if(ic=='rynna'){g.strokeStyle='#cfd5da';g.lineWidth=34;g.beginPath();g.moveTo(420,400);g.lineTo(900,400);g.lineTo(900,540);g.stroke();g.fillStyle='#7ec8ff';for(let n=0;n<6;n++)g.fillRect(470+n*70,370+((n*23)%24),6,14)}
  else{g.fillStyle='#d9dde0';g.beginPath();g.moveTo(430,510);g.lineTo(700,350);g.lineTo(970,510);g.fill();g.strokeStyle=col;g.lineWidth=ic=='blacha'?12:6;for(let x=470;x<940;x+=ic=='blacha'?44:70){g.beginPath();g.moveTo(x,510);g.lineTo(x+(700-x)*.35,510-160*.35*1.0);g.stroke()}}
  g.restore();
  g.fillStyle='#fff';g.font='bold 30px system-ui';g.fillText('budmat.com',50,510);
  tex.needsUpdate=true}
 draw();(window.__ANIM=window.__ANIM||[]).push(dt=>{t+=dt;const i=Math.floor(t/DUR)%SL.length;if(i!==shown&&Math.hypot(P.x+16.3,P.z-1.25)<12){shown=i;draw()}});
 /* model telewizora z pliku GLB (wbudowany); ekran z reklamami leży tuż przed matrycą modelu */
 const TV=new THREE.Group(),S_=1.6/1.1;TV.position.set(-16.26,1.66,1.25);TV.rotation.y=Math.PI/2;TV.scale.setScalar(S_);scene.add(TV);(window.__DYN=window.__DYN||[]).push(TV);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.63),new THREE.MeshBasicMaterial({map:tex}));m.position.set(0,.011,.0228);TV.add(m);
 const fb=box(1.13,.66,.04,0x0b0d10,0,.006,-.005,TV);
 try{const bin=atob("Z2xURgIAAABQQAAA7A8AAEpTT057ImFjY2Vzc29ycyI6W3siYnVmZmVyVmlldyI6MiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjMxMCwibWF4IjpbMC41NTk5MjQ2NjIxMTMxODk3LDAuMzM2MDc3Nzc5NTMxNDc4OSwwLjAyMjY5NTkyNjk0OTM4MTgzXSwibWluIjpbLTAuNTYwMDc1MzQyNjU1MTgxOSwtMC4zMjUwOTM5ODQ2MDM4ODE4NCwtMC4wNDA3MzEwNzk4NzY0MjI4OF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyLCJieXRlT2Zmc2V0IjozNzIwLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MzEwLCJtYXgiOlsxLjAsMS4wLDEuMF0sIm1pbiI6Wy0xLjAsLTEuMCwtMS4wXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjozMTAsIm1heCI6WzAuMDA1MDAwMDA5MjAxNDY3MDM3LDAuMzIwMDAxMDM1OTI4NzI2Ml0sIm1pbiI6Wy0wLjU1NTAwMDMwNTE3NTc4MTMsLTAuMDEwNTg1ODcwNTkzNzg2MjRdLCJ0eXBlIjoiVkVDMiJ9LHsiYnVmZmVyVmlldyI6MCwiY29tcG9uZW50VHlwZSI6NTEyNSwiY291bnQiOjUzNCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MiwiYnl0ZU9mZnNldCI6NzQ0MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQsIm1heCI6WzAuMDE3ODMzODMyNjUxMzc2NzI0LC0wLjMyMDk0Mzc3Mjc5MjgxNjE2LDAuMDIyNDY5ODgwMDU5MzYxNDU4XSwibWluIjpbLTAuMDE3OTg0NDIzNzg2NDAxNzUsLTAuMzI0MDcyNDIwNTk3MDc2NCwwLjAyMjQ2OTg4MDA1OTM2MTQ1OF0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyLCJieXRlT2Zmc2V0Ijo3NDg4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NCwibWF4IjpbMC4wLDAuMCwtMS4wXSwibWluIjpbMC4wLDAuMCwtMS4wXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEsImJ5dGVPZmZzZXQiOjI0ODAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0LCJtYXgiOlstMC4yNjYwNDUyNzIzNTAzMTEzLC0wLjAwODUxMDc2MjgyNTYwODI1M10sIm1pbiI6Wy0wLjI4Mzk1NDM4MTk0Mjc0OSwtMC4wMTAwNzUwODg1OTAzODM1M10sInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjowLCJieXRlT2Zmc2V0IjoyMTM2LCJjb21wb25lbnRUeXBlIjo1MTI1LCJjb3VudCI6NiwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MiwiYnl0ZU9mZnNldCI6NzUzNiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQsIm1heCI6WzAuNTQ5OTI0NDkyODM1OTk4NSwwLjMyNjA3Nzc1OTI2NTg5OTY2LDAuMDIxNjk1OTI4NjQ4MTE0MjA0XSwibWluIjpbLTAuNTUwMDc1NDcxNDAxMjE0NiwtMC4zMDM5MjIyMDYxNjM0MDYzNywwLjAyMTY5NTg2OTA0MzQ2OTQzXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjIsImJ5dGVPZmZzZXQiOjc1ODQsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0LCJtYXgiOlswLjAsLTkuNDYxMDU0ODcyODcyNDFlLTA4LDEuMF0sIm1pbiI6WzAuMCwtOS40NjEwNTQ4NzI4NzI0MWUtMDgsMS4wXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEsImJ5dGVPZmZzZXQiOjI1MTIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0LCJtYXgiOlswLjU0OTk5OTk1MjMxNjI4NDIsMC4zMTUwMDAwMjc0MTgxMzY2XSwibWluIjpbMC4wLDAuMF0sInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjowLCJieXRlT2Zmc2V0IjoyMTYwLCJjb21wb25lbnRUeXBlIjo1MTI1LCJjb3VudCI6NiwidHlwZSI6IlNDQUxBUiJ9XSwiYXNzZXQiOnsiZXh0cmFzIjp7ImF1dGhvciI6IkNOIEVudGVydGFpbm1lbnQgKGh0dHBzOi8vc2tldGNoZmFiLmNvbS9jbi1lbnRlcnRhaW5tZW50KSIsImxpY2Vuc2UiOiJDQy1CWS00LjAgKGh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL2xpY2Vuc2VzL2J5LzQuMC8pIiwic291cmNlIjoiaHR0cHM6Ly9za2V0Y2hmYWIuY29tLzNkLW1vZGVscy90di0xYjdlZmYyMGE4NmI0Y2M2OTJiYzQyMjJhYzFhYzI1MiIsInRpdGxlIjoiVFYifSwiZ2VuZXJhdG9yIjoiU2tldGNoZmFiLTEzLjg1LjAiLCJ2ZXJzaW9uIjoiMi4wIn0sImJ1ZmZlclZpZXdzIjpbeyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjIxODQsIm5hbWUiOiJmbG9hdEJ1ZmZlclZpZXdzIiwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjI1NDQsImJ5dGVPZmZzZXQiOjIxODQsImJ5dGVTdHJpZGUiOjgsIm5hbWUiOiJmbG9hdEJ1ZmZlclZpZXdzIiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjc2MzIsImJ5dGVPZmZzZXQiOjQ3MjgsImJ5dGVTdHJpZGUiOjEyLCJuYW1lIjoiZmxvYXRCdWZmZXJWaWV3cyIsInRhcmdldCI6MzQ5NjJ9XSwiYnVmZmVycyI6W3siYnl0ZUxlbmd0aCI6MTIzNjB9XSwibWF0ZXJpYWxzIjpbeyJkb3VibGVTaWRlZCI6dHJ1ZSwibmFtZSI6IkJsYWNrIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC4wMDEwMzE0MywwLjAwMTAzMTQzLDAuMDAxMDMxNDMsMS4wXSwibWV0YWxsaWNGYWN0b3IiOjAuMH19LHsiZG91YmxlU2lkZWQiOnRydWUsImVtaXNzaXZlRmFjdG9yIjpbMS4wLDAuMCwwLjBdLCJuYW1lIjoiUmVkTGlnaHQiLCJwYnJNZXRhbGxpY1JvdWdobmVzcyI6eyJiYXNlQ29sb3JGYWN0b3IiOlswLjAsMC4wLDAuMCwxLjBdLCJtZXRhbGxpY0ZhY3RvciI6MC4wfX0seyJkb3VibGVTaWRlZCI6dHJ1ZSwibmFtZSI6IlNjcmVlbjEiLCJwYnJNZXRhbGxpY1JvdWdobmVzcyI6eyJiYXNlQ29sb3JGYWN0b3IiOlswLjAsMC4wLDAuMCwxLjBdLCJtZXRhbGxpY0ZhY3RvciI6MC4wLCJyb3VnaG5lc3NGYWN0b3IiOjAuMjIxMzMwOTYwMjQ2NzM2MDR9fV0sIm1lc2hlcyI6W3sibmFtZSI6IlRWIDQ5Wm9sbF9CbGFja18wIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJOT1JNQUwiOjEsIlBPU0lUSU9OIjowLCJURVhDT09SRF8wIjoyfSwiaW5kaWNlcyI6MywibWF0ZXJpYWwiOjAsIm1vZGUiOjR9XX0seyJuYW1lIjoiVFYgNDlab2xsX1JlZExpZ2h0XzAiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7Ik5PUk1BTCI6NSwiUE9TSVRJT04iOjQsIlRFWENPT1JEXzAiOjZ9LCJpbmRpY2VzIjo3LCJtYXRlcmlhbCI6MSwibW9kZSI6NH1dfSx7Im5hbWUiOiJUViA0OVpvbGxfU2NyZWVuMV8wIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJOT1JNQUwiOjksIlBPU0lUSU9OIjo4LCJURVhDT09SRF8wIjoxMH0sImluZGljZXMiOjExLCJtYXRlcmlhbCI6MiwibW9kZSI6NH1dfV0sIm5vZGVzIjpbeyJjaGlsZHJlbiI6WzFdLCJtYXRyaXgiOlsxLjAsMC4wLDAuMCwwLjAsMC4wLDIuMjIwNDQ2MDQ5MjUwMzEzZS0xNiwtMS4wLDAuMCwwLjAsMS4wLDIuMjIwNDQ2MDQ5MjUwMzEzZS0xNiwwLjAsMC4wLDAuMCwwLjAsMS4wXSwibmFtZSI6IlNrZXRjaGZhYl9tb2RlbCJ9LHsiY2hpbGRyZW4iOlsyXSwibWF0cml4IjpbMC4wMDk5OTk5OTk3NzY0ODI1ODIsMC4wLDAuMCwwLjAsMC4wLDAuMCwwLjAwOTk5OTk5OTc3NjQ4MjU4MiwwLjAsMC4wLC0wLjAwOTk5OTk5OTc3NjQ4MjU4MiwwLjAsMC4wLDAuMCwwLjAsMC4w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GWEPv7Gbm76w7Lk8GWEPv6vzpj6h7Lk8vdEMv6vzpj6h7Lk8vdEMv7Gbm76w7Lk8GWEPv6vzpj6h7Lk8GWEPv2MSrD6h7Lk8vdEMv2MSrD6h7Lk8vdEMv6vzpj6h7Lk83ccMP2MSrD6h7Lk83ccMP6vzpj6h7Lk83ccMP7Gbm74GoD88OVcPP7Gbm74GoD88OVcPP2ESrD5GoD883ccMP2ESrD5GoD88OVcPP7Gbm74GoD883ccMP7Gbm74GoD883ccMP9jMo74HoD88OVcPP9jMo74HoD88vdEMv9jMo74HoD88vdEMv7Gbm74GoD88GWEPv7Gbm74GoD88GWEPv9jMo74HoD88GWEPv7Gbm74GoD88vdEMv7Gbm74GoD88vdEMv6vzpj7pnz88GWEPv6vzpj7pnz88GWEPv6vzpj7pnz88vdEMv6vzpj7pnz88vdEMv2MSrD7onz88GWEPv2MSrD7onz88vdEMv2MSrD7onz88vdEMv6vzpj7pnz883ccMP6vzpj7pnz883ccMP2MSrD7onz88pHaaPNjMo75a3ow83ccMP9jMo75a3ow83ccMP9jMo74HoD88pHaaPNjMo74HoD88vdEMv2MSrD5K3ow8GWEPv2MSrD5K3ow8GWEPv2MSrD7onz88vdEMv2MSrD7onz883ccMP7Gbm75Z3ow8vdEMv7Gbm75Z3ow8vdEMv7Gbm74GoD883ccMP7Gbm74GoD88OVcPP7Gbm75Z3ow8OVcPP2ESrD553ow8OVcPP2ESrD5GoD88OVcPP7Gbm74GoD88GWEPv2MSrD5K3ow8GWEPv6vzpj5K3ow8GWEPv6vzpj7pnz88GWEPv2MSrD7onz88GWEPv7Gbm75Z3ow8GWEPv9jMo75a3ow8GWEPv9jMo74HoD88GWEPv7Gbm74GoD88OVcPP2ESrD553ow83ccMP2ESrD553ow83ccMP2ESrD5GoD88OVcPP2ESrD5GoD88GWEPv9jMo75a3ow8vdEMv9jMo75a3ow8vdEMv9jMo74HoD88GWEPv9jMo74HoD88OVcPP9jMo75a3ow8OVcPP9jMo74HoD883ccMP6vzpj5L3ow83ccMP2MSrD5K3ow83ccMP2MSrD7onz883ccMP6vzpj7pnz88OVcPP9jMo75a3ow8OVcPP7Gbm75Z3ow8OVcPP7Gbm74GoD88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AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAANR5PrMAAIC/AAAAANR5PrMAAIC/AAAAANR5PrMAAIC/AAAAANR5PrMAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAQAyLMAAIA/AAAAAAQAyLMAAIA/AAAAAAQAyLMAAIA/AAAAAAQAyLMAAIA/AAAAAAIAejMAAIA/AAAAAAIAejMAAIA/AAAAAAIAejMAAIA/AAAAAAIAejMAAIA/AAAAAAIAejMAAIA/AAAAAAIAejMAAIA/AAAAAAIAejMAAIA/AAAAAAIAejMAAIA/AAAAAIwgODMAAIA/AAAAAIwgODMAAIA/AAAAAIwgODMAAIA/AAAAAIwgODMAAIA/AAAAAAsAyDMAAIA/AAAAAAsAyDMAAIA/AAAAAAsAyDMAAIA/AAAAAAsAyDMAAIA/AAAAABsAyDMAAIA/AAAAABsAyDMAAIA/AAAAABsAyDMAAIA/AAAAABsAyDMAAIA/AAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAACAv1eWwTIAAAAAAACAv1eWwTIAAAAAAACAv1eWwTIAAAAAAACAv1eWwTIAAAAAAACAP/WIiLUAAAAAAACAP/WIiLUAAAAAAACAP/WIiLUAAAAAAACAP/WIiLUAAAAAAACAPyGrKrUAAAAAAACAPyGrKrUAAAAAAACAPyGrKrUAAAAAAACAPyGrKrUAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAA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"),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  new THREE.GLTFLoader().parse(u.buffer,'',gltf=>{const parts=[];gltf.scene.traverse(o=>{if(o.isMesh)parts.push(o)});
   parts.forEach(o=>{const n=o.material.name;if(n=='Screen1')return;TV.add(new THREE.Mesh(o.geometry,n=='RedLight'?new THREE.MeshBasicMaterial({color:0xff2020,side:2}):new THREE.MeshLambertMaterial({color:0x111215,side:2})))});
   TV.remove(fb)},e=>console.error('model TV',e))}catch(e){console.error('model TV',e)}})();
/* szafka biurowa w rogu pod monitoringiem (zachodnia ściana) */
(function(){const x=-16.09,z=5.49,W=0xc9a36a,D=0x8a6a48,CH=0xd8d8d8;
 box(.46,1.07,.82,D,x,.7,z);box(.5,.04,.86,W,x+.01,1.255,z);
 [-.204,.204].forEach(d=>{box(.02,.99,.396,W,x+.24,.71,z+d)});
 [-.05,.05].forEach(d=>box(.025,.16,.02,CH,x+.262,.82,z+d));
 OFFBL.push([-16.34,-15.82,5.05,5.92])})();
/* monitor z podglądem kamer (monitoring) – zachodnia ściana, lewy koniec biura patrząc od drzwi */
(function(){const MZ=4.6,cv=document.createElement('canvas');cv.width=768;cv.height=432;const g=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv);
 const cams=['CAM 1  BRAMA','CAM 2  PLAC','CAM 3  MAGAZYN','CAM 4  BLACHARNIA'];
 function draw(){const W=cv.width,H=cv.height,cw=W/2,ch=H/2,rec=Math.floor(Date.now()/700)%2===0;
  g.fillStyle='#030503';g.fillRect(0,0,W,H);
  cams.forEach((nm,i)=>{const x=(i%2)*cw,y=Math.floor(i/2)*ch;g.save();g.beginPath();g.rect(x+3,y+3,cw-6,ch-6);g.clip();
   const gr=g.createLinearGradient(0,y,0,y+ch);gr.addColorStop(0,'#2e3e32');gr.addColorStop(1,'#141d17');g.fillStyle=gr;g.fillRect(x,y,cw,ch);
   g.fillStyle='#3d4d40';
   if(i===0){g.fillRect(x,y+ch*.62,cw,ch*.38);g.fillStyle='#5a6b5d';g.fillRect(x+cw*.2,y+ch*.3,7,ch*.5);g.fillRect(x+cw*.8,y+ch*.3,7,ch*.5);g.fillRect(x+cw*.2,y+ch*.34,cw*.6,6)}
   else if(i===1){g.fillRect(x,y+ch*.6,cw,ch*.4);[.12,.4,.68].forEach((p,k)=>{g.fillStyle=k%2?'#6c7d6f':'#56685a';g.fillRect(x+cw*p,y+ch*.38,cw*.2,ch*.3)})}
   else if(i===2){[0,1,2].forEach(k=>{const yy=y+ch*(.38+k*.2);g.fillStyle='#5a6b5d';g.fillRect(x+cw*.08,yy,cw*.84,5);g.fillStyle='#4a5b4d';for(let j=0;j<5;j++)g.fillRect(x+cw*(.12+j*.17),yy-ch*.12,cw*.11,ch*.12)})}
   else{g.fillRect(x,y+ch*.66,cw,ch*.34);g.fillStyle='#5f7062';g.fillRect(x+cw*.15,y+ch*.4,cw*.45,ch*.26);g.fillStyle='#4a5b4d';g.fillRect(x+cw*.65,y+ch*.35,cw*.18,ch*.31)}
   for(let n=0;n<90;n++){g.fillStyle='rgba(200,255,210,'+(Math.random()*.13)+')';g.fillRect(x+Math.random()*cw,y+Math.random()*ch,2+Math.random()*12,1)}
   for(let yy=y;yy<y+ch;yy+=4){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x,yy,cw,1)}
   g.restore();g.textBaseline='top';g.font='bold 16px monospace';g.fillStyle='#d6ffd9';g.fillText(nm,x+10,y+9);
   if(rec){g.fillStyle='#ff3030';g.beginPath();g.arc(x+cw-52,y+17,5,0,6.3);g.fill()}g.font='bold 13px monospace';g.fillStyle='#ffb0b0';g.fillText('REC',x+cw-42,y+10)});
  let ts='--:--';try{ts=fmtH(S.gh)+' · Dzień '+S.day}catch(e){}
  g.font='bold 15px monospace';g.textAlign='right';g.fillStyle='#d6ffd9';g.fillText(ts,W-10,H-22);g.textAlign='left';tex.needsUpdate=true}
 draw();setInterval(draw,1000);
 box(.06,.18,.16,0x222222,-16.31,1.66,MZ);box(.05,.7,1.22,0x15181c,-16.27,1.66,MZ);box(.012,.02,.02,0x30ff60,-16.243,1.33,MZ+.5);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(1.12,.63),new THREE.MeshBasicMaterial({map:tex}));m.position.set(-16.24,1.66,MZ);m.rotation.y=Math.PI/2;scene.add(m)})();
/* 2 biurka po lewej przy oknie (obrócone o 180°: monitory od strony sali tyłem, obsługa siedzi od strony okna) + po 1 krześle sprzedawcy przy każdym */
[[-13.49,1.4],[-11.85,1.15]].forEach(([xc,w])=>{const zc=4.27;
 box(w,.05,1.1,0xc9a36a,xc,.78,zc);[-1,1].forEach(d=>box(.04,.61,1.0,0x8a6a48,xc+d*(w/2-.03),.47,zc));
 mon(xc,zc-.3,0,1);box(.42,.02,.16,0x2a2d33,xc,.82,zc+.25);box(.09,.025,.06,0x2a2d33,xc-.35,.82,zc+.25);box(.22,.45,.45,0x24272c,xc-w/2+.2,.39,zc-.35)});
[-13.49,-11.85].forEach(cx=>chair(cx,5.42,0,-1)); /* po krześle sprzedawcy przy każdym biurku (od strony okna, twarzą do sali) */
OFFBL.push([-14.25,-12.74,3.65,4.9],[-12.47,-11.2,3.65,4.9]);
/* kuchnia (prawa strona od wejścia, bliżej): x -14..-11, z -4,9..-1 */
box(3.0,.012,3.9,0xd8d2c0,-12.5,.171,-2.94);
/* szafki kuchenne po prawej stronie (ściana wschodnia) */
box(.6,.86,3.4,0xe9e3d6,-11.3,.595,-3.2);box(.64,.04,3.44,0x5d5f66,-11.3,1.045,-3.2);
box(.38,.03,.55,0xb9bec2,-11.3,1.07,-2.6);cyl(.02,.25,0x9aa0a4,-11.12,1.2,-2.6);box(.14,.02,.02,0x9aa0a4,-11.2,1.32,-2.6);
box(.36,.3,.5,0x25282c,-11.3,1.22,-4.1);cyl(.09,.22,0xd9dde0,-11.3,1.17,-3.4);box(.3,.35,.25,0x3a2a22,-11.3,1.23,-1.9);
[-4.4,-3.6,-2.8,-2.0].forEach(z=>box(.01,.7,.01,0x999999,-11.6,.6,z));
box(.35,.7,3.0,0xe9e3d6,-11.18,1.85,-3.3);
/* po lewej: szafa i krzesło */
box(.6,2.0,2.6,0x9c7a50,-13.65,1.165,-2.4);[-1.97,-2.83].forEach(z=>box(.01,1.9,.01,0x5a4630,-13.34,1.165,z));[-1.89,-2.05,-2.75,-2.91].forEach(z=>box(.02,.12,.03,0xd8d8d8,-13.33,1.1,z));
/* jedno krzesło na końcu szafy od strony okna, w jednej linii z szafą */
chair(-13.65,-4.05,1,0,0x6b4a3f);
OFFBL.push([-11.7,-10.95,-4.95,-1.5],[-14.0,-13.3,-3.75,-1.05]);
/* łazienka (w głębi, prawa strona): x -16,34..-14, z -4,9..-1 */
box(2.34,.012,3.95,0xbcd4e0,-15.17,.171,-2.94);
box(.2,.4,.4,0xffffff,-16.2,.62,-3.6);box(.5,.34,.38,0xffffff,-15.95,.34,-3.6);box(.45,.04,.34,0xe4e8ea,-15.93,.54,-3.6);
box(.4,.12,.5,0xffffff,-16.1,.85,-2.3);cyl(.08,.7,0xf1f1f1,-16.12,.5,-2.3);cyl(.015,.14,0x9aa0a4,-16.28,.98,-2.3);box(.03,.7,.6,0xbfdcec,-16.32,1.55,-2.3);
box(.9,.05,.9,0xffffff,-14.55,.19,-4.45);cyl(.015,.5,0x9aa0a4,-14.9,1.7,-4.88);cyl(.1,.03,0x9aa0a4,-14.9,1.97,-4.8);
OFFBL.push([-16.4,-15.65,-3.95,-3.25],[-16.4,-15.7,-2.65,-1.95]);
/* drzwi otwarte do biura głównego */
[[-14.3,-.963,'#1f3b6b','WC',-14.75],[-11.55,-.963,'#2a6a9a','KUCHNIA',-12.0]].forEach(([hx,hz,bg,t,lx])=>{const lf=new THREE.Group();lf.position.set(hx,0,hz);lf.rotation.y=1.4;scene.add(lf);box(.9,2.0,.05,0x8a5a32,-.45,1.17,0,lf);box(.05,.05,.1,0xd8d8d8,-.8,1.1,.05,lf);label(t,bg,.2,lx,2.2,hz+.1)});
/* brązowe drzwi wejściowe (otwierają się na zewnątrz, gdy gracz podejdzie) + metalowe schodki jak na zdjęciu */
{const piv=new THREE.Group();(window.__DYN=window.__DYN||[]).push(piv);piv.position.set(-10.88,0,.58);scene.add(piv);
 box(.05,1.93,1.34,0x5a3322,0,1.135,.67,piv);box(.03,.55,.03,0xd8d8d8,.045,1.05,1.24,piv);box(.012,.95,.09,0x9fd0f0,.03,1.35,1.0,piv);
 const D={name:'Drzwi biura',x:-10.9,z:1.25,bl:[-11.05,-10.75,.58,1.92],open:false};(window.__DOORS=window.__DOORS||[]).push(D);BL.push(D.bl);let ang=0,doorSaved=null;(window.__ANIM=window.__ANIM||[]).push(dt=>{const tg=D.open?1.6:0;ang+=(tg-ang)*Math.min(1,dt*7);if(Math.abs(tg-ang)<.002)ang=tg;piv.rotation.y=ang});window.__officeDoorHint=P=>Math.hypot(P.x-D.x,P.z-D.z)<2.5?(D.open?'Biuro · [E] Zamknij drzwi':'Biuro · [E] Otwórz drzwi'):'';window.__officeDoor=P=>{if(Math.hypot(P.x-D.x,P.z-D.z)>2.5)return false;if(D.open){if(Math.abs(P.x-D.x)<.8&&Math.abs(P.z-D.z)<.9){toast('Odsuń się od przejścia, aby zamknąć drzwi.');return true}if(doorSaved)D.bl.splice(0,4,...doorSaved);D.open=false;toast('Drzwi biura zamknięte.')}else{doorSaved=D.bl.slice();D.bl.fill(0);D.open=true;toast('Drzwi biura otwarte.')}return true};label('Drzwi (E)','#444',.12,-10.9,1.135,.48);
 box(.5,.12,1.7,0xa4aaae,-10.55,.185,1.25);box(.34,.07,1.5,0xa4aaae,-10.13,.16,1.25);
 [-.7,-.35,0,.35,.7].forEach(dz=>box(.46,.005,.03,0x6d7377,-10.55,.248,1.25+dz))}
/* baner Budmat / DACHekspert w oknie ściany bocznej */
(function(){const c=document.createElement('canvas');c.width=256;c.height=320;const g=c.getContext('2d');
 g.fillStyle='#f4f4f2';g.fillRect(0,0,256,150);
 g.fillStyle='#c4122e';g.font='bold 40px system-ui';g.textAlign='left';g.fillText('Budmat.',12,60);
 g.fillStyle='#33383d';g.font='bold 15px system-ui';g.fillText('Dachy modułowe',14,82);
 g.fillStyle='#1f3b6b';g.beginPath();g.moveTo(150,70);g.lineTo(190,30);g.lineTo(230,70);g.lineTo(215,70);g.lineTo(190,48);g.lineTo(165,70);g.closePath();g.fill();
 g.fillStyle='#c4122e';g.beginPath();g.moveTo(170,78);g.lineTo(190,60);g.lineTo(210,78);g.closePath();g.fill();
 g.fillStyle='#1f3b6b';g.font='bold 20px system-ui';g.textAlign='center';g.fillText('DACHekspert',190,112);
 const gr=g.createLinearGradient(0,150,0,320);gr.addColorStop(0,'#2a2a2e');gr.addColorStop(1,'#7a1a1a');g.fillStyle=gr;g.fillRect(0,150,256,170);
 g.fillStyle='#e8e8e8';g.font='bold 22px system-ui';g.textAlign='left';['PŁYTY','BLACHY','DACHÓWKI'].forEach((t,i)=>g.fillText(t,16,200+i*30));
 g.strokeStyle='rgba(255,255,255,.25)';for(let i=0;i<8;i++){g.beginPath();g.moveTo(150,170+i*18);g.lineTo(256,150+i*18);g.stroke()}
 const m=new THREE.Mesh(new THREE.PlaneGeometry(.85,1.06),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(-12.15,1.42,6.14);scene.add(m)})();
/* duża wystawka Budmat / Flamingo / Proaqua na froncie (od drzwi do narożnika), jak na zdjęciu */
(function(){const W=2048,Hh=748,c=document.createElement('canvas');c.width=W;c.height=Hh;const g=c.getContext('2d');
 const xA=W*.27,xB=W*.66,hh=Math.round(Hh*.17),by=Hh-38;
 g.fillStyle='#f6f6f4';g.fillRect(0,0,W,Hh);
 /* nagłówek z logami */
 const house=(x,y,sz,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(x,y+sz*.55);g.lineTo(x+sz*.5,y);g.lineTo(x+sz,y+sz*.55);g.lineTo(x+sz*.78,y+sz*.55);g.lineTo(x+sz*.5,y+sz*.24);g.lineTo(x+sz*.22,y+sz*.55);g.closePath();g.fill()};
 g.textBaseline='middle';g.textAlign='left';
 house(W*.05,hh*.28,50,'#2b3b57');g.fillStyle='#3a3f4a';g.font='bold 54px system-ui';g.fillText('Flamingo',W*.05+62,hh*.52);
 house(W*.41,hh*.2,66,'#d3262f');g.fillStyle='#2b3b57';g.font='bold 80px system-ui';g.fillText('Budmat.',W*.41+80,hh*.52);
 house(W*.80,hh*.24,56,'#d3262f');g.fillStyle='#d3262f';g.font='bold 56px system-ui';g.fillText('Proaqua',W*.80+68,hh*.52);
 /* sekcja A: stalowy system rynnowy (granatowa) */
 g.fillStyle='#1e2b5b';g.fillRect(0,hh,xA,by-hh);
 g.save();g.translate(W*.035,(hh+by)/2);g.rotate(-Math.PI/2);g.fillStyle='#fff';g.font='bold 26px system-ui';g.textAlign='center';g.fillText('SYSTEM RYNNOWY STALOWY',0,0);g.restore();
 [0.22,0.37,0.5].forEach((f,i)=>{const y=hh+(by-hh)*f;g.fillStyle='#b9bec3';g.fillRect(W*.08,y,xA-W*.09-i*40,20);g.fillStyle='#7d838a';g.fillRect(W*.08,y+20,xA-W*.09-i*40,6)});
 g.fillStyle='#8a8f94';g.fillRect(W*.2,hh+(by-hh)*.3,22,(by-hh)*.5);g.fillStyle='#6b3b2a';g.fillRect(W*.15,hh+(by-hh)*.55,22,(by-hh)*.3);
 g.fillStyle='#fff';g.font='bold 62px system-ui';g.textAlign='left';g.fillText('30',W*.07,hh+(by-hh)*.62);g.font='bold 22px system-ui';g.fillText('LAT',W*.07,hh+(by-hh)*.72);g.fillText('GWARANCJI',W*.07,hh+(by-hh)*.78);
 g.fillStyle='#fff';g.beginPath();g.roundRect?g.roundRect(W*.12,by-120,W*.1,64,14):g.rect(W*.12,by-120,W*.1,64);g.fill();g.fillStyle='#1e2b5b';g.font='bold 40px system-ui';g.textAlign='center';g.fillText('Stal',W*.17,by-88);
 /* sekcja B: białe tło z rynnami i rurami spustowymi */
 const bar=(x0,x1,y,col)=>{g.fillStyle=col;g.fillRect(x0,y,x1-x0,22);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x0,y+22,x1-x0,5)};
 bar(W*.275,W*.60,hh+(by-hh)*.12,'#25272b');bar(W*.45,W*.655,hh+(by-hh)*.12+26,'#25272b');bar(W*.42,W*.655,hh+(by-hh)*.42,'#25272b');bar(W*.50,W*.655,hh+(by-hh)*.55,'#2d2f33');bar(W*.55,W*.655,hh+(by-hh)*.66,'#2d2f33');
 const pipe=(x,y0,y1,col)=>{g.fillStyle=col;g.fillRect(x,y0,32,y1-y0);g.fillRect(x-18,y0,50,22);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x+5,y0+10,6,y1-y0-14)};
 pipe(W*.33,hh+(by-hh)*.18,by-40,'#6b3b2a');pipe(W*.375,hh+(by-hh)*.3,by-40,'#8a8f94');pipe(W*.42,hh+(by-hh)*.2,by-40,'#25272b');pipe(W*.495,hh+(by-hh)*.3,by-40,'#25272b');pipe(W*.55,hh+(by-hh)*.4,by-40,'#34363a');pipe(W*.6,hh+(by-hh)*.5,by-40,'#34363a');
 /* sekcja C: czerwony system PVC */
 g.fillStyle='#d3262f';g.fillRect(xB,hh,W-xB,by-hh);
 g.fillStyle='#fff';g.textAlign='center';g.font='bold 34px system-ui';g.fillText('SYSTEM',W*.835,hh+(by-hh)*.26);g.fillText('RYNNOWY',W*.835,hh+(by-hh)*.26+38);g.fillText('PVC',W*.835,hh+(by-hh)*.26+76);
 g.font='bold 24px system-ui';['125/90','100/90','75/63'].forEach((t,i)=>g.fillText(t,W*.735,hh+(by-hh)*(.2+i*.17)));
 g.fillStyle='#d4b44a';g.beginPath();g.arc(W*.9,hh+(by-hh)*.42,40,0,7);g.fill();g.fillStyle='#7a5a10';g.font='bold 14px system-ui';g.fillText('ZŁOTY MEDAL',W*.9,hh+(by-hh)*.42);
 g.fillStyle='#fff';g.font='bold 100px system-ui';g.fillText('10',W*.82,hh+(by-hh)*.6);g.fillRect(W*.78,hh+(by-hh)*.69,W*.08,3);g.font='bold 28px system-ui';g.fillText('LAT',W*.82,hh+(by-hh)*.74);g.fillText('GWARANCJI',W*.82,hh+(by-hh)*.74+32);
 [[W*.705,.3,'#6b3b2a'],[W*.74,.45,'#4a2c1e'],[W*.775,.58,'#6b3b2a']].forEach(([x,f,col])=>pipe(x,hh+(by-hh)*f,by-110,col));
 g.fillStyle='#fff';g.beginPath();g.roundRect?g.roundRect(W*.77,by-110,W*.12,70,16):g.rect(W*.77,by-110,W*.12,70);g.fill();g.fillStyle='#d3262f';g.font='bold 44px system-ui';g.fillText('PVC',W*.83,by-75);
 /* żółty pas u dołu i cienka ramka */
 g.fillStyle='#f1c40f';g.fillRect(0,by,W,Hh-by);g.strokeStyle='#d8d8d4';g.lineWidth=6;g.strokeRect(3,3,W-6,Hh-6);
 const tex=new THREE.CanvasTexture(c);try{tex.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}
 const m=new THREE.Mesh(new THREE.PlaneGeometry(5.34,1.95),new THREE.MeshBasicMaterial({map:tex}));m.rotation.y=Math.PI/2;m.position.set(-10.76,1.225,-2.31);scene.add(m)})();
/* ściana z próbkami pokryć dachowych + szyld „REWOLUCJA NA DACHU” – obok wiaty GEBELS (od północy), a przed nią palety dachówek Röben */
(function(){const cx=-8.6,cz=-18,Wd=4.9,Ht=2.6,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 /* próbki */
 {const W=1568,H=832,c=mk(W,H),g=c.getContext('2d');
  const seg=[[0,.18],[.18,.32],[.32,.78],[.78,1]];
  g.fillStyle='#3d4a5a';g.fillRect(seg[0][0]*W,0,(seg[0][1]-seg[0][0])*W,H);
  g.strokeStyle='#27323f';g.lineWidth=3;for(let y=0;y<H;y+=46){for(let x=0;x<.18*W;x+=36){g.beginPath();g.arc(x+(y/46%2?18:0),y,18,0,Math.PI);g.stroke()}}
  g.fillStyle='#6e3a34';g.fillRect(.18*W,0,.14*W,H);
  g.strokeStyle='#8a4d44';g.lineWidth=4;for(let y=0;y<H;y+=52){g.beginPath();g.moveTo(.18*W,y);g.lineTo(.32*W,y);g.stroke()}
  g.strokeStyle='#4f2823';g.lineWidth=3;for(let y=0;y<H;y+=52)for(let x=.18*W+(y/52%2?30:0);x<.32*W;x+=60){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+52);g.stroke()}
  g.fillStyle='#26292d';g.fillRect(.32*W,0,.46*W,H);
  g.strokeStyle='#3d4249';g.lineWidth=3;for(let y=0;y<H;y+=44){g.beginPath();g.moveTo(.32*W,y);g.lineTo(.78*W,y);g.stroke();for(let x=.32*W+(y/44%2?36:0);x<.78*W;x+=72){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+44);g.stroke()}}
  g.fillStyle='#3b4046';g.fillRect(.78*W,0,.22*W,H);
  g.strokeStyle='#555b62';g.lineWidth=4;for(let x=.78*W+30;x<W;x+=62){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}
  g.fillStyle='#f4f4f2';[.04,.2,.4,.62,.84].forEach(f=>{g.fillRect(f*W,H-64,70,34)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(Wd,Ht),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(cx,Ht/2,cz+.16);scene.add(m)}
 box(Wd+.1,Ht,.3,0x2b2f34,cx,Ht/2,cz);
 /* szyld */
 {const W=1600,H=270,c=mk(W,H),g=c.getContext('2d');
  g.fillStyle='#f6f6f4';g.fillRect(0,0,W,H);g.strokeStyle='#cfcfcb';g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);
  const house=(x,y,sz,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(x,y+sz*.55);g.lineTo(x+sz*.5,y);g.lineTo(x+sz,y+sz*.55);g.lineTo(x+sz*.78,y+sz*.55);g.lineTo(x+sz*.5,y+sz*.24);g.lineTo(x+sz*.22,y+sz*.55);g.closePath();g.fill()};
  const bud=x=>{house(x+60,40,64,'#d3262f');g.fillStyle='#2b3b57';g.font='bold 62px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('Budmat.',x+95,170)};
  const rev=x=>{g.fillStyle='#2b3b57';g.textAlign='center';g.textBaseline='middle';g.font='bold 40px system-ui';g.fillText('REWOLUCJA',x,105);g.fillText('NA DACHU',x,155);g.fillRect(x-150,70,300,4);g.fillRect(x-150,190,300,4)};
  bud(W*.01);rev(W*.30);
  g.fillStyle='#e8412c';g.beginPath();g.moveTo(W*.44,150);g.lineTo(W*.5,40);g.lineTo(W*.56,150);g.closePath();g.fill();g.fillStyle='#f6f6f4';g.beginPath();g.moveTo(W*.465,140);g.lineTo(W*.5,78);g.lineTo(W*.535,140);g.closePath();g.fill();g.fillStyle='#2b6cb0';g.beginPath();g.moveTo(W*.48,135);g.lineTo(W*.5,100);g.lineTo(W*.52,135);g.closePath();g.fill();
  g.fillStyle='#1f3b6b';g.font='bold 46px system-ui';g.textAlign='center';g.fillText('DACHekspert',W*.5,205);
  rev(W*.70);bud(W*.88-60);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(5.3,.9),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(cx,Ht+.5,cz+.16);scene.add(m);
  box(5.3,.9,.3,0xf4f4f2,cx,Ht+.5,cz)}
 OFFBL.push([cx-Wd/2-.35,cx+Wd/2+.35,cz-.5,cz+.5]);
 /* palety dachówek Röben przed ścianą – usunięte na prośbę (pusta lista = brak palet i ich kolizji) */
 const lab=(()=>{const c=mk(256,96),g=c.getContext('2d');g.fillStyle='#f4f4f2';g.fillRect(0,0,256,96);g.fillStyle='#d3262f';g.fillRect(14,24,22,22);g.fillStyle='#1b1d20';g.font='bold 54px system-ui';g.textAlign='left';g.textBaseline='middle';g.fillText('Röben',44,50);return new THREE.CanvasTexture(c)})();
 [].forEach((x,k)=>{const z=-14.1;box(1.2,.14,.8,0xc99a62,x,.22,z);
  for(let i=0;i<4;i++)box(1.1,.2,.74,i%2?0x4f565d:(k==1?0x3a3f45:0xb4562f),x,.39+i*.2,z);
  const w=box(1.18,.86,.78,0xdfe6ea,x,.8,z);w.material.transparent=true;w.material.opacity=.22;
  const l=new THREE.Mesh(new THREE.PlaneGeometry(.78,.29),new THREE.MeshBasicMaterial({map:lab}));l.position.set(x-.12,.95,z+.4);scene.add(l);
  OFFBL.push([x-.6,x+.6,z-.4,z+.4])})})();
/* roślina przy wejściu */
cyl(.2,.3,0x8a4a2f,-11.4,.31,5.5);const pl=new THREE.Mesh(new THREE.IcosahedronGeometry(.35,0),M(0x4f8a3a));pl.position.set(-11.4,.85,5.5);scene.add(pl);
})();

(function(){
[[19.685,11.7,-1,'ZLECENIA WZ',['WZ w realizacji','Do załadunku na Busa','Termin: 3 min']],[13.57,15.0,1,'ZLECENIA – BLACHARNIA',[['Dach-Bud Kowalski','wiatrownice 24 mb · pasy nadrynnowe 36 mb'],['Pol-Dach Systemy','parapety 18 mb · obróbki kominowe 9 mb'],['Domex Konstrukcje','okapy 42 mb · koszowe 14 mb'],['Blach-Mar Zbigniew','pasy podrynnowe 28 mb · wiatrownice 16 mb']]]].forEach(([X,z,d,t,L])=>{
const c=document.createElement('canvas');c.width=512;c.height=320;const g=c.getContext('2d');g.fillStyle='#f6f6f2';g.fillRect(0,0,512,320);g.fillStyle='#1f3b6b';g.fillRect(0,0,512,70);g.fillStyle='#fff';g.font='bold 34px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(t,256,37);
g.textAlign='left';g.fillStyle='#222';if(typeof L[0]=='string'){g.font='bold 30px system-ui';L.forEach((l,i)=>{g.fillRect(30,128+i*74-6,10,10);g.fillText(l,52,128+i*74)});g.strokeStyle='#c8c8c0';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(30,158+i*74);g.lineTo(482,158+i*74);g.stroke()}}else{g.strokeStyle='#c8c8c0';g.lineWidth=2;L.forEach(([f,d],i)=>{const y=100+i*58;g.fillStyle='#1f3b6b';g.font='bold 25px system-ui';g.fillText(f,24,y);g.fillStyle='#333';g.font='20px system-ui';g.fillText(d,24,y+26);g.beginPath();g.moveTo(24,y+43);g.lineTo(488,y+43);g.stroke()})}
box(.06,1.14,1.74,0x555a60,X-d*.035,1.7,z);
const m=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(X,1.7,z);m.rotation.y=d*Math.PI/2;scene.add(m);
box(.12,.05,1.3,0x555a60,X+d*.03,1.15,z)})})();
box(5.4,.03,5.9,0x9aa7a0,-13.9,.14,-12.45);label('GEBELS','#333',.7,-13.8,4.6,-11.7);
/* ===== GEBELS - NOWE WNETRZE MAGAZYNOWO-SOCJALNE ===== */
(function(){
  // Posadzka pomieszczenia
  box(5.0,.03,5.5,0xc9c5bb,-13.8,.016,-12.45);
  const metal=0x46515b, dark=0x303941, wood=0x9a7548, light=0xb9c2c8;

  /* GEBELS – wyposażenie wg szkicu: okno na ścianie z=-9.7, ścianka z przejściem na z=-13.8, piec i lodówka przy wejściu */
  {const Y=.155,W=0x9a7548,D=0x3b3f46;
  const tx=(t,w,h,bg,fg)=>{const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*h/w);const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,256,c.height);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';t.split('|').forEach((l,i,a)=>{let f=44;do{g.font='bold '+(f-=2)+'px system-ui'}while(g.measureText(l).width>236);g.fillText(l,128,c.height*(i+1)/(a.length+1))});return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)})};
  const plate=(m,w,h,x,y,z,ry)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=ry;scene.add(q)};
  const solid=(x0,x1,z0,z1)=>OFFBL.push([x0,x1,z0,z1]);
  const table=(x0,x1,z0,z1)=>{box(x1-x0,.07,z1-z0,W,(x0+x1)/2,Y+.83,(z0+z1)/2);[x0+.06,x1-.06].forEach(x=>[z0+.06,z1-.06].forEach(z=>box(.07,.8,.07,D,x,Y+.4,z)));solid(x0,x1,z0,z1)};
  table(-16.15,-15.45,-13.65,-9.85);/* stół aż do okna */
  table(-15.45,-12.4,-10.55,-9.85);/* stół pod oknem */
  const top=Y+.865;
  /* puszki z farbą dachową */
  const paint=tx('FARBA|DACHOWA',.24,.14,'#f4f1e8','#8c1d18');
  [-15.0,-14.6,-14.2,-13.8,-13.4,-13.0].forEach((x,i)=>{const col=[0x8c1d18,0x3a3f45,0x5a3424][i%3];cyl(.14,.27,0xb9c0c5,x,top+.135,-10.2);cyl(.142,.07,col,x,top+.04,-10.2);cyl(.145,.015,0x80878d,x,top+.277,-10.2);plate(paint,.2,.13,x,top+.15,-10.348,Math.PI)});
  /* kartony z pianką poliuretanową */
  const pur=tx('PIANKA|POLIURETANOWA',.46,.22,'#b88a55','#1d2430');
  [-13.2,-12.45,-11.7].forEach(z=>{box(.44,.3,.52,0xb88a55,-15.8,top+.15,z);plate(pur,.48,.24,-15.575,top+.15,z,Math.PI/2);[-.1,.1].forEach(d=>{cyl(.045,.12,0xe8b923,-15.8,top+.36,z+d);cyl(.015,.07,0x22252a,-15.8,top+.455,z+d)})});
  [-10.95,-10.3].forEach(z=>{cyl(.14,.27,0xb9c0c5,-15.8,top+.135,z);cyl(.145,.015,0x80878d,-15.8,top+.277,z);plate(paint,.2,.13,-15.652,top+.15,z,Math.PI/2)});
  /* szafka (róg przy oknie) i szafa (przy ściance) */
  box(.5,.85,.7,0x8a6a48,-11.72,Y+.425,-10.22);box(.54,.05,.74,D,-11.72,Y+.875,-10.22);box(.015,.7,.012,D,-11.975,Y+.42,-10.22);[-.07,.07].forEach(d=>box(.03,.1,.025,0xd8d8d8,-11.99,Y+.5,-10.22+d));solid(-11.97,-11.45,-10.57,-9.85);
  box(.55,2,.9,0x6b4a2f,-11.74,Y+1,-13.15);box(.012,1.9,.012,D,-12.02,Y+1,-13.15);[-.07,.07].forEach(d=>box(.03,.16,.025,0xd8d8d8,-12.04,Y+1.05,-13.15+d));solid(-12.02,-11.45,-13.6,-12.7);
  /* narty na ścianie + kijki */
  [1.45,1.68].forEach((y,i)=>{const c=i?0x1f5fbf:0xc0262d;box(.03,.1,1.6,c,-11.48,y,-11.45);box(.03,.09,.16,c,-11.51,y+.035,-10.62).rotation.x=-.5;box(.05,.07,.18,0x202226,-11.52,y,-11.45)});
  [-12.0,-10.9].forEach(z=>box(.07,.36,.06,W,-11.48,1.56,z));box(.025,.025,1.25,0xc9ced2,-11.49,1.22,-11.45);
  /* drugie pomieszczenie: aneks kuchenny (zlew po lewej, płyta indukcyjna i lodówka po prawej) */
  {const WH=0xeeebe6,TOP=0xb9b7b3,BK=0x17181a,GR=0x2c2d30,CH=0xc9ced2,xc=-15.85,zc=-14.505,fx=-15.55,T=Y+.87;
  box(.58,.825,1.05,WH,xc-.01,Y+.4125,zc);box(.63,.045,1.07,TOP,xc+.005,Y+.8475,zc);
  [.262,-.262].forEach(d=>box(.02,.79,.515,WH,fx-.005,Y+.41,zc+d));
  box(.006,.79,.008,0x8a8a86,fx+.007,Y+.41,zc);
  [.262,-.262].forEach(d=>{box(.02,.022,.27,CH,fx+.035,Y+.71,zc+d);[-.11,.11].forEach(e=>box(.03,.018,.018,CH,fx+.018,Y+.71,zc+d+e))});
  /* zlew z rantem */
  const sz=zc+.26;box(.4,.006,.38,0x08090a,xc+.04,T+.004,sz);
  [-.215,.215].forEach(d=>box(.46,.03,.035,GR,xc+.04,T+.015,sz+d));
  [-.212,.212].forEach(d=>box(.035,.03,.4,GR,xc+.04+d,T+.015,sz));
  /* czarna bateria z wygiętą wylewką */
  const bx=xc-.24;cyl(.032,.11,BK,bx,T+.055,sz);cyl(.016,.34,BK,bx,T+.27,sz);
  const arc=new THREE.Mesh(new THREE.TorusGeometry(.085,.016,8,20,Math.PI),new THREE.MeshLambertMaterial({color:BK}));arc.position.set(bx+.085,T+.44,sz);scene.add(arc);
  cyl(.016,.07,BK,bx+.17,T+.405,sz);cyl(.018,.025,CH,bx+.17,T+.36,sz);box(.015,.09,.015,BK,bx,T+.14,sz-.05);
  /* płyta indukcyjna, dwa pola */
  box(.52,.012,.3,BK,xc,T+.006,zc-.27);
  [-.13,.13].forEach(d=>{const r=new THREE.Mesh(new THREE.RingGeometry(.075,.082,28),new THREE.MeshBasicMaterial({color:0x6a6d72}));r.rotation.x=-Math.PI/2;r.position.set(xc+d,T+.014,zc-.27);scene.add(r)});
  solid(-16.15,-15.52,-15.05,-13.95);}}

  /* hotspot przebieralni */
  window.__WARDROBE_POS=null;
  if(!document.getElementById('wardrobeUI')){
    var wardDiv=document.createElement('div');
    wardDiv.id='wardrobeUI';
    wardDiv.style.cssText='display:none;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(15,18,24,.97);border:2px solid #c8a020;border-radius:14px;padding:18px 22px;z-index:25;min-width:320px;color:#fff;font:14px system-ui';
    wardDiv.innerHTML=[
      '<h3 style="margin:0 0 12px;color:#c8a020">&#129509; Szatnia - zmień strój</h3>',
      '<div style="margin-bottom:10px"><b>Czapka:</b><br>',
      '<button class="sel" data-ward-cap="0">Brak</button>',
      '<button class="sel" data-ward-cap="1">&#129506; Czapka</button>',
      '<button class="sel" data-ward-cap="2">&#9937; Kask</button></div>',
      '<div style="margin-bottom:10px"><b>Bluza:</b><br>',
      '<button class="sel" data-ward-shirt="0xd4621a">&#128992; Robocza</button>',
      '<button class="sel" data-ward-shirt="0x2255aa">&#128309; Niebieska</button>',
      '<button class="sel" data-ward-shirt="0x2a7a2a">&#128994; Zielona</button>',
      '<button class="sel" data-ward-shirt="0x1a1a1a">&#9899; Czarna</button></div>',
      '<div style="margin-bottom:10px"><b>Spodnie:</b><br>',
      '<button class="sel" data-ward-pants="0x303744">&#9899; Robocze</button>',
      '<button class="sel" data-ward-pants="0x224488">&#128309; Dżinsy</button>',
      '<button class="sel" data-ward-pants="0x556655">&#128994; Zielone</button></div>',
      '<div style="margin-bottom:10px"><b>Buty:</b><br>',
      '<button class="sel" data-ward-shoes="0x20232a">&#9899; Robocze</button>',
      '<button class="sel" data-ward-shoes="0x8B4513">&#129003; Brązowe</button>',
      '<button class="sel" data-ward-shoes="0xeeeeee">&#9898; Białe</button></div>',
      '<div style="margin-bottom:10px"><b>Rękawiczki:</b><br>',
      '<button class="sel" data-ward-gloves="0">Brak</button>',
      '<button class="sel" data-ward-gloves="1">&#129508; Rękawiczki</button></div>',
      '<button class="sel go" id="wardCloseBtn">&#10003; Gotowe</button>'
    ].join('');
    document.body.appendChild(wardDiv);
    wardDiv.addEventListener('click',function(ev){
      var b=ev.target.closest('button');
      if(!b||!window.__WARD)return;
      if(b.id==='wardCloseBtn'){wardDiv.style.display='none';return;}
      if(b.dataset.wardCap!==undefined)window.__WARD.cap=Number(b.dataset.wardCap);
      else if(b.dataset.wardShirt!==undefined)window.__WARD.shirt=Number(b.dataset.wardShirt);
      else if(b.dataset.wardPants!==undefined)window.__WARD.pants=Number(b.dataset.wardPants);
      else if(b.dataset.wardShoes!==undefined)window.__WARD.shoes=Number(b.dataset.wardShoes);
      else if(b.dataset.wardGloves!==undefined)window.__WARD.gloves=b.dataset.wardGloves==='1';
      else return;
      window.__WARD.apply();
    });
  }
  window.__WARD={
    cap:0, shirt:0x263b50, pants:0x242c36, shoes:0x171b20, gloves:false,
    capMesh:null, glovesMeshL:null, glovesMeshR:null,
    apply:function(){
      if(typeof playerAvatar==='undefined')return;
      playerAvatar.traverse(function(m){
        if(m.isMesh&&m.material&&m.userData.role==='shirt')m.material.color.setHex(window.__WARD.shirt);
        if(m.isMesh&&m.material&&m.userData.role==='pants')m.material.color.setHex(window.__WARD.pants);
        if(m.isMesh&&m.material&&m.userData.role==='shoes')m.material.color.setHex(window.__WARD.shoes);
        if(m.isMesh&&m.material&&m.userData.role==='vest'&&window.__WARD.vest!=null)m.material.color.setHex(window.__WARD.vest);
        const c=typeof CHARS!=='undefined'&&CHARS[playerChar];if(!c)return;
        if(m.isMesh&&m.userData.role==='jacket')m.material.color.setHex(c.jacket||0x1d3c6e);
        if(m.userData.role==='vest'||m.userData.role==='vestx')m.visible=!(c.n==='Tomek'&&(window.__WARD.vest===null||window.__WARD.vest===0x2b3a55));
        if(m.userData.role==='femhair')m.visible=c.n==='Monika';
      });
      if(typeof CHARS!=='undefined'&&CHARS[playerChar])tomekBody(playerAvatar,CHARS[playerChar].n==='Tomek');
      if(window.__WARD.capMesh){playerAvatar.remove(window.__WARD.capMesh);window.__WARD.capMesh=null;}
      if(window.__WARD.cap===1){
        var cap=new THREE.Mesh(new THREE.CylinderGeometry(.17,.19,.12,10),new THREE.MeshLambertMaterial({color:0x003366}));
        cap.position.set(0,2.37,0);playerAvatar.add(cap);window.__WARD.capMesh=cap;
      } else if(window.__WARD.cap===2){
        var helm=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8,0,6.28,0,Math.PI*0.6),new THREE.MeshLambertMaterial({color:0xffcc00}));
        helm.position.set(0,2.30,0);playerAvatar.add(helm);window.__WARD.capMesh=helm;
      }
      if(window.__WARD.glovesMeshL){playerAvatar.remove(window.__WARD.glovesMeshL);playerAvatar.remove(window.__WARD.glovesMeshR);window.__WARD.glovesMeshL=null;window.__WARD.glovesMeshR=null;}
      if(window.__WARD.gloves){
        var gmat=new THREE.MeshLambertMaterial({color:0x1a1a1a});
        var gl=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),gmat);gl.position.set(-.38*0.78,.52*0.78,.0);playerAvatar.add(gl);window.__WARD.glovesMeshL=gl;
        var gr=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),gmat.clone());gr.position.set(.38*0.78,.52*0.78,.0);playerAvatar.add(gr);window.__WARD.glovesMeshR=gr;
      }
      toast('Strój zmieniony!');
    }
  };

})();
/* stara szafa usunieta - nowa w Gebels */
label('MAGAZYN ZEWNĘTRZNY','#333',.55,10.4,4.75,-8.5);box(3,.55,.95,0xc9a36a,10.4,.3,-5);box(2.8,.35,.8,0xdadde0,10.4,.75,-5);label('Budmat','#b00020',.28,10.4,1.3,-4.5);[-5.7,-4.5].forEach(z=>{box(.9,.15,.9,0xb08a50,12.3,.1,z);box(.95,1.2,.95,0xf2f2f2,12.3,.78,z)});label('LEMAR','#2a6a9a',.25,12.3,1.7,-5.1);
const Z=[],N={budmat:'Blacha na rąbek Click Budmat (pakiet)',f7016:'Blacha płaska RAL 7016 Grafit',f8017:'Blacha płaska RAL 8017 Brąz',f9005:'Blacha płaska RAL 9005 Czarny',tile:'Dachówka (paleta)',papa:'Papa',laty:'Łaty drewniane (wiązka)',kontrlaty:'Kontrłaty drewniane (wiązka)',rynna:'Rynna / rura spustowa',haki:'Hak rynnowy'};
const SN={budmat:'Budmat Click',f7016:'Blacha 7016',f8017:'Blacha 8017',f9005:'Blacha 9005',tile:'Dachówka',papa:'Papa',laty:'Łaty',kontrlaty:'Kontrłaty',rynna:'Rynny/rury',haki:'Haki'};
const nm=k=>k.includes('|')?(([p,r,l])=>p+' RAL '+r+', '+l+'m')(k.split('|')):N[k];
function goods(k,g){let i,j;const n0=g.children.length;
if(k=='budmat'){}
else if(k[0]=='f'){const c={f7016:0x4a525a,f8017:0x6b4a3f,f9005:0x1a1a1a}[k];for(i=0;i<5;i++)box(3,.05,1.3,c,0,.35+i*.07,0,g)}
else if(k=='trapez'){for(i=0;i<5;i++){box(3,.04,1.25,0x5e4034,0,.35+i*.07,0,g);for(j=0;j<9;j++)box(3,.035,.06,0x7a5646,0,.385+i*.07,-.55+j*.137,g)}}
else if(k=='blachodach'){for(i=0;i<5;i++){box(3,.05,1.2,i%2?0x8e3328:0x7a2a22,0,.35+i*.08,0,g);for(j=0;j<8;j++)box(3,.04,.08,0xa04032,0,.39+i*.08,-.5+j*.15,g)}}
else if(k=='tile'){for(i=0;i<3;i++){const x=-1.1+i*1.1;box(.9,.14,1.1,0xb08a50,x,.37,0,g);for(j=0;j<4;j++)box(.85,.2,1,j%2?0x3c3f44:0xb5532f,x,.54+j*.21,0,g);const f=box(.95,1,1.15,0xffffff,x,.9,0,g);f.material.transparent=true;f.material.opacity=.22}label('Röben','#8a1a1a',.3,0,1.7,.7,g)}
else if(k=='papa')for(i=0;i<5;i++)for(j=0;j<2;j++)cyl(.25,1.1,0x222222,-1.2+i*.6,.55+j*.5,0,g,Math.PI/2);
else if(k=='laty')for(i=0;i<3;i++)for(j=0;j<3;j++)box(3,.12,.12,0xc89b5e,0,.45+j*.14,-.3+i*.3,g);
else if(k=='kontrlaty')for(i=0;i<4;i++)for(j=0;j<3;j++)box(3,.1,.08,0xd9b87a,0,.45+j*.12,-.45+i*.3,g);
else if(k=='rynna'){for(i=0;i<4;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,3,10,1,true,0,Math.PI),new THREE.MeshLambertMaterial({color:0xaab2b8,side:2}));m.rotation.z=Math.PI/2;m.position.set(0,.5,-.5+i*.35);g.add(m)}for(i=0;i<3;i++)cyl(.1,2.6,0x7b8389,0,.9,-.3+i*.3,g,0,Math.PI/2)}
else if(k=='haki'){box(3,.3,1.2,0x6a5a3a,0,.3,0,g);for(i=0;i<10;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.12,.4,6),M(0x999b9d));m.position.set(-1.3+i*.29,.65,(i%2)*.4-.2);g.add(m)}}g.userData.items=g.children.slice(n0).filter(m=>m.isMesh)}
function shelfItems(root){const a=[];root.traverse(o=>{if(o.userData.items)o.children.forEach(m=>{if(m.isMesh)a.push(m)})});return a}
/* Dwa regały na arkusze blachy – zastępują dotychczasowe stojaki RAL 7016 i RAL 8017 w ich miejscu obok magazynu. */
(function(){
  function sheetRack(k,x,z,sheetColor){
    const g=new THREE.Group();
    g.position.set(x,.0,z);
    scene.add(g);
    const steel=0x747d84, dark=0x505960, items=[];
    box(3.55,.14,1.52,0x555d63,0,.12,0,g);
    [-1.7,1.7].forEach(px=>[-.68,.68].forEach(pz=>{
      box(.10,2.55,.10,steel,px,1.42,pz,g);
      box(.13,.12,.13,dark,px,.24,pz,g);
      box(.13,.12,.13,dark,px,2.67,pz,g);
    }));
    const levels=[.38,1.08,1.78,2.43];
    levels.forEach((y,i)=>{
      box(3.42,.09,.09,dark,0,y,-.68,g);
      box(3.42,.09,.09,dark,0,y,.68,g);
      box(.09,.09,1.36,steel,-1.62,y,0,g);
      box(.09,.09,1.36,steel,1.62,y,0,g);
      if(i<3){
        items.push(box(3.12,.075,1.20,sheetColor,0,y+.105,0,g));
        for(let n=1;n<4;n++)items.push(box(3.10,.018,1.18,i%2?0x9aa2a7:0x858e94,0,y+.105+n*.018,0,g));
      }
    });
    box(3.48,.08,.08,steel,0,2.68,-.68,g);
    box(3.48,.08,.08,steel,0,2.68,.68,g);
    Z.push({k,x,z,r:2.6,kind:'shelf',items});
  }
  sheetRack('f7016',3.0,13.1,0x555e66);
  sheetRack('f8017',7.0,13.1,0x765044);
})();
[['papa',11.2,-2,'#444',0,1],['papa',11.2,-.4,'#444',0,0],['papa',11.2,1.2,'#444',0,0],['papa',11.2,2.8,'#444',0,0]].forEach(([k,x,z,c,r,lb])=>{
const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=r?Math.PI/2:0;scene.add(g);
if(k=='papa'){/* rolki papy stoja pionowo na paletach przy scianie hali */
[-1.2,0,1.2].forEach((px,pi)=>{box(1.1,.04,1.0,0x8a6a48,px,.19,0,g);box(1.1,.04,1.0,0x7a5c3e,px,.03,0,g);[-.4,0,.4].forEach(d=>box(1.1,.1,.12,0x6e5238,px,.1,d,g));
for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){if(pi==1&&j==1&&i>=0)continue;cyl(.16,.95,0x222222,px+i*.34,.69,j*.34,g);cyl(.15,.02,0x555a5e,px+i*.34,1.17,j*.34,g)}});
if(lb!==0)label(N[k],c,.62,x,2.5,z);Z.push({k,x,z,r:3.8,kind:'shelf',items:[...g.children].filter(m=>m.isMesh&&m.geometry.type=='CylinderGeometry'&&m.geometry.parameters.height>.5)});return}
});
/* lacie i kontrlaty lezace po dlugosci (deski wzdluz osi z, koncami w strone bramy) w stosach na paletach: 2 rzedy – kontrlaty bliżej wozka, za nimi (bliżej bramy) lacie; w kazdym rzedzie 2 stosy obok siebie */
(function(){const CX=-1,LZ=[-.65,.65];
[['kontrlaty',18.95,0xd9b87a,.08,.1,.12,9,14],['kontrlaty',22.35,0xd9b87a,.08,.1,.12,9,14],['laty',26.2,0xc89b5e,.12,.13,.15,7,12]].forEach(([k,CZ,c,bh,bw,sp,cols,rows])=>{
const G=new THREE.Group();G.position.set(CX,.13,CZ);G.rotation.y=Math.PI/2;scene.add(G);
LZ.forEach(lz=>{box(3.3,.08,1.2,0x8a6a48,0,.14,lz,G);[-1.4,0,1.4].forEach(x=>[-.45,0,.45].forEach(d=>box(.22,.1,.2,0x6e5238,x,.05,lz+d,G)));
for(let r=0;r<rows;r++){const y=.18+bh/2+r*(bh+.01)+Math.floor(r/4)*.05;
for(let i=0;i<cols;i++)box(3,bh,bw,c,0,y,lz+(i-(cols-1)/2)*sp,G);
if(r%4==3&&r<rows-1)[-1.2,0,1.2].forEach(x=>box(.08,.05,cols*sp,0x6e5238,x,y+bh/2+.03,lz,G))}
Z.push({k,x:CX+lz,z:CZ,r:3.2,kind:'shelf'})});
label(N[k],k=='laty'?'#a8793a':'#8a6a3a',.34,CX,2.4,CZ)})})();
/* palety euro (puste, w stosach): rzad 3 stosow przed kontrlatami (od strony wozka) i rzad 3 stosow za latami (od strony bramy) */
(function(){const PW=0x9b7a4b,PD=0x7d6038;
[[28.6,[9,10,8]]].forEach(([z,ns])=>{[-2.3,-1,.3].forEach((x,j)=>{for(let i=0;i<ns[j];i++){const y0=.13+i*.144;
[-.3,0,.3].forEach(d=>box(1.2,.122,.1,PD,x,y0+.061,z+d));
[-.5,-.25,0,.25,.5].forEach(d=>box(.14,.022,.8,PW,x+d,y0+.133,z))}});
label('Palety EURO','#6a4f2a',.3,-1,2.2,z)})})();
/* regaly od strony blacharni 2: 5 rzedow regalow z rynnami (poziomo, wzdluz osi x) + 1 regal z blachami za rzedem palet */
(function(){const ST=0x2f5f9e,RX=5.0;
[19.6,18.3,17.0,15.7,14.4].forEach(z=>{const G=new THREE.Group();G.position.set(RX,.13,z);scene.add(G);
[[-1.65,-.38],[-1.65,.38],[0,-.38],[0,.38],[1.65,-.38],[1.65,.38]].forEach(([x,d])=>box(.08,2.5,.08,ST,x,1.25,d,G));
[.1,1.25,2.45].forEach(y=>box(3.5,.07,.85,ST,0,y,0,G));
[-.1,1.05].forEach(dy=>{const g=new THREE.Group();g.position.y=dy;g.scale.z=.7;G.add(g);goods('rynna',g)});
Z.push({k:'rynna',x:RX,z,r:3.2,kind:'shelf',items:shelfItems(G)})});
label(N.rynna,'#7b8389',.34,RX,3.0,17.0);
/* Usunięto dawny stojak z blachami RAL 7016/8017/9005 – zastępują go dwa nowe regały powyżej. */})();
/* 2 regaly z gasiorami (obok regalu z blachami, od strony wozka widlowego) */
(function(){const geo=new THREE.CylinderGeometry(.12,.12,.46,10,1,true,0,Math.PI);geo.rotateZ(Math.PI/2);
[[.8,[0xb5532f,0x8a3a22],'#8a3a22']].forEach(([cx,cc,lc])=>{
const G=new THREE.Group();G.position.set(cx,.13,13.1);scene.add(G);
[[-1.7,-.3],[-1.7,.3],[0,-.3],[0,.3],[1.7,-.3],[1.7,.3]].forEach(([x,d])=>box(.08,2.3,.08,0x6a7077,x,1.15,d,G));
[.1,1.15,2.25].forEach(y=>box(3.6,.07,.75,0x6a7077,0,y,0,G));
[.1,1.15].forEach((y0,li)=>{const mt=new THREE.MeshLambertMaterial({color:cc[li],side:2});
[[0,[-.24,0,.24]],[.17,[-.12,.12]]].forEach(([dy,zs])=>zs.forEach(z=>{for(let i=-3;i<=3;i++){const m=new THREE.Mesh(geo,mt);m.position.set(i*.47,y0+.035+dy,z);G.add(m)}}))});
label('Gąsiory dachowe',lc,.34,cx,2.9,13.1)});
})();
/* palety euro (puste, w stosach) – wypelniaja szpare miedzy regalem z gasiorami a kontrlatami, obrocone dluzszym bokiem wzdluz osi z */
(function(){const PW=0x9b7a4b,PD=0x7d6038;
[[-1.9,[8,10,9]],[-1.1,[10,8,9]],[-.3,[9,10,8]]].forEach(([x,ns])=>[14.1,15.3,16.5].forEach((z,j)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.PI/2;scene.add(g);
for(let i=0;i<ns[j];i++){const y0=.13+i*.144;[-.3,0,.3].forEach(d=>box(1.2,.122,.1,PD,0,y0+.061,d,g));[-.5,-.25,0,.25,.5].forEach(d=>box(.14,.022,.8,PW,d,y0+.133,0,g))}}));
label('Palety EURO','#6a4f2a',.3,-1.1,2.4,15.3)})();
/* warsztat */
box(6.5,.03,8.8,0x9b9b97,16.65,.14,15.0);label('BLACHARNIA – zaginarka dekarska','#a23a1f',.6,13.9,4.45,15.7);box(8.7,.03,9,0x9b9b97,15.95,.14,29);label('BLACHARNIA 2','#a23a1f',.6,11.1,4.45,29);function room(x0,x1,z0,z1,dc,col,R,gx){const h=3.2,g=1.3,t=.15,add=(a,b,c,d)=>{const m=box(b-a,h,d-c,0xffffff,(a+b)/2,h/2,(c+d)/2);m.material=woodMat(Math.max(b-a,d-c)/1.3);RM.push([m,a,b,c,d,h]);BL.push([a,b,c,d])};if(z0>20){add(x0,x1-1.75,z0-t,z0+t);add(x1-.35,x1,z0-t,z0+t)}else if(R){add(x0,gx-g,z0-t,z0+t);add(gx+g,x1,z0-t,z0+t)}else add(x0,x1,z0-t,z0+t);if(R){add(x0,dc-g,z1-t,z1+t);add(dc+g,x1,z1-t,z1+t);add(x1-t,x1+t,z0,z1);BL.push([x0-t,x0+t,z0,z1])}else{add(x0,x1,z1-t,z1+t);add(x1-t,x1+t,z0,z1);add(x0-t,x0+t,z0,dc-g);add(x0-t,x0+t,dc+g,z1)}}room(13.4,19.9,10.6,19.4,18.5,0,1,16.5);
(function(){
const x0=11.6,x1=20.3,z0=24.5,z1=33.5,h=3.2,t=.15,F=0xf2f2f2,gz=28,gg=1.3;
const dg=.55,dh=2.05,xd=18.95;
const ww=.725,wx=16.25,wy0=.95,wy1=2.3;
const tw=.725,tx_=14.55,ty0=.95,ty1=2.3;
const GR=[[78, 86, 94], [78, 87, 94], [79, 87, 95], [79, 87, 95], [79, 88, 95], [80, 88, 96], [80, 89, 96], [80, 89, 96], [81, 89, 97], [81, 90, 97], [81, 90, 98], [81, 90, 98], [82, 91, 98], [82, 91, 99], [82, 91, 99], [83, 92, 99], [83, 92, 100], [83, 92, 100], [84, 93, 101], [84, 93, 101], [84, 93, 101], [85, 94, 102], [85, 94, 102], [85, 94, 102], [85, 95, 103], [86, 95, 103], [86, 95, 103], [86, 96, 104], [87, 96, 104], [87, 96, 105], [87, 97, 105], [88, 97, 105], [88, 97, 106], [88, 98, 106], [88, 98, 106], [89, 98, 107], [89, 99, 107], [89, 99, 107], [90, 99, 108], [90, 100, 108], [90, 100, 109], [91, 100, 109], [91, 101, 109], [91, 101, 110], [91, 101, 110], [92, 102, 110], [92, 102, 111], [92, 102, 111]],PW=.234,WH=3.254,cv=document.createElement('canvas');cv.width=108;cv.height=256;const g=cv.getContext('2d');
for(let y=0;y<256;y++){const k=(1-y/255)*(GR.length-1),i0=Math.floor(k),i1=Math.min(GR.length-1,i0+1),f=k-i0,c=GR[i0].map((v,q)=>v+(GR[i1][q]-v)*f);
for(let x=0;x<108;x++){const u=x/108,m=u<.1?.84:u<.2?1.1:1;g.fillStyle='rgb('+c.map(v=>Math.max(0,Math.min(255,Math.round(v*m)))).join(',')+')';g.fillRect(x,y,1,1)}}
const tx=new THREE.CanvasTexture(cv);tx.wrapS=THREE.RepeatWrapping;tx.wrapT=THREE.ClampToEdgeWrapping;
window.__sheet=function(len,y0,y1){const tt=tx.clone();tt.needsUpdate=true;tt.wrapS=THREE.RepeatWrapping;tt.wrapT=THREE.ClampToEdgeWrapping;tt.repeat.set(len/PW,(y1-y0)/WH);tt.offset.set(0,(y0-.1)/WH);return new THREE.MeshBasicMaterial({map:tt,side:2})};
const osbTex=new THREE.TextureLoader().load(window.__IMG.osb);osbTex.wrapS=THREE.RepeatWrapping;osbTex.wrapT=THREE.RepeatWrapping;osbTex.repeat.set(2,2);
const sh=(a,b,c,d,y0,y1,nb)=>{const w=b-a,dd=d-c,m=box(w,y1-y0,dd,0xffffff,(a+b)/2,(y0+y1)/2,(c+d)/2);m.material=window.__sheet(Math.max(w,dd),y0,y1);if(!nb)BL.push([a,b,c,d]);
/* OSB od wewnątrz: cienka warstwa wizualna, bez dodatkowej kolizji; otwory pozostają otwarte. */
let pw,px,pz,ry;if(dd<.31){pw=w;px=(a+b)/2;if(Math.abs((c+d)/2-z0)<Math.abs((c+d)/2-z1)){pz=z0+.152;ry=0}else{pz=z1-.152;ry=Math.PI}}else{pw=dd;pz=(c+d)/2;if(Math.abs((a+b)/2-x0)<Math.abs((a+b)/2-x1)){px=x0+.152;ry=Math.PI/2}else{px=x1-.152;ry=-Math.PI/2}}
const panel=new THREE.Mesh(new THREE.PlaneGeometry(pw,y1-y0),new THREE.MeshBasicMaterial({map:osbTex,side:THREE.DoubleSide}));panel.position.set(px,(y0+y1)/2,pz);panel.rotation.y=ry;scene.add(panel);return m};
const fr=(cx,z,w,y0,y1,bars)=>{const mid=(y0+y1)/2,gl=box(2*w,y1-y0,.06,0x8fb4cc,cx,mid,z);gl.material.transparent=true;gl.material.opacity=.5;
[y0,y1].forEach(y=>box(2*w+.2,.09,.4,F,cx,y,z));bars.forEach(d=>box(.1,y1-y0+.09,.38,F,cx+d,mid,z))};
/* zachod: otwor pod przyszla brame (dziura), gora zostaje z pasa nad otworem */
sh(x0-t,x0+t,z0-t,gz-gg,0,2.55);sh(x0-t,x0+t,gz+gg,z1+t,0,2.55);
/* tyl i wschod: pelna blacha */
sh(x0-t,x1+t,z1-t,z1+t,0,h);sh(x1-t,x1+t,z0,z1,0,h);
/* przod (od strony blacharni 1): zdjecie sciany wklejone jako tekstura, drzwi jako ruchomy element */
const dg2=.5575,dhL=2.43,xa=xd-dg2,xb=xd+dg2,lintel=2.45;
BL.push([x0-t,xa,z0-t,z0+t]);sh(x0-t,13.87,z0-t,z0+t,0,h,1);sh(13.87,14.84,z0-t,z0+t,0,.578,1);sh(13.87,14.84,z0-t,z0+t,2.413,h,1);sh(14.84,15.27,z0-t,z0+t,0,h,1);sh(15.27,16.80,z0-t,z0+t,0,.897,1);sh(15.27,16.80,z0-t,z0+t,2.296,h,1);sh(16.80,xa,z0-t,z0+t,0,h,1);sh(xa,xb,z0-t,z0+t,lintel,h,1);sh(xb,x1+t,z0-t,z0+t,0,h);
const TL=new THREE.TextureLoader();
{const mat=new THREE.MeshBasicMaterial({map:TL.load('https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_64488b4e.webp'),alphaMap:TL.load('https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_5e3ff256.png'),transparent:true});
const pm=new THREE.Mesh(new THREE.PlaneGeometry(4.581,3.254),mat);pm.position.set(17.256,1.727,z0-t-.012);pm.rotation.y=Math.PI;scene.add(pm)}
{const tm=new THREE.Mesh(new THREE.PlaneGeometry(1.334,2.163),new THREE.MeshBasicMaterial({map:TL.load('https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_8fb16a0d.jpg'),alphaMap:TL.load('https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_849870f5.png'),transparent:true}));tm.position.set(14.319,1.463,z0-t-.02);tm.rotation.y=Math.PI;scene.add(tm)}
{const C=0x4d5961,zc=z0-t-.018,bar=(w,h,x,y)=>box(w,h,.05,C,x,y,zc);
const wx0=15.26,wx1=16.81,wy0=.9,wy1=2.297,wc=(wx0+wx1)/2,ww2=wx1-wx0;
bar(ww2+.12,.06,wc,wy1+.03);bar(ww2+.14,.05,wc,wy0-.025);bar(.06,wy1-wy0+.09,wx0-.03,(wy0+wy1)/2);bar(.06,wy1-wy0+.09,wx1+.03,(wy0+wy1)/2)}
/* drzwi dzialajace (E) */
const G=new THREE.Group();G.position.set(xb,0,z0-t-.055);scene.add(G);
const lw=2*dg2,gm=new THREE.MeshLambertMaterial({color:0xb4b8bb}),dm=new THREE.MeshBasicMaterial({map:TL.load('https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_51f47443.jpg')});
/* Blacharnia 2: próg 2 cm na poziomie gruntu; skrzydło zaczyna się tuż nad nim. */
{const sill=box(dhL>0?lw:lw,.02,.30,0x777a7b,xd,.01,z0);sill.userData.noLift=1;}
const leaf=new THREE.Mesh(new THREE.BoxGeometry(lw,dhL,.05),[gm,gm,gm,gm,gm,dm]);leaf.position.set(-lw/2,.02+dhL/2,0);G.add(leaf);
label('Drzwi (E)','#444',.12,xd,.02+dhL/2,z0-.34);
const dBL=[xa,xb,z0-t,z0+t];BL.push(dBL);
let open=0,ang=0,sv=null;
(window.__ANIM=window.__ANIM||[]).push(function(dt){const target=open?-1.5:0;ang+=(target-ang)*Math.min(1,dt*9);if(Math.abs(target-ang)<.002)ang=target;G.rotation.y=ang});
window.__door2=function(P){if(Math.hypot(P.x-(G.position.x-.5575),P.z-z0)>2.3)return false;
open=!open;if(open){sv=dBL.slice();dBL[0]=dBL[1]=dBL[2]=dBL[3]=0;toast('Drzwi otwarte.')}else{if(sv){for(let i=0;i<4;i++)dBL[i]=sv[i]}toast('Drzwi zamkniete.')}return true};
window.__door2Auto=function(w){if(w===open)return;open=w;if(open){sv=dBL.slice();dBL[0]=dBL[1]=dBL[2]=dBL[3]=0}else{if(sv){for(let i=0;i<4;i++)dBL[i]=sv[i]}}};
window.__door2Info=function(){return{x:G.position.x-.5575,z:z0,open:open}};
})();RM.forEach(([m,a,b,c,d,h])=>{const T=.03;m.material=window.__sheet(Math.max(b-a,d-c),0,h);let q;if(d-c<.31){const o=(c+d)/2<15?d+T/2:c-T/2;q=box(b-a,h,T,0xffffff,(a+b)/2,h/2,o);q.material=woodMat((b-a)/1.3)}else{q=box(T,h,d-c,0xffffff,a-T/2,h/2,(c+d)/2);q.material=woodMat((d-c)/1.3)}});function roomS(x0,x1,z0,z1,dc,col){const h=3.2,g=1.3,t=.15,add=(a,b,c,d)=>{box(b-a,h,d-c,col,(a+b)/2,h/2,(c+d)/2);BL.push([a,b,c,d])};add(x0-t,x1+t,z0-t,z0+t);add(x0-t,x0+t,z0,z1);add(x1-t,x1+t,z0,z1);add(x0,dc-g,z1-t,z1+t);add(dc+g,x1,z1-t,z1+t)}(function(){const x0=-16.3,x1=-11.3,z0=-15.2,z1=-9.7,h=3.2,t=.15,col=0x9aa0a6,F=0xf2f2f2,wx=-13.8,hw=1.2,dz=-14.5,dg=.6,vz=-13.8,vcx=-13.8;
const add=(a,b,c,d,y0,y1,nb)=>{box(b-a,y1-y0,d-c,col,(a+b)/2,(y0+y1)/2,(c+d)/2);if(!nb)BL.push([a,b,c,d])};
add(x0-t,x1+t,z0-t,z0+t,0,h);add(x0-t,x0+t,z0,z1,0,h);
add(x0-t,wx-hw,z1-t,z1+t,0,h);add(wx+hw,x1+t,z1-t,z1+t,0,h);add(wx-hw,wx+hw,z1-t,z1+t,0,1,1);add(wx-hw,wx+hw,z1-t,z1+t,2.4,h,1);BL.push([wx-hw,wx+hw,z1-t,z1+t]);
const gl=box(2*hw,1.4,.05,0x9fd0f0,wx,1.7,z1);gl.material.transparent=true;gl.material.opacity=.28;
box(2*hw+.2,.07,.22,F,wx,1,z1);box(2*hw+.2,.07,.22,F,wx,2.4,z1);[-hw,hw].forEach(d=>box(.07,1.4,.22,F,wx+d,1.7,z1));
add(x1-t,x1+t,z0,dz-dg,0,h);add(x1-t,x1+t,dz+dg,z1,0,h);add(x1-t,x1+t,dz-dg,dz+dg,2.5,h,1);
[-dg,dg].forEach(d=>box(.14,2.5,.14,0x555a60,x1,1.25,dz+d));box(.16,.1,2*dg+.2,0x555a60,x1,2.5,dz);
/* Drzwi wejściowe do pomieszczenia Gebelsa – zawias przy prawej ościeżnicy, obsługa klawiszem E. */
{const w=2*dg-.07,piv=new THREE.Group(),wood=0x6b4a2f; piv.position.set(x1,0,dz+dg);scene.add(piv);(window.__DYN=window.__DYN||[]).push(piv);
 const leaf=box(.055,2.48,w,wood,0,1.24,-w/2,piv);/* skrzydło sięga aż do nadproża (2,5 m) – bez przerwy u góry i przy ościeżnicy */box(.07,.05,.12,0xd8d8d8,.06,1.05,-w+.12,piv);
 const doorBL=[x1-.13,x1+.13,dz-dg,dz+dg];doorBL.auto=1;/* postaciom otwiera się samo: nie blokuje wyznaczania trasy */BL.push(doorBL);let opened=false,ang=0;
 (window.__ANIM=window.__ANIM||[]).push(function(dt){const target=opened?-Math.PI/2:0;ang+=(target-ang)*Math.min(1,dt*9.6);if(Math.abs(target-ang)<.002)ang=target;piv.rotation.y=ang});
 window.__gebelsDoorAuto=function(w){if(w===opened)return;opened=w;if(w)doorBL.fill(0);else{doorBL[0]=x1-.13;doorBL[1]=x1+.13;doorBL[2]=dz-dg;doorBL[3]=dz+dg}};
 const nearD=P=>Math.hypot(P.x-x1,P.z-dz)<=2.3;
 (window.__leafs=window.__leafs||[]).push(()=>[x1,dz+dg,x1-w*Math.sin(piv.rotation.y),dz+dg-w*Math.cos(piv.rotation.y)]);
 /* drzwi otwierają się same przed postaciami i zamykają po ich przejściu */
 {let auto=false,idle=0;(window.__ANIM=window.__ANIM||[]).push(dt=>{try{const d=window.__nearestPerson(x1,dz);
  if(d<1.8){idle=0;if(!opened){window.__gebelsDoorAuto(true);auto=true}}
  else if(opened&&auto){if(Math.hypot(P.x-x1,P.z-dz)>1.2)idle+=dt;if(idle>1.5){window.__gebelsDoorAuto(false);auto=false;idle=0}}
  else if(!opened)auto=false}catch(e){}})}
 /* odległość najbliższej postaci (bez gracza) od punktu */
 window.__nearestPerson=(px,pz)=>{let d=1e9;const ck=q=>{if(q&&q.parent&&q.visible!==false){const r=Math.hypot(q.position.x-px,q.position.z-pz);if(r<d)d=r}};
  S.npcs.forEach(n=>ck(n.o));WK.forEach(w=>{if(!w.hid)ck(w.o)});ck(mar.o);ck(SEB.p);return d};
 window.__gebelsDoorHint=function(P){return nearD(P)?(opened?'Drzwi do Gebelsa · [E] Zamknij':'Drzwi do Gebelsa · [E] Otwórz'):''};
 window.__gebelsDoor=function(P){if(!nearD(P))return false;if(opened&&Math.abs(P.x-x1)<.8&&Math.abs(P.z-dz)<dg+.35){toast('Zejdź z przejścia, żeby zamknąć drzwi.');return true}opened=!opened;if(opened){doorBL.fill(0);toast('Drzwi do Gebelsa otwarte.')}else{doorBL[0]=x1-.13;doorBL[1]=x1+.13;doorBL[2]=dz-dg;doorBL[3]=dz+dg;toast('Drzwi do Gebelsa zamknięte.')}return true};
 /* podpis [E] na wysokości klamki, po obu stronach drzwi (wcześniej wisiał w powietrzu nad ościeżnicą) */
 label('DRZWI [E]','#444',.16,x1-.3,1.24,dz);label('DRZWI [E]','#444',.16,x1+.3,1.24,dz);
 /* wejście: usunięte kolizje narożnika przy drzwiach (słupek ściany wschodniej i koniec ściany południowej) */
 BL.forEach(b=>{if(Math.abs(b[0]+11.45)<.01&&Math.abs(b[1]+11.15)<.01&&Math.abs(b[2]+15.2)<.01&&Math.abs(b[3]+15.1)<.01)b.fill(0);if(Math.abs(b[0]+16.45)<.01&&Math.abs(b[1]+11.15)<.01&&Math.abs(b[2]+15.35)<.01&&Math.abs(b[3]+15.05)<.01)b[1]=-11.45});
}
for(let x=x0+.6;x<x1;x+=.6){box(.06,h,.05,0x848a90,x,h/2,z0-t-.02);if(Math.abs(x-wx)>hw+.1)box(.06,h,.05,0x848a90,x,h/2,z1+t+.02)}
add(x0-t,vcx-dg,vz-t,vz+t,0,h);add(vcx+dg,x1+t,vz-t,vz+t,0,h);add(vcx-dg,vcx+dg,vz-t,vz+t,2.4,h,1);[-dg,dg].forEach(d=>box(.12,2.4,.14,0x555a60,vcx+d,1.2,vz));box(.9,.1,.16,0x555a60,vcx,2.4,vz);{const w=2*dg-.1,piv=new THREE.Group();piv.position.set(vcx+dg,0,vz);scene.add(piv);(window.__DYN=window.__DYN||[]).push(piv);
 box(w,2.3,.05,0x6b4a2f,-w/2,1.15,0,piv);[-.05,.05].forEach(d=>box(.12,.05,.05,0xd8d8d8,-w+.12,1.05,d,piv));
 (window.__leafs=window.__leafs||[]).push(()=>[vcx+dg,vz,vcx+dg-w*Math.cos(piv.rotation.y),vz+w*Math.sin(piv.rotation.y)]);let ang=0;
 (window.__ANIM=window.__ANIM||[]).push(dt=>{let near=Math.hypot(P.x-vcx,P.z-vz)<1.5;try{near=near||window.__nearestPerson(vcx,vz)<1.7}catch(e){}
  ang+=((near?1.55:0)-ang)*Math.min(1,dt*7);piv.rotation.y=ang})}
/* wiata od strony wejscia */
const wxp=-8.3,wz0=-15.0,wz1=-9.9;[wz0,wz1].forEach(z=>{box(.14,2.8,.14,0x555a60,wxp,1.4,z);BL.push([wxp-.1,wxp+.1,z-.1,z+.1])});box(.12,.14,wz1-wz0+.4,0x555a60,wxp,2.8,(wz0+wz1)/2);box(3.2,.1,wz1-wz0+.8,0x3a3f45,-9.8,3.0,(wz0+wz1)/2).rotation.z=-.13;[wz0,wz1].forEach(z=>box(3.0,.1,.1,0x555a60,-9.8,3.0,z).rotation.z=-.13);add(x1,wxp,wz1-t,wz1+t,0,2.8)})();[1,-1].forEach(d=>{box(3.0,.12,5.9,0x3a3f45,-13.8+d*1.25,3.8,-12.45).rotation.z=-d*.414});[-15.2,-9.7].forEach(z=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-2.5,0),new THREE.Vector2(2.5,0),new THREE.Vector2(0,1.1)])),new THREE.MeshLambertMaterial({color:0x9aa0a6,side:2}));m.position.set(-13.8,3.2,z);scene.add(m)});
const blade=new THREE.Object3D();
/* Usunięty stojak z blachami przy wejściu do Blacharni 2: usunięto też jego kolizję. */
/* Gotowe obróbki: paleta obok kontenera na odpady z blach (kontener: x12.1, z15.7) */
const GOX=12.0,GOZ=18.5;
box(1.9,.14,1.3,0x7a5430,GOX,.2,GOZ);box(1.6,.5,1,0x777777,GOX,.5,GOZ);label('Gotowe obróbki','#444',.45,GOX,1.6,GOZ);
Z.push({k:'bend',x:15.4,z:17.25,r:3.2,kind:'bend'},{k:'bin',x:GOX,z:GOZ,r:2.8,kind:'bin'});
/* promiennik gazowy wewnatrz blacharni 1: z prawej strony regalu na arkusze (patrzac od magazynu = zachod), frontem do pomieszczenia (przed przesunieciem +3.8) */
(function(){const hx=14.45,hz=11.25,g=new THREE.Group();g.position.set(hx,0,hz);scene.add(g);const q=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,g);
/* Promiennik gazowy Yoer GASSO wg zdjęcia: czarny korpus z zaokrągloną górą, górna szuflada z kratką, dolny ceramiczny panel pod chromowaną kratą, pomarańczowy wąż gazowy, na wierzchu rękawice, nożyce i miarka */
const BK=0x17181a,BK2=0x1f2124,CH=0xc9ced2,pt=(w,h,pw,ph,fn,x,y,z)=>{const c=document.createElement('canvas');c.width=pw;c.height=ph;fn(c.getContext('2d'));const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));m.position.set(x,y,z);g.add(m);return m};
q(.46,.72,.34,BK,0,.44,0);q(.34,.07,.34,BK2,0,.855,0);[-1,1].forEach(s=>cyl(.06,.34,BK,s*.17,.82,0,g,Math.PI/2,0));
[[-.17,-.12],[.17,-.12],[-.17,.12],[.17,.12]].forEach(([x,z])=>cyl(.03,.04,0x0a0a0a,x,.04,z,g));
/* górna szuflada z kratką grzewczą */
q(.38,.2,.012,0x0d0e0f,0,.66,.172);q(.27,.08,.014,0x3b3e42,0,.655,.176);q(.25,.055,.016,0x060606,0,.655,.178);q(.21,.008,.017,0x9a6440,0,.655,.18);
for(let i=-5;i<=5;i++)q(.004,.055,.018,0x55595e,i*.024,.655,.181);
pt(.1,.035,128,44,c=>{c.strokeStyle='#e8e8e8';c.lineWidth=3;c.fillStyle='#1a1b1d';c.beginPath();c.roundRect?c.roundRect(3,3,122,38,10):c.rect(3,3,122,38);c.fill();c.stroke();c.fillStyle='#fff';c.font='bold 26px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('yoer',64,23)},0,.742,.1795);
pt(.17,.045,256,64,c=>{c.fillStyle='#f0f0f0';c.font='bold 40px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('GASSO',112,32);c.beginPath();c.arc(228,36,10,0,6.3);c.lineWidth=5;c.strokeStyle='#f0f0f0';c.stroke()},0,.585,.1795);
/* nawiewy */
for(let i=-8;i<=8;i++){q(.012,.03,.012,0x050505,i*.022,.505,.172);q(.012,.026,.012,0x050505,i*.022,.82,.172)}
/* dolna wnęka: ceramiczny panel + chromowana krata */
q(.40,.27,.012,0x0d0e0f,0,.30,.172);q(.30,.18,.014,0xe8dfc9,0,.30,.178);
for(let i=-5;i<=5;i++)q(.003,.18,.016,0xb9ae96,i*.028,.30,.182);for(let j=0;j<6;j++)q(.30,.003,.016,0xb9ae96,0,.225+j*.03,.182);
const flame=q(.29,.17,.012,0xff6a12,0,.30,.191);flame.material.emissive=new THREE.Color(0xff3b00);flame.material.emissiveIntensity=1.2;flame.visible=false;
for(let k=0;k<10;k++)q(.39,.006,.008,CH,0,.175+k*.027,.2);[-.195,0,.195].forEach(x=>q(.006,.27,.008,CH,x,.30,.2));
q(.3,.022,.03,0x2a2c2f,0,.125,.19);
/* wierzch: kontrolki, pokrętła, naklejka + rzeczy na wierzchu */
for(let i=0;i<3;i++)q(.028,.012,.02,0xd8402c,-.15+i*.034,.897,.06);cyl(.03,.012,0x2b2d30,.1,.897,.04,g);cyl(.017,.016,0x0b0b0b,.1,.899,.04,g);cyl(.018,.03,0x2b2d30,.03,.905,.05,g);q(.26,.003,.07,0xcfd3d6,0,.893,-.08);
const gl=q(.17,.03,.09,0x1a1a1a,.04,.915,.0);gl.rotation.y=.5;const cf=q(.07,.035,.07,0xc8e06a,-.12,.92,.02);cf.rotation.y=.4;
const sc=q(.07,.014,.035,0xd2231c,.08,.935,.06);sc.rotation.y=-.3;const sb=q(.14,.007,.014,0xcfd3d6,.05,.94,.06);sb.rotation.y=-.3;
const rl=q(.014,.016,.36,0xdadde0,.15,.93,.0);rl.rotation.y=.12;rl.rotation.z=.15;
/* pomarańczowy wąż gazowy */
{const cv_=new THREE.CatmullRomCurve3([[-.23,.2,-.06],[-.33,.12,.02],[-.45,.03,.14],[-.55,.025,.32],[-.72,.025,.3],[-.82,.025,.12]].map(p=>new THREE.Vector3(...p)));
 g.add(new THREE.Mesh(new THREE.TubeGeometry(cv_,28,.013,6),new THREE.MeshLambertMaterial({color:0xe8731a})))}
/* bęben z przedłużaczem 50 m (niebieskie gniazda) */
{const rl=(x,z)=>{cyl(.21,.015,0x2b2d30,x,.23,z-.09,g,Math.PI/2,0);cyl(.21,.015,0x2b2d30,x,.23,z+.09,g,Math.PI/2,0);cyl(.14,.17,0x101010,x,.23,z,g,Math.PI/2,0);q(.3,.03,.22,0x2b2d30,x,.015,z);q(.12,.07,.09,0x2f5fb0,x,.43,z);q(.03,.2,.03,0xd9531e,x-.22,.3,z)};rl(-.5,-.27)}
BL.push([hx-.28,hx+.28,hz-.22,hz+.22]);
window.__HEATER={on:false,gas:100,flame,glow:null};
const glow=new THREE.PointLight(0xff7a20,0,3.8);glow.position.set(hx,.95,hz+.42);scene.add(glow);window.__HEATER.glow=glow;
window.heaterToggle=function(){
 const H=window.__HEATER;if(!H)return;
 if(H.gas<=0){toast('Promiennik nie ma gazu.');return}
 H.on=!H.on;H.flame.visible=H.on;H.glow.intensity=H.on?1.8:0;
 if(H.on){tone(520,.12,'triangle',.12);toast('Promiennik gazowy włączony · gaz '+Math.round(H.gas)+'%.')}
 else{tone(260,.12,'triangle',.1);toast('Promiennik gazowy wyłączony.')}
};
Z.push({k:'heater',x:hx,z:hz,r:1.8,kind:'heater'});
label('Promiennik gazowy','#444',.38,hx,1.25,hz)})();
(window.__ANIM=window.__ANIM||[]).push(dt=>{
 const H=window.__HEATER;if(!H)return;
 if(H.on){H.gas=Math.max(0,H.gas-dt*.42);H.glow.intensity=1.8+Math.sin(S.t*18)*.35;
  H.flame.visible=true;H.flame.scale.y=.85+Math.sin(S.t*22)*.35;
  if(H.gas<=0){H.on=false;H.glow.intensity=0;H.flame.visible=false;toast('Promiennik: skończył się gaz.');tone(160,.35,'sawtooth',.12)}
 }else{H.glow.intensity=0;H.flame.visible=false}
});
/* ===== BLACHARNIA 1 – wnętrze odtworzone wg zdjęć ===== */
(function(){
const F=0xe4dfd1,GAL=0xaab2b8,GRN=0x1f5a3d,bx=(w,h,d,c,x,y,z,p)=>box(w,h,d,c,x,y,z,p);
const drawCanvasPanel=(w,h,pw,ph,fn,x,y,z,ry)=>{const c=document.createElement('canvas');c.width=pw;c.height=ph;fn(c.getContext('2d'));const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(x,y,z);m.rotation.y=ry||0;scene.add(m)};
const IMG=window.__IMG,PH=src=>{const im=new Image(),t=new THREE.Texture(im);im.onload=()=>{t.needsUpdate=true};im.src=src;return t},pl=(w,h,src,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:PH(src),side:2}));m.position.set(x,y,z);m.rotation.y=ry||0;scene.add(m);return m};
const chair=(x,z,ry,sc,bc)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);bx(.5,.09,.5,sc,0,.5,0,g);bx(.5,.6,.08,bc,0,.85,-.25,g);cyl(.03,.4,0x222222,0,.25,0,g);[0,1,2].forEach(i=>{bx(.55,.03,.05,0x222222,0,.06,0,g).rotation.y=i*1.047});[-.28,.28].forEach(s=>bx(.05,.2,.4,0x222222,s,.62,0,g))};
/* sufit OSB + 2 panele LED */
{const x0=13.4,x1=19.9,z0=10.6,z1=19.4,hi=3.9,lo=3.34,a=Math.atan2(hi-lo,x1-x0),yc=x=>hi-(x-x0)*(hi-lo)/(x1-x0);
const c=bx(Math.hypot(x1-x0,hi-lo),.04,z1-z0,0xffffff,(x0+x1)/2,(hi+lo)/2-.12,(z0+z1)/2);c.rotation.z=-a;c.material=woodMat(6);
[[14.6,13.4],[17.4,16.2]].forEach(([x,z])=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.6,.03,.6),new THREE.MeshBasicMaterial({color:0xffffff}));p.position.set(x,yc(x)-.16,z);p.rotation.z=-a;scene.add(p)})}
/* okna: poprzeczka, krzyżowa szprosa w skrzydle uchylnym, parapet */
[11.78,13.28,16.72,18.22].forEach(c=>{bx(.08,.03,1.2,F,13.4,1.3,c);bx(.12,.07,1.2,F,13.4,1.75,c);bx(.1,.55,.03,F,13.4,2.03,c);bx(.1,.03,1.2,F,13.4,2.03,c);bx(.22,.04,1.3,F,13.5,.88,c)});
/* brama zabudowana czarnymi płytami z talerzykami */
{const gx=16.5;bx(2.6,2.8,.1,0x2b2d30,gx,1.4,10.74);{const t=pl(2.6,2.5,IMG.gate,gx,1.5,10.795).material.map;t.wrapT=THREE.MirroredRepeatWrapping;t.repeat.set(1,2)}
BL.push([15.2,17.8,10.45,10.8]);/* zewnętrzna strona bramy: czarne płyty z talerzykami jak od wewnątrz + zasuwa z kłódką na środku */{const t2=pl(2.6,2.5,IMG.gate,gx,1.5,10.67,Math.PI).material.map;t2.wrapT=THREE.MirroredRepeatWrapping;t2.repeat.set(1,2)}bx(.6,.07,.02,0x4a4f55,gx-.1,1.05,10.65);bx(.5,.03,.03,0xaab0b6,gx-.08,1.05,10.625);bx(.03,.08,.03,0x2a2d30,gx-.32,1.05,10.6);bx(.05,.11,.04,0x4a4f55,gx-.26,1.05,10.64);bx(.05,.11,.04,0x4a4f55,gx-.14,1.05,10.64);bx(.07,.15,.045,0x4a4f55,gx+.03,1.05,10.635);bx(.11,.13,.055,0xc9a227,gx,.93,10.6);bx(.07,.02,.056,0x3a3a3a,gx,.9,10.6);{const sh=new THREE.Mesh(new THREE.TorusGeometry(.035,.009,6,14,Math.PI),new THREE.MeshBasicMaterial({color:0xb8bcc0}));sh.position.set(gx,.995,10.6);scene.add(sh)}}
/* regał ocynkowany Budmat z arkuszami */
{const cx=16.5,cz=11.55,L=3.0,D=1.2,H=1.95,ys=[.17,.42,.74,1.06,1.38,1.7],cl=[0x8e3328,0xe0ddd2,0x5a3a30,0xd6d0bc,0x202326,0x3a3f45];
[-1,1].forEach(sx=>[-1,1].forEach(sz=>bx(.06,H,.06,GAL,cx+sx*(L/2-.03),H/2,cz+sz*(D/2-.03))));
ys.forEach((y,i)=>{[-1,1].forEach(s=>{bx(L,.07,.04,GAL,cx,y,cz+s*(D/2-.02));bx(.04,.07,D,GAL,cx+s*(L/2-.02),y,cz)});bx(L,.02,D,0x7a8086,cx,y-.04,cz);bx(L-.12,.05,D-.1,cl[i],cx,y+.03,cz)});
pl(3.0,1.48,IMG.rack,cx,1.28,cz+D/2+.012);label('Regał na arkusze blachy płaskiej','#4a525a',.3,cx,2.45,cz);
BL.push([cx-L/2-.05,cx+L/2+.05,cz-D/2-.05,cz+D/2+.05])}
/* wieszaki z kurtkami przy bramie, nożyce do gałęzi */
bx(.5,.03,.03,0x222222,14.0,1.7,10.7);bx(.3,.75,.1,0x3a3f45,13.9,1.3,10.76);bx(.32,.85,.12,0x4a2c25,14.2,1.25,10.77);
bx(.3,.75,.08,0x1c2230,18.5,1.3,10.77);bx(.28,.7,.08,0x1c2230,18.9,1.3,10.77);bx(.03,1.1,.03,0xe07a1f,18.25,1.35,10.74);
/* kącik: butla Gaspol, kosz-popielnica, fotel */
cyl(.16,.5,0x2a6fc4,18.85,.3,11.25);cyl(.1,.07,0x2a6fc4,18.85,.58,11.25);cyl(.09,.06,0xeeeeee,18.85,.64,11.25);cyl(.1,.65,0x1a1a1a,19.45,.35,11.2);cyl(.1,.02,0xb0b4b8,19.45,.69,11.2);
chair(19.2,12.3,-Math.PI/2,0x1c1c1e,0x1c1c1e);bx(.05,.1,.5,0x2a6b3a,19.3,.62,12.3);
/* oparte o ścianę graﬁtowe obróbki */
[13.5,13.8,14.1].forEach((z,i)=>bx(.05,2.1,.3,[0x4a4f55,0x3a3f45,0x5a6066][i],19.72-i*.01,1.05,z).rotation.z=-.05);BL.push([19.3,19.8,13.3,14.3]);
/* ręcznik, plecak, płaszcze */
bx(.05,.5,.3,0x6b5a45,19.72,1.5,14.5);bx(.2,.5,.3,0x8a8d8f,19.66,1.4,14.9);bx(.06,.2,.22,0x3fa83a,19.54,1.25,14.9);bx(.1,1.0,.35,0xcdbf9f,19.65,1.1,15.3);bx(.12,.9,.4,0x1c2733,19.62,1.15,15.6);
/* szafa, szafka i regał z narzędziami – zdjęcie */
BL.push([19.2,19.9,17.25,19.2]);/* płaskie zdjęcie mebli zastąpione bryłami 3D (blok MEBLE ZE ZDJĘĆ) */
bx(.5,.3,.4,0xf2efe8,18.7,.17,17.3).rotation.y=.2;
/* stół z jutą + gilotyna ręczna */
/* stół 1 (zmniejszony: 2,4 x 1,2 m) przy giętarce */
{const tx=16.4,tz=15.2,lx=2.4,dz=1.2;
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>bx(.14,.9,.14,0x6b4a2c,tx+a*(lx/2-.1),.45,tz+b*(dz/2-.1)));
bx(lx,.1,dz,0x806348,tx,.93,tz);[-1,1].forEach(q=>bx(lx-.2,.12,.06,0x6b4a2c,tx,.55,tz+q*(dz/2-.1)));
const tt=PH(IMG.tbl);tt.anisotropy=8;const top=new THREE.Mesh(new THREE.PlaneGeometry(lx,dz),new THREE.MeshBasicMaterial({map:tt,color:0xe2e2e2}));top.rotation.set(-Math.PI/2,0,Math.PI);top.position.set(tx,.983,tz);scene.add(top);
bx(lx,.03,.02,0x9a4a30,tx,.955,tz+dz/2+.01);bx(.02,.03,dz,0x9a4a30,tx+lx/2+.01,.955,tz);bx(.02,.03,dz,0x9a4a30,tx-lx/2-.01,.955,tz);
bx(.42,.004,.3,0xf4f4f0,tx-.6,.988,tz-.1).rotation.y=.12;bx(.3,.03,.1,0x25272a,tx-.52,1.0,tz-.08).rotation.y=-.3;bx(.2,.03,.09,0x2a2c2f,tx-.4,1.0,tz-.02).rotation.y=.5;
BL.push([tx-lx/2,tx+lx/2,tz-dz/2,tz+dz/2]);
/* paleta pod stołem + karton Wavin na palecie (jak na zdjęciu) */
{const px=tx-.1,pz=tz,PW=0xb08a50;[-.33,0,.33].forEach(d=>bx(1.2,.09,.08,PW,px,.07,pz+d));
for(let i=0;i<7;i++)bx(.1,.022,.8,PW,px-.54+i*.18,.125,pz);[-.52,0,.52].forEach(d=>bx(.12,.02,.8,PW,px+d,.01,pz));
const wt=PH(IMG.wavin),cb=0xc9a572,mats=[cb,cb,cb,cb,cb,new THREE.MeshBasicMaterial({map:wt,color:0xe8e8e8})].map(m=>typeof m=='number'?new THREE.MeshLambertMaterial({color:m}):m);
const cm=new THREE.Mesh(new THREE.BoxGeometry(.7,.5,.55),mats);cm.position.set(px-.1,.14+.25,pz);cm.rotation.y=.08;scene.add(cm);
bx(.5,.012,.35,0x1f2226,px-.1,.645,pz).rotation.y=.08}}
/* ===== układ wg szkicu (od giętarki w stronę regału): stół 2 (krzesła na końcach) – gilotyna – stół 3 – regał ===== */
{const WD=0x6b4a2c,GN=0x1d4a32,GD=0x142f21,RD=0x6b2a22,SS=0xb8bcc0,cx=16.4,
 mk=(w,h,d,c,x,y,z)=>bx(w,h,d,c,x,y,z),
 tbl=(tz,lx,dz)=>{
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>mk(.12,.9,.12,WD,cx+a*(lx/2-.1),.45,tz+b*(dz/2-.1)));
  mk(lx,.1,dz,0x82634a,cx,.93,tz);mk(lx+.02,.03,dz+.02,0x6e533d,cx,.875,tz);
  [-1,1].forEach(q=>mk(lx-.2,.06,.06,WD,cx,.4,tz+q*(dz/2-.1)));
  [-1,1].forEach(q=>{mk(.06,.06,dz-.2,WD,cx+q*(lx/2-.1),.4,tz);mk(.04,.07,dz-.1,WD,cx+q*(lx/2-.03),.5,tz).rotation.x=.6;mk(.04,.07,dz-.1,WD,cx+q*(lx/2-.03),.5,tz).rotation.x=-.6});
  BL.push([cx-lx/2,cx+lx/2,tz-dz/2,tz+dz/2])};
 /* stół 2 (od strony giętarki) i stół 3 (od strony regału) */
 tbl(18.55,2.4,1.2);tbl(13.3,1.8,1.2);
 /* blachy na blatach */
 mk(1.5,.012,.8,0xc4cbd0,cx+.1,.99,18.6);mk(1.6,.012,.12,0xe3b79c,cx,.995,18.3);mk(1.0,.012,.35,0x3a3f45,cx-.2,1.003,18.75);
 mk(1.2,.012,.9,0x8f979c,cx-.1,.99,13.3);mk(.8,.012,.5,0xc4cbd0,cx+.3,.998,13.45);
 /* gilotyna ręczna między stołami: szersza (2,4 m – jak stół 1), działająca: E = cięcie (ruchoma belka nożowa + dźwignia + odcięty pasek) */
 {const gz=14.225,L=2.4,hl=L/2-.07;
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>mk(.08,.9,.08,GN,cx+a*(L/2-.1),.45,gz+b*.25));
  mk(L,.08,.62,GN,cx,.94,gz);[-.25,.25].forEach(q=>mk(L-.1,.05,.05,GN,cx,.4,gz+q));
  mk(L-.1,.05,.08,SS,cx,1.0,gz-.05);
  [-1,1].forEach(q=>mk(.14,.75,.4,GN,cx+q*hl,1.355,gz-.05));
  mk(L-.3,.1,.08,RD,cx,1.12,gz+.1);
  for(let i=0;i<11;i++)mk(.035,.035,.035,SS,cx-1.0+i*.2,1.1,gz+.15);
  mk(L-.2,.5,.03,GN,cx,1.2,gz-.33).rotation.x=.25;
  mk(1.8,.012,.42,0xb9c0c6,cx-.15,.99,gz+.24);
  const dn=new THREE.Group();dn.position.set(cx,0,gz);scene.add(dn);(window.__DYN=window.__DYN||[]).push(dn);
  const bg=new THREE.Group();dn.add(bg);bx(L-.3,.2,.14,GN,0,1.65,-.05,bg);bx(L-.3,.12,.05,SS,0,1.5,.03,bg);bx(L-.3,.04,.03,0xd0452a,0,1.58,.045,bg);
  const lv=new THREE.Group();lv.position.set(hl,1.62,-.05);lv.rotation.z=-.25;dn.add(lv);bx(.05,.95,.05,0x2b2b2b,0,.475,0,lv);bx(.2,.07,.07,0x111111,.05,.95,0,lv);
  const oc=bx(L-.5,.012,.1,0xc9ced2,0,1.0,.22,dn);oc.visible=false;
  const G={t:-1,cut:0};
  window.guilCut=function(){if(G.t>=0)return;G.t=0;G.cut=0;tone(110,.2,'sawtooth',.1,70)};
  (window.__ANIM=window.__ANIM||[]).push(dt=>{if(G.t<0)return;G.t+=dt;const T=G.t,d=T<.4?T/.4:T<.5?1:Math.max(0,1-(T-.5)/.5),e=d*d*(3-2*d);
   bg.position.y=-.34*e;lv.rotation.z=-.25-1.1*e;
   if(T>=.4&&!G.cut){G.cut=1;oc.visible=true;oc.position.set(0,1.0,.22);oc.rotation.set(0,0,0);S.score+=1;tone(1800,.07,'square',.07,900);tone(140,.12,'square',.16,90);toast('Gilotyna: ucięto pasek blachy.')}
   if(G.cut){const o=T-.4;oc.position.y=Math.max(.03,1.0-4.9*o*o);oc.position.z=.22+Math.min(o,.45)*.5;oc.rotation.x=Math.min(o*2.2,1.4)}
   if(T>1.8){G.t=-1;oc.visible=false;bg.position.y=0;lv.rotation.z=-.25}});
  Z.push({k:'guil',x:cx,z:gz,r:2.5,kind:'guil'});
  BL.push([cx-L/2-.05,cx+L/2+.05,gz-.325,gz+.325])}
 /* krzesła na obu końcach stołu 2 */
 chair(14.8,15.2,1,0,0x1c1c1e);mk(.5,.07,.5,0x2c5a3c,14.8,.57,15.2);BL.push([14.55,15.05,14.9,15.5]);
 chair(18.0,15.2,-1,0,0x1c1c1e);mk(.5,.07,.5,0x2c5a3c,18.0,.57,15.2);BL.push([17.75,18.25,14.9,15.5])}
/* (krzesło przy szafie) */
{chair(19.45,16.85,-Math.PI/2,0x8a5a2b,0x8a5a2b);bx(.5,.05,.5,0x9c2a2a,19.45,.56,16.85)}
/* krzesło przy stole 2 przeniesione niżej (układ ze szkicu) */
/* giętarka (zaginarka ręczna) – odtworzona wg zdjęć: belka z oryginalnymi teksturami (płyta górna z listwą + front z żółtymi przetarciami), rama, korba, dźwignia, niebieska rura, listwa z hakami (wycięte ze zdjęcia), hełm na słupku */
/* pierwsza giętarka usunięta – jedna giętarka stoi przy stole (jak na zdjęciu), haki wiszą nad stołem */

/* druga giętarka (ZGR 2W) po drugiej stronie stołu – przodem do blatu, jak na zdjęciu */
{const cx=16.4,cz=17.6,g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=0;scene.add(g);
const bb=(w,h,d,c,x,y,z,rx,rz,ry)=>{const m=bx(w,h,d,c,x,y,z,g);if(rx)m.rotation.x=rx;if(rz)m.rotation.z=rz;if(ry)m.rotation.y=ry;return m};
const strut=(x1,y1,x2,y2,z,t,c)=>bb(Math.hypot(x2-x1,y2-y1),t,t,c,(x1+x2)/2,(y1+y2)/2,z,0,Math.atan2(y2-y1,x2-x1));
const tx=src=>{const t=PH(src);t.anisotropy=8;return t};
const qd=(tex,TL,TR,BR,BL,col)=>{const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute([...TL,...TR,...BR,...BL],3));ge.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,1,1,1,0,0,0],2));ge.setIndex([0,2,1,0,3,2]);ge.computeVertexNormals();const m=new THREE.Mesh(ge,new THREE.MeshBasicMaterial({map:tex,side:2,color:col||0xe2e2e2}));g.add(m);return m};
const GR=0x1d4a32,GD=0x142f21,WD=0x7d6040,WL=0xb98f5f;
/* korpus: przekrój (z,y) – płyta górna opada ku przodowi, wąska listwa, front belki zaginającej; materiał ciemnozielony */
const sh=new THREE.Shape();[[.30,.72],[.30,1.24],[-.17,1.04],[-.23,1.01],[-.27,.98],[-.255,.74],[-.20,.70]].forEach(([z,y],i)=>i?sh.lineTo(z,y):sh.moveTo(z,y));
const eg=new THREE.ExtrudeGeometry(sh,{depth:2.2,bevelEnabled:false});eg.rotateY(-Math.PI/2);eg.translate(1.1,0,0);
g.add(new THREE.Mesh(eg,new THREE.MeshLambertMaterial({color:0x17331f,side:2})));
/* tekstury ze zdjęcia: płyta górna ze srebrną listwą oraz front z żółtymi przetarciami farby, naklejkami i trójkątem ostrzegawczym */
qd(tx(IMG.bTop),[1.09,1.246,.30],[-1.09,1.246,.30],[-1.09,1.006,-.235],[1.09,1.006,-.235]);
qd(tx(IMG.bFront),[.98,.995,-.266],[-.94,.995,-.266],[-.94,.738,-.261],[.98,.738,-.261]);
/* płyty czołowe, dolna listwa i ciemny wspornik na wschodnim końcu */
bb(.035,.56,.62,GR,1.118,.97,.01);bb(.035,.56,.62,GR,-1.118,.97,.01);
bb(2.14,.025,.06,0x244d33,0,.705,-.215);bb(.05,.13,.1,0x1b1d1f,-1.14,1.17,-.02);
/* rama zachodnia (przy drzwiach): dwie nogi ze stopami, poprzeczka, ukośny zastrzał do belki, siłownik gazowy */
bb(.07,.72,.05,GR,1.06,.42,-.27);bb(.05,.72,.05,GR,1.05,.42,.25);bb(.04,.04,.55,GR,1.06,.62,0);
bb(.14,.012,.14,GR,1.06,.056,-.27);bb(.12,.012,.12,GR,1.05,.056,.25);
strut(.39,.70,.99,.30,-.27,.05,GR);
cyl(.014,.5,0x151515,1.17,.52,-.31,g);cyl(.008,.18,0xc8c8c8,1.17,.8,-.31,g);
/* rama wschodnia: nogi, kozioł z zastrzałem na deskach, czarny siłownik */
bb(.05,.72,.05,GR,-1.04,.42,-.27);bb(.05,.72,.05,GR,-1.03,.42,.25);bb(.04,.04,.55,GR,-1.03,.62,0);
strut(-.63,.70,-.97,.30,-.27,.04,GR);strut(-1.03,.45,-.86,.12,-.27,.03,GR);
cyl(.009,.5,0x151515,-1.17,.45,-.31,g);
/* korba (ratchet) przy wschodnim… zachodnim końcu: oś, czerwone koło, wspornik */
bb(.1,.1,.12,GD,1.2,.9,-.22);cyl(.02,.36,0x9a9a98,1.3,.92,-.2,g,0,Math.PI/2);
cyl(.085,.03,0xc0392b,1.24,.92,-.24,g,0,Math.PI/2);cyl(.05,.03,0xa82e22,1.34,.9,-.24,g,0,Math.PI/2);cyl(.014,.16,0x1c1c1c,1.28,.8,-.26,g,0,.3);
/* niebieska rura-dźwignia na dwóch pionowych ramionach pod belką (lekko pochylona) */
{const tg=new THREE.Group();tg.position.set(-.06,.35,-.33);tg.rotation.z=-.055;g.add(tg);cyl(.02,1.86,0x2aa7e0,0,0,0,tg,0,Math.PI/2)}
cyl(.013,.44,GR,.82,.5,-.30,g);cyl(.013,.38,GR,-.25,.52,-.30,g);
/* długa dźwignia z gumowym chwytem na wschodnim końcu (opada w dół i w bok) */
strut(-1.12,.82,-1.38,.66,-.18,.03,0x2a2a2a);strut(-1.38,.66,-1.52,.58,-.18,.045,0x161616);
/* szekla z hakiem i okrągła piasta na końcu korbowym (ZGR 2W) */
{const sk=new THREE.Mesh(new THREE.TorusGeometry(.05,.013,6,14,Math.PI*1.45),new THREE.MeshLambertMaterial({color:0xb8bcc0,side:2}));sk.position.set(1.24,.6,-.2);sk.rotation.set(0,Math.PI/2,Math.PI);g.add(sk);cyl(.015,.09,0xb8bcc0,1.24,.66,-.2,g,0,Math.PI/2);cyl(.09,.04,0x1d4a32,1.14,.95,-.1,g,0,Math.PI/2);cyl(.03,.05,0xb8bcc0,1.17,.95,-.1,g,0,Math.PI/2)}
/* hełm na słupku z foliową torebką – zamocowany przy końcu z korbą giętarki, jak na zdjęciu (jedzie razem z giętarką) */
{const hx=1.45,hz=-.12;cyl(.02,.72,GRN,hx,1.21,hz,g);
const bag=new THREE.Mesh(new THREE.CylinderGeometry(.075,.06,.3,10),new THREE.MeshLambertMaterial({color:0xdfe8ee,transparent:true,opacity:.38,side:2}));bag.position.set(hx,1.4,hz);g.add(bag);bx(.11,.13,.08,0x2c2c2e,hx,1.38,hz,g).rotation.y=.4;
const h=new THREE.Mesh(new THREE.SphereGeometry(.15,14,9,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0xf26a1b,side:2}));h.scale.set(1,.88,1.05);h.position.set(hx,1.58,hz);g.add(h);cyl(.165,.014,0xf26a1b,hx,1.58,hz,g)}
BL.push([cx-1.3,cx+1.3,cz-.45,cz+.6])}

/* listwa z hakami nad giętarką – haki wycięte z oryginalnego zdjęcia (płaskie, półprzezroczyste tło) */
{bx(1.62,.04,.03,0xc9a56a,16.71,1.535,19.195);
const hm=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.29),new THREE.MeshBasicMaterial({map:(()=>{const t=PH(IMG.hooks);t.anisotropy=8;return t})(),transparent:true,alphaTest:.25,side:2,color:0xcfcfcf,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));hm.renderOrder=5;hm.position.set(16.7,1.415,19.165);hm.rotation.y=Math.PI;scene.add(hm)}
/* słupek z hełmem przeniesiony na giętarkę */
/* blacha ocynkowana przy drzwiach, termometr, łańcuch, brązowa blacha, zegar */

bx(.05,.24,.015,0xe6e3d6,17.8,1.8,19.205);bx(.012,.15,.016,0xc0272d,17.8,1.78,19.2);
for(let i=0;i<15;i++)bx(.025,.04,.012+(i%2)*.01,0x2b2b2b,17.8,1.78-i*.034,19.205);
bx(.28,1.65,.02,0x51483c,15.7,.83,19.2).rotation.x=.04;
{const cc=document.createElement('canvas');cc.width=cc.height=256;const cg=cc.getContext('2d'),ct=new THREE.CanvasTexture(cc);
const drawClk=()=>{let gh=7;try{if(S.gh!==undefined)gh=S.gh}catch(e){}const h=gh%12,mn=(gh%1)*60;cg.clearRect(0,0,256,256);cg.fillStyle='#b8392b';cg.beginPath();cg.arc(128,128,120,0,6.2832);cg.fill();cg.strokeStyle='#cfd3d6';cg.lineWidth=14;cg.stroke();
 cg.fillStyle='#fff';cg.font='bold 21px system-ui';cg.textAlign='center';cg.textBaseline='middle';cg.fillText('VELUX',128,80);
 for(let i=1;i<=12;i++){const a=i*Math.PI/6;cg.font='bold 17px system-ui';cg.fillText(i,128+Math.sin(a)*96,128-Math.cos(a)*96)}
 cg.strokeStyle='#fff';cg.lineCap='round';const hand=(a,l,w)=>{cg.lineWidth=w;cg.beginPath();cg.moveTo(128,128);cg.lineTo(128+Math.sin(a)*l,128-Math.cos(a)*l);cg.stroke()};
 hand((h+mn/60)/12*6.2832,52,8);hand(mn/60*6.2832,82,5);cg.fillStyle='#fff';cg.beginPath();cg.arc(128,128,7,0,6.3);cg.fill();ct.needsUpdate=true};
drawClk();const cm=new THREE.Mesh(new THREE.PlaneGeometry(.44,.44),new THREE.MeshBasicMaterial({map:ct,transparent:true}));cm.position.set(16.55,2.45,19.185);cm.rotation.y=Math.PI;scene.add(cm);
let lastM=-1;(window.__ANIM=window.__ANIM||[]).push(()=>{const m=Math.floor((S.gh||0)*60);if(m!==lastM){lastM=m;drawClk()}})}
/* nagrzewnica Zelmer przy regale */
cyl(.17,.5,0xe8c21a,14.9,.3,12.6,null,0,Math.PI/2);

bx(.03,1.6,.1,0xb08a52,19.1,.85,14.0).rotation.z=-.5;bx(.2,.06,.04,0x333333,18.78,.08,14.0);
bx(.02,1.2,.9,0xbf9a6a,19.55,.65,13.9).rotation.z=-.35;bx(.01,1.9,.45,0xdfe6ea,19.6,1.0,13.4).rotation.z=-.07;
bx(.06,2.0,.07,0x3a3f45,19.55,1.0,12.85);bx(.05,.12,.1,0xf2f2f2,19.72,1.2,12.7);
/* ===== BLACHARNIA 1 – elementy ze zdjęcia: blat, pudło Wavin, tablica korkowa, płyta przy ścianie ===== */
{const tx=16.4,tz=18.45;
/* karton Wavin usunięty */
{const bt=PH(IMG.corkB);bt.anisotropy=8;const cp=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.38),new THREE.MeshBasicMaterial({map:bt,color:0xf0f0f0}));cp.rotation.y=Math.PI/2;cp.position.set(13.592,1.5,15.0);scene.add(cp);bx(.06,.035,1.0,0x222222,13.6,.8,15.0)}
bx(.04,1.9,.4,0x3b2f2b,13.62,.95,10.98).rotation.z=.05;{const cl=new THREE.Mesh(new THREE.PlaneGeometry(.33,.99),new THREE.MeshBasicMaterial({map:(()=>{const t=PH(IMG.cal);t.anisotropy=8;return t})(),color:0xffffff}));cl.position.set(15.2,1.45,19.205);cl.rotation.y=Math.PI;scene.add(cl)}}
/* niebieskie drzwi z kratą (zdjęcie): framuga w ścianie OSB, skrzydło z zawiasami po zachodniej stronie, otwiera się na zewnątrz, gdy ktoś podejdzie */
{const BLU=0x1a3a96,zc=19.4,xa=17.85,xb=19.25,wd=xb-xa,lw=wd-.2,lh=2.0;
/* ściana OSB po obu stronach framugi (otwór zawężony do szerokości drzwi) + nadproże */
const wall=(x0,x1,y0,y1)=>{const m=bx(x1-x0,y1-y0,.3,0xffffff,(x0+x1)/2,(y0+y1)/2,zc);m.material=window.__sheet(x1-x0,y0,y1);const c=bx(x1-x0,y1-y0,.03,0xffffff,(x0+x1)/2,(y0+y1)/2,zc-.165);c.material=woodMat(Math.max(.4,(x1-x0)/1.3));c.material.map.repeat.y=2.4*(y1-y0)/3.2;return m};
wall(17.2,xa,0,3.2);wall(xb,19.8,0,3.2);wall(xa,xb,2.15,3.2);
BL.push([17.2,xa,zc-.15,zc+.15],[xb,19.8,zc-.15,zc+.15]);
/* niebieska framuga + próg */
bx(.1,2.15,.34,BLU,xa+.05,1.075,zc);bx(.1,2.15,.34,BLU,xb-.05,1.075,zc);bx(wd,.1,.34,BLU,(xa+xb)/2,2.1,zc);bx(wd,.04,.42,0x9a9a94,(xa+xb)/2,.02,zc);
/* skrzydło na zawiasie (ruchome – poza scalaniem brył) */
const piv=new THREE.Group();piv.position.set(xa+.1,0,zc);scene.add(piv);(window.__DYN=window.__DYN||[]).push(piv);
bx(lw,lh,.05,BLU,lw/2,.04+lh/2,0,piv);
const mk=mir=>{const t=PH(IMG.door2);t.anisotropy=8;if(mir){t.repeat.x=-1;t.offset.x=1}return new THREE.MeshBasicMaterial({map:t,color:0xf4f4f4})};
const fi=new THREE.Mesh(new THREE.PlaneGeometry(lw,lh),mk(0));fi.position.set(lw/2,.04+lh/2,-.026);fi.rotation.y=Math.PI;piv.add(fi);
const fo=new THREE.Mesh(new THREE.PlaneGeometry(lw,lh),mk(1));fo.position.set(lw/2,.04+lh/2,.026);piv.add(fo);
const D={name:'Drzwi blacharni 1',x:(xa+xb)/2,z:zc,bl:[xa,xb,zc-.15,zc+.15],open:false};(window.__DOORS=window.__DOORS||[]).push(D);const doorBL=D.bl;let ang=0,doorSaved=null;(window.__ANIM=window.__ANIM||[]).push(dt=>{const dx=piv.position.x+lw/2,dz=piv.position.z+.4;let d=Math.hypot(P.x-dx,P.z-dz);
 const ck=q=>{if(q&&q.parent){const dd=Math.hypot(q.position.x-dx,q.position.z-dz);if(dd<d)d=dd}};
 try{S.npcs.forEach(n=>ck(n.o));WK.forEach(w=>ck(w.o));ck(mar.o);ck(SEB.p)}catch(e){}
 const target=D.open?-1.9:0;ang+=(target-ang)*Math.min(1,dt*7);if(Math.abs(target-ang)<.002)ang=target;piv.rotation.y=ang});
window.__blach1DoorHint=P=>Math.hypot(P.x-D.x,P.z-D.z)<2.7?(D.open?'Blacharnia 1 · [E] Zamknij drzwi':'Blacharnia 1 · [E] Otwórz drzwi'):'';
window.__blach1Door=P=>{if(Math.hypot(P.x-D.x,P.z-D.z)>2.7)return false;if(D.open){if(Math.abs(P.x-D.x)<.85&&Math.abs(P.z-D.z)<1.0){toast('Odsuń się od przejścia, aby zamknąć drzwi.');return true}if(doorSaved)doorBL.splice(0,4,...doorSaved);D.open=false;toast('Drzwi Blacharni 1 zamknięte.')}else{doorSaved=doorBL.slice();doorBL.fill(0);D.open=true;toast('Drzwi Blacharni 1 otwarte.')}return true};
label('Drzwi (E)','#444',.12,D.x,1.04,zc-.32);
}

/* Wczytywanie prawdziwych modeli butli z folderu dodatki/ repozytorium. */
window.__addGasCylinderModel=async function(parent,name,x,y,z,targetH,paintColor=0x245b91){
 try{
  const gltf=await window.ghLoadGLBRaw("dodatki",name);if(!gltf||!gltf.scene)return;
  const model=gltf.scene.clone(true);model.updateMatrixWorld(true);
  let bb=new THREE.Box3().setFromObject(model),sz=bb.getSize(new THREE.Vector3());
  if(!isFinite(sz.y)||sz.y<.001)return;
  const k=targetH/sz.y;model.scale.setScalar(k);model.updateMatrixWorld(true);
  bb.setFromObject(model);model.position.set(x-bb.getCenter(new THREE.Vector3()).x,y-bb.min.y,z-bb.getCenter(new THREE.Vector3()).z);
  const paint=new THREE.Color(paintColor);
  model.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;
   const mats=Array.isArray(o.material)?o.material:[o.material];
   const clean=mats.map(src=>{const m=src.clone();m.color=paint.clone();m.map=null;m.emissiveMap=null;
    if(m.emissive&&m.emissive.set)m.emissive.set(0x000000);m.emissiveIntensity=0;
    m.metalness=.12;m.roughness=.78;m.envMapIntensity=.28;m.needsUpdate=true;return m;});
   o.material=Array.isArray(o.material)?clean:clean[0];
  });
  parent.add(model);
 }catch(e){console.warn("Butla gazowa – błąd modelu:",name,e);}
};
/* klatka-stojak na butle gazowe propan-butan: na wprost, pomiedzy biurem a GEBELS (x=-11.8, z=-6.4, przesuniety w strone magazynu/frontu), obrocony o 90° (dluzszy bok wzdluz osi z), drzwi na wschod */
(function(){const cx=-11.8,cz=-6.4,L=2.2,D=.9,H=1.9,GAL=0xaab2b8,g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=Math.PI/2;scene.add(g);const q=(w,h,d,c,x,y,z,p)=>box(w,h,d,c,x,y,z,p||g);
[-1,1].forEach(sx=>[-1,1].forEach(sz=>q(.06,H,.06,GAL,sx*(L/2-.03),H/2,sz*(D/2-.03))));
q(.06,H,.06,GAL,0,H/2,D/2-.03);q(.06,H,.06,GAL,0,H/2,-(D/2-.03));
[.06,1.0,H-.03].forEach(y=>{[-1,1].forEach(sz=>q(L,.05,.05,GAL,0,y,sz*(D/2-.03)));[-1,0,1].forEach(sx=>q(.05,.05,D,GAL,sx*(L/2-.03),y,0))});
q(L-.1,.02,D-.1,0x8c9298,0,.03,0);q(L-.1,.02,D-.1,0x8c9298,0,.96,0);
[-1,1].forEach(sx=>[.5,1.45].forEach(y=>q(.04,.04,D,GAL,sx*(L/2-.03),y,0)));
[.5,1.45].forEach(y=>q(L,.04,.04,GAL,0,y,-(D/2-.03)));
const col=[[0x245b91,0x202a34,0x202a34,0x202a34,0x245b91],[0x2879b8,0x1c4f83,0x1c4f83,0x1c4f83,0x2879b8]];
[[.07,0],[.96,1]].forEach(([by,lv])=>[-.2,.2].forEach(zz=>col[lv].forEach((c,i)=>{const x=-.76+i*.38;window.__addGasCylinderModel(g,((i+lv)%3===0)?"gas_bomb.glb":"gas_cylinder.glb",x,by,zz,.78,c)})));
[-1,1].forEach(sx=>{const h=new THREE.Group();h.position.set(sx*(L/2),0,D/2);h.rotation.y=sx<0?-1.5:1.5;g.add(h);const w=L/2-.03,f=(ww,hh,dd,x,y)=>q(ww,hh,dd,GAL,x,y,0,h),dir=-sx;
f(.05,H-.1,.05,dir*.0,H/2);f(.05,H-.1,.05,dir*w,H/2);f(w,.05,.05,dir*w/2,.12);f(w,.05,.05,dir*w/2,H-.1);f(w,.04,.04,dir*w/2,1.0);f(.04,H-.2,.04,dir*w/2,H/2)});
label('Butle gazowe – propan-butan','#a23a1f',.34,cx,2.5,cz);
BL.push([cx-D/2-.05,cx+D/2+.05,cz-L/2-.05,cz+L/2+.05])})();
/* drugi, mniejszy stojak na butle (3 kolumny) – tuz obok pierwszego, od strony GEBELS */
(function(){const cx=-11.8,cz=-8.4,L=1.5,D=.9,H=1.9,GAL=0xaab2b8,g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=Math.PI/2;scene.add(g);const q=(w,h,d,c,x,y,z,p)=>box(w,h,d,c,x,y,z,p||g);
[-1,1].forEach(sx=>[-1,1].forEach(sz=>q(.06,H,.06,GAL,sx*(L/2-.03),H/2,sz*(D/2-.03))));
q(.06,H,.06,GAL,0,H/2,D/2-.03);q(.06,H,.06,GAL,0,H/2,-(D/2-.03));
[.06,1.0,H-.03].forEach(y=>{[-1,1].forEach(sz=>q(L,.05,.05,GAL,0,y,sz*(D/2-.03)));[-1,0,1].forEach(sx=>q(.05,.05,D,GAL,sx*(L/2-.03),y,0))});
q(L-.1,.02,D-.1,0x8c9298,0,.03,0);q(L-.1,.02,D-.1,0x8c9298,0,.96,0);
[-1,1].forEach(sx=>[.5,1.45].forEach(y=>q(.04,.04,D,GAL,sx*(L/2-.03),y,0)));
[.5,1.45].forEach(y=>q(L,.04,.04,GAL,0,y,-(D/2-.03)));
const col=[[0x245b91,0x202a34,0x245b91],[0x2879b8,0x1c4f83,0x2879b8]];
[[.07,0],[.96,1]].forEach(([by,lv])=>[-.2,.2].forEach(zz=>col[lv].forEach((c,i)=>{const x=-.38+i*.38;window.__addGasCylinderModel(g,"nis_gas_cylinder.glb",x,by,zz,.78,c)})));
[-1,1].forEach(sx=>{const h=new THREE.Group();h.position.set(sx*(L/2),0,D/2);h.rotation.y=sx<0?-1.5:1.5;g.add(h);const w=L/2-.03,f=(ww,hh,dd,x,y)=>q(ww,hh,dd,GAL,x,y,0,h),dir=-sx;
f(.05,H-.1,.05,dir*.0,H/2);f(.05,H-.1,.05,dir*w,H/2);f(w,.05,.05,dir*w/2,.12);f(w,.05,.05,dir*w/2,H-.1);f(w,.04,.04,dir*w/2,1.0);f(.04,H-.2,.04,dir*w/2,H/2)});
BL.push([cx-D/2-.05,cx+D/2+.05,cz-L/2-.05,cz+L/2+.05])})();
/* maly otwarty kontener na odpady z blach – od strony okien blacharni 1 */
(function(){const cx=12.1,cz=15.7,W=1.5,L=3.0,H=1.0,y0=.18,t=.08,C=0x7a3b2a,D=0x5a2a1d;
[-.7,.7].forEach(s=>box(.18,.16,L,0x2a2f35,cx+s,.09,cz));
box(W,t,L,D,cx,y0+t/2,cz);
[-1,1].forEach(s=>{box(t,H,L,C,cx+s*(W/2-t/2),y0+H/2,cz);box(.16,.1,L+.1,D,cx+s*(W/2-.04),y0+H,cz)});
[-1,1].forEach(s=>{box(W,H,t,C,cx,y0+H/2,cz+s*(L/2-t/2));box(W+.1,.1,.16,D,cx,y0+H,cz+s*(L/2-.04))});
for(let z=cz-L/2+.3;z<=cz+L/2-.25;z+=.5)[-1,1].forEach(s=>box(.05,H-.1,.1,D,cx+s*(W/2+.02),y0+H/2,z));
[-1,1].forEach(s=>[-.5,.5].forEach(d=>cyl(.04,.12,0x888888,cx+d,y0+H+.02,cz+s*(L/2+.02),null,Math.PI/2)));
let sd=7;const rn=()=>(sd=(sd*9301+49297)%233280)/233280;
for(let i=0;i<16;i++){
const w=.24+rn()*.24,l=.34+rn()*.42;
const x=cx+(rn()-.5)*(W-w-t-.18),z=cz+(rn()-.5)*(L-l-t-.18);
const m=box(w,.025,l,[0xaab2b8,0x4a525a,0x6b4a3f,0x1f2023,0xb9c0c4][i%5],x,y0+t+.025+rn()*.18,z);
m.rotation.set((rn()-.5)*.12,rn()*Math.PI,(rn()-.5)*.12);
}
for(let i=0;i<3;i++){
const m=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.62,10,1,true,0,Math.PI*1.4),new THREE.MeshLambertMaterial({color:0xaab2b8,side:2}));
m.rotation.set((rn()-.5)*.18,rn()*Math.PI,Math.PI/2+(rn()-.5)*.12);
m.position.set(cx+(rn()-.5)*.35,y0+t+.22+i*.08,cz+(rn()-.5)*1.05);
scene.add(m)
}
label('Kontener – odpady z blach','#a23a1f',.38,cx,1.9,cz);
BL.push([cx-W/2-.05,cx+W/2+.05,cz-L/2-.05,cz+L/2+.05])})();
/* gilotyna + giętarka. Lokalnie: dlugosc wzdluz z, front +x. ang = obrot wokol y (PI = front do -x, -PI/2 = front do +z) */
const Lg=2.6,Lb=2.2;
function mkG(cx,cz,ang){const g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=ang;scene.add(g);return g}
const bm=(g,w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,g);
function colBox(cx,cz,ang,L,xm,xp){const c=Math.cos(ang),s=Math.sin(ang),X=[],Z=[];[[xm,-L/2],[xm,L/2],[xp,-L/2],[xp,L/2]].forEach(([lx,lz])=>{X.push(cx+lx*c+lz*s);Z.push(cz-lx*s+lz*c)});BL.push([Math.min(...X),Math.max(...X),Math.min(...Z),Math.max(...Z)])}
function gilotyna(cx,cz,ang){const g=mkG(cx,cz,ang),b=(...a)=>bm(g,...a);
b(1.0,.85,Lg,0x4a525a,0,.45,0);b(1.1,.06,Lg+.1,0x8d969c,0,.91,0);
[-1,1].forEach(s=>b(1.15,1.55,.2,0x2f5f9e,-.05,.8,s*(Lg/2+.05)));
b(.55,.35,Lg+.3,0xe0a800,-.05,1.55,0);b(.1,.14,Lg,0x333333,.28,1.3,0);
const gl=b(.06,.5,Lg,0x9fd0f0,.5,1.18,0);gl.material.transparent=true;gl.material.opacity=.35;
b(.06,.04,Lg,0xd0452a,.5,1.43,0);b(.08,.12,Lg-.1,0x777777,-.35,.99,0);
b(.5,.08,.3,0x222222,.85,.04,0);b(.04,.04,.7,0x222222,.85,.1,.5);
b(.35,.45,.3,0x1f55b0,.15,1.4,Lg/2+.3);b(.2,.12,.02,0x7fd6a0,.15,1.48,Lg/2+.46);
b(.75,.02,2.0,0xaab2b8,.1,.95,-.2);
label('Gilotyna','#a23a1f',.34,cx,2.35,cz);
colBox(cx,cz,ang,Lg+.6,-.65,1.15)}
function gietarka(cx,cz,ang){const g=mkG(cx,cz,ang),b=(...a)=>bm(g,...a);
b(.9,.8,Lb,0x3a3f45,0,.4,0);b(1.0,.06,Lb+.05,0x8d969c,0,.83,0);
[-1,1].forEach(s=>b(1.0,1.25,.18,0x2a7f62,0,.7,s*(Lb/2+.03)));
b(.35,.28,Lb,0x2a7f62,-.2,1.3,0);b(.12,.08,Lb-.1,0x777777,.02,1.15,0);
const ap=b(.12,.55,Lb-.1,0x8d969c,.5,1.05,0);ap.rotation.z=-.55;
b(.1,.1,Lb+.2,0x555e67,.45,.86,0);
b(.3,.4,.28,0x1f55b0,.35,1.1,Lb/2+.3);b(.18,.1,.02,0x7fd6a0,.35,1.15,Lb/2+.45);
b(.5,.02,1.8,0xaab2b8,-.05,.87,0);b(.02,.35,1.8,0xaab2b8,.19,1.03,0);
label('Giętarka','#a23a1f',.34,cx,2.0,cz);
colBox(cx,cz,ang,Lb+.6,-.6,.85)}
/* blacharnia 1: jedna za druga wzdluz osi brama-drzwi (z), na srodku, frontem do drzwi (+z) */

/* blacharnia 2: obrocone o 90°, jedna za druga wzdluz osi wejscia (x): gietarka od strony biura, na koncu gilotyna; fronty do wejscia */
gietarka(13.6,28.5,Math.PI);gilotyna(15.9,28.5,Math.PI);
})(); // zamknięcie sekcji Blacharni 1/2 — dalsza logika gry musi być dostępna dla pozostałych skryptów

/* ===== HALA – MAGAZYN WEWNĘTRZNY ===== */
const DZ=3,HX0=13.2,HX1=23.8,HZ0=-18.9,HZ1=.9,HC=18.5,EH=3.9,RH=6.4,inHall=(x,z)=>x>HX0&&x<HX1&&z>HZ0+DZ&&z<HZ1+DZ;
const GW=4.4,GH=3.3,GL=HC-GW/2,GR=HC+GW/2;
(function(){
const inst={},o=new THREE.Object3D();
const hmark=()=>({n:scene.children.length,c:Object.fromEntries(Object.keys(inst).map(k=>[k,inst[k].length]))}),hshift=m=>{scene.children.slice(m.n).forEach(q=>q.position.z+=DZ);for(const k in inst)inst[k].slice(m.c[k]||0).forEach(x=>x.elements[14]+=DZ)};
const hm1=hmark();
function b(w,h,d,c,x,y,z,ry,rz){o.position.set(x,y,z);o.rotation.set(0,ry||0,rz||0);o.scale.set(w,h,d);o.updateMatrix();(inst[c]=inst[c]||[]).push(o.matrix.clone())}
function beam(x0,y0,x1,y1,z,t,c){b(Math.hypot(x1-x0,y1-y0),t,t,c||0x8d969c,(x0+x1)/2,(y0+y1)/2,z,0,Math.atan2(y1-y0,x1-x0))}
let seed=7;const r=()=>(seed=(seed*16807)%2147483647)/2147483647,pick=a=>a[Math.floor(r()*a.length)];
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t}
function plane(w,h,t,x,y,z,rx,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);scene.add(m);return m}
/* kostka brukowa z zoltymi liniami */
const W=HX1-HX0,L=HZ1-HZ0,S_=64;
plane(W,L,tex(W*S_|0,L*S_|0,g=>{const cw=W*S_|0,ch=L*S_|0,bw=15,bh=11;g.fillStyle='#85817e';g.fillRect(0,0,cw,ch);
for(let row=0,y=0;y<ch;y+=bh,row++)for(let x=-bw;x<cw;x+=bw){const X=x+(row%2)*bw/2,far=y<ch*.5+((Math.floor(X/45)%2)*bh),v=Math.floor(r()*12);
g.fillStyle=far?`rgb(${128+v},${104+v},${99+v})`:`rgb(${120+v},${122+v},${124+v})`;g.beginPath();g.moveTo(X+1,y+1);g.lineTo(X+bw-1,y+1);g.lineTo(X+bw-4,y+bh/2);g.lineTo(X+bw-1,y+bh-1);g.lineTo(X+1,y+bh-1);g.lineTo(X+4,y+bh/2);g.fill()}
g.fillStyle='#d9b62f';[15.35,21.65].forEach(x=>g.fillRect((x-HX0)*S_-5,0,10,ch));
for(let i=0;i<60;i++){g.fillStyle='rgba(30,30,30,.35)';g.beginPath();g.arc(r()*cw,r()*ch,1+r()*4,0,7);g.fill()}}),HC,.14,(HZ0+HZ1)/2,-Math.PI/2);seed=1438800250;
/* sciany: blacha falista, wyzej biala plandeka */
const corr=n=>{const t=tex(64,64,g=>{g.fillStyle='#a9aeb2';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8){g.fillStyle='#8e9499';g.fillRect(0,y,64,3);g.fillStyle='#c2c6c9';g.fillRect(0,y+4,64,2)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(n,3);return t};
const basic=c=>new THREE.MeshBasicMaterial({color:c,side:2});
[[HX0,1],[HX1,-1]].forEach(([x])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.12,EH,L),new THREE.MeshBasicMaterial({map:corr(11)}));m.position.set(x,EH/2,(HZ0+HZ1)/2);scene.add(m)});
const bk=new THREE.Mesh(new THREE.BoxGeometry(W,3.2,.12),new THREE.MeshBasicMaterial({map:corr(6)}));bk.position.set(HC,1.6,HZ0);scene.add(bk);
b(W,EH-3.2,.1,0xe9e9e4,HC,3.2+(EH-3.2)/2,HZ0);
function tri(z){const m=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-W/2,0),new THREE.Vector2(W/2,0),new THREE.Vector2(0,RH-EH)])),basic(0xe9e9e4));m.position.set(HC,EH,z);scene.add(m)}tri(HZ0);tri(HZ1);
b(.95,.95,.06,0x8d969c,HC,4.75,HZ0+.08);b(.82,.82,.07,0xbfd6e8,HC,4.75,HZ0+.09);b(.05,.82,.08,0x8d969c,HC,4.75,HZ0+.1);
/* dach namiotowy */
const slope=Math.hypot(W/2,RH-EH),ang=Math.atan2(RH-EH,W/2);
[[-1,0xf3f2ec],[1,0xe8e8e2]].forEach(([d,c])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(slope+.15,L+.3),basic(c));m.rotation.order='ZXY';m.rotation.set(-Math.PI/2,0,-d*ang);m.position.set(HC+d*W/4,(EH+RH)/2+.03,(HZ0+HZ1)/2);scene.add(m)});
/* kratownice */
for(let z=HZ0+.35;z<HZ1;z+=3.6){[-1,1].forEach(d=>{const ex=HC+d*(W/2-.1),N_=7,pt=(i,off)=>[ex+(HC-ex)*i/N_,EH+(RH-EH-.05)*i/N_-off];
const a=pt(0,.04),c=pt(N_,.04),e=pt(0,.46),f=pt(N_,.46);beam(a[0],a[1],c[0],c[1],z,.07);beam(e[0],e[1],f[0],f[1],z,.07);
for(let i=0;i<N_;i++){const p=pt(i,.46),q=pt(i+.5,.04),s=pt(i+1,.46);beam(p[0],p[1],q[0],q[1],z,.035);beam(q[0],q[1],s[0],s[1],z,.035)}
b(.1,EH,.1,0x8d969c,ex,EH/2,z);b(.28,.06,.18,0x555b60,HC+d*2.6,5.2,z+.1)})}
[HC-W/4,HC,HC+W/4].forEach(x=>b(.06,.06,L,0x8d969c,x,x==HC?RH-.04:(EH+RH)/2-.04,(HZ0+HZ1)/2));
/* regaly paletowe */
const KARTON=[0xb58a5a,0xa87c4e,0xc49a68,0x9c7245,0xb58a5a,0xc49a68];
function load(x,y,z0,z1,cols,side){let z=z0+.08;while(z<z1-.3){const w=Math.min(.3+r()*.55,z1-.08-z),h=.22+r()*.42,c=pick(cols),X=x+(r()-.5)*.12;b(.95,h,w-.05,c,X,y+h/2,z+w/2);
if(r()<.55)b(.02,.11,Math.min(.22,w*.5),0xf1efe8,X-side*.485,y+h*.55,z+w/2);
if(c==0xc0271f)for(let k=0;k<2;k++){b(.02,.05,.14,0xffffff,X-side*.49,y+h*.5+.035,z+w*.3+k*.18);b(.02,.05,.14,0xffffff,X-side*.49,y+h*.5-.035,z+w*.3+k*.18)}z+=w}}
function rack(x,z0,z1,post,bar,levels,top,side,cols){const n=Math.max(1,Math.round((z1-z0)/2.1)),s=(z1-z0)/n;
for(let i=0;i<=n;i++)[-.6,.6].forEach(dx=>b(.09,top,.09,post,x+dx,top/2,z0+i*s));
levels.forEach(y=>{[-.6,.6].forEach(dx=>b(.07,.12,z1-z0,bar,x+dx,y,(z0+z1)/2));b(1.15,.04,z1-z0,0x7d7468,x,y+.05,(z0+z1)/2);if(cols)for(let i=0;i<n;i++)load(x,y+.07,z0+i*s,z0+(i+1)*s,cols(y,i),side)});
if(cols)for(let i=0;i<n;i++)load(x,.16,z0+i*s,z0+(i+1)*s,cols(0,i),side)}
const lx=14.0,mx=16.2,rx=23.0;
/* Regał 1: skrócony o 0,5 m od strony rynien i o 0,5 m od strony OSB. */
rack(lx,-17.4,-3.35,0x23458f,0xe0661f,[.75,1.5,2.25,3.0],3.2,-1,y=>y>2.4?KARTON:[0xc0271f,0xc0271f,0xf1efe8,0xb58a5a]);
/* Regał 2: dodatkowo skrócony o 0,5 m od strony rur i rynien; od strony OSB bez zmian. */
/* Przejście w połowie Regału 2 (do Regału 1): regał podzielony na dwie części z prześwitem 1,5 m (z -10,625 … -9,125). */
const R2_GAP0=-10.625,R2_GAP1=-9.125;
rack(mx,-16.4,R2_GAP0,0x2a4f86,0xe0661f,[.75,1.5,2.25,3.0],3.2,-1,y=>y>2.4?KARTON:[...KARTON,0xf1efe8]);
rack(mx,R2_GAP1,-3.35,0x2a4f86,0xe0661f,[.75,1.5,2.25,3.0],3.2,-1,y=>y>2.4?KARTON:[...KARTON,0xf1efe8]);
/* Regał 3: ciągły regał przy prawej ścianie hali. */
rack(rx,-18.9,.9,0x2a4f86,0xe0661f,[.75,1.5,2.25,3.0],3.2,1,()=>[...KARTON,0xc49a68,0xf1efe8]);
/* palety i towar przy prawej linii */
function pallet(x,z){b(.95,.04,1.1,0xc8a56c,x,.3,z);[-.42,0,.42].forEach(d=>{b(.1,.1,1.1,0xa8854f,x+d,.23,z);b(.12,.03,1.1,0xc8a56c,x+d,.17,z)})}
[-15.2,-13.9,-12.1,-9.2,-7.8,-5.0].forEach(z=>pallet(22.1,z));
for(let i=0;i<4;i++)b(.85,.24,.95,i%2?0xd9d8d2:0xcfcdc4,22.1,.46+i*.26,-15.2);
for(let i=0;i<4;i++)b(.8,.17,1.15,0xf4f3ee,22.1,.45+i*.19,-13.9);
[[-12.4,.5,0xb58a5a],[-11.8,.4,0xf1efe8],[-12.15,.35,0xa87c4e]].forEach(([z,h,c],i)=>b(.55,h,.55,c,22.05,i==2?.82+h/2:.32+h/2,z,r()-.5));
for(let i=0;i<7;i++)b(.75,.05,.07,0x4a2c22,22.0,.36+(i%3)*.07,-9.6+i*.13,r()*.2);
function roll(x,y,z,rad,len,c){cyl(rad,len,c,x,y,z,null,Math.PI/2);cyl(rad*.35,len+.02,0x3a3f45,x,y,z,null,Math.PI/2)}
roll(22.15,.74,-7.8,.42,1.15,0xb9c0c4);
b(.5,.8,.45,0xb58a5a,22.0,.72,-6.7);for(let i=0;i<3;i++){b(.6,.34,.7,0xf6f5f1,22.2,.5+i*.36,-5.9);b(.02,.08,.2,0xc0271f,21.89,.5+i*.36,-5.9)}
[[-.35,-.3],[.35,-.3],[-.35,.3],[.35,.3]].forEach(([a,c])=>cyl(.12,.08,0xd9692c,22.1+a,.26,-4.8+c,null,0,Math.PI/2));b(.9,.09,.8,0x9aa3a8,22.1,.42,-4.8);b(.25,.6,.5,0x9aa3a8,22.1,.75,-4.8);roll(22.1,1.35,-4.8,.42,.75,0x3d4a4e);
[-6.2,-5.5].forEach(z=>cyl(.2,.55,0xaeb6bb,22.9,1.95,z));
/* wozek paletowy reczny – usuniety, zastepowany modelem GLB (patrz PJ nizej) */
/* czarne wiadra na palecie z lewej */
pallet(14.2,-17.0);[[-.22,-.28],[.22,-.28],[-.22,.25],[.22,.25]].forEach(([a,c],i)=>{for(let k=0;k<(i%3?2:3);k++){cyl(.2,.34,0x1b1c1e,14.2+a,.5+k*.36,-17.0+c);cyl(.215,.04,0x44474b,14.2+a,.66+k*.36,-17.0+c)}});
/* rury przy tylnej scianie */
for(let x=13.55;x<21.7;x+=.15+(r()<.1?.22:0)){const h=x<14.4?2.2+r()*.3:x<15.6?2.6+r()*.2:x<17.6?3.4+r()*.25:2.4+r()*1;cyl(.065,h,pick([0xb7bfc4,0xa6aeb4,0xcbd1d5]),x,.2+h/2,HZ0+.22+r()*.22)}
for(let x=21.9;x<23.6;x+=.17){const h=2.3+r()*1.1;cyl(.05,h,0x2b2e33,x,.2+h/2,HZ0+.3+r()*.2)}
[20.75,21.05].forEach(x=>b(.24,4.5,.12,0xd9b47c,x,2.3,HZ0+.55));
b(8.4,.1,.6,0x8a6a43,17.6,.19,HZ0+.35);b(W-.4,.08,.08,0x6b5138,HC,1.9,HZ0+.14);
/* niebieska zaginarka */
const bx=19.2,bz=-14.2,NB=0x1f55b0; // dodatkowe przesunięcie o 1,25 m w stronę bramy (łącznie 2,5 m)
[-1.5,-1.15,1.15,1.5].forEach(d=>b(.1,1,.12,NB,bx+d,.64,bz+.2));[-1.5,1.5].forEach(d=>{b(.1,1.8,.1,NB,bx+d,1.04,bz-.55);b(.14,.07,.95,NB,bx+d,.18,bz-.15)});
b(3.3,.14,.6,NB,bx,1.0,bz+.15);b(3.2,.09,.12,0xe6e8ea,bx,1.12,bz+.46);b(3.1,.16,.28,0x4a3430,bx,1.27,bz+.15);for(let i=0;i<14;i++)b(.18,.1,.05,0xdfe2e4,bx-1.4+i*.215,1.19,bz+.34);
b(3.4,.2,.24,NB,bx,1.5,bz+.1);[-1.65,1.65].forEach(d=>b(.16,.65,.5,NB,bx+d,1.3,bz+.1));
b(2.1,.07,.09,NB,bx,.62,bz+.2);b(1.9,.08,.35,NB,bx,.24,bz+.55);b(1.5,.3,.5,0x8a6a43,bx,.35,bz-.15);
[1.8,2.12].forEach(y=>{b(3.5,.05,.05,NB,bx,y+.07,bz-.55);b(3.4,.07,.3,0xd5d9dc,bx,y-.02,bz-.45)});[-1.7,1.7].forEach(d=>b(.07,1.3,.07,NB,bx+d,1.6,bz-.58));
plane(2.4,.13,tex(512,28,g=>{g.fillStyle='#1f55b0';g.fillRect(0,0,512,28);g.fillStyle='#e8453c';g.font='bold 22px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('ZAGINARKA DEKARSKA',256,15)}),bx,1.51,bz+.23);
for(let i=0;i<9;i++)b(.3,.05,.09,pick([0x6b4a3f,0x9c7245,0x3a3f45]),16.7+r()*.5,.17+r()*.12,-16+r()*.4,r()*3);
{const sv=seed;
/* Detale rur przy tylnej części prawego regału – bez dokładania drugiego regału. */
for(let i=0;i<2;i++)b(.05,3,.05,0xb9c0c4,22.35,1.5,-17.1-i*.45,0,-.2);
for(let i=0;i<9;i++){const y=.3+i*.31;b(.04,.04,.45,0xb9c0c4,22.05+y*.2027,y,-17.325)}seed=sv}
/* ===== przedluzenie hali: sciana czolowa z brama ===== */
{const gz=HZ1,cm=(a,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(c-a,EH,.12),new THREE.MeshBasicMaterial({map:corr((c-a)/1.75)}));m.position.set((a+c)/2,EH/2,gz);scene.add(m)};
cm(HX0,GL);cm(GR,HX1);
const hd=new THREE.Mesh(new THREE.BoxGeometry(GW,EH-GH,.12),new THREE.MeshBasicMaterial({map:corr(GW/1.75)}));hd.position.set(HC,GH+(EH-GH)/2,gz);scene.add(hd);
[GL-.08,GR+.08].forEach(x=>b(.16,GH,.22,0x6b7278,x,GH/2,gz));
b(GW+.5,.1,.3,0x8d969c,HC,GH+.05,gz+.12);
const gp=tex(256,64,g=>{g.fillStyle='#d9dde0';g.fillRect(0,0,256,64);for(let y=0;y<64;y+=16){g.fillStyle='#98a0a6';g.fillRect(0,y,256,2)}g.fillStyle='#7f9bb3';for(let x=14;x<250;x+=60)g.fillRect(x,22,34,14)});
plane(GW,.6,gp,HC,GH-.3,gz+.07,0,0);plane(GW,.6,gp,HC,GH-.3,gz-.07,0,Math.PI);
b(GW,.07,.05,0xd9b62f,HC,GH-.62,gz+.1);b(GW,.07,.05,0xd9b62f,HC,GH-.62,gz-.1);
b(GW+.5,.45,.34,0x7d858b,HC,GH+.33,gz-.22)}
/* regaly z oknami dachowymi (prawa strona) i plyty OSB pietrowo (lewa strona) przy wejsciu */
{const sv=seed;
const stk=(nm,col)=>new THREE.MeshBasicMaterial({map:tex(256,96,g=>{g.fillStyle='#f4f1ea';g.fillRect(0,0,256,96);g.fillStyle=col;g.fillRect(0,0,256,9);g.fillRect(0,87,256,9);g.textAlign='center';g.textBaseline='middle';g.font='bold 56px system-ui';g.fillText(nm,128,40);g.font='bold 20px system-ui';g.fillStyle='#555';g.fillText('okno dachowe',128,72)})}),sg=new THREE.PlaneGeometry(.5,.19);
const winBay=(z0,z1,mat)=>{
[.16,1.07,1.97,2.87].forEach(y0=>{for(let i=0;i<2;i++){const hh=.62+r()*.1,zc=z0+(i+.5)*(z1-z0)/2,X=rx+(r()-.5)*.05;b(.92,hh,.64,pick(KARTON),X,y0+hh/2,zc);b(.93,.03,.66,0xe6d9bd,X,y0+hh*.9,zc);const m=new THREE.Mesh(sg,mat);m.position.set(X-.463,y0+hh*.5,zc);m.rotation.y=-Math.PI/2;scene.add(m)}})};
winBay(-4.2,-3.0,stk('VELUX','#d62027'));winBay(-3.0,-1.8,stk('FAKRO','#0b5aa8'));winBay(-1.8,-.6,stk('ROTO','#b3122e'));
const osbT=tex(256,128,g=>{g.fillStyle='#c99b5f';g.fillRect(0,0,256,128);const cs=['#b98446','#d8b078','#a8763c','#e1c08c','#c2915a'];for(let i=0;i<460;i++){g.save();g.translate(r()*256,r()*128);g.rotate((r()-.5)*.9);g.fillStyle=cs[i%5];g.fillRect(-9-r()*8,-2,18+r()*14,3+r()*2);g.restore()}}),
osbE=tex(128,32,g=>{g.fillStyle='#d9b27a';g.fillRect(0,0,128,32);for(let y=0;y<32;y+=3){g.fillStyle=y%6?'#bf9459':'#e3c28f';g.fillRect(0,y,128,2)}for(let i=0;i<60;i++){g.fillStyle='rgba(90,55,20,.25)';g.fillRect(r()*128,r()*32,6+r()*10,1)}});
const osbMt=new THREE.MeshBasicMaterial({map:osbT}),osbMe=new THREE.MeshBasicMaterial({map:osbE});
const osbStack=(x,z,y,n)=>{const w2=1.22,l2=2.44,h=n*.018,t=y+.125+h;
[-.5,0,.5].forEach(d=>b(.14,.1,l2+.06,0xa8854f,x+d,y+.05,z));for(let i=0;i<9;i++)b(w2+.06,.025,.2,0xc8a56c,x,y+.1+.0125,z-l2/2+.12+i*(l2-.24)/8);
const m=new THREE.Mesh(new THREE.BoxGeometry(w2,h,l2),[osbMe,osbMe,osbMt,osbMe,osbMe,osbMe]);m.position.set(x,y+.125+h/2,z);m.rotation.y=(r()-.5)*.05;scene.add(m);
[-.7,.7].forEach(d=>b(w2+.03,h+.02,.025,0x2a3a4a,x,y+.125+h/2,z+d))};
[-.55].forEach(z=>{osbStack(13.95,z,.13,30);osbStack(13.95,z,.13+.125+30*.018,24)});
BL.push([13.25,14.65,1.15,3.75]); /* (z po hshift +3) kolizja stosów płyt OSB przy wejściu do hali */
seed=sv}
/* kolizja: sciana czolowa z przejazdem w bramie (z po hshift: +DZ) */
BL.push([HX0,GL,HZ1+DZ-.1,HZ1+DZ+.1],[GR,HX1,HZ1+DZ-.1,HZ1+DZ+.1]);
hshift(hm1);
/* ===== PLAC ZEWNĘTRZNY przy hali ===== */
/* kostka na calym placu */
const kt=tex(256,264,g=>{g.fillStyle='#74716e';g.fillRect(0,0,256,264);for(let row=0,y=0;y<264;y+=22,row++)for(let x=-32;x<256;x+=32){const X=x+(row%2)*16,v=((((X+256)%256)*7+y*13)%23);g.fillStyle=`rgb(${126+v},${125+v},${122+v})`;
const draw=X=>{g.beginPath();g.moveTo(X+1,y+1);g.lineTo(X+31,y+1);g.lineTo(X+25,y+11);g.lineTo(X+31,y+21);g.lineTo(X+1,y+21);g.lineTo(X+7,y+11);g.fill()};draw(X);if(X<0)draw(X+256)}});
kt.wrapS=kt.wrapT=THREE.RepeatWrapping;kt.repeat.set(42.2/2.4,56/2.4);kt.anisotropy=16;
{const m=new THREE.Mesh(new THREE.PlaneGeometry(42.2,56),new THREE.MeshLambertMaterial({map:kt,color:0xb4b4b4}));m.rotation.x=-Math.PI/2;m.position.set(3.9,.132,8);scene.add(m);{const k2=kt.clone();k2.needsUpdate=true;k2.repeat.set(47.7/2.4,1.1/2.4);const m2=new THREE.Mesh(new THREE.PlaneGeometry(47.7,1.1),new THREE.MeshLambertMaterial({map:k2,color:0xb4b4b4}));m2.rotation.x=-Math.PI/2;m2.position.set(4.95,.132,-20.45);scene.add(m2)}const s=new THREE.Mesh(new THREE.PlaneGeometry(1.7,14.2),new THREE.MeshLambertMaterial({color:0x7c7a77}));s.rotation.x=-Math.PI/2;s.position.set(-18.05,.132,-12.9);scene.add(s)}
/* biala blacha na zewnatrz hali */
const hm2=hmark();
const ext=n=>{const t=tex(64,64,g=>{g.fillStyle='#d9dde0';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16){g.fillStyle='#9fa6ac';g.fillRect(0,y,64,3);g.fillStyle='#eef0f2';g.fillRect(0,y+3,64,4)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(n,4);return t};
plane(L,EH,ext(8),HX0-.07,EH/2,(HZ0+HZ1)/2,0,-Math.PI/2);plane(L,EH,ext(8),HX1+.07,EH/2,(HZ0+HZ1)/2,0,Math.PI/2);plane(W,3.2,ext(4),HC,1.6,HZ0-.07,0,Math.PI);
b(.16,.16,L+.2,0xf4f4f2,HX0-.04,EH,(HZ0+HZ1)/2);[HZ0,HZ1].forEach(z=>b(.18,EH,.18,0xc9ced2,HX0,EH/2,z));hshift(hm2);
/* palety z dachowka w folii */
const fol=tex(256,256,g=>{g.fillStyle='#c9cbcb';g.fillRect(0,0,256,256);g.fillStyle='#b9774f';for(let y=8;y<256;y+=18){g.fillRect(0,y,20,12);g.fillRect(236,y,20,12)}
[8,132].forEach(y=>{g.fillStyle='#e9e9e6';g.fillRect(24,y,208,116);g.fillStyle='#a33';g.fillRect(24,y,208,4);g.fillStyle='#161616';g.font='bold 46px system-ui';g.textAlign='center';g.fillText('Röben',128,y+52);g.fillStyle='#777';for(let i=0;i<4;i++)g.fillRect(40,y+68+i*11,i%2?120:170,3)})});
function stack(x,z,n,base){for(let i=0;i<n;i++){const y=(base||.13)+i*1.3;pallet2(x,y,z);b(1.18,1.1,1.1,0xa9806a,x,y+.73,z);plane(1.2,1.12,fol,x,y+.73,z+.562);plane(1.1,1.12,fol,x-.602,y+.73,z,0,-Math.PI/2);plane(1.1,1.12,fol,x+.602,y+.73,z,0,Math.PI/2);b(1.2,.03,1.12,0xd5d8d9,x,y+1.29,z)}}
function pallet2(x,y,z,ry,c){const co=Math.cos(ry||0),si=Math.sin(ry||0),at=(dx,dz)=>[x+dx*co+dz*si,z-dx*si+dz*co],W1=c||0xa8845a;
[-.48,-.24,0,.24,.48].forEach(d=>{const[a,e]=at(0,d);b(1.2,.035,.14,W1,a,y+.16,e,ry)});[-.52,0,.52].forEach(d=>{[-.45,0,.45].forEach(f=>{const[a,e]=at(d,f);b(.15,.1,.15,0x7d6342,a,y+.09,e,ry)});const[a,e]=at(d,0);b(.14,.03,1.1,W1,a,y+.025,e,ry)})}
stack(11.0,-14.0,3);stack(12.35,-14.1,3);stack(9.55,-14.1,1);stack(8.95,-15.7,1);stack(10.3,-15.8,2);stack(11.7,-15.9,3);
/* formatki blachodachowki na styropianie */
function sheets(x,z,n,ry){pallet2(x,.13,z,ry);for(let i=0;i<n;i++){const y=.36+i*.13,c=i%3==1?0x6d2f2b:i%5==3?0x3c4044:0xeceeed,co=Math.cos(ry),si=Math.sin(ry);b(1.35,.07,.95,c,x,y,z,ry);for(let k=-3;k<=3;k++)b(.1,.06,.99,i%2?0xf4f5f3:c,x+k*.19*co,y+.05,z-k*.19*si,ry)}}
sheets(9.15,-9.3,4,.12);sheets(9.9,-10.6,7,-.05);sheets(8.95,-11.7,3,.2);
pallet2(10.0,1.07,-10.6,.1,0x6a4a30);b(1.25,.07,.9,0x8a4034,10.0,1.31,-10.6,.1);b(.22,.1,.02,0xe8612a,9.8,.98,-10.1);
/* skrzynia z desek i luzne palety */
for(let i=0;i<5;i++){const y=.24+i*.21;[-.36,.36].forEach(d=>b(1.15,.12,.07,0x8d7455,9.2,y,-7.9+d,.08));[-.55,.55].forEach(d=>b(.07,.12,.72,0x7d674c,9.2+d,y,-7.9-d*.08,.08))}
[-.55,.55].forEach(d=>[-.36,.36].forEach(e=>b(.1,1.15,.1,0x6e5a40,9.2+d,.7,-7.9+e)));
pallet2(12.05,.13,-8.9,.25,0x8a6a48);pallet2(11.95,.31,-8.85,-.3,0x9c7a50);pallet2(12.1,.49,-8.95,.55,0x7a5c3e);b(.45,.12,.16,0xcda773,11.9,.74,-8.8,.9);
for(let i=0;i<6;i++)pallet2(12.25,.13+i*.2,-6.9,Math.PI/2+(r()-.5)*.12,i%2?0x4d3b2a:0x5f4a33);
/* rolki blachy, belki regalowe i drabina przy scianie */
roll(11.75,.45,-11.4,.3,1.5,0xb4b9b0);cyl(.31,1.55,0xa9afb2,12.68,.9,-10.5);cyl(.315,.03,0xf2f2f2,12.68,1.1,-10.5);
for(let i=0;i<5;i++)b(.08,3.3,.1,0xb5522c,12.68+i*.04,1.7,-12.55+i*.22,0,-.2-i*.012);
[-11.75,-11.35].forEach(z=>b(.05,2.4,.05,0x9a8468,12.72,1.3,z,0,-.24));for(let i=0;i<7;i++){const y=.4+i*.3;b(.04,.04,.4,0x9a8468,12.72+(y-1.3)*.245,y,-11.55)}
[2.2,2.55,2.9].forEach(y=>b(.7,.07,.09,0x8d969c,12.7,y,-12.7));
/* ===== przyczepa pokazowa, bus firmowy, sciana palet ===== */
function txt(w,h,bg,lines,x,y,z,ry){plane(w,h,tex(512,Math.round(512*h/w),g=>{const H=Math.round(512*h/w);g.fillStyle=bg;g.fillRect(0,0,512,H);g.textAlign='center';g.textBaseline='middle';lines.forEach(([t,c,f],i)=>{g.fillStyle=c;do{g.font='bold '+f+'px system-ui';f--}while(g.measureText(t).width>490);g.fillText(t,256,H*(i+.5)/lines.length)})}),x,y,z,0,ry)}
const mark=()=>({n:scene.children.length,c:Object.fromEntries(Object.keys(inst).map(k=>[k,inst[k].length]))}),shift=(m,dz)=>{scene.children.slice(m.n).forEach(o=>o.position.z+=dz);for(const k in inst)inst[k].slice(m.c[k]||0).forEach(x=>x.elements[14]+=dz)};
const m1=mark();
/* przyczepa z zadaszeniem za daszkiem pokazowym */



const mC0=mark();b(.7,.36,.5,0xc49a68,15.35,.32,15.7,.3);[0,1,2].forEach(i=>b(.16,.16,.3,0x44484e,15.2+i*.16,.55,15.7,.3+i*.4));
const mT=mark();/* stol z poczestunkiem */
b(1.8,.07,.85,0x202328,13.9,.95,15.2);[-.8,.8].forEach(d=>[-.33,.33].forEach(e=>b(.06,.82,.06,0x8d969c,13.9+d,.53,15.2+e)));b(1.82,.35,.02,0x202328,13.9,.78,14.77);
[-.55,-.3,.35].forEach((d,i)=>{cyl(.065,.34,0x9fd0ee,13.9+d,1.16,15.1+i*.1);cyl(.03,.05,0x1f6fd0,13.9+d,1.35,15.1+i*.1)});cyl(.06,.28,0xc0271f,14.0,1.13,15.35);cyl(.055,.22,0xe0b21c,14.15,1.1,15.3);b(.4,.08,.28,0xd9a35a,14.55,1.03,15.15);
const mT2=mark();shift(m1,16);
{const turn=(ox,oz)=>new THREE.Matrix4().makeRotationY(Math.PI).setPosition(ox,0,oz),mv=(o,ox,oz)=>{o.position.set(ox-o.position.x,o.position.y,oz-o.position.z);o.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.PI))};const dest=(x,z)=>x<15.9&&z<32.6?[-3.6+14.5,-15.2+31.4]:[5+18.2,16.6];
scene.children.slice(m1.n).forEach(o=>mv(o,...dest(o.position.x,o.position.z)));
for(const k in inst)inst[k].slice(m1.c[k]||0).forEach(m=>m.premultiply(turn(...dest(m.elements[12],m.elements[14]))))}
/* stolik pod wiata GEBELS */
{const ms=scene.children.slice(mT.n,mT2.n),ins=[];for(const k in inst)inst[k].slice(mT.c[k]||0,mT2.c[k]||0).forEach(x=>ins.push(x));let a=1e9,b2=-1e9,c=1e9,d=-1e9;const xs=[];ms.forEach(o=>xs.push([o.position.x,o.position.z]));ins.forEach(x=>xs.push([x.elements[12],x.elements[14]]));xs.forEach(([x,z])=>{a=Math.min(a,x);b2=Math.max(b2,x);c=Math.min(c,z);d=Math.max(d,z)});const dx=-13.35-(a+b2)/2,dz=-12.5-(c+d)/2;ms.forEach(o=>{o.position.x+=dx;o.position.z+=dz});ins.forEach(x=>{x.elements[12]+=dx;x.elements[14]+=dz});{const A=Math.PI/2,Mr=new THREE.Matrix4().makeTranslation(-13.35,0,-12.5).multiply(new THREE.Matrix4().makeRotationY(A)).multiply(new THREE.Matrix4().makeTranslation(13.35,0,12.5));ms.forEach(o=>{o.position.applyMatrix4(Mr);o.rotation.y+=A});ins.forEach(x=>x.premultiply(Mr))}/* stolik z drzwi pod ścianę, między szafę a szafkę */ms.forEach(o=>{o.position.x+=1.45;o.position.z+=.85});ins.forEach(x=>{x.elements[12]+=1.45;x.elements[14]+=.85});OFFBL.push([-12.33,-11.45,-12.55,-10.75]);{const cr=[];for(const k in inst)inst[k].slice(mC0.c[k]||0,mT.c[k]||0).forEach(x=>cr.push(x));const c0=inst[0xc49a68][mC0.c[0xc49a68]||0],ddx=-13.35-c0.elements[12],ddz=-10.55-c0.elements[14];cr.forEach(x=>{x.elements[12]+=ddx;x.elements[14]+=ddz})}}
const m2=mark();
/* sciana palet z dachowka i stosy pustych palet */
[].forEach(([x,n])=>stack(x,18.55,n));
for(let i=0;i<13;i++)pallet2(-3.4,.13+i*.2,18.5,(r()-.5)*.1,i%2?0x8a6a48:0x6e5238);for(let i=0;i<10;i++)pallet2(-2.0,.13+i*.2,18.5,(r()-.5)*.12,i%3?0x7d5f40:0x9c7a50);
[-.4,1.0].forEach((x,i)=>{pallet2(x,.13,18.5);b(1.15,1.05,1.05,i?0xe9ecee:0x8f969c,x,.86,18.5)});
shift(m2,16);
/* parking na 3 samochody */
[6.8,9.8,12.8,15.8].forEach(z=>b(5.6,.012,.1,0xf4f4f4,-14.1,.145,z));
/* modele samochodow GLB pobierane z GitHuba (repo DachEksperttest, folder samochody/) */
const GH_RAW='https://raw.githubusercontent.com/tomeksz276-spec/DachEksperttest/main/samochody/';
/* Modele samochodow pobieramy od razu po uruchomieniu sceny. Bez kolejki i bez zaleznosci od ekranu ladowania. */
async function fetchParkingGLB(file){
 const urls=[
  GH_RAW+file,
  'https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/samochody/'+encodeURIComponent(file)
 ];
 let last;
 for(const url of urls){
  for(let attempt=0;attempt<2;attempt++){
   try{const r=await fetch(url+(url.includes('?')?'&':'?')+'v=20261221b');if(!r.ok)throw new Error('HTTP '+r.status+' '+url);return await r.arrayBuffer()}
   catch(e){last=e;await new Promise(resolve=>setTimeout(resolve,350*(attempt+1)))}
  }
 }
 throw last||new Error('Nie udalo sie pobrac '+file);
}
function ghParseGLB(file,cb,err){
 return fetchParkingGLB(file)
  .then(buf=>new Promise((resolve,reject)=>new THREE.GLTFLoader().parse(buf,'',gltf=>{try{cb(gltf);resolve(true)}catch(e){reject(e)}},reject)))
  .catch(e=>{console.error('Model parkingowy '+file,e);if(err){try{err(e)}catch(ex){console.warn(ex)}}return false});
}
/* Volkswagen Touran 2010 - srodkowe miejsce parkingu (z=11.3), przod w kierunku +x; model GLB z GitHuba */
(function(){const z=11.3,X0=-14.1,LEN=4.4;
if(!THREE.GLTFLoader){console.error('Brak modelu Touran');return}
ghParseGLB('touran_2010.glb',gltf=>{try{
 const root=gltf.scene;root.updateMatrixWorld(true);
 const box=new THREE.Box3().setFromObject(root),k=LEN/Math.max(box.max.x-box.min.x,box.max.z-box.min.z);
 /* w modelu dlugosc jest wzdluz z a przod zwrocony jest w +z: obrot 90 st. wokol Y ustawia przod w +x */
 const inner=new THREE.Group(),cx=(box.max.x+box.min.x)/2,cy=(box.max.y+box.min.y)/2,cz=(box.max.z+box.min.z)/2;
 inner.position.set(-cx,-cy,-cz);inner.add(root);
 const car=new THREE.Group();car.add(inner);car.rotation.y=Math.PI/2;car.scale.setScalar(k);
 car.position.set(X0,.12+k*(box.max.y-box.min.y)/2,z);
 /* tablice rejestracyjne ZS55KL1 (wspolrzedne modelu: przod to +z) */
 {const PLATE='ZS55KL1',cv=document.createElement('canvas');cv.width=1024;cv.height=224;const g=cv.getContext('2d');
  g.fillStyle='#fbfbf8';g.fillRect(0,0,1024,224);g.strokeStyle='#111';g.lineWidth=7;g.strokeRect(5,5,1014,214);
  g.fillStyle='#0b3f9e';g.fillRect(5,5,92,214);g.fillStyle='#fff';g.font='bold 44px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('PL',51,170);
  g.strokeStyle='#fc0';g.lineWidth=4;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.beginPath();g.arc(51+26*Math.cos(a),66+26*Math.sin(a),3,0,7);g.stroke()}
  g.fillStyle='#111';let fs=190;g.font='bold '+fs+'px "Arial Narrow",Arial,sans-serif';const tw=g.measureText(PLATE).width;if(tw>880){fs=Math.floor(fs*880/tw);g.font='bold '+fs+'px "Arial Narrow",Arial,sans-serif'}
  g.fillText(PLATE,562,120);
  const tex=new THREE.CanvasTexture(cv);try{tex.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}
  const plate=(pz,py,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.58,.125),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}));m.position.set(0,py,pz);m.rotation.y=ry;inner.add(m)};
  plate(2.575,-.28,0);plate(-2.685,-.28,Math.PI)}
 scene.add(car)}catch(e){console.error(e)}},e=>console.error(e))
})();

/* Ford Transit Connect LWB - trzecie miejsce parkingu (z=14.3), przod w kierunku +x; model GLB z GitHuba */
(function(){const z=14.3,X0=-14.1,LEN=4.8;
if(!THREE.GLTFLoader){console.error('Brak modelu Transit');return}
ghParseGLB('transit_van.glb',gltf=>{try{
 const root=gltf.scene;root.updateMatrixWorld(true);window.TRANSIT_RAW=root;
 /* bialy lakier: tylko elementy Car_Paint; szyby, oplaty, plastiki, felgi i swiatla bez zmian */
 root.traverse(o=>{if(o.isMesh&&o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(/car_?paint/i.test(m.name||'')){m.color.setHex(0xf7f8fa);m.metalness=0}})}});
 const box=new THREE.Box3().setFromObject(root),k=LEN/Math.max(box.max.x-box.min.x,box.max.z-box.min.z);
 /* w modelu dlugosc jest wzdluz z a przod zwrocony jest w +z: obrot 90 st. wokol Y ustawia przod w +x */
 const inner=new THREE.Group(),cx=(box.max.x+box.min.x)/2,cy=(box.max.y+box.min.y)/2,cz=(box.max.z+box.min.z)/2;
 inner.position.set(-cx,-cy,-cz);inner.add(root);
 const car=new THREE.Group();car.add(inner);car.rotation.y=Math.PI/2;car.scale.setScalar(k);
 car.position.set(X0,.12+k*(box.max.y-box.min.y)/2,z);
 /* tablice rejestracyjne ZS 9DACH (wspolrzedne modelu: przod to +z) */
 {const PLATE='ZS 9DACH',cv=document.createElement('canvas');cv.width=1024;cv.height=224;const g=cv.getContext('2d');
  g.fillStyle='#fbfbf8';g.fillRect(0,0,1024,224);g.strokeStyle='#111';g.lineWidth=7;g.strokeRect(5,5,1014,214);
  g.fillStyle='#0b3f9e';g.fillRect(5,5,92,214);g.fillStyle='#fff';g.font='bold 44px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('PL',51,170);
  g.strokeStyle='#fc0';g.lineWidth=4;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.beginPath();g.arc(51+26*Math.cos(a),66+26*Math.sin(a),3,0,7);g.stroke()}
  g.fillStyle='#111';let fs=190;g.font='bold '+fs+'px "Arial Narrow",Arial,sans-serif';const tw=g.measureText(PLATE).width;if(tw>880){fs=Math.floor(fs*880/tw);g.font='bold '+fs+'px "Arial Narrow",Arial,sans-serif'}
  g.fillText(PLATE,562,120);
  const tex=new THREE.CanvasTexture(cv);try{tex.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}
  const plate=(pz,py,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.58,.125),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.position.set(0,py,pz);m.rotation.y=ry;inner.add(m)};
  plate(2.32,.5,0);plate(-2.29,.5,Math.PI)}
 /* logo DACHekspert + napis "obróbki dekarskie" na bokach i tylnych drzwiach; tla jasne usuwane flood-fillem od krawedzi */
 if(window.DACH_LOGO){const img=new Image();
  img.onload=()=>{try{
   const proc=(w,h)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');
    const t=document.createElement('canvas');t.width=img.width;t.height=img.height;const tg=t.getContext('2d');tg.drawImage(img,0,0);
    const id=tg.getImageData(0,0,t.width,t.height),W=t.width,Hh=t.height,px=id.data;
    const white=(x,y)=>{const i=(y*W+x)*4;return px[i]>232&&px[i+1]>232&&px[i+2]>232};
    const seen=new Uint8Array(W*Hh),st=[];
    for(let x=0;x<W;x++){st.push(x,x+(Hh-1)*W)}
    for(let y=0;y<Hh;y++){st.push(y*W,y*W+W-1)}
    while(st.length){const p=st.pop(),x=p%W,y=(p/W)|0;if(seen[p]||!white(x,y))continue;seen[p]=1;px[p*4+3]=0;
     if(x>0)st.push(p-1);if(x<W-1)st.push(p+1);if(y>0)st.push(p-W);if(y<Hh-1)st.push(p+W)}
    tg.putImageData(id,0,0);
    g.clearRect(0,0,w,h);
    const ls=Math.min(w*.5,h*.6);g.drawImage(t,(w-ls)/2,h*.06,ls,ls*(Hh/W));
    g.fillStyle='#1f3b6b';g.textAlign='center';g.textBaseline='middle';
    let fs=h*.15;g.font='bold '+fs+'px system-ui';while(g.measureText('obróbki dekarskie').width>w*.86&&fs>10){fs-=2;g.font='bold '+fs+'px system-ui'}
    g.fillText('obróbki dekarskie',w/2,h*.72);
    g.fillStyle='#d6212a';g.fillRect(w*.5-60,h*.86,120,4);
    return new THREE.CanvasTexture(cv)};
   const sideTex=proc(1024,420),rearTex=proc(1024,560);
   [sideTex,rearTex].forEach(tx=>{try{tx.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}});
   const decal=(w,h,tex,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:false}));m.position.set(x,y,z);m.rotation.y=ry;inner.add(m)};
   /* boki (powierzchnia x=+-0.9) i tylne drzwi (z=-2.29); kolejnosc rogów i obroty dobrane tak, by napis byl czytelny z obu stron */
   decal(2.3,.8,sideTex,.92,1.0,-.9,Math.PI/2);
   decal(2.3,.8,sideTex,-.92,1.0,-.9,-Math.PI/2);
   decal(1.4,.6,rearTex,0,.8,-2.29,Math.PI)}catch(e){console.error(e)}};
  img.src='data:image/jpeg;base64,'+window.DACH_LOGO}
 scene.add(car)}catch(e){console.error(e)}},e=>console.error(e))
})();

/* Peugeot 307 (5-drzwiowy hatchback, srebrny) – pierwsze miejsce od biura, z=8.3, przod w kierunku +x */
function legacyPeugeot(){if(!window.__legacyPeugeotOn)return;/* NAPRAWA: stary zamiennik dokładał koła jako luźne obiekty sceny (nie należały do auta), więc zostawały na parkingu, gdy auto odjeżdżało; w razie braku modelu zastępuje go prosty model z sekwencji poranka (mkStand) */const z=8.3,S=0xb9bec3,GL=0x2c3a46,BK=0x1b1d20,CH=0xd4d8db,X0=-14.1;
/* nadwozie i pas dolny */
b(4.1,.65,1.76,S,X0,.64,z);
/* maska lekko opadajaca ku przodowi */
b(1.15,.06,1.66,S,-12.55,.97,z,0,-.08);
/* kabina (kokpit/dach) */
b(1.95,.5,1.5,S,-14.8,1.215,z);b(1.95,.06,1.5,S,-14.8,1.49,z);
/* mocno pochylona przednia szyba */
b(.99,.04,1.46,GL,-13.425,1.215,z,0,-.532);
/* tylna szyba (pochylony tylny luk) + gorna czesc klapy */
b(.58,.04,1.42,GL,-15.88,1.225,z,0,.93);b(.5,.06,1.68,S,-15.95,.97,z);
/* szyby boczne: glowna, tylna cwiartka i przedni trojkat (schodki) */
[-1,1].forEach(e=>{const zz=z+e*.755;
 b(1.55,.38,.02,GL,-14.75,1.215,zz);
 for(let i=0;i<4;i++){const xr=-13.0-.2125*i,h=.5*(.2125*(i+1))/.85;b(.2125,h,.02,GL,xr-.106,.965+h/2,zz)}
 /* slupki A i B (srebrne/czarne) */
 b(.99,.05,.05,S,-13.425,1.215,z+e*.745,0,-.532);b(.07,.45,.03,BK,-14.45,1.215,zz);b(.07,.45,.03,BK,-15.2,1.215,zz);
 /* listwy boczne, lusterka */
 b(2.6,.07,.02,BK,X0,.6,z+e*.885);b(.1,.1,.17,S,-13.65,1.05,z+e*.93);
 /* reflektory (wydluzone, zachodzace na bok) i swiatla tylne */
 b(.05,.14,.4,0xeaf3fb,-11.99,.84,z+e*.6);b(.12,.12,.05,0xeaf3fb,-12.06,.84,z+e*.86);
 b(.04,.17,.3,0xc0271f,-16.21,.84,z+e*.64);
 /* kola */
 [-1.3,1.3].forEach(d=>{cyl(.32,.2,0x141414,X0+d,.32,z+e*.8,null,Math.PI/2);cyl(.19,.22,CH,X0+d,.32,z+e*.8,null,Math.PI/2)})});
/* zderzaki z czarnego plastiku, atrapa chlodnicy, znaczek lwa, tablice */
b(.2,.3,1.76,BK,-12.07,.44,z);b(.2,.28,1.74,BK,-16.12,.44,z);
b(.04,.1,.6,CH,-11.99,.72,z);b(.03,.07,.07,0x555a60,-11.975,.74,z);
b(.02,.12,.38,0xf2f2f2,-11.97,.45,z);b(.02,.12,.38,0xf2f2f2,-16.23,.56,z);
}
/* Peugeot 307 z modelu GLB (pobierany z GitHuba; przod auta w kierunku +x, miejsce parkingowe z=8.3)
   Model: "2001 Peugeot 307 Pre-Facelift Version" by Cobalt Design (https://sketchfab.com/psadesign), CC BY 4.0,
   https://sketchfab.com/3d-models/2001-peugeot-307-pre-facelift-version-2cdd6564cfb3457a8057f1938d20cf56
   Wersja odchudzona: tylko trojkaty, bez tekstur/linii krawedzi, sceny scalone w klasy materialow (cls_*). */
(function(){const z=8.3,X0=-14.1,LEN=4.4;
if(!THREE.GLTFLoader){legacyPeugeot();return}
ghParseGLB('peugeot_307.glb',gltf=>{try{
 const root=gltf.scene;root.updateMatrixWorld(true);
 const box=new THREE.Box3().setFromObject(root),k=LEN/(box.max.x-box.min.x),cx=(box.max.x+box.min.x)/2,cz=(box.max.z+box.min.z)/2;
 /* model ma przod w -x: obrot o 180 st., skala do 4.2 m, kola na poziomie 0 */
 const T=new THREE.Matrix4().makeRotationY(Math.PI).multiply(new THREE.Matrix4().makeScale(k,k,k)).multiply(new THREE.Matrix4().makeTranslation(-cx,-box.min.y,-cz));
 const groups={},CM={body:0x6c737a,trim:0x1b1d20,chrome:0xaab2b8,glass:0x0a0b0d,headlight:0xdfe8ee,taillight:0xa8231c,plate:0xe9e9e6,tyre:0x141414,rim:0x9aa3aa,brake:0x3a3d40};
 root.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position||!o.geometry.attributes.normal)return;
  let n='';for(let p=o;p;p=p.parent)n+=(p.name||'')+'|';n=n.toLowerCase().replace(/_/g,' ');
  const mm=/cls ([a-z]+)/.exec(n),col=CM[mm?mm[1]:'body']||0x6c737a;
  (groups[col]=groups[col]||[]).push(o)});
 const car=new THREE.Group();car.position.set(X0,.12,z);
 Object.keys(groups).forEach(key=>{
  let nv=0,ni=0;const gs=groups[key].map(o=>{const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);g.applyMatrix4(T);nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count;return g});
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),I=new Uint32Array(ni);let vo=0,io=0;
  gs.forEach(g=>{const c=g.attributes.position.count;P.set(g.attributes.position.array,vo*3);N.set(g.attributes.normal.array,vo*3);
   if(g.index){for(let i=0;i<g.index.count;i++)I[io++]=g.index.array[i]+vo}else for(let i=0;i<c;i++)I[io++]=vo+i;vo+=c;g.dispose()});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setIndex(new THREE.BufferAttribute(I,1));
  /* wyrownanie jasnosci: powierzchnie do gory/przodu lapia wiecej swiatla niz boki, wiec je przyciemniamy */
  const base=new THREE.Color(+key),C=new Float32Array(nv*3);
  for(let i=0;i<nv;i++){const nx=N[i*3],ny=N[i*3+1],nz=N[i*3+2];
   const w=(.5+.5*ny)+(.5-.5*ny)*.47,I=.95*w+.55*Math.max(0,nx*.424+ny*.847+nz*.318),f=Math.min(1,Math.pow(.87/Math.max(.2,I),.85));
   C[i*3]=base.r*f;C[i*3+1]=base.g*f;C[i*3+2]=base.b*f}
  G.setAttribute('color',new THREE.BufferAttribute(C,3));
  {const _pm=new THREE.Mesh(G,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));car.add(window.DE_REFLEX?window.DE_REFLEX.vc(_pm,+key):_pm)}});
 /* tablice rejestracyjne: tekstura z numerem, kwady w ukladzie modelu (przod x=min, tyl x=max) przeksztalcone ta sama macierza T */
 {const PLATE='ZS 23112',cv=document.createElement('canvas');cv.width=1024;cv.height=224;const g=cv.getContext('2d');
  g.fillStyle='#fbfbf8';g.fillRect(0,0,1024,224);g.strokeStyle='#111';g.lineWidth=7;g.strokeRect(5,5,1014,214);
  g.fillStyle='#0b3f9e';g.fillRect(5,5,92,214);g.fillStyle='#fff';g.font='bold 44px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('PL',51,170);
  g.strokeStyle='#fc0';g.lineWidth=4;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.beginPath();g.arc(51+26*Math.cos(a),66+26*Math.sin(a),3,0,7);g.stroke()}
  g.fillStyle='#111';let fs=190;g.font='bold '+fs+'px "Arial Narrow",Arial,sans-serif';const tw=g.measureText(PLATE).width;if(tw>880){fs=Math.floor(fs*880/tw);g.font='bold '+fs+'px "Arial Narrow",Arial,sans-serif'}
  g.fillText(PLATE,562,120);
  const tex=new THREE.CanvasTexture(cv);try{tex.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}
  const quad=(c)=>{const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(new Float32Array(c.flat()),3));ge.setAttribute('uv',new THREE.BufferAttribute(new Float32Array([0,0,1,0,1,1,0,1]),2));ge.setIndex([0,1,2,0,2,3]);ge.applyMatrix4(T);ge.computeVertexNormals();
   car.add(new THREE.Mesh(ge,new THREE.MeshBasicMaterial({map:tex,color:0xe6e6e6,side:THREE.DoubleSide})))};
  /* kolejnosc naroznikow: lewy-dol, prawy-dol, prawy-gora, lewy-gora (patrzac na tablice z zewnatrz) */
  quad([[10.2,218.5,-586.3],[10.2,218.5,-356.7],[10.2,266.2,-356.7],[10.2,266.2,-586.3]]);
  quad([[1868.65,242,-357.8],[1868.65,242,-585.5],[1864.4,287.5,-585.5],[1864.4,287.5,-357.8]])}
 scene.add(car)}catch(e){console.error(e);legacyPeugeot()}},e=>{console.error(e);legacyPeugeot()})
})();

/* wystawki blach od parkingu do bramy */
[['Blachodachówka grafit',0x3d424a,0],['Blachodachówka czerwona',0x8e3328,0],['Blacha trapezowa brąz',0x5e4034,1],['Blacha na rąbek antracyt',0x30343a,2],['Blachodachówka brąz',0x6a4434,0]].forEach(([t,c,kind],n)=>{const z=18.7+n*3.4,o=new THREE.Group(),g=new THREE.Group();o.position.set(-15.2,.15,z);o.rotation.y=-Math.PI/2;g.rotation.x=.45;o.add(g);scene.add(o);
box(3,2.3,.08,0x8a7a62,0,1.15,.1,g);box(3.04,2.32,.05,c,0,1.15,.03,g);
if(kind==0)for(let j=0;j<6;j++){box(3.06,.05,.09,0x1d1f22,0,.12+j*.39,0,g);for(let i=0;i<10;i++)box(.1,.34,.08,c,-1.35+i*.3,.32+j*.38,-.01,g)}
else for(let i=0;i<(kind==1?12:7);i++){const x=-1.4+i*(kind==1?.255:.465);box(kind==1?.11:.035,2.3,.12,c,x,1.15,-.01,g);box(.015,2.3,.13,0xaab0b6,x+(kind==1?.062:.024),1.15,-.01,g)}
box(3.15,.08,.16,0xbfc5c9,0,2.34,.04,g);[-1.3,1.3].forEach(x=>box(.09,1.7,.09,0x555a60,x,.8,1.0,o));
label(t,'#33383d',.28,-15.9,2.7,z)});
BL.push([-16.6,-11.7,7.2,15.4],[-16.6,-14.9,17.1,33.9]);
/* drewniana elewacja biura */


BL.push([-4.1,1.7,33.8,35.4],[-4.6,-2.6,-15.7,-14.7],[-10.2,-9.4,-8.95,-8.15]);
/* po prawej stronie blacharni 2 (od frontu): niepelne palety z dachowka i stojak na obrobki */
[[32.4,[5,3,4],0xb5532f],[33.8,[2,4,0],0x3c3f44],[35.2,[3,0,1],0x8a3a2a]].forEach(([z,hs,c])=>{pallet2(9.1,.13,z);hs.forEach((n,i)=>{const X=9.1-.38+i*.38;for(let j=0;j<n;j++){const y=.36+j*.1;b(.34,.06,.92,c,X,y,z);b(.09,.05,.94,c,X-.07,y+.04,z)}})});
const stM=Object.fromEntries(Object.keys(inst).map(k=>[k,inst[k].length]));const SZ=33.8,SX=12.55,ST=0x2f5f9e;[-1.95,0,1.95].forEach(d=>{b(.1,2.3,.1,ST,SX,1.28,SZ+d);[.55,1.15,1.75,2.3].forEach(y=>b(.85,.07,.08,ST,SX-.38,y,SZ+d));b(.95,.1,.1,ST,SX-.4,.18,SZ+d)});
b(.08,.08,4,ST,SX,2.42,SZ);
[.55,1.15,1.75,2.3].forEach((y,i)=>[0,1,2].forEach(k=>{if(i==3&&k==2)return;const c=[0x4a525a,0x6b4a3f,0x1f2023,0xaab2b8][(i+k)%4],L_=k%2?3.3:4,x=SX-.67+k*.24;b(.19,.03,L_,c,x,y+.06,SZ+(4-L_)/2);b(.025,.13,L_,c,x-.095,y+.13,SZ+(4-L_)/2)}));
{const F=new THREE.Matrix4().makeTranslation(3.55,0,33.8).multiply(new THREE.Matrix4().makeRotationY(Math.PI/2)).multiply(new THREE.Matrix4().makeTranslation(-SX,0,-SZ));for(const k in inst)inst[k].slice(stM[k]||0).forEach(m=>m.premultiply(F))}
const u=new THREE.BoxGeometry(1,1,1);for(const c in inst){const m=new THREE.InstancedMesh(u,M(+c),inst[c].length);inst[c].forEach((x,i)=>m.setMatrixAt(i,x));m.frustumCulled=false;scene.add(m)}
})();
/* pojedyncza paleta papy przy polnocno-wschodnim naroznikiem hali */
(function(){const x=22.4,z=-18.2;box(1.1,.04,1.0,0x8a6a48,x,.19,z);box(1.1,.04,1.0,0x7a5c3e,x,.03,z);[-.4,0,.4].forEach(d=>box(1.1,.1,.12,0x6e5238,x,.1,z+d));
for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){cyl(.16,.95,0x222222,x+i*.34,.69,z+j*.34);cyl(.15,.02,0x555a5e,x+i*.34,1.17,z+j*.34)}
Z.push({k:'papa',x,z,r:3.2,kind:'shelf'});BL.push([x-.6,x+.6,z-.55,z+.55])})();
label('MAGAZYN WEWNĘTRZNY','#333',.7,HC,4.7,HZ1+.25+DZ);
label(N.rynna,'#7b8389',.4,15.6,3.05,-17.6+DZ);label('Zaginarka (E)','#1f55b0',.34,19.2,2.65,-14.1+DZ);label(N.haki,'#777',.36,22.2,2.35,-9.6+DZ);
for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(.11,.025,6,10,4.2),M(0x8e9396));m.position.set(22.3,1.45+(i%2)*.05,-11+i*.22+DZ);m.rotation.y=Math.PI/2;scene.add(m)}
label(N.tile,'#b5432a',.36,10.4,3.0,-12.9);
Z.push({k:'tile',x:10.8,z:-12.8,r:3,kind:'shelf'},{k:'rynna',x:15.7,z:-17.6+DZ,r:3,kind:'shelf'},{k:'haki',x:22.3,z:-9.6+DZ,r:3,kind:'shelf'},{k:'bend',x:19.2,z:-13.8+DZ,r:2.8,kind:'bend'});
BL.push([8.3,13.1,-16.6,-13.35],[8.4,10.65,-12.3,-8.7],[8.5,9.9,-8.45,-7.35],[11.4,13.1,-9.6,-8.25],[12.4,13.1,-12.9,-10.1],[11.55,12.0,-12.2,-10.65],[11.6,13.1,-7.6,-6.2],[-15.7,-14.1,-10.9,-9.3],[10.1,11.5,-13.5,-12.1],/* usunięta kolizja starej palety rur/rynien blokująca przejście za końcami regałów */...[[HX0-.2,HX0+.15,HZ0,HZ1],[HX1-.15,HX1+.2,HZ0,HZ1],[HX0,HX1,-19.2,-18.2],[13.4,14.6,-17.9,-2.85],[15.6,16.8,-17.9,-10.625],[15.6,16.8,-9.125,-2.85],[22.4,23.6,-18.9,.9],[20.7,21.9,-11.2,-10.6],[17.45,20.95,-14.9,-13.55]].map(b=>[b[0],b[1],b[2]+DZ,b[3]+DZ]));
/* ===== blacharnie: drewno + dach z trapezu ===== */
function woodMat(rep){const im=window.__OSBIMG||(window.__OSBIMG=(()=>{const i=new Image();i.src=window.__IMG.osb;return i})());const t=new THREE.Texture(im),up=()=>{t.needsUpdate=true};if(im.complete&&im.naturalWidth)up();else im.addEventListener('load',up);t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.repeat.set(rep,2.4);t.anisotropy=8;return new THREE.MeshLambertMaterial({map:t,emissive:0x2a1c10,side:2})}
[[13.4,19.9,10.6,19.4,18.5,1,16.5],[11.6,20.3,24.5,33.5,28]].forEach(([x0,x1,z0,z1,dc,R,gx])=>{const W=x1-x0,L=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,hi=3.9,lo=3.34;
const wall=(w,h,d,x,y,z,keep)=>{const m=box(w,h,d,0xffffff,x,y,z);m.material=window.__sheet(Math.max(w,d),y-h/2,y+h/2);if(R){if(w<=.31){const c=box(.03,h,d,0xffffff,x+(x<cx?1:-1)*.165,y,z);c.material=woodMat(d/1.3)}else if(d<=.31){const c=box(w,h,.03,0xffffff,x,y,z+(z<cz?1:-1)*.165);c.material=woodMat(w/1.3)}}};
if(R){wall(.3,hi-3.2,L,x0,(hi+3.2)/2,cz);wall(.3,lo-3.2,L,x1,(lo+3.2)/2,cz);wall(2.6,.65,.3,dc,2.875,z1);{const WC=[11.78,13.28,16.72,18.22],hw=.6,cuts=[z0,...WC.flatMap(c=>[c-hw,c+hw]),z1];wall(.3,.9,L,x0,.45,cz);wall(.3,.9,L,x0,2.75,cz);wall(2.6,.4,.3,gx,3,z0);[gx-1.3,gx+1.3].forEach(x=>box(.38,3.25,.38,0x4d5961,x,1.62,z0));box(2.75,.16,.4,0x4d5961,gx,2.78,z0);cyl(.13,2.6,0x8d969c,gx,2.95,z0+.22,null,0,Math.PI/2);for(let i=0;i<cuts.length;i+=2){const a=cuts[i],b2=cuts[i+1];if(b2-a>.01)wall(.3,1.4,b2-a,x0,1.6,(a+b2)/2)}WC.forEach(c=>{const gl=box(.05,1.4,2*hw,0x9fd0f0,x0,1.6,c);gl.material.transparent=true;gl.material.opacity=.28;[.9,2.3].forEach(y=>box(.12,.07,2*hw+.1,0xe4dfd1,x0,y,c));[-hw,hw].forEach(d=>box(.12,1.4,.07,0xe4dfd1,x0,1.6,c+d));box(.1,1.4,.05,0xe4dfd1,x0,1.6,c)})}}else{wall(.3,hi-2.55,L,x0,(hi+2.55)/2,cz);wall(.3,lo-3.2,L,x1,(lo+3.2)/2,cz)}
[z0,z1].forEach(z=>{const s=new THREE.Shape([new THREE.Vector2(0,0),new THREE.Vector2(W,0),new THREE.Vector2(W,lo-3.2),new THREE.Vector2(0,hi-3.2)]),mt=R?woodMat(.77):window.__sheet(W,3.2,3.9),m=new THREE.Mesh(new THREE.ShapeGeometry(s),mt);if(R)mt.map.repeat.set(.77,1);else{mt.map.repeat.set(1/.234,1/3.254);mt.map.offset.set(0,(3.2-.1)/3.254)}m.position.set(x0,3.2,z);scene.add(m);if(R){const ms=window.__sheet(W,3.2,3.9);ms.map.repeat.set(1/.234,1/3.254);ms.map.offset.set(0,(3.2-.1)/3.254);const m2=new THREE.Mesh(new THREE.ShapeGeometry(s),ms);m2.position.set(x0,3.2,z+(z===z0?-.17:.17));scene.add(m2)}});
[[x0,z0],[x0,z1],[x1,z0],[x1,z1],[R?dc-1.3:x0,R?z1:dc-1.3],[R?dc+1.3:x0,R?z1:dc+1.3]].forEach(([x,z],i)=>box(.38,3.25,.38,0x4d5961,x,1.62,z));R?box(2.75,.16,.4,0x4d5961,dc,2.55,z1):box(.4,.16,2.75,0x4d5961,x0,2.55,dc);
if(R){const om=(w,h,d,x,y,z)=>{const m=box(w,h,d,0xffffff,x,y,z);m.material=woodMat(Math.max(.3,Math.max(w,d)/1.3));m.material.map.repeat.y=h/1.3;return m},col=(x,z,sx,sz)=>{if(sx)om(.012,3.25,.38,x+sx*.196,1.62,z);if(sz)om(.4,3.25,.012,x,1.62,z+sz*.196)};
col(x0,z0,1,1);col(x0,z1,1,-1);col(x1,z0,-1,1);col(x1,z1,-1,-1);col(dc-1.3,z1,-1,-1);col(dc+1.3,z1,1,-1);col(gx-1.3,z0,-1,1);col(gx-1.3,z0,1,0);col(gx+1.3,z0,1,1);col(gx+1.3,z0,-1,0);
om(2.75,.16,.012,dc,2.55,z1-.206);om(2.75,.16,.012,gx,2.78,z0+.206)}
const a=Math.atan2(hi-lo,W),len=Math.hypot(W,hi-lo)+.8,g=new THREE.Group();g.position.set(cx,(hi+lo)/2+.06,cz);g.rotation.z=-a;scene.add(g);
box(len,.04,L+.7,0x4a525a,0,0,0,g);for(let z=-L/2-.28;z<=L/2+.3;z+=.28){box(len,.07,.1,0x555e67,0,.05,z,g);box(len,.02,.1,0x6b747c,0,-.025,z,g)}
box(.1,.14,L+.76,0x3a4047,-len/2,0,0,g);box(.1,.14,L+.76,0x3a4047,len/2,0,0,g);
for(let x=-len/2+.7;x<len/2-.4;x+=1.5)box(.12,.12,L+.3,0x7a5430,x,-.09,0,g)});
/* usunięto pozostały napis przy Blacharni 2 */
/* postacie */
/* ===== NOWY MODEL POSTACI (v2): średnio zaokrąglony – owalne przekroje, miękkie, ale nie kulisty ani klockowy.
   Ten sam interfejs i ta sama wysokość co person(): walkRig, role kolorów, etykieta, skala .70, przesunięcie +.41. ===== */
/* Sylwetka Tomka: wyższy, atletyczny – szerokie barki, grubsze ręce i nogi, bez czapki */
function tomekBody(g,on){
 const rig=g.userData.walkRig;if(!rig)return;
 const set=(o,x,z)=>{const u=o.userData;if(!u.s0)u.s0=[o.scale.x,o.scale.z];o.scale.x=u.s0[0]*(on?x:1);o.scale.z=u.s0[1]*(on?z:1)};
 g.children.forEach(m=>{const r=m.userData.role;if(r==='jacket'||r==='shirt'||r==='vest')set(m,1.15,1.1);if(r==='hat')m.visible=!on});
 [[rig.al,-.405,-.34],[rig.ar,.405,.34]].forEach(([a,x,x0])=>{a.position.x=on?x:x0;set(a,1.35,1.3)});
 [[rig.ll,-.14,-.12],[rig.lr,.14,.12]].forEach(([l,x,x0])=>{l.position.x=on?x:x0;set(l,1.22,1.18)});
 g.scale.setScalar(.70*.88);/* ten sam wzrost co pracownicy */
}
function person2(c,lab,hair,bg,sc,opts){
const o=opts||{},SK=o.skin||0xe8b48a,TR=o.pants||0x303744,SH=o.shoes||0x20232a,SEG=12;
const g=new THREE.Group();
const ML=col=>new THREE.MeshLambertMaterial({color:col});
const add=(m,par,role)=>{m.userData.role=role;(par||g).add(m);return m};
const lat=(pts,col,role,par,sx,sz,seg)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[1],p[0])),seg||SEG),ML(col));m.scale.set(sx||1,1,sz||1);return add(m,par,role)};
const ell=(r,sx,sy,sz,col,x,y,z,role,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),ML(col));m.scale.set(sx,sy,sz);m.position.set(x,y,z);return add(m,par,role)};
const bx=(w,h,d,col,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),ML(col));m.position.set(x,y,z);return add(m,par)};
const jc=o.jacketColor||0x303943,hc=o.hatColor||0x252a30,belly=o.belly||0;
const limbs={};
/* nogi: jedna zbieżna bryła (udo→łydka), cholewka buta, stopa i podeszwa */
[-1,1].forEach(s=>{const lg=new THREE.Group();lg.position.set(s*.12,.74,0);g.add(lg);limbs[s<0?'ll':'lr']=lg;
 lat([[.02,.0],[0,.1],[-.15,.098],[-.4,.078],[-.5,.066],[-.66,.06],[-.7,.062],[-.72,.0]],TR,'pants',lg,1,.96,10);
 if(o.workPants||o.reflect)[[-.36,.084],[-.5,.07]].forEach(b=>lat([[b[0]-.022,b[1]],[b[0]+.022,b[1]]],0xe6e9d8,'pants',lg,1,.96,10));
 lat([[-.56,.07],[-.7,.078]],SH,'shoes',lg,1,1,10);
 ell(.09,1.1,.62,1.9,SH,0,-.685,.075,'shoes',lg);
 ell(.09,1.14,.2,1.95,0x111318,0,-.727,.075,null,lg)});
/* miednica i tułów: owalny przekrój (szerszy w barach niż głębokości) */
lat([[.52,.0],[.56,.155],[.66,.178],[.74,.18],[.78,.0]],TR,'pants',g,1.05,.74);
const k=1+belly,T=[[.62,.18],[.7,.196],[.88,.208*k],[1.06,.228*k],[1.22,.268],[1.36,.296],[1.45,.235],[1.5,.09]];
lat(T,c,'shirt',g,1.05,.72);
if(o.jacket){const J=[[.6,.19]].concat(T.slice(1).map(p=>[p[0],p[1]+.016]));lat(J,jc,'jacket',g,1.05,.72);
 if(o.thick){const col=add(new THREE.Mesh(new THREE.TorusGeometry(.115,.04,8,16),ML(jc)),g,'jacket');col.position.set(0,1.46,0);col.rotation.x=Math.PI/2;col.scale.set(1,.85,1)}}
if(o.magVest){const vc=o.vestColor||0xd3c72a,dark=o.vestDark||0x26313b;
 lat([[.72,.23],[.88,.242*k],[1.06,.262*k],[1.22,.299],[1.33,.322],[1.37,.31]],vc,'vest',g,1.05,.72);
 [[.95,.255],[1.12,.282]].forEach(b=>lat([[b[0]-.022,b[1]],[b[0]+.022,b[1]]],0xe9ece8,'vest',g,1.05,.72));
 [-1,1].forEach(s=>{const pk=ell(.05,1,1.2,.3,dark,s*.1,.86,.178,'vestx');pk.rotation.y=s*.36});
 bx(.1,.06,.01,0xf1f1e8,-.04,1.24,.226,g).userData.role='vestx'}
/* pas z klamrą */
{lat([[.62,.215],[.69,.215]],0x252a30,null,g,1.05,.74);bx(.06,.055,.016,0xc2a45e,0,.655,.163,g)}
if(o.tools){const sc=bx(.06,.13,.035,0x23282e,.16,.6,.125,g);sc.rotation.y=.6;const sd=bx(.045,.05,.038,0xf07a1a,.16,.64,.129,g);sd.rotation.y=.6;
 const pc=ell(.06,1,1.1,.45,0x3a4048,-.16,.6,.125,null);pc.rotation.y=-.6}
if(o.radio){const rd=bx(.075,.12,.045,0x202830,.17,1.3,.17,g);rd.rotation.y=.5;const ae=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.12,6),ML(0x171b20));ae.position.set(.19,1.4,.13);g.add(ae)}
/* menu hero uses the embroidered logo baked into the background photo; no overlay decal */
/* szyja, głowa jajowata, twarz */
lat([[1.47,.092],[1.6,.082]],SK,'skin',g,1,1,10);
ell(.105,1.25,.7,1,SK,0,1.625,.045,'skin');/* kwadratowa szczęka */
{const hd=lat([[-.215,.0],[-.205,.05],[-.17,.1],[-.1,.15],[0,.18],[.1,.19],[.17,.17],[.215,.1],[.23,.0]],SK,'skin',g,1,.95,18);hd.position.set(0,1.76,0)}
[-1,1].forEach(s=>{ell(.022,1,1.1,.6,0x1a1a1a,s*.07,1.79,.158,null);ell(.04,.6,1.1,.8,SK,s*.185,1.76,0,'skin');
 const br=bx(.07,.018,.016,hair||0x33251d,s*.07,1.835,.154,g);br.rotation.z=s*.08});
ell(.028,.8,1,1,SK,0,1.74,.176,'skin');ell(.018,1.6,.3,.5,0x754b43,0,1.69,.143,null);
if(hair){const hr=add(new THREE.Mesh(new THREE.SphereGeometry(.218,22,14,0,Math.PI*2,0,1.22),ML(hair)));hr.scale.set(1,1.07,1);hr.position.set(0,1.805,-.01);hr.rotation.x=-.28;
  if(o.femHair)[-1,1].forEach(s=>{const lk=ell(.085,.55,1.5,.8,hair,s*.16,1.71,-.01,'femhair');lk.visible=false})}
if(o.hat){ell(.215,1.04,.62,1.02,hc,0,1.93,-.005,'hat');ell(.17,1.15,.1,.95,hc,0,1.905,.15,'hat')}
if(o.hood){ell(.15,1.25,.55,.5,o.hoodColor||0x303943,0,1.44,-.175,null)}
if(o.beard){const bc=o.beardColor||hair||0x555555;ell(.14,1.12,.7,.85,bc,0,1.615,.085,null);ell(.09,1.15,.95,.9,bc,0,1.575,.11,null)}
if(o.mustache){const mc=o.beardColor||hair||0x555555;[-1,1].forEach(s=>{const m=ell(.05,1.15,.42,.55,mc,s*.045,1.695,.165,null);m.rotation.z=s*-.12})}
if(o.glasses){[-1,1].forEach(s=>{const fr=new THREE.Mesh(new THREE.TorusGeometry(.05,.01,8,14),ML(0x1a1a1a));fr.position.set(s*.075,1.79,.162);g.add(fr)});bx(.05,.01,.01,0x1a1a1a,0,1.79,.165,g)}
/* ręce: rękaw, bark, łokieć, dłoń (rękawica) – wszystko w grupie ramienia, żeby chodziło razem z nią */
[-1,1].forEach(s=>{const ag=new THREE.Group();ag.position.set(s*.34,1.42,0);ag.rotation.z=s*.16;g.add(ag);limbs[s<0?'al':'ar']=ag;
 const sl=o.jacket?jc:c,rl=o.jacket?'jacket':'shirt',gc=o.gloveColor||SK;
 lat([[.02,.0],[0,.07],[-.1,.068],[-.36,.052],[-.37,.0]],sl,rl,ag,1,.95,10);
 const fa=lat([[.02,.052],[-.14,.05],[-.3,.04],[-.31,.0]],o.shortSleeve?SK:sl,o.shortSleeve?'skin':rl,ag,1,.95,10);fa.position.set(0,-.36,.01);fa.rotation.x=.1;
 ell(.078,1,.9,.95,sl,0,0,0,rl,ag);
 const ha=ell(.052,1,1.25,.95,gc,0,-.725,.05,o.gloveColor?null:'skin',ag);
 const tb=ell(.026,1,1.4,1,gc,-s*.045,-.7,.065,o.gloveColor?null:'skin',ag)});
g.userData.walkRig={ll:limbs.ll,lr:limbs.lr,al:limbs.al,ar:limbs.ar,ph:Math.random()*6,x:0,z:0};
g.children.forEach(ch=>{ch.position.y+=.41});
if(lab)label(lab,bg||'#222',.4,0,2.8,0,g);g.scale.setScalar((sc||1)*.70);g.userData.ph=Math.random()*6;scene.add(g);return g}

function person(c,lab,hair,bg,sc,opts){
if(opts&&opts.v2)return person2(c,lab,hair,bg,sc,opts);
const o=opts||{},SK=o.skin||0xe8b48a,TR=o.pants||0x303744,SH=o.shoes||0x20232a;
const g=new THREE.Group(),SEG=o.smooth?36:16;
const ML=col=>new THREE.MeshLambertMaterial({color:col});
const add=(m,par,role)=>{m.userData.role=role;(par||g).add(m);return m};
const lathe=(pts,col,role,par)=>{let V=pts.map(p=>new THREE.Vector2(p[1],p[0]));if(o.smooth&&V.length>2)V=new THREE.SplineCurve(V).getPoints(V.length*8);return add(new THREE.Mesh(new THREE.LatheGeometry(V,SEG),ML(col)),par,role)};
const cyl=(rt,rb,h,col,x,y,z,rx,rz,role,par)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,SEG),ML(col));m.position.set(x,y,z);if(rx)m.rotation.x=rx;if(rz)m.rotation.z=rz;return add(m,par,role)};
const limbs={};
[-1,1].forEach(s=>{const lg=new THREE.Group();lg.position.set(s*.12,.74,0);g.add(lg);limbs[s<0?'ll':'lr']=lg;
 cyl(.095,.08,.4,TR,0,-.22,0,0,0,'pants',lg);cyl(.08,.065,.36,TR,0,-.56,0,0,0,'pants',lg);
 if(o.smooth){[-.4,-.54].forEach(y=>{const bd=add(new THREE.Mesh(new THREE.CylinderGeometry(.092,.088,.05,SEG),ML(0xe6e9d8)),lg,'pants');bd.position.set(0,y,.002)})}
 if(o.smooth){[[.1,-.02],[.083,-.4]].forEach(j=>{const sp=add(new THREE.Mesh(new THREE.SphereGeometry(j[0],20,14),ML(TR)),lg,'pants');sp.position.set(0,j[1],0)})}
 if(o.workPants){
  /* Spodnie robocze z kieszeniami i odblaskowymi pasami */
  const wp=0xb6c52a, refl=0xe6e9d8;
  cyl(.101,.087,.43,wp,0,-.22,.004,0,0,'pants',lg);
  cyl(.086,.071,.38,wp,0,-.56,.004,0,0,'pants',lg);
  [-.37,-.49].forEach(y=>{const band=add(new THREE.Mesh(new THREE.CylinderGeometry(.089,.089,.045,16),ML(refl)),lg,'pants');band.position.set(0,y,.004)});
  const pocket=add(new THREE.Mesh(new THREE.BoxGeometry(.09,.12,.025),ML(0x89951e)),lg,'pants');pocket.position.set(.045,-.2,.09);
 }
 const bt=add(new THREE.Mesh(new THREE.SphereGeometry(.09,o.smooth?24:12,o.smooth?16:8),ML(SH)),lg,'shoes');bt.scale.set(1.12,.72,2.0);bt.position.set(0,-.68,.09);
 const sole=add(new THREE.Mesh(o.smooth?new THREE.SphereGeometry(.09,24,10):new THREE.BoxGeometry(.17,.035,.27),ML(0x111318)),lg,'shoes');if(o.smooth){sole.scale.set(1.18,.26,2.1);sole.position.set(0,-.725,.09);cyl(.072,.082,.15,SH,0,-.63,0,0,0,'shoes',lg)}else sole.position.set(0,-.72,.09)});
lathe([[.6,.19],[.72,.24],[.88,.235],[1.05,.21],[1.22,.24],[1.38,.27],[1.48,.1]],c,'shirt');
/* Ubrania wierzchnie i cechy charakterystyczne postaci. */
if(o.jacket){
 const jc=o.jacketColor||0x303943;
 lathe([[.61,.205],[.73,.255],[.89,.25],[1.06,.225],[1.23,.255],[1.39,.285],[1.48,.115]],jc,'jacket');
 if(!o.smooth){const zip=add(new THREE.Mesh(new THREE.BoxGeometry(.012,.69,.012),ML(0xb9c2ca)));zip.position.set(0,1.04,.253);
 [-1,1].forEach(side=>{const lap=add(new THREE.Mesh(new THREE.BoxGeometry(.105,.22,.025),ML(o.jacketTrim||0x424b55)));lap.position.set(side*.065,1.365,.22);lap.rotation.z=side*.16});}
 if(o.thick){const collar=add(new THREE.Mesh(new THREE.TorusGeometry(.13,.045,8,18),ML(jc)));collar.position.set(0,1.43,.005);collar.rotation.x=Math.PI/2;}
}
if(o.magVest&&o.smooth){
 const vc=o.vestColor||0xd3c72a,dark=o.vestDark||0x26313b;
 lathe([[.73,.274],[.89,.268],[1.06,.243],[1.23,.273],[1.32,.288],[1.37,.262]],vc,'vest');
 [[.95,.274],[1.12,.268]].forEach(b=>lathe([[b[0]-.022,b[1]],[b[0]+.022,b[1]]],0xe9ece8));
 [-1,1].forEach(side=>{const pk=add(new THREE.Mesh(new THREE.SphereGeometry(.05,14,10),ML(dark)));pk.scale.set(1,1.2,.28);pk.position.set(side*.1,.86,.252);pk.rotation.y=side*.38});
 const idb=add(new THREE.Mesh(new THREE.BoxGeometry(.1,.06,.01),ML(0xf1f1e8)));idb.position.set(-.04,1.24,.278);
}
if(o.magVest&&!o.smooth){
 /* Kamizelka magazyniera: wyraźne pasy odblaskowe, kieszenie i identyfikator. */
 const vc=o.vestColor||0xd3c72a, dark=o.vestDark||0x26313b;
 const vest=add(new THREE.Mesh(new THREE.CylinderGeometry(.258,.225,.66,16,1,true),ML(vc)),'', 'shirt');
 vest.position.set(0,1.08,.012);
 const front=add(new THREE.Mesh(new THREE.BoxGeometry(.31,.62,.025),ML(vc)));front.position.set(0,1.08,.235);
 [-1,1].forEach(side=>{
  const stripe=add(new THREE.Mesh(new THREE.BoxGeometry(.035,.61,.018),ML(0xe9ece8)));stripe.position.set(side*.105,1.08,.253);
  const pocket=add(new THREE.Mesh(new THREE.BoxGeometry(.095,.12,.028),ML(dark)));pocket.position.set(side*.105,.91,.263);
  const flap=add(new THREE.Mesh(new THREE.BoxGeometry(.10,.025,.03),ML(0x59636a)));flap.position.set(side*.105,.98,.266);
 });
 const id=add(new THREE.Mesh(new THREE.BoxGeometry(.105,.065,.012),ML(0xf1f1e8)));id.position.set(-.035,1.28,.26);
 const zip=add(new THREE.Mesh(new THREE.BoxGeometry(.012,.62,.018),ML(0x303840)));zip.position.set(0,1.08,.26);
}
if(o.hood){const hood=add(new THREE.Mesh(new THREE.SphereGeometry(.205,14,10),ML(o.hoodColor||0x303943)));hood.scale.set(1.05,1.05,.48);hood.position.set(0,1.78,-.105)}

if(o.dress)lathe([[.56,.27],[.7,.25],[.86,.2]],TR,'pants');
cyl(.06,.075,.16,SK,0,1.55,0,0,0,'skin');
{const hd=add(new THREE.Mesh(new THREE.SphereGeometry(.2,22,18),ML(SK)),g,'skin');hd.scale.set(.92,1.12,.9);hd.position.set(0,1.76,0)}
if(hair){const hr=add(new THREE.Mesh(new THREE.SphereGeometry(.215,18,12,0,Math.PI*2,0,1.5),ML(hair)));hr.scale.set(.98,1.05,.98);hr.position.set(0,1.8,-.02)}
[-1,1].forEach(s=>{const e=add(new THREE.Mesh(new THREE.SphereGeometry(.024,8,6),ML(0x1a1a1a)));e.position.set(s*.075,1.79,.175)});
{const ns=add(new THREE.Mesh(new THREE.SphereGeometry(.022,8,6),ML(0xd4956a)));ns.position.set(0,1.745,.185)}
{const ms=add(new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),ML(0x754b43)));ms.scale.set(1.5,.38,.45);ms.position.set(0,1.695,.185)}
/* Drobne detale poprawiające wygląd wszystkich postaci: uszy, brwi, kołnierz, guziki i kieszenie. */
[-1,1].forEach(s=>{
 const ear=add(new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),ML(SK)));ear.scale.set(.7,1.15,.55);ear.position.set(s*.19,1.76,0);
 const brow=add(new THREE.Mesh(new THREE.BoxGeometry(.065,.018,.018),ML(hair||0x33251d)));brow.position.set(s*.075,1.835,.188);brow.rotation.z=s*.08;
});
{const collar=add(new THREE.Mesh(new THREE.TorusGeometry(.105,.025,8,18),ML(0xe4e8ec)));collar.position.set(0,1.455,.012);collar.rotation.x=Math.PI/2;}
{const belt=add(new THREE.Mesh(new THREE.BoxGeometry(.34,.055,.245),ML(0x252a30)));belt.position.set(0,.655,0);if(o.smooth)belt.geometry=new THREE.CylinderGeometry(.232,.232,.055,SEG);
 if(o.smooth){const sc=add(new THREE.Mesh(new THREE.BoxGeometry(.06,.13,.035),ML(0x23282e)));sc.position.set(.17,.6,.158);sc.rotation.y=.72;const sd=add(new THREE.Mesh(new THREE.BoxGeometry(.045,.05,.038),ML(0xf07a1a)));sd.position.set(.17,.64,.162);sd.rotation.y=.72;
  const pc=add(new THREE.Mesh(new THREE.SphereGeometry(.06,12,10),ML(0x3a4048)));pc.scale.set(1,1.1,.45);pc.position.set(-.17,.6,.158);pc.rotation.y=-.72}
 const buckle=add(new THREE.Mesh(new THREE.BoxGeometry(.065,.06,.018),ML(0xc2a45e)));buckle.position.set(0,.655,o.smooth?.238:.13);
 [-1,1].forEach(side=>{const pocket=add(new THREE.Mesh(new THREE.BoxGeometry(.09,.105,.018),ML(c)));pocket.position.set(side*.125,1.08,.225);
  const flap=add(new THREE.Mesh(new THREE.BoxGeometry(.095,.025,.02),ML(0xd5dce2)));flap.position.set(side*.125,1.13,.237);if(o.smooth){pocket.visible=false;flap.visible=false}});
 [1.18,1.06,.94].forEach(y=>{const b=add(new THREE.Mesh(new THREE.SphereGeometry(.012,7,6),ML(0xd9dfe4)));b.position.set(0,y,.247);if(o.smooth)b.visible=false});
}
if(hair&&o.dress){[-1,1].forEach(side=>{const lock=add(new THREE.Mesh(new THREE.SphereGeometry(.085,10,8),ML(hair)));lock.scale.set(.55,1.1,.8);lock.position.set(side*.145,1.735,-.005)});
 const fringe=add(new THREE.Mesh(new THREE.SphereGeometry(.13,12,8),ML(hair)));fringe.scale.set(1.15,.35,.55);fringe.position.set(0,1.89,.12)}
if(o.glasses){[-1,1].forEach(s=>{const fr=new THREE.Mesh(new THREE.TorusGeometry(.055,.012,8,14),ML(0x1a1a1a));fr.position.set(s*.08,1.8,.19);fr.rotation.y=Math.PI/2;g.add(fr)});cyl(.012,.012,.13,0x1a1a1a,0,1.8,.19,0,Math.PI/2,null)}
if(o.hat){const hc=o.hatColor||0x252a30;const dome=add(new THREE.Mesh(new THREE.SphereGeometry(.215,16,10,0,Math.PI*2,0,Math.PI/2),ML(hc)));dome.scale.set(1.04,.58,1.02);dome.position.set(0,1.94,-.005);const brim=add(new THREE.Mesh(new THREE.CylinderGeometry(.235,.235,.025,20),ML(hc)));brim.scale.set(1,.7,.65);brim.position.set(0,1.89,.055)}
if(o.beard){const bc=o.beardColor||hair||0x555555;const b=add(new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),ML(bc)));b.scale.set(1.05,.72,.58);b.position.set(0,1.64,.14);const chin=add(new THREE.Mesh(new THREE.SphereGeometry(.095,12,8),ML(bc)));chin.scale.set(1,.9,.8);chin.position.set(0,1.59,.13)}
if(o.mustache){const mc=o.beardColor||hair||0x555555;[-1,1].forEach(side=>{const m=add(new THREE.Mesh(new THREE.SphereGeometry(.052,10,8),ML(mc)));m.scale.set(1.15,.42,.55);m.position.set(side*.045,1.69,.2);m.rotation.z=side*-.12})}

if(o.torn){[[-.07,.98],[.09,1.06]].forEach(p=>{const t=add(new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),ML(o.tornColor||0x1a3a7a)));t.scale.set(1,.7,.35);t.position.set(p[0],p[1],.21)})}
if(o.logo){const lm=new THREE.Mesh(new THREE.PlaneGeometry(.105,.052),DACH_PATCH_MAT);lm.position.set(.105,1.18,o.smooth?.273:.23);g.add(lm)}
[-1,1].forEach(s=>{const ag=new THREE.Group();ag.position.set(s*.3,1.42,0);ag.rotation.z=s*.16;g.add(ag);limbs[s<0?'al':'ar']=ag;
 if(o.smooth){const sl=o.jacket?(o.jacketColor||0x303943):c,rl=o.jacket?'jacket':'shirt',gc=o.gloveColor||SK;
  cyl(.07,.058,.36,sl,0,-.18,0,0,s*.15,rl,ag);cyl(.058,.05,.32,sl,0,-.52,.02,.1,0,rl,ag);
  [[.078,0,0],[.06,-.36,.005]].forEach(j=>{const jt=add(new THREE.Mesh(new THREE.SphereGeometry(j[0],20,14),ML(sl)),ag,rl);jt.position.set(j[0]>.07?0:s*.014,j[1],j[2])});
  cyl(.056,.056,.04,o.jacketTrim||0x424b55,0,-.665,.034,.1,0,rl,ag);
  const ha=add(new THREE.Mesh(new THREE.SphereGeometry(.066,18,14),ML(gc)),ag,'glove');ha.scale.set(1,.9,1.2);ha.position.set(0,-.73,.055);
  const tb=add(new THREE.Mesh(new THREE.SphereGeometry(.03,12,10),ML(gc)),ag,'glove');tb.scale.set(1,1.4,1);tb.position.set(-s*.05,-.71,.07)}
 else{cyl(.065,.055,.36,c,0,-.18,0,0,s*.15,'shirt',ag);cyl(.055,.048,.32,SK,0,-.52,.02,.1,0,'skin',ag);
 const ha=add(new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),ML(SK)),ag,'skin');ha.scale.set(1,.85,1.15);ha.position.set(0,-.72,.05)}});
g.userData.walkRig={ll:limbs.ll,lr:limbs.lr,al:limbs.al,ar:limbs.ar,ph:Math.random()*6,x:0,z:0};
/* Podniesienie całego modelu względem jego punktu ruchu: beton ma wierzch na Y=0.30. */
g.children.forEach(ch=>{ch.position.y+=.41});
if(lab)label(lab,bg||'#222',.4,0,2.8,0,g);g.scale.setScalar((sc||1)*.70);g.userData.ph=Math.random()*6;scene.add(g);return g}
function loadWorkerGLB(nm,fb){return window.ghLoadGLBRaw("pracownicy",nm+".glb").then(function(g){if(!g)return fb();var grp=new THREE.Group();var sc=g.scene;var bb=new THREE.Box3().setFromObject(sc);var modelH=(bb.max.y-bb.min.y)>0?(bb.max.y-bb.min.y):1;var k=1.65/modelH;sc.scale.setScalar(k);sc.position.set(-(bb.min.x+bb.max.x)/2*k,-bb.min.y*k+.08,-(bb.min.z+bb.max.z)/2*k);grp.add(sc);grp.userData.ph=Math.random()*6;window.npcSetupMixer(grp,g.animations||[],sc);setTimeout(function(){window.npcPlayAnim(grp,"idle")},100);return grp}).catch(function(){return fb()})}
/* rekwizyt noszony w rękach: rynna / blacha / paleta / towar */
function setCarry(o,kind){
 const u=o.userData;
 if(u.carry===kind)return;
 if(u.carryProp){o.remove(u.carryProp);u.carryProp.traverse(c=>{if(c.geometry)c.geometry.dispose();if(c.material)c.material.dispose()});u.carryProp=null}
 u.carry=kind||null;u.carryPose=null;
 if(!kind)return;
 const p=new THREE.Group();
 const rod=(r,len,col,x,y,z)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,10),M(col));m.rotation.x=Math.PI/2;m.position.set(x,y,z);p.add(m);return m};
 let off=[0,1.2,.5],pose={l:[-1.15,0],r:[-1.15,0]};/* paczka na wysokości piersi, a nie przy nogach */
 if(kind=='rynna'||kind=='rura'){/* krótki odcinek niesiony jedną osobą przed sobą, obiema rękami */
  const th=kind=='rura'?.055:.09,col=kind=='rura'?0xe8e8e8:0xaab2b8;
  const m=new THREE.Mesh(new THREE.CylinderGeometry(th,th,1.8,10),M(col));m.rotation.z=Math.PI/2;p.add(m);
  const e=new THREE.Mesh(new THREE.CylinderGeometry(th+.02,th+.02,.12,10),M(0x8a929a));e.rotation.z=Math.PI/2;e.position.x=-.9;p.add(e);
  p.rotation.y=0;off=[0,1.1,.6];pose={l:[-1.15,.05],r:[-1.15,-.05]}}/* poziomo w poprzek ciała, obiema rękami przed sobą */
 else if(kind=='blacha'){for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1.0,.05,.7),M(i?0x9aa4ad:0x7d8894));m.position.y=i*.07;p.add(m)}
  p.rotation.y=Math.PI/2;off=[0,1.1,.78];pose={l:[-1.15,.03],r:[-1.15,-.03]}}
 else if(kind=='paleta'){const d=new THREE.Mesh(new THREE.BoxGeometry(.95,.12,1.05),M(0xc8a56c));p.add(d);const l=new THREE.Mesh(new THREE.BoxGeometry(.8,.3,.8),M(0xb5532f));l.position.y=.22;p.add(l);
  off=[0,.98,.8];pose={l:[-1.15,-.2],r:[-1.15,.2]}}
 else if(kind=='rynna2F'||kind=='rura2F'||kind=='obrobki2F'){/* długi element niesiony we dwoje: tyczka z boku, trzymana prawą ręką */
  const L=2.72;
  if(kind=='rynna2F'){[[.415,.78],[.585,.78],[.5,.93]].forEach(q=>rod(.09,L,0xaab2b8,q[0],q[1],0))}
  else if(kind=='rura2F'){[[.415,.76],[.52,.76],[.47,.85]].forEach(q=>rod(.055,L,0xe8e8e8,q[0],q[1],0))}
  else{for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.3,.02,L),M(i%2?0x9aa4ad:0x7d8894));m.position.set(.415,.74+i*.025,0);p.add(m)}}
  off=[0,0,-.81];pose={l:[0,-.16],r:[-.12,.16]}}
 else if(kind=='pairB'){off=[0,0,0];pose={l:[0,-.16],r:[-.12,.16]}}/* druga osoba: tylko chwyt, rekwizyt jest przy pierwszej */
 else{const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.35,.4),M(0x8a6a48));p.add(m)}
 u.carryPose=pose;p.position.set(off[0],off[1]+(u.walkRig?.41:0),off[2]);o.add(p);u.carryProp=p;
}
/* siedzenie na krześle w biurze: nogi zgięte (uda poziomo), postać lekko podniesiona */
/* 0,1 = klienci (od strony biurka, twarzą na zachód); 2,3 = obsługa (od strony komputera, twarzą na wschód) */
const SEATS=[{x:-14.4,z:1.95,r:-Math.PI/2},{x:-14.4,z:.55,r:-Math.PI/2},{x:-16.0,z:1.95,r:Math.PI/2},{x:-16.0,z:.55,r:Math.PI/2}];
function sitPose(o,on,p){const c=o.children,u=o.userData;if(p)u.seatPose=p;
 if(u.glb){u.sitting=on;o.position.y=on?-.15:0;return}
 if(u.walkRig){u.sitting=on;
  if(!u.sitLegs){u.sitLegs=[];const pc=(u.walkRig.ll.children[0]&&u.walkRig.ll.children[0].material)?u.walkRig.ll.children[0].material.color.getHex():0x303744;
   [-1,1].forEach(s=>{const g=new THREE.Group();g.position.set(s*.12,.74,0);o.add(g);
    const th=new THREE.Mesh(new THREE.BoxGeometry(.17,.16,.46),M(pc));th.position.set(0,-.04,.24);g.add(th);
    const sh=new THREE.Mesh(new THREE.CylinderGeometry(.07,.06,.56,10),M(pc));sh.position.set(0,-.3,.46);g.add(sh);
    const ft=new THREE.Mesh(new THREE.BoxGeometry(.16,.1,.3),M(0x20232a));ft.position.set(0,-.58,.5);g.add(ft);
    g.visible=false;u.sitLegs.push(g)})}
  if(on){u.walkRig.ll.visible=false;u.walkRig.lr.visible=false;u.sitLegs.forEach(g=>g.visible=true);
   const desk=u.seatPose==='desk';u.walkRig.al.rotation.x=desk?-1.05:-.5;u.walkRig.ar.rotation.x=desk?-1.05:-.5;
   if(u.carryProp){u.carryProp.visible=true;u.carryProp.userData.off0=u.carryProp.userData.off0||u.carryProp.position.clone();u.carryProp.position.set(0,.62,.34);u.carryProp.scale.setScalar(.75)}
   o.position.y=-.16}
  else{u.walkRig.ll.visible=true;u.walkRig.lr.visible=true;u.sitLegs.forEach(g=>g.visible=false);u.walkRig.al.rotation.x=0;u.walkRig.ar.rotation.x=0;o.position.y=0;
   if(u.carryProp){if(u.carryProp.userData.off0)u.carryProp.position.copy(u.carryProp.userData.off0);u.carryProp.scale.setScalar(1)} }return}
 if(on){if(!u.sit){const mk=x=>{const g=new THREE.Group(),t=new THREE.Mesh(new THREE.BoxGeometry(.2,.16,.4),M(0x333344)),s=new THREE.Mesh(new THREE.BoxGeometry(.18,.55,.18),M(0x333344));t.position.set(x,.42,.1);s.position.set(x,.065,.21);g.add(t);g.add(s);o.add(g);return g};u.sit=[mk(-.14),mk(.14)]}
  u.sit.forEach(g=>g.visible=true);c[1].visible=false;c[2].visible=false;o.position.y=-.16}
 else{if(u.sit)u.sit.forEach(g=>g.visible=false);c[1].visible=true;c[2].visible=true;o.position.y=0}}
const seatTaken=(k,self)=>S.npcs.some(q=>q!==self&&q.seat===k)||(mar.o&&mar.sit&&mar.seatI===k);
const S={stock:{},bag:{},bin:{},orders:[],oid:0,score:0,rep:100,t:0,nWZ:3,nTIR:25,nMar:240,npcs:[],over:0,bp:0,pr:0,issuedGoods:0,customersServed:0,completedOrders:0,
 skillPoints:0,skillTimeAcc:0,skillGameHours:0,skillForkAcc:0,skillForkTotal:0,skillMissions:0,
 skills:{intelligence:0,strength:0,abilities:0,engagement:0}};
Object.keys(N).forEach(k=>S.stock[k]=k=='haki'?20:k=='rynna'?8:6);
const mar={on:0,t:0,done:0,b:0,o:null,st:0,n:0,msg:''};
/* teksty dymków szefa Marcina */
const MAR_IN=['Tyle obróbek, a oni siedzą!','Kto tu dzisiaj pracuje, bo nie widzę?','Klient czeka, a wy kawę pijecie?!','Ruszać się, to nie jest dom spokojnej starości!','Czemu blacha nie zagięta? Pytam!','Marża sama się nie zrobi!'];
const MAR_NAG=['Szybciej, bo TIR nie będzie czekał!','Kto mi tu stoi z założonymi rękami?','Zegnij wreszcie tę blachę!','Reputacja sama nie urośnie!','Paleta stoi, a czas leci!','Ja tu jeszcze chwilę postoję…','Wydawaj towar, nie patrz w sufit!'];
const MAR_OK=['No, to rozumiem – praca wre!','Tak trzymać, ludzie!','Widzę ruch w interesie!','Dobra robota, ale nie rozpędzajcie się.','Może dziś jednak będzie premia.'];
const MAR_BYE_OK=['Dobra robota. Tak ma być co dzień!','Pochwalę was… ale tylko dzisiaj.','Widzę, że można? Można!'];
const MAR_BYE_BAD=['Nic nie zrobiliście! Pogadamy jutro!','Wrócę i lepiej, żeby było co oglądać!','Tak się firmy nie prowadzi!'];
/* Dodatkowe kwestie Marcina zależne od miejsca wizyty. */
const MAR_BLA=['No, blacharnia żyje! Tylko nie róbcie z tej blachy origami.','Kto zostawił tu tyle ścinków? To nie jest wystawa nowoczesnej sztuki.','Słyszałem giętarkę aż z parkingu. Oby to była robota, a nie koncert.','Panowie, ta blacha ma być prosta… przynajmniej zanim trafi na giętarkę.','Ładnie tu pachnie robotą. Albo ktoś przypalił kanapkę.'];
const MAR_MAG=['Zajrzałem na magazyn. Towar jest, tylko gdzie się podziały wolne miejsce?','Na magazynie wszystko ma swoje miejsce. A jak nie ma, to zaraz je znajdziecie!','Ktoś widział mój notes? Pewnie leży dokładnie tam, gdzie go odłożyłem… czyli nie wiadomo gdzie.','Pilnujcie porządku na regałach. Nawet ja się tu czasem gubię.','Magazyn pełny, lista długa, kawa zimna. Klasyczny dzień.'];
const marPick=a=>a[Math.floor(Math.random()*a.length)];
function marGo(tx,tz,dt){if(!mar.w||mar.w.o!==mar.o)mar.w={o:mar.o,tx:tx,tz:tz,path:null,pathIndex:0,stuck:0,retryPath:0};else if(mar.w.tx!==tx||mar.w.tz!==tz)Object.assign(mar.w,{tx:tx,tz:tz,path:null,pathIndex:0,stuck:0,retryPath:0});return workerGo(mar.w,dt,4)}
function marSay(t){mar.msg=t;mar.b=5;speak(t)}
function marBye(t){$('mb').style.display='block';$('mb').textContent='Szef Marcin: '+t;speak(t);clearTimeout(marBye.h);marBye.h=setTimeout(()=>{if(!mar.on)$('mb').style.display='none'},3500)}
const WK=[{o:person(0x2f6fb0,'Szymon',0x3b261b,'#1a3a6a',1,{v2:1,beard:false,mustache:false,skin:0xe6b58e,pants:0x2a3550,shoes:0x3a2a1c,reflect:true,hat:true,hatColor:0x1f3a5f,jacket:true,jacketColor:0x2f6fb0,jacketTrim:0xe8ebee,gloveColor:0x2a2f36,tools:true,logo:true,glasses:true}),still:1,x:22.4,z:16.1},{o:person(0x455b70,'Wojtek',null,'#5a2a0a',1,{v2:1,beard:true,mustache:true,beardColor:0x15110e,skin:0xb98058,pants:0x24282e,shoes:0x15110e,reflect:true,logo:true,jacket:true,jacketColor:0x4a5560,hood:true,hoodColor:0x2b333b,gloveColor:0x1c1f24}),x:18.8,z:15.9,a:18.8,b:15.4,w:4,h:3.5},{o:person(0x4a7a4a,'Grzegorz',0xb4b4b0,'#2a4a2a',1,{v2:1,skin:0xd9a07a,pants:0x3a4030,shoes:0x2a1f15,logo:true,beard:true,mustache:true,beardColor:0xa8a8a4,jacket:true,jacketColor:0x5f7a4a,thick:true,belly:.1,gloveColor:0x6b5233}),x:17.9,z:27.2,a:15.9,b:25.7,w:7},{o:person(0x665566,'Czesław',0x9a9a98,'#665566',1,{v2:1,skin:0xc98d68,pants:0x4a4038,shoes:0x201810,hat:false,jacket:true,jacketColor:0x303943,jacketTrim:0xd8d0c8,logo:true,thick:true,belly:.06,gloveColor:0x5a4630}),x:21.4,z:29.5,a:15.9,b:25.7,w:7}];
/* GLB workers disabled - using improved person() */
/* Korekta poziomu pracowników: podeszwy modeli person() są minimalnie poniżej lokalnego zera. */
const WORKER_GROUND_OFFSET=0;
WK.forEach(w=>{w.o.position.set(w.x,WORKER_GROUND_OFFSET+(window.__ch?window.__ch(w.x,w.z):0),w.z);w.p=rnd(0,2);w.tx=w.x;w.tz=w.z});
/* Losowe rozmowy pracowników */
const WORK_TALKS={
 Wojtek:['Pogoń, to faja tylko Widzew!','Znowu zgubiłem długopis. Chyba ma lepsze życie beze mnie.','Kawa to nie nałóg, to styl życia!','Jak ktoś mówi \'zaraz\', to znaczy: za godzinę.','Widzew wygra. Nie wiem kiedy, ale wygra.','Wczoraj kłóciłem się z nawigacją. Wygrała.','Dziś mam dobry humor. Nie pytaj dlaczego.','Gdybym wygrał w totka, i tak bym przyszedł. Może.','Wiesz, że pogoda zawsze zmienia zdanie po moim praniu?','Mówię ci, ten budzik ma do mnie żal.','Spokojnie, nic się nie dzieje. Jeszcze.'],
 Grzegorz:['Jeszcze nie, zaraz przyniosę.','Dobra, już niosę na stanowisko.'],
 Czesław:['Tusk kradnie, mamy kolejne obróbki!','Panowie, trzeba ogarnąć ten towar!'],
 Szymon:['Cóż szkodi obiecać!','Tylko Pogoń!','Portowcy górą, panowie!','Dziś bez pośpiechu, jutro też.','Moja roślina wczoraj się na mnie obraziła.','Kto rano wstaje, ten potem ziewa.','Kupiłem mniejsze piwo, żeby oszczędzać. Wypiłem dwa.','W Szczecinie to wieje porządnie, a tu tylko muska.','Pamiętajcie: ostatnie słowo należy do Wojtka. Niestety.','Dobra myśl: zimne piwo. Zła myśl: jeszcze jedno.','Piwo po robocie to nie nałóg, to tradycja!','Jedno piwo, drugie piwo… to jeszcze nie statystyka.','Piwo jest jak Pogoń: czasem gorzkie, ale zawsze swoje.']
};
function workerTalk(w){
 /* Dymek ma być widoczny min. 3,5 s: nowa kwestia (tego samego lub innego pracownika) czeka w kolejce zamiast ucinać poprzednią. */
 try{const MIN=3500,now=performance.now();
  const age=x=>x&&x.talkSprite?now-(x.talkAt||0):1e9;
  const blk=[w,...WK.filter(x=>x!==w)].map(x=>MIN-age(x)).reduce((m,v)=>Math.max(m,v),0);
  if(blk>0&&!w._flush){
   if(!w.forceMsg){w.talkNext=rnd(3,6);return}
   (w._q=w._q||[]).push(w.forceMsg);w.forceMsg=null;
   if(!w._qt)w._qt=setTimeout(function f(){w._qt=null;const m=w._q.shift();if(m===undefined)return;w.forceMsg=m;w._flush=1;try{workerTalk(w)}finally{w._flush=0}if(w._q.length&&!w._qt)w._qt=setTimeout(f,MIN+30)},blk+30);
   return}
  const oth=WK.find(x=>x!==w&&x.talkSprite);if(oth){oth.o.remove(oth.talkSprite);oth.talkSprite.material.map.dispose();oth.talkSprite.material.dispose();oth.talkSprite=null;oth.talkLeft=0}
  w.talkAt=now}catch(e){}
 if(w.talkSprite){w.o.remove(w.talkSprite);w.talkSprite.material.map.dispose();w.talkSprite.material.dispose();w.talkSprite=null;}
 const lines=WORK_TALKS[w.name]||['Dobra, wracam do roboty!'];
 /* Pod bramą Szymon i Wojtek nie mówią o pracy – tylko luźne teksty. */
 let gate=false;try{gate=!w.forceMsg&&(w.name==='Szymon'||w.name==='Wojtek')&&workersWaitingAtGate(WK[0],WK[1])}catch(e){}
 const GATE_TALKS={Szymon:WORK_TALKS.Szymon,Wojtek:WORK_TALKS.Wojtek};
 const msg=w.forceMsg||(gate&&GATE_TALKS[w.name]?GATE_TALKS[w.name]:lines)[Math.floor(Math.random()*(gate&&GATE_TALKS[w.name]?GATE_TALKS[w.name]:lines).length)];w.forceMsg=null;
 const c=document.createElement('canvas');c.width=1024;c.height=192;
 const g=c.getContext('2d');g.fillStyle='rgba(20,25,32,.94)';g.strokeStyle='#fff';g.lineWidth=7;
 const r=24;g.beginPath();g.moveTo(r,5);g.lineTo(1024-r,5);g.quadraticCurveTo(1019,5,1019,r);g.lineTo(1019,192-r);g.quadraticCurveTo(1019,187,1024-r,187);g.lineTo(r,187);g.quadraticCurveTo(5,187,5,192-r);g.lineTo(5,r);g.quadraticCurveTo(5,5,r,5);g.closePath();g.fill();g.stroke();
 g.fillStyle='#fff';g.font='bold 43px system-ui';g.textAlign='center';g.textBaseline='middle';
 let font=43;while(g.measureText(msg).width>950&&font>25){font--;g.font='bold '+font+'px system-ui'}g.fillText(msg,512,96);
 const tex=new THREE.CanvasTexture(c);const spr=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));spr.scale.set(4.5,.85,1);spr.position.set(0,3.55,0);spr.renderOrder=10;w.o.add(spr);w.talkSprite=spr;w.talkLeft=7.5;w.talkNext=rnd(10,22);
}
WK.forEach(w=>{w.talkNext=rnd(5,14);w.talkLeft=0;w.talkSprite=null});
function customerTalk(o,msg){
 const c=document.createElement('canvas');c.width=1024;c.height=192;
 const g=c.getContext('2d');g.fillStyle='rgba(20,25,32,.94)';g.strokeStyle='#fff';g.lineWidth=7;
 const r=24;g.beginPath();g.moveTo(r,5);g.lineTo(1024-r,5);g.quadraticCurveTo(1019,5,1019,r);g.lineTo(1019,192-r);g.quadraticCurveTo(1019,187,1024-r,187);g.lineTo(r,187);g.quadraticCurveTo(5,187,5,192-r);g.lineTo(5,r);g.quadraticCurveTo(5,5,r,5);g.closePath();g.fill();g.stroke();
 g.fillStyle='#fff';g.font='bold 43px system-ui';g.textAlign='center';g.textBaseline='middle';let font=43;while(g.measureText(msg).width>950&&font>25){font--;g.font='bold '+font+'px system-ui'}g.fillText(msg,512,96);
 const tex=new THREE.CanvasTexture(c);const spr=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));spr.scale.set(4.5,.85,1);spr.position.set(0,3.55,0);spr.renderOrder=10;o.add(spr);return spr;
}

/* Zadania pracowników – trasy zapętlone, zamiast losowego błądzenia. */
const WORK_ROUTES={
 Wojtek:[{x:11.25,z:20.9,act:'Pobiera rynny z regału'},{x:11.25,z:22.2,act:'Kompletuje rynny'},{x:18.8,z:15.9,act:'Dostarcza rynny do blacharni'}],
 Grzegorz:[{x:11.25,z:22.2,act:'Sprawdza przygotowany towar'},{x:14.2,z:27.5,act:'Przenosi towar na stanowisko'},{x:17.9,z:27.2,act:'Odkłada towar w blacharni'}],
 Czesław:[{x:22.7,z:29.5,act:'Sprawdza towar na placu'},{x:22.4,z:26.9,act:'Przenosi materiały'},{x:21.4,z:29.5,act:'Wraca na stanowisko'}]
};

// Nawigacja pracowników: siatka A* z uwzględnieniem szerokości postaci.
const WGRID=.45; let WRADIUS=.30;
function wFree(x,z){
 if(!ok(x,z,true))return false;
 try{if(window.__TRAF&&window.__TRAF.hitCar(x,z,WRADIUS))return false}catch(e){}
 for(let n=0;n<8;n++){const q=n*Math.PI/4;if(!ok(x+Math.cos(q)*WRADIUS,z+Math.sin(q)*WRADIUS,true))return false}
 /* Uwzględnij także ruchome skrzydło niebieskich drzwi i próg, a nie tylko statyczne ściany. */
 try{const rs=(window.__workerDoorRects&&!window.__noDoorRects)?window.__workerDoorRects():[];for(const r of rs){if(r&&r.length===4&&x>r[0]-.10&&x<r[1]+.10&&z>r[2]-.10&&z<r[3]+.10)return false}}catch(e){}
 /* Stolik/ławka z wyposażeniem w przejściu między Blacharnią 1 i 2 – pracownicy muszą go omijać. */
 const furnitureRects=[];
 for(const r of furnitureRects){if(x>r[0]-.12&&x<r[1]+.12&&z>r[2]-.12&&z<r[3]+.12)return false}
 return true;
}
function wCell(i,j){return {x:i*WGRID,z:j*WGRID}}
function wKey(i,j){return i+','+j}
function blGrid(){
 if(window.__blgC&&window.__blgN===BL.length)return window.__blgC;
 const g=new Map(),c=v=>Math.floor(Math.max(-200,Math.min(200,v))/2);
 for(const b of BL)for(let i=c(b[0]);i<=c(b[1]);i++)for(let j=c(b[2]);j<=c(b[3]);j++){const k=i*1000+j;let a=g.get(k);if(!a)g.set(k,a=[]);a.push(b)}
 window.__blgC=g;window.__blgN=BL.length;
 return g;
}
function wPath(sx,sz,tx,tz){
 /* LAGI: nieudane wyszukiwanie trasy (np. zamknięta brama) nie jest powtarzane przez 2,5 s, a jedno szukanie ma limit czasu 35 ms */
 const now=performance.now(),fk=Math.round(sx/WGRID)+','+Math.round(sz/WGRID)+'>'+Math.round(tx/WGRID)+','+Math.round(tz/WGRID);
 const PF=window.__pFail||(window.__pFail=new Map());
 const ft=PF.get(fk);if(ft!==undefined&&now-ft<2500)return [];
 window.__BLG=blGrid();window.__pDead=now+8;window.__pPartial=false;
 try{const r=wPathBoth(sx,sz,tx,tz);if(!r.length&&!window.__pPartial){if(PF.size>300)PF.clear();PF.set(fk,performance.now())}return r}finally{window.__BLG=null;window.__pDead=0}
}
function wPathBoth(sx,sz,tx,tz){
 /* Najpierw bezpieczny zapas, potem standardowa szerokosc, na koncu ciasne przejscie dla Szymona. */
 let r=[];
 try{WRADIUS=.38;r=wPathRaw(sx,sz,tx,tz);if(r.length)return r;
  if(window.__pDead&&performance.now()>window.__pDead)return r;
  WRADIUS=.30;r=wPathRaw(sx,sz,tx,tz);if(r.length)return r;
  if(window.__pDead&&performance.now()>window.__pDead)return r;
  if(typeof SZ!=='undefined'&&SZ.ph!=='idle'){WRADIUS=.16;r=wPathRaw(sx,sz,tx,tz);}
 }finally{WRADIUS=.30}
 return r;
}
function wPathRaw(sx,sz,tx,tz){
  /* pamięć podręczna: w trakcie jednego szukania przeszkody się nie zmieniają, więc każdy punkt (co 9 cm) sprawdzamy raz */
  const _nw=performance.now();if(!window.__freeC||_nw-window.__freeCt>1500){window.__freeC=new Map();window.__freeCt=_nw}const seen=window.__freeC,rk=WRADIUS>.35?0:WRADIUS>.2?1:2,free=(x,z)=>{const k=((Math.round(x/.09)+2000)*4096+Math.round(z/.09)+2000)*4+rk;let v=seen.get(k);if(v===undefined){v=wFree(x,z);seen.set(k,v)}return v};
 const ci=v=>Math.round(v/WGRID),si=ci(sx),sj=ci(sz);
 let gi=ci(tx),gj=ci(tz),goal=null;
 // Punkt docelowy może być przy samej ścianie – znajdź najbliższe wolne pole.
 for(let r=0;r<=7&&!goal;r++)for(let x=-r;x<=r&&!goal;x++)for(let z=-r;z<=r&&!goal;z++){
  if(Math.max(Math.abs(x),Math.abs(z))!==r)continue;
  const p=wCell(gi+x,gj+z);if(free(p.x,p.z))goal={i:gi+x,j:gj+z};
 }
 if(!goal)return [];
 let start={i:si,j:sj};
 if(!free(sx,sz)){
  let near=null;
  for(let r=1;r<=6&&!near;r++)for(let x=-r;x<=r&&!near;x++)for(let z=-r;z<=r&&!near;z++){
   if(Math.max(Math.abs(x),Math.abs(z))!==r)continue;
   const p=wCell(si+x,sj+z);if(free(p.x,p.z))near={i:si+x,j:sj+z};
  }
  if(!near)return [];
  start=near;
 }
 const sk=wKey(start.i,start.j),gk=wKey(goal.i,goal.j);
 if(sk===gk)return [];
 // Kopiec binarny zamiast sortowania całej listy przy każdym kroku A*.
 const open=[];
 const push=q=>{let i=open.length;open.push(q);while(i>0){const p=(i-1)>>1;if(open[p].f<=q.f)break;open[i]=open[p];i=p}open[i]=q};
 const pop=()=>{const first=open[0],last=open.pop();if(open.length){let i=0;while(true){let a=i*2+1,b=a+1;if(a>=open.length)break;let c=b<open.length&&open[b].f<open[a].f?b:a;if(open[c].f>=last.f)break;open[i]=open[c];i=c}open[i]=last}return first};
 push({i:start.i,j:start.j,f:0});
 const came=new Map(),cost=new Map([[sk,0]]),closed=new Set();
 const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 let loops=0,done=false;
 while(open.length&&loops++<6000){
  if((loops&31)===0&&window.__pDead&&performance.now()>window.__pDead){window.__pPartial=true;break}
  const c=pop(),ck=wKey(c.i,c.j);
  if(closed.has(ck))continue;closed.add(ck);if(ck===gk){done=true;break}
  for(const [dx,dz] of dirs){
   const ni=c.i+dx,nj=c.j+dz,nk=wKey(ni,nj);if(closed.has(nk))continue;
   const p=wCell(ni,nj);if(!free(p.x,p.z))continue;
   if(dx&&dz){const p1=wCell(c.i+dx,c.j),p2=wCell(c.i,c.j+dz);if(!free(p1.x,p1.z)||!free(p2.x,p2.z))continue}
   const ng=(cost.get(ck)??Infinity)+(dx&&dz?1.414:1);
   if(ng<(cost.get(nk)??Infinity)){cost.set(nk,ng);came.set(nk,ck);const h=Math.hypot(goal.i-ni,goal.j-nj);push({i:ni,j:nj,f:ng+h})}
  }
 }
 if(!done)return [];
 const raw=[];let k=gk;
 while(k!==sk){const [i,j]=k.split(',').map(Number);raw.push(wCell(i,j));k=came.get(k);if(!k)return []}
 raw.reverse();
 // Wygładzanie tylko wtedy, gdy cała linia jest wolna od przeszkód.
 const smooth=[];let from={x:sx,z:sz},idx=0;
 while(idx<raw.length){let best=idx;
  for(let j=idx;j<raw.length;j++){const p=raw[j],d=Math.hypot(p.x-from.x,p.z-from.z),steps=Math.max(1,Math.ceil(d/.12));let clear=true;
   for(let n=1;n<=steps;n++){const t=n/steps;if(!free(from.x+(p.x-from.x)*t,from.z+(p.z-from.z)*t)){clear=false;break}}
   if(clear)best=j;else break;
  }
  smooth.push(raw[best]);from=raw[best];idx=best+1;
 }
 return smooth;
}
function workerTarget(w){
 if(w.job||w.pair)return;const route=WORK_ROUTES[w.name];if(!route)return;if(!route.length){w.wait=3;w.path=null;w.pathIndex=0;w.stuck=0;w.retryPath=0;w.task='Rozgląda się po magazynie';return}
 if(w.palK){if(window.palAdd&&Math.hypot(w.tx-w.o.position.x,w.tz-w.o.position.z)<2.2)window.palAdd(w.palK);w.palK=null}
 w.taskIndex=(w.taskIndex+1)%route.length;const q=route[w.taskIndex];
 w.tx=q.x;w.tz=q.z;try{if(!wFree(w.tx,w.tz)){let f=false;for(let r=.2;r<=1.6&&!f;r+=.2)for(let k=0;k<16&&!f;k++){const px=q.x+Math.cos(k*Math.PI/8)*r,pz=q.z+Math.sin(k*Math.PI/8)*r;if(wFree(px,pz)){w.tx=px;w.tz=pz;f=true}}}}catch(e){}w.task=q.act;w.wait=1.1;w.path=null;w.pathIndex=0;w.stuck=0;w.retryPath=0;
 setCarry(w.o,q.carry||(/Przenosi|Dostarcza|Odbiera|Pobiera/.test(q.act)?({Wojtek:'rynna','Czesław':'paleta'}[w.name]||'towar'):null));w.palK=q.pal||null;
}
function workerGo(w,dt,mult){
 const o=w.o;
 try{if(!wFree(o.position.x,o.position.z)){let b=null;for(let r=.2;r<=2.4&&!b;r+=.2)for(let k=0;k<16&&!b;k++){const px=o.position.x+Math.cos(k*Math.PI/8)*r,pz=o.position.z+Math.sin(k*Math.PI/8)*r;if(wFree(px,pz))b=[px,pz]}if(b){o.position.x=b[0];o.position.z=b[1];w.path=null;w.pathIndex=0}}}catch(e){}
 if(!w.path||w.pathIndex>=w.path.length){
  if(Math.hypot(w.tx-o.position.x,w.tz-o.position.z)<.55){o.position.y=WORKER_GROUND_OFFSET+(window.__ch?window.__ch(o.position.x,o.position.z):0);return true}
  // Gdy trasa jest chwilowo niemożliwa (np. cel za ścianą), nie licz A* co klatkę.
  if(S.t<(w.retryPath||0)){w.stuck=(w.stuck||0)+dt;if(w.stuck>2&&!(w.name==='Szymon'&&typeof SZ!=='undefined'&&SZ.ph!=='idle'))workerTarget(w);return false}
  if(window.__pathT===S.t)return false;window.__pathT=S.t;
  w.path=wPath(o.position.x,o.position.z,w.tx,w.tz);w.pathIndex=0;
  if(!w.path.length&&window.__pPartial){w.path=null;w.retryPath=S.t+.03;return false}
  if(!w.path.length){w.retryPath=S.t+8;/* nieosiągalny cel: nie próbuj co chwilę */w.stuck=(w.stuck||0)+dt;if(w.stuck>2&&!(w.name==='Szymon'&&typeof SZ!=='undefined'&&SZ.ph!=='idle'))workerTarget(w);return false}
  w.retryPath=0;
 }
 while(w.pathIndex<w.path.length&&Math.hypot(w.path[w.pathIndex].x-o.position.x,w.path[w.pathIndex].z-o.position.z)<.07)w.pathIndex++;
 if(w.pathIndex>=w.path.length){o.position.y=WORKER_GROUND_OFFSET;return true}
 const p=w.path[w.pathIndex],dx=p.x-o.position.x,dz=p.z-o.position.z,d=Math.hypot(dx,dz);
 const step=Math.min(d,1.05*mult*dt),nx=o.position.x+dx/d*step,nz=o.position.z+dz/d*step;
 if(wFree(nx,nz)){
  o.position.x=nx;o.position.z=nz;o.rotation.y=Math.atan2(dx,dz);o.position.y=WORKER_GROUND_OFFSET+(window.__ch?window.__ch(nx,nz):0);w.stuck=0;return false;
 }
 /* Jeśli drzwi lub przeszkoda zmieniły stan, przelicz trasę zamiast napierać na próg. */
 w.path=null;w.pathIndex=0;w.retryPath=S.t+.18;w.stuck=(w.stuck||0)+dt;
 // Przeszkoda na trasie lub inny obiekt: ponowne planowanie zamiast napierania na ścianę.
 w.stuck=(w.stuck||0)+dt;w.path=[];w.pathIndex=0;w.retryPath=S.t+1.0;o.position.y=WORKER_GROUND_OFFSET+(window.__ch?window.__ch(o.position.x,o.position.z):0);
 if(w.stuck>2&&!(w.name==='Szymon'&&typeof SZ!=='undefined'&&SZ.ph!=='idle'))workerTarget(w);
 return false;
}
WK.forEach((w,i)=>{w.name=['Szymon','Wojtek','Grzegorz','Czesław'][i];{w.o.scale.multiplyScalar(.88);/* wszyscy czterej pracownicy w tej samej, mniejszej skali */w.o.userData.__doorHeightFix=1;}w.taskIndex=-1;w.wait=0;w.task=i===0?'Obsługuje giętarkę':'Przygotowuje się do pracy';if(i>0)workerTarget(w);if(w.name==='Grzegorz')setCarry(w.o,null);
 if(false&&w.name=='Grzegorz'){var _wg=w;loadWorkerGLB('grandpa',function(){return null}).then(function(g){if(g&&_wg.o&&_wg.o.parent===scene){scene.add(g);label('Grzegorz','#2a4a2a',.4,0,2.05,0,g);g.position.copy(_wg.o.position);g.rotation.y=_wg.o.rotation.y;g.userData.ph=_wg.o.userData.ph;g.userData.glb=1;scene.remove(_wg.o);disposeObj(_wg.o);_wg.o=g}})}});
/* jednakowy wzrost klientów i pracowników + stopy na podłodze */
setTimeout(function(){
 let floors=null,tick=0,scans=0;
 const scan=()=>{floors=[];scene.updateMatrixWorld(true);scene.traverse(m=>{if(!m.isMesh||!m.visible)return;const b=new THREE.Box3().setFromObject(m);if(b.max.y<.6&&b.max.y>-.2&&b.max.y-b.min.y<.35&&b.max.x-b.min.x>1.5&&b.max.z-b.min.z>1.5)floors.push(b)})};
 const floorAt=(x,z)=>{let y=0;for(const b of floors)if(x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z&&b.max.y>y)y=b.max.y;return y};
 (window.__ANIM=window.__ANIM||[]).push(function(dt){
  if(!floors||(scans<2&&(tick+=dt)>20)){tick=0;scans++;scan()}
  if(tr.ph==='none'){tir.visible=lemar.visible=hds.visible=false;if(window.__GH_DELIVERY_GRP)window.__GH_DELIVERY_GRP.visible=false}
  const u=playerAvatar.userData;if(u.footY===undefined){playerAvatar.updateMatrixWorld(true);u.footY=new THREE.Box3().setFromObject(playerAvatar).min.y-playerAvatar.position.y}
  window.__pfoot=floorAt(P.x,P.z)-u.footY;
  const cl=[...S.npcs.map(n=>n.o),SEB.p];
  cl.forEach(o=>{if(o&&!o.userData.eqH){o.scale.setScalar(.70*.88);o.userData.eqH=1;o.userData.footY=undefined}});
  [...cl,...WK.map(w=>w.o)].forEach(o=>{if(!o||!o.visible||o.userData.sitting||o.userData.stun>0)return;
   if(o.userData.footY===undefined){o.updateMatrixWorld(true);o.userData.footY=new THREE.Box3().setFromObject(o).min.y-o.position.y}
   o.position.y=floorAt(o.position.x,o.position.z)-o.userData.footY});
 });
},3000);
/* animacja kroku dla wszystkich person() (klienci, Monika, Marcel, ekipa) */
window.__ANIM=window.__ANIM||[];
/* ===== fotel: korekta pozycji kierowcy na modelu GLB ===== */
(function(){const K='dachekspert_fotel_v1';let D={},cur=0;try{D=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
window.__seat=i=>D[i]||(D[i]={y:0,z:-.5});
const p=document.createElement('div');p.style.cssText='display:none;position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:21;background:#000a;color:#fff;padding:4px 8px;border-radius:8px;white-space:nowrap';p.append('Fotel: ');
[['przód','z',-.05],['tył','z',.05],['wyżej','y',.05],['niżej','y',-.05]].forEach(([t,a,v])=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='margin:0 2px;padding:6px 8px';b.onclick=()=>{window.__seat(cur)[a]+=v;b.blur();try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}};p.append(b)});document.body.append(p);
window.__seatUI=(on,i,mine)=>{if(on){cur=i;p.style.display='block'}else if(mine||!FK.on)p.style.display='none'}})();
/* ===== BRAMA MAGAZYNU: rzeczywista brama dwuskrzydlowa ===== */
(function(){
 const gate=new THREE.Group();
 gate.position.set(18.5,0,3.9);
 scene.add(gate);
 (window.__DYN=window.__DYN||[]).push(gate); // ruchoma brama – nie scalać z geometrią statyczną
 const leaves=[];
 for(const side of [-1,1]){
  const panel=new THREE.Group();
  panel.position.x=side*1.1;
  gate.add(panel);
  leaves.push({group:panel,side});
  box(2.18,2.88,.10,0x9ca5ab,0,1.48,0,panel);
  box(2.18,.09,.14,0x59636a,0,2.91,-.015,panel);
  box(2.18,.075,.14,0x59636a,0,.045,-.015,panel);
  for(let i=0;i<11;i++){
   const y=.18+i*.255;
   box(2.12,.025,.025,0xc0c6ca,0,y,-.066,panel);
   box(2.12,.018,.028,0x707a81,0,y+.045,-.068,panel);
  }
  box(.075,2.86,.13,0x58636a,-1.055,1.48,-.025,panel);
  box(.075,2.86,.13,0x58636a,1.055,1.48,-.025,panel);
 }
 /* Prowadnica nad otworem. */
 box(4.72,.13,.20,0x4b555c,0,3.06,0,gate);
 box(4.72,.045,.22,0xc0c6ca,0,3.145,-.015,gate);
 /* Klamra i klodka po zewnetrznej stronie (przod: Z-). */
 const lock=new THREE.Group();
 lock.position.set(0,0,.16);
 lock.rotation.y=Math.PI;
 gate.add(lock);
 box(.48,.12,.045,0x343b40,0,1.13,0,lock);
 box(.07,.22,.07,0x20272c,-.205,1.13,-.025,lock);
 box(.07,.22,.07,0x20272c,.205,1.13,-.025,lock);
 box(.16,.18,.09,0xd4a72c,0,.94,-.045,lock);
 const shackle=new THREE.Mesh(new THREE.TorusGeometry(.052,.012,8,18,Math.PI),
  new THREE.MeshStandardMaterial({color:0xe2e5e7,metalness:.8,roughness:.25}));
 shackle.rotation.x=0;
 shackle.position.set(0,1.035,.07);
 gate.add(shackle);
 const D={name:'Brama magazynu',x:18.5,z:3.9,gate,leaves,lock,shackle,
  open:false,progress:0,auto:false,idle:0,manualHold:false,
  bl:[16.3,20.7,3.75,4.05]};
 window.__DOORS=window.__DOORS||[];
 window.__DOORS=window.__DOORS.filter(d=>d.name!=='Brama magazynu');
 window.__DOORS.push(D);
 label('Brama magazynu [E]','#444',.16,D.x,1.6,D.z+.25);
 function pose(){
  const slide=2.75*D.progress;
  leaves.forEach(o=>{
   o.group.position.x=o.side*(1.1+slide);
   o.group.updateMatrix();
  });
  gate.updateMatrixWorld(true);
  const closed=D.progress<.025;
  lock.visible=closed;
  shackle.visible=closed;
 }
 function playerDistance(){
  let best=Infinity;
  try{
   if(typeof P!=='undefined'&&P)best=Math.min(best,Math.hypot(P.x-D.x,P.z-D.z));
  }catch(e){}
  try{
   if(typeof FK!=='undefined'&&FK&&FK.on)best=Math.min(best,Math.hypot(FK.x-D.x,FK.z-D.z));
  }catch(e){}
  try{
   if(typeof camera!=='undefined'&&camera&&camera.position)
    best=Math.min(best,Math.hypot(camera.position.x-D.x,camera.position.z-D.z));
  }catch(e){}
  return best;
 }
 function toggle(manual){
  D.open=!D.open;
  if(manual){D.manualHold=true;D.auto=false;D.idle=0;}
  return D.open;
 }
 window.__warehouseGateDebug=D;
 window.__openWarehouseGate=function(value){
  D.open=value===undefined?!D.open:!!value;
  D.manualHold=true;D.auto=false;D.idle=0;
  return D.open;
 };
 window.__deDoor=function(pos){
  if(pos&&Math.hypot(pos.x-D.x,pos.z-D.z)>7&&playerDistance()>7)return false;
  const opening=toggle(true);
  toast(opening?'Brama magazynu: otwieranie.':'Brama magazynu: zamykanie.');
  return true;
 };
 /* Animacja w glownej petli gry – skrzydla pozostaja zsynchronizowane z renderowaniem. */
 (window.__ANIM=window.__ANIM||[]).push(function(dt){
  const near=playerDistance()<5.5;
  if(!D.manualHold){
   if(near){
    D.idle=0;
    if(!D.open){D.open=true;D.auto=true;}
   }else if(D.auto&&D.open){
    D.idle+=dt;
    if(D.idle>2.0){D.open=false;D.auto=false;D.idle=0;}
   }
  }
  const target=D.open?1:0;
  const amount=Math.max(0,dt)*1.8;
  if(D.progress<target)D.progress=Math.min(target,D.progress+amount);
  else if(D.progress>target)D.progress=Math.max(target,D.progress-amount);
  pose();
 });
 pose();
})();
/* ===== Grzegorz: nogi z kolanami ===== */
(function(){const w=WK.find(w=>w.name==='Grzegorz'),r=w&&w.o.userData.walkRig;if(!r)return;
const part=(par,role,geo,c,y,z)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c}));m.position.set(0,y,z||0);m.userData.role=role;par.add(m);return m};
r.knees=[r.ll,r.lr].map(leg=>{leg.clear();part(leg,'pants',new THREE.CylinderGeometry(.1,.08,.38,12),0x3a4030,-.18);
const k=new THREE.Group();k.position.y=-.37;leg.add(k);part(k,'pants',new THREE.SphereGeometry(.08,12,8),0x3a4030,0);
part(k,'pants',new THREE.CylinderGeometry(.078,.062,.32,12),0x3a4030,-.16);part(k,'shoes',new THREE.BoxGeometry(.17,.11,.3),0x2a1f15,-.32,.06);return k})})();
/* Palety rynien i rur spustowych usunięte z magazynu wraz z kolizjami. */
window.__ANIM.push(function(dt){[...S.npcs.map(n=>n.o),...WK.map(w=>w.o),mar.o,SEB.p].forEach(o=>{if(!o)return;const r=o.userData.walkRig;if(!r||o.userData.sitting)return;const dx=o.position.x-(r.x||0),dz=o.position.z-(r.z||0),dist=Math.hypot(dx,dz);r.x=o.position.x;r.z=o.position.z;const car=o.userData.carry,cp=car?o.userData.carryPose:null,pl=cp?cp.l:null,pr=cp?cp.r:null;r.al.rotation.z+=((pl?pl[1]:-.16)-r.al.rotation.z)*.3;r.ar.rotation.z+=((pr?pr[1]:.16)-r.ar.rotation.z)*.3;if(r.knees){const m=dist>.002,c=Math.cos(r.ph+dist*4.8);r.knees[0].rotation.x=m?Math.max(0,-c)*.9:r.knees[0].rotation.x*.8;r.knees[1].rotation.x=m?Math.max(0,c)*.9:r.knees[1].rotation.x*.8;const d=m?.74*(1-Math.cos(Math.sin(r.ph+dist*4.8)*.42)):0;o.children.forEach(ch=>{const u=ch.userData;if(u.by===undefined)u.by=ch.position.y;ch.position.y=u.by-d})}if(dist>.002){r.ph+=dist*(r.knees?4.8:2.6);const a=Math.sin(r.ph)*(r.knees?.42:.5);r.ll.rotation.x=a;r.lr.rotation.x=-a;if(car){r.al.rotation.x+=((pl?pl[0]:-1.15)-r.al.rotation.x)*.3;r.ar.rotation.x+=((pr?pr[0]:-1.15)-r.ar.rotation.x)*.3}else{r.al.rotation.x=-a*.75;r.ar.rotation.x=a*.75}}else{r.ll.rotation.x*=.85;r.lr.rotation.x*=.85;if(car){r.al.rotation.x+=((pl?pl[0]:-1.15)-r.al.rotation.x)*.2;r.ar.rotation.x+=((pr?pr[0]:-1.15)-r.ar.rotation.x)*.2}else{r.al.rotation.x*=.85;r.ar.rotation.x*=.85}}})});

/* ===== EKSPOZYCJA przy ogrodzeniu ===== */
const expoFrom=scene.children.length;
(function(){
function grp(x,y,z,rx){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.x=rx||0;scene.add(g);return g}
function sign(t,col,w,h,x,y,z,ry){const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,512,c.height);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';let f=110;do{g.font='bold '+(f-=4)+'px system-ui'}while(g.measureText(t).width>470);g.fillText(t,256,c.height/2);
const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(x,y,z);m.rotation.y=ry===undefined?Math.PI:ry;scene.add(m)}
/* scianki z dachowka */
[[4.4,'Röben',18.25,0],[8.2,'Tondach',18.25,0]].forEach(([x,t,gz,fl,sc],n)=>{const g=grp(x,.15,gz,.38),C=[0x9c4a32,0x4a4d55,0x6e3a30,0x3a3033,0xb0603c,0x5a5f66];
box(3.6,2.35,.1,0x8a7a62,0,1.17,.08,g);for(let i=0;i<10;i++){const c=C[(i*(n?5:1)+n*2)%6];for(let j=0;j<7;j++){box(.33,.34,.07,c,-1.58+i*.35,.2+j*.32,-.02-(j%2)*.015,g);box(.09,.34,.1,c,-1.58+i*.35,.2+j*.32,-.03,g)}}
box(3.7,.09,.18,0xbfc5c9,0,2.4,0,g);if(fl){g.rotation.x=0;g.rotation.order='YXZ';g.rotation.y=Math.PI;g.scale.set(.8,.8,1);sign(t,'#161616',1.25,.5,x,2.55,gz+.15,0)}else{const k=sc||1;if(sc)g.scale.set(k,k,1);sign(t,'#161616',1.25,.55,x,.15+2.85*k,gz+.8*k);box(.07,.5,.07,0x777777,x,.15+2.4*k,gz+.87*k)}});
/* tablica z systemem rynnowym */

/* daszek pokazowy z czarna blachodachowka */

/* slup i drzewa */
cyl(.14,9,0x4a3d30,2.9,4.5,19.4);box(1.2,.08,.08,0x333333,2.9,8.7,19.4);
[[19,51],[28,54],[34,30],[-33,22],[33,2]].forEach(([x,z],i)=>{cyl(.25,2.6,0x5a4330,x,1.3,z);const m=new THREE.Mesh(new THREE.IcosahedronGeometry(2.4+(i%3)*.5,1),new THREE.MeshLambertMaterial({color:[0x5d7a34,0x6f8a3a,0x8a8a3c][i%3]}));m.position.set(x,4.2+(i%2)*.5,z);m.scale.y=1.2;scene.add(m)});
BL.push([-6.1,1.6,-18.7,-17.45],[.2,2,-18.7,-17.9],[2.7,3.1,35.2,35.6]);
/* Trzy palety dachowek i stojak na obrobki zostaly przeniesione z okolicy x=9.1, z=32.4..35.2. Stara kolizja w tym miejscu blokowala przejscie przy Blacharni 2. Nowa kolizja palet odpowiada ich polozeniu po przeniesieniu. */
BL.push([-5.7,-4.4,-17.25,-15.95]);
})();
scene.children.slice(expoFrom).forEach(o=>o.position.z+=16);
{const turn=(ox,oz)=>new THREE.Matrix4().makeRotationY(Math.PI).setPosition(ox,0,oz),mv=(o,ox,oz)=>{o.position.set(ox-o.position.x,o.position.y,oz-o.position.z);o.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.PI))};scene.children.slice(expoFrom).forEach(o=>{const{x,z}=o.position;if(x>3.8&&x<21&&z>30&&z<36)mv(o,...(x<11.8?[-3.75+7.8,16.6]:x<15?[1.1+13,16.6]:[5+18.2,16.6]))})}
/* palety z dachowka w folii pod polnocnym plotem: od Roben do konca magazynu */
(function(){
const mk=c=>{const cv=document.createElement('canvas');cv.width=256;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#c9cbcb';g.fillRect(0,0,256,256);g.fillStyle=c;for(let y=8;y<256;y+=18){g.fillRect(0,y,20,12);g.fillRect(236,y,20,12)}
[8,132].forEach(y=>{g.fillStyle='#e9e9e6';g.fillRect(24,y,208,116);g.fillStyle='#a33';g.fillRect(24,y,208,4);g.fillStyle='#161616';g.font='bold 46px system-ui';g.textAlign='center';g.fillText('Röben',128,y+52);g.fillStyle='#777';for(let i=0;i<4;i++)g.fillRect(40,y+68+i*11,i%2?120:170,3)});
const t=new THREE.CanvasTexture(cv);t.anisotropy=8;return t},F=['#b9774f','#4a4d55','#6e3a30'].map(mk);
const pl=(w,h,t,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,y,z);m.rotation.y=ry||0;scene.add(m)};
const ZP=-20.25,N=[3,3,2,3,1,2,3,3,2,3,3,1,2,3,3,2,3,3,2];
N.forEach((n,ci)=>{if(ci<4)return;/* usuniete 4 pierwsze kolumny palet z dachowka za reklama Roben (x od -1.6 do 2.45) wraz z kolizja */const x=-1.6+ci*1.35,fol=F[ci%3];
for(let i=0;i<n;i++){const y=.13+i*1.3;
[-.48,-.24,0,.24,.48].forEach(d=>box(1.2,.035,.14,0xa8845a,x,y+.16,ZP+d));
[-.52,0,.52].forEach(d=>{[-.45,0,.45].forEach(f=>box(.15,.1,.15,0x7d6342,x+d,y+.09,ZP+f));box(.14,.03,1.1,0xa8845a,x+d,y+.025,ZP)});
box(1.18,1.1,1.1,0xa9806a,x,y+.73,ZP);
pl(1.2,1.12,fol,x,y+.73,ZP+.562,0);pl(1.1,1.12,fol,x-.602,y+.73,ZP,-Math.PI/2);pl(1.1,1.12,fol,x+.602,y+.73,ZP,Math.PI/2);
box(1.2,.03,1.12,0xd5d8d9,x,y+1.29,ZP)}
BL.push([x-.62,x+.62,ZP-.6,ZP+.6])});
label('Röben – dachówki w paletach','#8a1a1a',.45,11,4.6,ZP);
})();
/* pojazdy */
function wheels(g,pts){pts.forEach(([x,z])=>cyl(.5,.4,0x111111,x,.5,z,g,0,Math.PI/2))}
const bus=new THREE.Group();/* Samochody klientów: różne furgony podobne do Forda Transita (losowy model przy każdym przyjeździe) */
const VANS=[
 {n:'Ford Transit Custom',c:0xb9bdc3,r:0xc8ccd1,L:5.0,H:2.0,W:2.0,em:0x1f3f8f},
 {n:'Ford Transit',c:0xf1f2f3,r:0xffffff,L:5.9,H:2.5,W:2.06,em:0x1f3f8f},
 {n:'Renault Trafic',c:0x2b5f9e,r:0x3a74b8,L:5.0,H:1.95,W:1.96,em:0xe8c21c},
 {n:'VW Transporter',c:0x4d5560,r:0x5b646f,L:5.0,H:1.99,W:1.96,em:0xdfe3e6},
 {n:'Mercedes Vito',c:0x1e2227,r:0x2a3036,L:5.1,H:1.92,W:1.93,em:0xc9ced2,tint:0x8fa8c8},
 {n:'Fiat Ducato',c:0xb3262b,r:0xc2353a,L:5.6,H:2.45,W:2.05,em:0xe8e8e8,tint:0xd8a878},
 {n:'Peugeot Expert',c:0xd9892b,r:0xe69a3c,L:5.0,H:1.95,W:1.96,em:0xdfe3e6,tint:0xa8c8e0}
];let vanLast=-1;
/* furgony klientow 3D: modele GLB wczytywane raz, klonowane przy kazdej wizycie (przod = +z, dlugosc w z) */
const VANMAP={'Ford Transit Custom':'luton','Ford Transit':'l4h3','Renault Trafic':'connect','VW Transporter':'transit','Mercedes Vito':'transit','Fiat Ducato':'l4h3','Peugeot Expert':'connect'};
const VANLIB={};
function vanEntry(scene){const box=new THREE.Box3().setFromObject(scene);return{scene,len:box.max.z-box.min.z,cx:(box.max.x+box.min.x)/2,cz:(box.max.z+box.min.z)/2,miny:box.min.y}}
function vanLoad(key,b64){if(!b64||!THREE.GLTFLoader)return;try{const bin=atob(b64),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
 new THREE.GLTFLoader().parse(buf.buffer,'',g=>{try{VANLIB[key]=vanEntry(g.scene)}catch(e){console.error(e)}},e=>console.error(e))}catch(e){console.error(e)}}
/* furgon w stylu nowego Forda Transita: przód = +z lokalnie */
function vanInto(g,sp){
 if(sp.n&&VANMAP[sp.n]){const mk=VANMAP[sp.n];let vm=VANLIB[mk];if(!vm&&mk=='connect'&&window.TRANSIT_RAW)vm=VANLIB.connect=vanEntry(window.TRANSIT_RAW);if(vm){const k=sp.L/vm.len,c=vm.scene.clone();c.scale.setScalar(k);c.position.set(-vm.cx*k,-vm.miny*k+.02,-vm.cz*k);c.userData.noDispose=1;stripVanDoors(c);if(sp.tint)c.traverse(m=>{if(m.isMesh){const ms=Array.isArray(m.material)?m.material:[m.material];ms.forEach((mm,i)=>{if(/glass|window|tyre|tire|wheel|light|interior|chrome|black|screen/i.test(mm.name||''))return;const cl=mm.clone();if(cl.color)cl.color.multiply(new THREE.Color(sp.tint));if(Array.isArray(m.material))m.material[i]=cl;else m.material=cl})}});g.add(c);return}}
 const SL=sp.c,SR=sp.r,DK=0x2f3338,GLs=0x1c2b38,BK=0x0e0f11,L=sp.L,f=L/2,W=sp.W,hw=W/2,Hc=sp.H,Hk=Hc-.05,cl=L-1.9,
 b=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,g);
 b(W,.75,L,SL,0,.725,0);
 b(W-.04,Hc-1.1,cl,SL,0,1.1+(Hc-1.1)/2,-f+cl/2);b(W-.1,.03,cl,SR,0,Hc+.015,-f+cl/2);
 b(W-.04,Hk-1.1,1.3,SL,0,1.1+(Hk-1.1)/2,f-1.25);b(W-.1,.03,1.3,SR,0,Hk+.015,f-1.25);
 const dy=Hk-1.15,wl=Math.hypot(.6,dy),ws=b(W-.2,.04,wl,GLs,0,(Hk+1.15)/2,f-.3);ws.rotation.x=Math.atan2(dy,.6);
 b(W-.04,.05,.6,SL,0,1.125,f-.3);
 [-1,1].forEach(s=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0,0),new THREE.Vector2(.6,0),new THREE.Vector2(.6,.05),new THREE.Vector2(0,Hk-1.1)])),new THREE.MeshLambertMaterial({color:SL,side:2}));m.position.set(s*(hw-.02),1.1,f-.6);m.rotation.y=-Math.PI/2;g.add(m)});
 b(W+.02,.2,L-1.1,DK,0,.43,-.2);b(W+.02,.34,.22,DK,0,.5,f+.05);b(W+.02,.34,.2,DK,0,.5,-f-.05);
 b(1.1,.3,.05,0x15171a,0,.82,f+.01);[.74,.82,.9].forEach(y=>b(1.1,.02,.06,0x3a3f45,0,y,f+.02));b(1.18,.04,.06,BK,0,.98,f+.015);
 const oval=cyl(.1,.02,sp.em,0,.9,f+.05,g,Math.PI/2);oval.scale.x=1.6;
 b(1.0,.1,.03,BK,0,.34,f+.17);
 [-1,1].forEach(s=>{b(.5,.14,.05,0xeaf3fb,s*.7,.95,f+.01);b(.1,.1,.05,0xffb347,s*(hw-.07),.78,f);b(.14,.22,.03,BK,s*.82,.5,f+.17);b(.08,.55,.05,0xc0271f,s*(hw-.05),1.35,-f-.02);
  b(.02,.52,.95,GLs,s*(hw-.01),1.62,f-1.25);b(.015,.95,.02,0x7a7f85,s*(hw-.01),1.55,f-1.9);b(.015,.9,.02,0x7a7f85,s*(hw-.01),1.55,-f+1.1);
  b(.03,.04,.14,DK,s*hw,1.3,f-1.65);b(.02,.1,L-1.2,DK,s*hw,.85,-.2);
  b(.1,.22,.16,DK,s*(hw+.08),1.5,f-.55);b(.14,.04,.04,DK,s*(hw+.03),1.45,f-.55);
  [f-.85,-f+.95].forEach(z=>{cyl(.38,.24,0x141414,s*(hw-.06),.38,z,g,0,Math.PI/2);cyl(.25,.26,0xc6cacf,s*(hw-.06),.38,z,g,0,Math.PI/2)})});
 b(.02,.9,.02,0x7a7f85,0,1.55,-f-.01);
 cyl(.01,.55,0x111111,hw*.7,Hk+.3,f-.8,g,-.4)}
function buildVan(sp){
 while(bus.children.length){const c=bus.children[0];bus.remove(c);if(!c.userData.noDispose)disposeObj(c)}
 vanInto(bus,sp);try{busPlates()}catch(e){console.warn('tablica busa:',e)}label('BUS KLIENTA – '+sp.n,'#35506b',.42,0,sp.H+.8,0,bus)}
/* usuwa z modelu busa klienta dziwne granatowe płaty "drzwi" (duże, cienkie, ciemnogranatowe panele) */
function stripVanDoors(sc){try{sc.updateMatrixWorld(true);sc.traverse(function(m){if(!m.isMesh)return;
 var ms=Array.isArray(m.material)?m.material:[m.material],c=ms[0]&&ms[0].color;if(!c)return;
 var b=new THREE.Box3().setFromObject(m),sz=b.getSize(new THREE.Vector3()),d=[sz.x,sz.y,sz.z].sort(function(a,b){return a-b});
 var navy=c.b>c.r*1.35&&c.b>c.g*1.05&&c.b<.55&&Math.max(c.r,c.g,c.b)<.5;
 var panel=d[0]<.16&&d[1]>.55&&d[2]>.9;
 if(window.VAN_DEBUG)console.log('VAN mesh:',m.name,'color',c.getHexString(),'size',d.map(function(v){return v.toFixed(2)}).join('x'),(navy&&panel)?'-> UKRYTY':'');
 if(navy&&panel)m.visible=false})}catch(e){console.error('stripVanDoors',e)}}

/* ===== LOSOWE TABLICE REJESTRACYJNE BUSÓW KLIENTÓW (zachodniopomorskie: ZS 23221, ZGR 4444, ZPL 555 …) ===== */
function busPlateText(){
 const pick=a=>a[Math.floor(Math.random()*a.length)],D=()=>String(Math.floor(Math.random()*10)),L=()=>pick('ABCDEFGHJKLMNPRSTUWXYZ'),rep=(f,n)=>Array.from({length:n},f).join('');
 const P3=['ZSZ','ZGR','ZPL','ZKO','ZKL','ZGL','ZBI','ZDR','ZST','ZSD','ZSW','ZWA','ZCH','ZMY','ZLO','ZPY','ZSL','ZGY'];
 const r=Math.random();
 if(r<.3){const t=Math.random();return 'ZS '+(t<.6?rep(D,5):t<.8?rep(D,2)+rep(L,3):rep(D,3)+rep(L,2))}
 const p=pick(P3),t=Math.random();
 return p+' '+(t<.5?rep(D,4):t<.7?rep(D,3):t<.85?D()+L()+rep(D,2):rep(D,2)+rep(L,2))}
function busPlateTex(PLATE){
 const cv=document.createElement('canvas');cv.width=1024;cv.height=224;const g=cv.getContext('2d');
 g.fillStyle='#fbfbf8';g.fillRect(0,0,1024,224);g.strokeStyle='#111';g.lineWidth=7;g.strokeRect(5,5,1014,214);
 g.fillStyle='#0b3f9e';g.fillRect(5,5,92,214);g.fillStyle='#fff';g.font='bold 44px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('PL',51,170);
 g.strokeStyle='#fc0';g.lineWidth=4;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.beginPath();g.arc(51+26*Math.cos(a),66+26*Math.sin(a),3,0,7);g.stroke()}
 g.fillStyle='#111';let fs=190;g.font='bold '+fs+'px "Arial Narrow",Arial,sans-serif';const tw=g.measureText(PLATE).width;if(tw>880){fs=Math.floor(fs*880/tw);g.font='bold '+fs+'px "Arial Narrow",Arial,sans-serif'}
 g.fillText(PLATE,562,120);
 const tex=new THREE.CanvasTexture(cv);try{tex.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}return tex}
/* tablice na przodzie i tyle: pozycja z promienia na zderzak (nie ma znaczenia, który koniec modelu to przód) */
function busPlates(){
 const sp0=bus.position.clone(),sr0=bus.rotation.clone();
 bus.position.set(0,0,0);bus.rotation.set(0,0,0);bus.updateMatrixWorld(true);
 try{
  const bb=new THREE.Box3().setFromObject(bus),rc=new THREE.Raycaster();rc.camera=cam;
  const mat=new THREE.MeshBasicMaterial({map:busPlateTex(busPlateText()),side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const far=Math.max(Math.abs(bb.max.z),Math.abs(bb.min.z))+1;
  [1,-1].forEach(sg=>{
   let best=null;
   [.55,.65,.45,.75].forEach(h=>{const y=bb.min.y+h;rc.set(new THREE.Vector3(0,y,sg*far),new THREE.Vector3(0,0,-sg));
    const hit=rc.intersectObject(bus,true).filter(i=>i.object.isMesh)[0];
    if(hit&&(!best||hit.point.z*sg>best.z*sg+.02))best={z:hit.point.z,y:y}});
   const end=sg>0?bb.max.z:bb.min.z;
   const z=(best&&Math.abs(best.z-end)<.45?best.z:end)+sg*.012;
   const m=new THREE.Mesh(new THREE.PlaneGeometry(.52,.114),mat);m.position.set(0,best?best.y:bb.min.y+.55,z);m.rotation.y=sg>0?0:Math.PI;m.name='tablica';bus.add(m)})
 }finally{bus.position.copy(sp0);bus.rotation.copy(sr0);bus.updateMatrixWorld(true)}}
let lastClientVanName=null;
function newVan(){
 var names=(window.GH_LISTS&&window.GH_LISTS.klient_auto)||[];
 var choices=names.length>1?names.filter(function(n){return n!==lastClientVanName}):names;
 var selected=choices.length?choices[Math.floor(Math.random()*choices.length)]:null;
 if(selected)lastClientVanName=selected;
 var loading=selected&&window.ghLoadGLB?window.ghLoadGLB("klient_auto",selected):window.ghLoadRandom("klient_auto");
 loading.then(function(entry){
  if(entry){
   while(bus.children.length){var c=bus.children[0];bus.remove(c);if(!c.userData.noDispose)disposeObj(c)}
   var sc=entry.scene.clone();
   /* Skala aut klientow: osobowe 3.9-4.8 m, SUV/pick-up ok. 4.7-5.9 m,
      dostawcze 4.3-5.8 m, ciezsze ciezarowe do ok. 6.2 m. */
   var file=String(selected||"").toLowerCase();
   /* Docelowe wymiary kazdego auta klienta (metry), dobrane do rzeczywistych klas pojazdow. */
   var targetLen=4.5,targetHeight=1.7,targetWidth=1.85;
   if(/1986_nissan_leopard/.test(file)){targetLen=4.75;targetHeight=1.42;targetWidth=1.78}
   else if(/1989_ford_fiesta|2009_ford_fiesta/.test(file)){targetLen=3.95;targetHeight=1.48;targetWidth=1.72}
   else if(/1999_bmw_m3/.test(file)){targetLen=4.45;targetHeight=1.38;targetWidth=1.78}
   else if(/1999_volkswagen_gol/.test(file)){targetLen=3.9;targetHeight=1.42;targetWidth=1.68}
   else if(/2003_chevrolet_express_3500/.test(file)){targetLen=6.0;targetHeight=2.55;targetWidth=2.05}
   else if(/2003_chevrolet_express_gmc_savana/.test(file)){targetLen=5.75;targetHeight=2.45;targetWidth=2.05}
   else if(/2009_ford_focus/.test(file)){targetLen=4.35;targetHeight=1.5;targetWidth=1.82}
   else if(/2020_mercedes-benz_g-class/.test(file)){targetLen=4.75;targetHeight=1.98;targetWidth=1.95}
   else if(/2021_ram_1500/.test(file)){targetLen=5.9;targetHeight=1.95;targetWidth=2.05}
   else if(/2025_ford_transit_courier/.test(file)){targetLen=4.35;targetHeight=1.9;targetWidth=1.85}
   else if(/ford_transit_connect_lwb/.test(file)){targetLen=4.8;targetHeight=1.95;targetWidth=1.9}
   else if(/ford_transit_l2h2/.test(file)){targetLen=5.55;targetHeight=2.55;targetWidth=2.05}
   else if(/ford_mondeo_2006/.test(file)){targetLen=4.8;targetHeight=1.5;targetWidth=1.82}
   else if(/hino_dutro/.test(file)){targetLen=5.8;targetHeight=2.65;targetWidth=2.15}
   else if(/chevrolet_jumbo_truck/.test(file)){targetLen=6.2;targetHeight=2.8;targetWidth=2.3}
   var bb=new THREE.Box3().setFromObject(sc);
   var size=bb.getSize(new THREE.Vector3());
   /* Ujednolicenie osi: dluzszy wymiar ustawiamy wzdluz kierunku jazdy. */
   if(size.x>size.z){
    sc.rotation.y=-Math.PI/2;
    sc.updateMatrixWorld(true);
    bb.setFromObject(sc);
    size=bb.getSize(new THREE.Vector3());
   }
   var modelLen=Math.max(size.x,size.z);
   /* Każdy model klienta dopasowujemy osobno do długości, szerokości i wysokości.
      Sama normalizacja długości zostawiała część modeli nienaturalnie wysokich lub szerokich. */
   var kx=targetWidth/Math.max(.1,size.x),ky=targetHeight/Math.max(.1,size.y),kz=targetLen/Math.max(.1,size.z);
   sc.scale.set(kx,ky,kz);
   sc.position.set(-(bb.max.x+bb.min.x)*.5*kx,-bb.min.y*ky+.02,-(bb.max.z+bb.min.z)*.5*kz);
   sc.userData.noDispose=1;
   try{stripVanDoors(sc);if(window.VAN_HIDE)sc.traverse(m=>{if(m.isMesh&&window.VAN_HIDE.test(m.name||''))m.visible=false})}catch(e){}
   bus.add(sc);try{busPlates()}catch(e){console.warn("tablica busa:",e)}
   label("AUTO KLIENTA","#35506b",.42,0,2.8,0,bus);
  }else{
   var i;do{i=ri(0,VANS.length-1)}while(i===vanLast&&VANS.length>1);vanLast=i;buildVan(VANS[i]);
  }
 });
}
newVan();bus.position.set(-2.6,busGroundY(8),8);bus.rotation.y=0;bus.visible=false;scene.add(bus);const B={ph:'away',s:0,t:0,len:85};
/* trasy busa klienta: wjazd bramą, zawracanie na placu, postój frontem do bramy, wyjazd bramą */
function mkRoute(segs){const d=[];segs.forEach(sg=>{if(sg.line){const [a,b]=sg.line,L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/.5));for(let i=(d.length?1:0);i<=n;i++)d.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n])}else{const [cx,cz,R,p0,p1]=sg.arc,n=Math.max(2,Math.ceil(Math.abs(p1-p0)*R/.5));for(let i=(d.length?1:0);i<=n;i++){const p=p0+(p1-p0)*i/n;d.push([cx+R*Math.cos(p),cz+R*Math.sin(p)])}}});const c=[0];for(let i=1;i<d.length;i++)c.push(c[i-1]+Math.hypot(d[i][0]-d[i-1][0],d[i][1]-d[i-1][1]));return{d,c,len:c[c.length-1]}}
function routeAt(r,s){const c=r.c;let i=1;while(i<c.length-1&&c[i]<s)i++;const a=r.d[i-1],b=r.d[i],L=c[i]-c[i-1]||1,t=Math.max(0,Math.min(1,(s-c[i-1])/L));return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(b[0]-a[0])/L,(b[1]-a[1])/L]}
function busGroundY(z){return z<=20?.132:z>=66?.025:.132-.107*(z-20)/46}
function placeBus(q){bus.position.set(q[0],busGroundY(q[1]),q[1]);bus.rotation.y=Math.atan2(q[2],q[3])}
/* pas busa przesunięty z x=-8.6 na x=-9.2, żeby nie wjeżdżał w auta zaparkowane przy płocie (x>-8) */
const BUS_IN=mkRoute([{line:[[50,63.5],[-5.2,63.5]]},{arc:[-5.2,59.5,4,Math.PI/2,Math.PI]},{line:[[-9.2,59.5],[-9.2,4.5]]},{arc:[-5.9,4.5,3.3,Math.PI,2*Math.PI]},{line:[[-2.6,4.5],[-2.6,8]]}]);
const BUS_OUT=(()=>{const R2=7,D=6.6,al=Math.acos(1-D/(2*R2)),c1=[-2.6-R2,8],c2=[c1[0]+2*R2*Math.cos(al),c1[1]+2*R2*Math.sin(al)],ex=c2[0]-R2,ez=c2[1];
 /* Plynny luk S zamiast dwoch lukow z przeciwnymi stycznymi (powodowaly jazde wygladajaca jak cofanie).
    Auto wyjezdza przodem: rusza do przodu, wykonuje szeroki skret i ustawia sie na pasie bramy. */
 const P0=[-2.6,8],P1=[-2.6,13],P2=[ex,13],P3=[ex,ez],turn=[];
 for(let i=0;i<=32;i++){const t=i/32,u=1-t;turn.push([u*u*u*P0[0]+3*u*u*t*P1[0]+3*u*t*t*P2[0]+t*t*t*P3[0],u*u*u*P0[1]+3*u*u*t*P1[1]+3*u*t*t*P2[1]+t*t*t*P3[1]])}
 const segs=[];for(let i=1;i<turn.length;i++)segs.push({line:[turn[i-1],turn[i]]});
 return mkRoute([...segs,{line:[[ex,ez],[ex,59.5]]},{arc:[ex+4,59.5,4,Math.PI,Math.PI/2]},{line:[[ex+4,63.5],[50,63.5]]}])})();


const tir=new THREE.Group();
// Naczepa typu firanka: biała plandeka, żółty pas dolny i aluminiowe listwy.
box(2.82,2.95,10.6,0xf5f5f2,0,2.45,-1.15,tir);
box(2.9,.13,10.72,0xd4d8da,0,3.98,-1.15,tir);
box(2.9,.12,10.72,0xf0c51b,0,.98,-1.15,tir);
box(2.88,.12,10.72,0x8c969b,0,.86,-1.15,tir);
box(2.88,.12,10.72,0x343a3e,0,.63,-1.15,tir);
// Delikatne pionowe przeszycia plandeki.

// Grafika Budmat na obu bokach naczepy – logo i podpis jak na zdjęciu.
function budmatSideTexture(frontLeft){
 const W=2080,H=530,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const mx=(x,w)=>frontLeft?x:W-x-w, P=x=>frontLeft?x:W-x;
 const Rc=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(mx(x,w),y,w,h)};
 const Tx=(t,x,y,font,col)=>{g.font=font;g.fillStyle=col;g.textAlign='left';const w=g.measureText(t).width;g.fillText(t,frontLeft?x:W-x-w,y)};
 Rc(0,0,W,H,'#f8f8f5');
 // ciemny panel z napisem i zdjęciem domu (przód naczepy)
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2a3446');gr.addColorStop(1,'#12171f');g.fillStyle=gr;g.fillRect(mx(0,1370),0,1370,H);
 // czerwony pasek NAJLEPSZE na krawędzi czołowej
 Rc(0,0,64,H,'#b3202f');
 g.save();g.translate(P(32),H/2);g.rotate(-Math.PI/2);g.fillStyle='#fff';g.font='bold 40px Arial';g.textAlign='center';g.fillText('NAJLEPSZE',0,14);g.restore();
 Tx('Dachy',120,290,'bold 200px Arial','#ffffff');
 Tx('Rynny',130,430,'bold 124px Arial','#e4e8ee');
 // zdjęcie domu
 g.save();g.beginPath();g.rect(mx(700,670),0,670,H);g.clip();
 const sk=g.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#5d93c9');sk.addColorStop(.7,'#cfe2f3');sk.addColorStop(1,'#eef4fa');g.fillStyle=sk;g.fillRect(mx(700,670),0,670,H);
 g.fillStyle='#e6edf2';[[820,90,52],[900,80,40],[1230,70,50],[1300,95,38]].forEach(([x,y,r])=>{g.beginPath();g.arc(P(x),y,r,0,7);g.fill()});
 g.fillStyle='#6b9a45';g.fillRect(mx(700,670),H*.78,670,H*.22);
 g.fillStyle='#f3f1ea';g.fillRect(mx(760,520),250,520,170);
 g.fillStyle='#d8d4ca';g.fillRect(mx(760,520),400,520,20);
 g.fillStyle='#2d3238';g.beginPath();g.moveTo(P(715),270);g.lineTo(P(860),140);g.lineTo(P(1190),140);g.lineTo(P(1320),270);g.closePath();g.fill();
 g.fillStyle='#3d434b';g.beginPath();g.moveTo(P(860),140);g.lineTo(P(1190),140);g.lineTo(P(1160),185);g.lineTo(P(890),185);g.closePath();g.fill();
 g.fillStyle='#2f4558';[[800,300],[930,300],[1170,300]].forEach(([x,y])=>{g.fillRect(mx(x,90),y,90,90);g.strokeStyle='#fff';g.lineWidth=6;g.strokeRect(mx(x,90),y,90,90)});
 g.fillStyle='#3f6b2c';[[780,425],[880,438],[1060,438],[1250,432]].forEach(([x,y])=>{g.beginPath();g.arc(P(x),y,30,0,7);g.fill()});
 g.restore();
 // biała część z logo (tył naczepy)
 Tx('PRODUCENT',1470,120,'bold 42px Arial','#3a3a3a');
 g.fillStyle='#d84c32';g.beginPath();g.moveTo(P(1580),270);g.lineTo(P(1700),150);g.lineTo(P(1820),270);g.lineTo(P(1765),270);g.lineTo(P(1700),205);g.lineTo(P(1635),270);g.closePath();g.fill();
 Tx('Budmat.',1450,430,'bold 156px Arial','#262d3d');
 // listwa dolna i górna
 Rc(0,H-26,W,26,'#cfd3d6');Rc(0,0,W,12,'#e9ebed');
 const o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d');
 // odbicie poziome kompensuje oglądanie płaszczyzny od tyłu (DoubleSide)
 q.translate(W,0);q.scale(-1,1);q.drawImage(c,0,0);
 const t=new THREE.CanvasTexture(o);t.anisotropy=8;return t;
}
const sideGeo=new THREE.PlaneGeometry(10.4,2.65);
const budmatPhotoTex=new THREE.TextureLoader().load('https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_4a9400f2.jpg');const pmGeo=new THREE.PlaneGeometry(2.7,1.8);[1,-1].forEach(s=>{const m=new THREE.Mesh(pmGeo,new THREE.MeshBasicMaterial({map:budmatPhotoTex,side:THREE.DoubleSide}));m.position.set(s*1.437,2.5,-1.15);m.rotation.y=s>0?-Math.PI/2:Math.PI/2;tir.add(m)});
const sideR=new THREE.Mesh(sideGeo,new THREE.MeshBasicMaterial({map:budmatSideTexture(true),side:THREE.DoubleSide}));
sideR.position.set(1.431,2.48,-1.15);sideR.rotation.y=-Math.PI/2;tir.add(sideR);
const sideL=new THREE.Mesh(sideGeo,new THREE.MeshBasicMaterial({map:budmatSideTexture(false),side:THREE.DoubleSide}));
sideL.position.set(-1.431,2.48,-1.15);sideL.rotation.y=Math.PI/2;tir.add(sideL);
// żółte paski przy kabinie i pomarańczowe światła obrysowe
for(const x of [-1.44,1.44]){box(.05,2.75,.28,0xe8b020,x,2.45,4.0,tir);for(const z of [-5.6,-2.6,0.4,3.4])box(.04,.08,.22,0xf08a1a,x*1.0,1.16,z,tir)}
// Tył naczepy i podwozie.
box(2.82,2.85,.12,0xe8e9e7,0,2.45,-6.48,tir);
box(2.82,.22,.18,0xf0c51b,0,1.02,-6.48,tir);
box(2.8,.42,10.6,0x30363b,0,.55,-1.15,tir);
box(2.5,.16,10.1,0x51585d,0,.35,-1.15,tir);
// Czerwona kabina ciągnika siodłowego, z wyraźną szybą, grillem i światłami.
box(2.72,2.72,2.85,0x1c1f24,0,2.05,5.15,tir);
box(2.58,1.12,1.5,0x1c1f24,0,3.53,5.12,tir);
box(2.48,1.12,.10,0x172b37,0,3.48,6.62,tir);
box(2.62,.16,1.42,0x121417,0,2.85,5.9,tir);
box(2.62,.2,1.55,0x23262b,0,1.13,5.55,tir);
box(2.55,.7,.12,0x20272b,0,1.57,6.62,tir);
box(1.25,.48,.08,0x343b40,0,1.55,6.70,tir);
for(let x of [-1.12,1.12]){
 box(.34,.48,.13,0xe9e9df,x,1.47,6.7,tir);
 box(.25,.13,.14,0xffd34d,x,1.13,6.72,tir);
 // boczne okna i lusterka
 box(.08,.78,.9,0x172b37,x,3.45,5.15,tir);
 box(.12,.58,.12,0x252a2d,x*1.17,3.22,5.95,tir);
 box(.12,.12,.48,0x333a3f,x*1.17,3.54,5.63,tir);
 // czerwone boczne panele kabiny i stopnie
 box(.12,.95,1.1,0x16181c,x*1.02,1.95,5.2,tir);
 box(.18,.12,.55,0x343a3e,x*1.02,.92,5.35,tir);
}
// mały znak Budmat na drzwiach kabiny
const doorCanvas=document.createElement('canvas');doorCanvas.width=512;doorCanvas.height=180;
const dc=doorCanvas.getContext('2d');dc.fillStyle='#fff';dc.fillRect(0,0,512,180);
dc.fillStyle='#d84c32';dc.font='bold 66px Arial';dc.fillText('▲',18,105);
dc.fillStyle='#30384a';dc.font='bold 62px Arial';dc.fillText('Budmat.',110,105);
dc.fillStyle='#444';dc.font='26px Arial';dc.fillText('transport',245,150);
const doorTex=new THREE.CanvasTexture(doorCanvas);
for(const side of [-1,1]){
 const decal=new THREE.Mesh(new THREE.PlaneGeometry(1.18,.38),new THREE.MeshBasicMaterial({map:doorTex,transparent:false,side:THREE.DoubleSide}));
 decal.position.set(side*1.371,2.0,5.2);decal.rotation.y=side*Math.PI/2;tir.add(decal);
}

// biały pas Budmat na przodzie kabiny
(function(){const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');
 g.fillStyle='#f6f6f3';g.fillRect(0,0,512,96);g.fillStyle='#b3202f';g.fillRect(0,80,512,16);
 g.fillStyle='#d84c32';g.beginPath();g.moveTo(120,62);g.lineTo(150,30);g.lineTo(180,62);g.lineTo(165,62);g.lineTo(150,46);g.lineTo(135,62);g.closePath();g.fill();
 g.fillStyle='#262d3d';g.font='bold 54px Arial';g.textAlign='left';g.fillText('Budmat.',196,62);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(2.3,.43),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(0,2.18,6.64);tir.add(m)})();
box(.34,.34,.06,0x20272b,0,1.57,6.76,tir);
// ===== Tył naczepy jak w oryginale: biały panel z grafiką Budmat, bordowa ramka, zdjęcie domu =====
function budmatRearTexture(){
 const c=document.createElement('canvas');c.width=900;c.height=1000;
 const g=c.getContext('2d');
 g.fillStyle='#fbfbf9';g.fillRect(0,0,900,1000);
 g.strokeStyle='#7b1630';g.lineWidth=14;g.strokeRect(18,18,864,964);
 g.textAlign='left';
 g.fillStyle='#4a4a4a';g.font='bold 22px Arial';g.fillText('PRODUCENT',72,92);
 // znak graficzny (daszek)
 g.fillStyle='#d84c32';g.beginPath();g.moveTo(72,178);g.lineTo(124,128);g.lineTo(176,178);g.lineTo(152,178);g.lineTo(124,152);g.lineTo(96,178);g.closePath();g.fill();
 g.fillStyle='#30384a';g.font='bold 70px Arial';g.fillText('Budmat.',66,256);
 g.fillStyle='#555';g.font='22px Arial';g.fillText('Dachy Modułowe',72,298);
 g.fillStyle='#30384a';g.font='bold 26px Arial';g.fillText('budmat.com',72,340);
 // prawa kolumna: hasło
 g.fillStyle='#b3202f';g.fillRect(486,78,196,46);
 g.fillStyle='#fff';g.font='bold 27px Arial';g.fillText('NAJLEPSZE',498,111);
 g.fillStyle='#222';g.font='bold 124px Arial';g.fillText('Dachy',478,238);
 g.fillStyle='#6b6b6b';g.font='bold 76px Arial';g.fillText('Rynny',480,314);
 // zdjęcie domu
 const X=52,Y=372,W=796,H=520;
 g.save();g.beginPath();g.rect(X,Y,W,H);g.clip();
 const sky=g.createLinearGradient(0,Y,0,Y+H);sky.addColorStop(0,'#7fb0e0');sky.addColorStop(1,'#e3eef8');g.fillStyle=sky;g.fillRect(X,Y,W,H);
 g.fillStyle='#e9eef2';g.beginPath();g.arc(180,Y+90,60,0,7);g.arc(250,Y+80,48,0,7);g.arc(600,Y+70,56,0,7);g.arc(670,Y+85,44,0,7);g.fill();
 g.fillStyle='#6f9b47';g.fillRect(X,Y+H*.66,W,H*.34);
 g.fillStyle='#4f7a34';g.beginPath();g.arc(790,Y+300,70,0,7);g.fill();g.fillStyle='#5b4330';g.fillRect(784,Y+330,12,60);
 // ściany
 g.fillStyle='#f4f2ec';g.fillRect(150,Y+215,560,150);
 g.fillStyle='#dcd8cf';g.fillRect(150,Y+345,560,20);
 // dach (czarna blachodachówka)
 g.fillStyle='#2e3238';g.beginPath();g.moveTo(100,Y+225);g.lineTo(235,Y+120);g.lineTo(640,Y+120);g.lineTo(770,Y+225);g.closePath();g.fill();
 g.fillStyle='#3d424a';g.beginPath();g.moveTo(235,Y+120);g.lineTo(640,Y+120);g.lineTo(610,Y+160);g.lineTo(265,Y+160);g.closePath();g.fill();
 g.fillStyle='#1f2227';g.fillRect(96,Y+222,678,10);
 // okna i drzwi
 g.fillStyle='#2f4558';[[190,255],[330,255],[560,255]].forEach(([x,y])=>{g.fillRect(x,Y+y,95,80);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(x,Y+y,95,80)});
 g.fillStyle='#e8e6df';g.fillRect(470,Y+255,70,110);g.fillStyle='#2f4558';g.fillRect(478,Y+263,54,60);
 // krzewy i podjazd
 g.fillStyle='#3f6b2c';[[160,360],[250,372],[420,372],[620,368],[690,372]].forEach(([x,y])=>{g.beginPath();g.arc(x,Y+y,26,0,7);g.fill()});
 g.fillStyle='#b9b3a8';g.beginPath();g.moveTo(430,Y+H);g.lineTo(520,Y+385);g.lineTo(600,Y+385);g.lineTo(700,Y+H);g.closePath();g.fill();
 g.restore();
 g.strokeStyle='#d6d6d0';g.lineWidth=3;g.strokeRect(X,Y,W,H);
 g.fillStyle='#777';g.font='20px Arial';g.fillText('Budmat. – dachy modułowe',56,945);
 const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t;
}
const rearTex=budmatRearTexture();
const rearPanel=new THREE.Mesh(new THREE.PlaneGeometry(2.52,2.8),new THREE.MeshBasicMaterial({map:rearTex}));
rearPanel.position.set(0,2.5,-6.60);rearPanel.rotation.y=Math.PI;tir.add(rearPanel);
// aluminiowa ramka i słupki tylne
box(2.86,.1,.1,0xcfd3d6,0,3.93,-6.58,tir);
for(const x of [-1.4,1.4])box(.1,2.95,.1,0xcfd3d6,x,2.45,-6.58,tir);
// pomarańczowe odblaski w dolnych narożnikach panelu
for(const x of [-.93,.93]){box(.5,.16,.05,0xf08a1a,x,1.22,-6.63,tir);box(.5,.03,.06,0xffd9a0,x,1.28,-6.64,tir)}
// listwa pod panelem, zderzak podjazdowy z biało-czerwonymi pasami
box(2.84,.14,.08,0x2e3337,0,.98,-6.60,tir);
box(2.6,.2,.14,0x9aa0a4,0,.52,-6.66,tir);
for(let i=0;i<8;i++)box(.2,.2,.15,i%2?0xf2f2f2:0xc9232d,-1.12+i*.32,.52,-6.67,tir);
box(.12,.5,.12,0x7d848a,-1.05,.76,-6.62,tir);box(.12,.5,.12,0x7d848a,1.05,.76,-6.62,tir);
// tylne lampy (czerwone + pomarańczowy kierunkowskaz)
for(const x of [-1.17,1.17]){box(.2,.2,.06,0xd52c20,x,.86,-6.66,tir);box(.2,.12,.06,0xf08a1a,x,.7,-6.66,tir);box(.14,.1,.04,0xf5f5f0,x,1.0,-6.64,tir)}
// tablica rejestracyjna
(function(){const c=document.createElement('canvas');c.width=512;c.height=112;const g=c.getContext('2d');
 g.fillStyle='#f6f6f2';g.fillRect(0,0,512,112);g.fillStyle='#1f4fa8';g.fillRect(0,0,56,112);g.fillStyle='#fff';g.font='bold 30px Arial';g.textAlign='center';g.fillText('PL',28,98);
 g.fillStyle='#161616';g.font='bold 76px Arial';g.fillText('BM 4821',290,82);g.strokeStyle='#161616';g.lineWidth=6;g.strokeRect(3,3,506,106);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(.62,.136),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(0,.74,-6.70);m.rotation.y=Math.PI;tir.add(m)})();
// błotniki / fartuchy za kołami
for(const x of [-1.42,1.42]){box(.5,.5,.04,0x111111,x,.78,-5.45,tir);box(.5,.5,.04,0x111111,x,.78,-1.75,tir)}
// pasy i klamry plandeki wzdłuż burt

// Zderzak, zbiorniki paliwa, stopnie i koła zestawu.
box(2.9,.22,.3,0x252a2d,0,.65,6.72,tir);
box(.72,.58,1.25,0x858d91,-1.02,.85,3.85,tir);
box(.72,.58,1.25,0x858d91,1.02,.85,3.85,tir);
wheels(tir,[[-1.42,-4.8],[1.42,-4.8],[-1.42,-3.65],[1.42,-3.65],[-1.42,-2.5],[1.42,-2.5],[-1.42,3.8],[1.42,3.8],[-1.42,5.55],[1.42,5.55]]);
tir.position.set(10,0,111);scene.add(tir);
window.__GH_DELIVERY_GRP=(function(){const g=new THREE.Group();g.position.set(10,0,111);g.visible=false;scene.add(g);return g})();
/* ===== TIR LEMAR: bialy DAF XF z biala chlodnia (wg zdjecia) ===== */
const lemar=new THREE.Group();
{const W=0xf4f5f6,GLs=0x172b37;
 box(2.7,3.0,10.6,W,0,2.45,-1.15,lemar);box(2.8,.12,10.72,0xd4d8da,0,4.0,-1.15,lemar);box(2.8,.1,10.72,0x8c969b,0,.95,-1.15,lemar);
 box(2.8,.42,10.6,0x30363b,0,.55,-1.15,lemar);box(2.5,.16,10.1,0x51585d,0,.35,-1.15,lemar);
 box(2.62,2.7,2.85,W,0,2.05,5.15,lemar);box(2.5,1.05,1.7,W,0,3.55,5.05,lemar);box(2.3,.12,1.2,0xe6e8ea,0,4.12,4.9,lemar);
 box(2.48,1.0,.1,GLs,0,3.45,6.58,lemar);box(2.62,.16,1.4,0xdadde0,0,2.88,5.9,lemar);
 box(2.55,.7,.12,0x20272b,0,1.57,6.62,lemar);box(1.4,.5,.08,0x343b40,0,1.55,6.7,lemar);box(1.0,.12,.06,0xaab0b5,0,1.55,6.74,lemar);
 box(2.62,.2,1.5,W,0,1.13,5.55,lemar);box(2.9,.22,.3,0x252a2d,0,.65,6.72,lemar);
 for(const x of [-1.12,1.12]){box(.34,.3,.13,0xe9e9df,x,1.35,6.7,lemar);box(.08,.8,.9,GLs,x,3.4,5.15,lemar);box(.12,.6,.12,0x252a2d,x*1.17,3.2,5.95,lemar);box(.12,.12,.4,0x333a3f,x*1.17,3.5,5.65,lemar);box(.72,.58,1.25,0x858d91,x*.9,.85,3.85,lemar)}
 wheels(lemar,[[-1.42,-4.8],[1.42,-4.8],[-1.42,-3.65],[1.42,-3.65],[-1.42,-2.5],[1.42,-2.5],[-1.42,3.8],[1.42,3.8],[-1.42,5.55],[1.42,5.55]]);
 {const c=document.createElement('canvas');c.width=1024;c.height=300;const g=c.getContext('2d');
  g.fillStyle='#f6f6f4';g.fillRect(0,0,1024,300);g.fillStyle='#7a1a22';g.font='bold 170px Arial';g.fillText('LE',40,190);g.fillStyle='#1c1c1e';g.fillText('MAR',250,190);
  g.fillStyle='#444';g.font='bold 34px Arial';g.fillText('INTERNATIONAL TRANSPORT',44,245);g.font='28px Arial';g.fillText('www.marwer.pl',640,70);
  const t=new THREE.CanvasTexture(c);t.anisotropy=8;
  [[1,Math.PI/2],[-1,-Math.PI/2]].forEach(([s,r])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.35),new THREE.MeshBasicMaterial({map:t}));m.position.set(s*1.361,2.9,-1.6);m.rotation.y=r;lemar.add(m)})}
 {const c=document.createElement('canvas');c.width=256;c.height=96;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,96);g.fillStyle='#111';g.font='bold 56px Arial';g.fillText('DAF',60,66);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(.9,.34),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(0,1.95,6.66);lemar.add(m)}
 box(2.6,2.9,.1,0xe8e9e7,0,2.45,-6.5,lemar);box(2.4,.16,.14,0x9aa0a4,0,.52,-6.66,lemar);
 lemar.position.set(10,0,111);scene.add(lemar)}

/* ===== HDS: żółta ciężarówka ze skrzynią i dźwigiem (kabina +z, tył -z) ===== */
const hds=new THREE.Group();
{const YC=0xf2c01a,DK=0x2a2e33;
 box(2.3,.35,9.4,DK,0,.65,-.2,hds);
 // kabina
 box(2.45,2.2,2.0,YC,0,2.05,3.6,hds);
 box(2.5,.4,.25,DK,0,.9,4.66,hds);
 box(2.1,.9,.04,0x1c2b38,0,2.6,4.62,hds);
 box(1.4,.6,.05,0x2f3438,0,1.55,4.63,hds);box(1.0,.12,.06,0x9aa0a4,0,1.55,4.66,hds);
 [-.95,.95].forEach(x=>{box(.3,.18,.06,0xf5edbd,x,1.6,4.64,hds);box(.04,.8,.9,0x1c2b38,x*1.3,2.55,3.9,hds);box(.08,.4,.2,0x1a1a1a,x*1.37,2.75,4.5,hds)});
 box(2.4,.08,.5,YC,0,3.2,4.5,hds);
 for(let i=0;i<4;i++)cyl(.1,.1,0xf5f0c8,-.45+i*.3,3.28,4.3,hds,Math.PI/2);
 // skrzynia ładunkowa z białymi burtami
 box(2.5,.14,5.5,0x353a40,0,1.18,-1.25,hds);
 [-1.23,1.23].forEach(x=>box(.05,.6,5.5,0xe6e8ea,x,1.55,-1.25,hds));
 box(2.5,.6,.05,0xe6e8ea,0,1.55,1.5,hds);box(2.5,.6,.05,0xe6e8ea,0,1.55,-4.0,hds);
 [-1.255,1.255].forEach(x=>[-.7,-2.1,.7].forEach(z=>box(.02,.5,.04,0xaab0b6,x,1.55,z-1.0,hds)));
 // zbiorniki paliwa i koła
 [-1.0,1.0].forEach(x=>cyl(.3,1.6,0xb0b5ba,x,.62,1.3,hds,Math.PI/2));
 wheels(hds,[[-1.15,3.4],[1.15,3.4],[-1.15,-2.7],[1.15,-2.7],[-1.15,-3.8],[1.15,-3.8]]);
 // dźwig (HDS) na tylnym zwisie: kolumna, ramię czerwone, ramię czarne, chwytak do palet
 box(.9,1.1,.8,DK,0,1.5,-4.45,hds);
 const crane=new THREE.Group();crane.position.set(0,2.1,-4.45);hds.add(crane);
 box(.55,.7,.55,0x20242a,0,.2,0,crane);
 const b1=new THREE.Group();b1.rotation.x=-.75;crane.add(b1);
 box(.3,.3,3.4,0xc0392b,0,0,1.7,b1);box(.34,.14,2.4,0x20242a,0,.18,1.5,b1);
 const b2=new THREE.Group();b2.position.set(0,0,3.4);b2.rotation.x=1.2;b1.add(b2);
 box(.22,.22,3.2,0x16181b,0,0,1.6,b2);
 const grab=new THREE.Group();grab.position.set(0,0,3.2);grab.rotation.x=-.45;b2.add(grab);
 box(.04,.9,.04,0x333333,0,-.45,0,grab);
 box(1.0,.08,.14,0x15171a,0,-.9,0,grab);
 [-.42,.42].forEach(x=>[-.2,.2].forEach(z=>box(.07,.8,.07,0x15171a,x,-1.3,z,grab)));
 [-.42,.42].forEach(x=>box(.07,.07,.5,0x15171a,x,-1.7,0,grab));
 // podpory stabilizujące (widoczne przy rozładunku/załadunku)
 const legs=new THREE.Group();hds.add(legs);legs.visible=false;
 box(3.4,.14,.16,DK,0,.55,-4.75,legs);
 [-1.7,1.7].forEach(x=>{box(.16,.6,.16,0xd9a000,x,.3,-4.75,legs);box(.4,.06,.4,0x15171a,x,.04,-4.75,legs)});
 label('HDS','#a07a00',.5,0,4.6,0,hds);
 hds.position.set(10,0,111);scene.add(hds);
 var HD={crane,grab,legs};
}
let veh=tir;

/* TIR: pas x=-9.8 (nie zahacza o auta przy płocie) i łagodniejszy zjazd na x=-5.5 (nie ścina zaparkowanego busa klienta) */
tir.visible=lemar.visible=hds.visible=false;/* dostawy niewidoczne, dopóki nie ruszą */
const TP_IN=[[4,111],[4,72],[3.2,67],[.5,64.3],[-4,63.5],[-7.8,62.2],[-9.8,58.5],[-9.8,34]],TP={office:[...TP_IN,[-7.5,29],[-5.5,24],[-5.5,.5]],wh:[...TP_IN,[-8.5,26],[-8.5,8.2],[2.5,8.2]]},TZ={office:[-5.5,-3.5],wh:[7.5,8.2]},tr={veh:'tir',mode:'unload',ph:'none',items:{},t:0,beep:0,dest:'office',path:null,s:0,len:0,ry:0},tpLen=p=>{let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L},tpAt=(p,s)=>{for(let i=1;i<p.length;i++){const dx=p[i][0]-p[i-1][0],dz=p[i][1]-p[i-1][1],l=Math.hypot(dx,dz);if(s<=l||i==p.length-1){const t=Math.min(1,s/l);return[p[i-1][0]+dx*t,p[i-1][1]+dz*t,dx/l,dz/l]}s-=l}},tirMove=(s,back)=>{const q=tpAt(tr.path,s),tg=back?Math.atan2(-q[2],-q[3]):Math.atan2(q[2],q[3]);let d=tg-tr.ry;d=Math.atan2(Math.sin(d),Math.cos(d));tr.ry+=d*.08;veh.position.x=q[0];veh.position.z=q[1];veh.rotation.y=tr.ry},left=()=>Object.values(tr.items).reduce((a,b)=>a+b,0);
Z.push({k:'bus',x:-2.6,z:7,r:5.5,kind:'bus'},{k:'tir',x:10,z:49,r:6.5,kind:'tir'});
const vname=()=>tr.veh=='hds'?'HDS':tr.veh=='lemar'?'TIR Lemar':'TIR';
/* ===== LADUNEK NA HDS: lacie, kontrlacie i dachowka znikaja przy rozladunku, przybywaja przy zaladunku ===== */
const HCG=new THREE.Group();hds.add(HCG);const HSL=[],HCAP={laty:8,kontrlaty:8,tile:4};
(function(){
 const mk=(k,i,x,y,z,build)=>{const g=new THREE.Group();g.position.set(x,y,z);g.visible=false;g.scale.setScalar(.001);HCG.add(g);build(g);HSL.push({k,i,g,s:0,y0:y})};
 const board=(c,h)=>g=>{[-.17,0,.17].forEach(dx=>box(.16,h,3.6,c,dx,h/2,0,g));[-1.3,1.3].forEach(dz=>box(.5,h+.02,.06,0x2a2e33,0,h/2,dz,g))};
 for(let i=0;i<8;i++){const col=i%2,l=i>>1;mk('laty',i,-.9+col*.54,1.25+l*.16,-2.1,board(0xc89b5e,.15));mk('kontrlaty',i,.36+col*.54,1.25+l*.16,-2.1,board(0xd9b87a,.15))}
 for(let i=0;i<4;i++)mk('tile',i,i%2?.6:-.6,1.25+(i>>1)*.95,.8,g=>{box(1.15,.1,1.1,0x9b7a4b,0,.05,0,g);for(let j=0;j<3;j++)box(1.0,.2,.95,j%2?0x3c3f44:0xb5532f,0,.2+j*.2,0,g);const f=box(1.06,.7,1.0,0xdfe6ea,0,.45,0,g);f.material.transparent=true;f.material.opacity=.22})
})();
function hdsCargo(dt){
 const on=tr.veh==='hds'&&tr.ph!=='none'&&!!tr.tot;HCG.visible=on;if(!on)return;
 HSL.forEach(sl=>{const tot=tr.tot[sl.k]||0;let vis=0;
  if(tot>0){const cur=tr.items[sl.k]||0,fr=tr.mode==='load'?1-cur/tot:cur/tot;vis=Math.ceil(fr*HCAP[sl.k]-1e-6)}
  const tg=sl.i<vis?1:0;
  if(tr.snap)sl.s=tg;else if(sl.s<tg)sl.s=Math.min(tg,sl.s+dt*1.8);else if(sl.s>tg)sl.s=Math.max(tg,sl.s-dt*1.8);
  sl.g.visible=sl.s>.02;sl.g.scale.setScalar(Math.max(.001,sl.s));sl.g.position.y=sl.y0+(1-sl.s)*1.6});
 tr.snap=0}

function makeDriver(parent,variant){
 const specs=[{shirt:0x3a6ea5,pants:0x2b3440,skin:0xe8b48a,hair:0x4a2f1d,helmet:0xf2c230,name:'Marcel'},
 {shirt:0x9c3d8f,pants:0x3a2f45,skin:0xf0c6a0,hair:0x6b3f22,helmet:0xd88a8a,name:'Monika'},
 {shirt:0x245ca8,pants:0x202b3d,skin:0xe6b58e,hair:0x3b261b,helmet:0xf2c230,name:'Szymon'},
 {shirt:0x5a7a3a,pants:0x2e3440,skin:0xc98d68,hair:0x555555,helmet:0xe9ecef,name:'Czesław'},
 {shirt:0x8a5a2b,pants:0x33302c,skin:0xe8b48a,hair:0x2c1c10,helmet:0xf0f0f0,name:'Marcin'},
 {shirt:0x141416,pants:0x141416,skin:0xc98d68,hair:0x252525,helmet:0xe9ecef,name:'Tomek'},
 {shirt:0xb34b32,pants:0x252d38,skin:0xf0c6a0,hair:0x8a6038,helmet:0xf0f0f0,name:'Grzegorz'}];
 const a=specs[variant],g=new THREE.Group();
 const part=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,g);
 // siedzenie, tułów, głowa i kask
 part(.62,.16,.55,0x252a30,0,.98,.18);part(.58,.65,.3,a.shirt,0,1.43,.2);
 const logoPatch=new THREE.Mesh(new THREE.PlaneGeometry(.23,.115),DACH_PATCH_MAT);logoPatch.position.set(0,1.43,.356);g.add(logoPatch);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.19,12,10),M(a.skin));head.position.set(0,1.91,.12);g.add(head);
 const hair=new THREE.Mesh(new THREE.SphereGeometry(.195,12,8,0,Math.PI*2,0,1.15),M(a.hair));hair.position.set(0,1.96,.12);g.add(hair);
 const helmet=new THREE.Mesh(new THREE.SphereGeometry(.22,12,8,0,Math.PI*2,0,Math.PI/2),M(a.helmet));helmet.position.set(0,2.06,.12);g.add(helmet);part(.48,.045,.32,a.helmet,0,2.03,.12);
 // nogi zgięte w pozycji siedzącej
 part(.22,.22,.24,a.pants,-.16,1.04,.18);part(.22,.22,.24,a.pants,.16,1.04,.18);
 part(.18,.13,.48,a.pants,-.16,.83,-.08);part(.18,.13,.48,a.pants,.16,.83,-.08);
 part(.2,.12,.28,0x17191c,-.16,.75,-.3);part(.2,.12,.28,0x17191c,.16,.75,-.3);
 // ręce skierowane do kierownicy
 part(.16,.42,.16,a.shirt,-.34,1.48,-.02);part(.16,.42,.16,a.shirt,.34,1.48,-.02);
 part(.13,.12,.13,a.skin,-.31,1.29,-.19);part(.13,.12,.13,a.skin,.31,1.29,-.19);
 // kamizelka odblaskowa i pasy
 if(a.name!=='Tomek'){part(.62,.09,.32,0xd7e64a,0,1.48,.035);part(.055,.54,.32,0xe9e9e9,-.16,1.43,.035);part(.055,.54,.32,0xe9e9e9,.16,1.43,.035);}
 g.scale.setScalar(.88);g.position.y=-.07;g.visible=false;parent.add(g);return g;
}
function mkFK(x,z,h,glbName){
 const fk=new THREE.Group();
 // dolna rama i przeciwwaga
 box(1.62,.42,2.65,0x30363b,0,.42,.18,fk);box(1.55,.88,1.45,0xf2a900,0,.91,.65,fk);
 box(1.48,.48,.72,0xd88a00,0,1.45,.78,fk);box(1.48,.18,.52,0xffc12e,0,1.7,.78,fk);
 // maska silnika, osłony i stopnie
 box(1.34,.28,.7,0xe99a00,0,.83,1.25,fk);box(.78,.28,.08,0x242a2e,0,.93,1.62,fk);
 box(.18,.16,.22,0x252a30,-.86,.47,.35,fk);box(.18,.16,.22,0x252a30,.86,.47,.35,fk);
 box(.32,.12,.24,0x242a2e,-.78,.62,.97,fk);box(.32,.12,.24,0x242a2e,.78,.62,.97,fk);
 // kabina / pałąk ochronny
 [[-.66,.02],[.66,.02],[-.66,1.15],[.66,1.15]].forEach(([x,z])=>box(.095,1.78,.095,0x30383e,x,1.95,z,fk));
 box(1.48,.12,1.38,0x30383e,0,2.86,.58,fk);box(1.28,.045,1.18,0x59636a,0,2.94,.58,fk);
 // fotel i kierownica
 box(.58,.16,.52,0x252a30,0,1.02,.18,fk);box(.58,.62,.14,0x252a30,0,1.34,.43,fk);
 const steering=new THREE.Mesh(new THREE.TorusGeometry(.23,.035,8,20),M(0x171b1e));steering.position.set(0,1.43,-.25);steering.rotation.x=Math.PI/2.5;fk.add(steering);
 box(.1,.45,.1,0x42494e,0,1.18,-.22,fk);
 // drzwi kabiny – dwie uchylne po bokach, z szybą i uchwytem
 const doors=[-1,1].map(side=>{
  const pivot=new THREE.Group();pivot.position.set(side*.69,1.34,.96);fk.add(pivot);
  box(.075,.88,.78,0xe99a00,side*.025,0,-.39,pivot);
  box(.082,.57,.62,0x344c58,side*.028,.08,-.39,pivot);
  box(.09,.07,.7,0xffc12e,side*.025,.43,-.39,pivot);
  box(.09,.07,.7,0xffc12e,side*.025,-.43,-.39,pivot);
  box(.1,.12,.08,0x252a30,side*.055,.02,-.12,pivot);
  box(.1,.1,.1,0x42494e,side*.055,.02,-.24,pivot);
  return {pivot,side};
 });
 // maszt z przodu, prowadnice, łańcuchy i widły
 const mast=box(1.35,2.05,.13,0x424b52,0,1.43,-1.23,fk);
 [-.57,.57].forEach(x=>{box(.12,2.32,.16,0x20272c,x,1.58,-1.34,fk);box(.06,2.12,.06,0x858d92,x,1.58,-1.43,fk);box(.12,1.95,.06,0xd1d4d5,x,1.58,-1.51,fk)});
 box(1.2,.13,.16,0x242a2e,0,.55,-1.34,fk);box(1.22,.13,.16,0x242a2e,0,1.94,-1.34,fk);
 box(1.22,.16,.18,0x4a5359,0,.66,-1.58,fk);
 [-.48,.48].forEach(x=>{box(.18,.12,1.65,0x8b969c,x,.24,-2.25,fk);box(.18,.08,.28,0xc0c6ca,x,.27,-3.05,fk)});
 // koła z bieżnikiem i piastami
 [[-.84,-.65],[.84,-.65],[-.84,1.08],[.84,1.08]].forEach(([x,z])=>{
  const tire=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.3,16),M(0x17191b));tire.rotation.z=Math.PI/2;tire.position.set(x,.43,z);fk.add(tire);
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.315,12),M(0x9ca3a8));hub.rotation.z=Math.PI/2;hub.position.set(x,.43,z);fk.add(hub);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.33,10),M(0x343a40));cap.rotation.z=Math.PI/2;cap.position.set(x,.43,z);fk.add(cap);
 });
 // napis i światła
 box(.62,.18,.025,0x20262b,0,.98,1.67,fk);label('DACHekspert','#252d34',.18,0,1.0,1.69,fk);
 [-.55,.55].forEach(x=>{box(.24,.16,.08,0xf5edbd,x,1.48,1.67,fk);box(.18,.1,.08,0xd52c20,x,.68,1.65,fk)});
 label('2 t','#a06a00',.3,0,3.18,.55,fk);
 const fl=box(1.05,.18,.7,0x9b7b4a,0,.38,-2.05,fk);fl.visible=false;
 // Ładunek na widłach: paleta i pełnowymiarowa, długa wiązka materiału dekarskiego.
 const cargo=new THREE.Group();fk.add(cargo);
 box(1.12,.12,2.5,0x9b774c,0,-.02,-2.34,cargo);
 [-.42,0,.42].forEach(x=>box(.12,.12,2.5,0x765638,x,-.1,-2.34,cargo));
 // Łaty/kontrłaty ułożone POZIOMO poprzecznie do wózka (oś X), a nie w stronę kabiny.
 // Pełnowymiarowe sztuki długości 5.8 m wystają wyraźnie na boki podczas przewozu.
 const timberColors=[0x8b6845,0x9d7951,0x75563b,0xc89b5e,0xd9b87a];
 for(let j=0;j<5;j++){
  const beam=box(5.8,.12,.11,timberColors[j],0,.16,-2.34+(j-2)*.19,cargo);
  beam.rotation.y=(j-2)*.003;
 }
 box(1.02,.045,.12,0xd4d8da,0,.31,-2.34,cargo);
 cargo.visible=false;
 const drivers=[0,1,2,3,4,5,6].map(i=>makeDriver(fk,i));
 // procedurane elementy wózka – ukrywane dopiero po udanym załadowaniu modelu GLB (zostają jako fallback)
 const procVis=[...fk.children].filter(ch=>ch!==cargo&&!drivers.includes(ch));
 fk.position.set(x,0,z);fk.rotation.y=h;scene.add(fk);
 const out={on:0,x,z,h,v:0,fk,fl,mast,cargo,lift:0,load:{laty:0,kontrlaty:0},drivers,doors,procVis,glbOk:0};
 if(glbName&&window.ghLoadGLB){const g=new THREE.Group();g.visible=false;fk.add(g);out.glb=g;
  window.ghLoadGLB('sztaplarka',glbName).then(function(e){
   if(!e||!e.scene)return;const sc=e.scene.clone();
   const bb=new THREE.Box3().setFromObject(sc),sz=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z,1e-4),k=3.6/sz;
   sc.scale.setScalar(k);
   sc.position.set(-(bb.min.x+bb.max.x)/2*k,-bb.min.y*k+.13,-(bb.min.z+bb.max.z)/2*k);
   sc.rotation.y=Math.PI;
   g.add(sc);g.visible=true;out.glbOk=1;fkShine(sc);procVis.forEach(ch=>ch.visible=false);
  });}
 fkShine(fk);return out;
}
function fkShine(root){const R=window.DE_REFLEX;if(!R)return;const done=new Map();root.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||!o.material.color)return;const old=o.material;if(old.map&&!old.isMeshStandardMaterial&&!old.isMeshLambertMaterial)return;if(/ti?y?re|rubber|opon/i.test(old.name+' '+o.name))return;const c=old.color;if(!old.map&&c.r+c.g+c.b<.25)return;let m=done.get(old);if(!m){m=old.isMeshStandardMaterial?old.clone():new THREE.MeshStandardMaterial({color:c.clone(),map:old.map||null,transparent:old.transparent,opacity:old.opacity});R.apply(m,R.kindOf(old.name)||'paint');done.set(old,m)}o.material=m})}
const FKS=[mkFK(18.3,1.15,0,'forklift.glb'),mkFK(20.7,1.15,0,'low_poly_forklift.glb')];
/* Miejsce parkingowe obu wózków: tuż pod bramą, po WEWNĘTRZNEJ stronie hali.
   Stoją obok siebie, masztami skierowane w głąb magazynu. */
let FK=FKS[0],selectedDriver=0,gameStarted=false,playerChar=5;
const CHARS=[{n:'Wojtek',e:'👨🏻',sub:'38 lat • łysy',skin:0xb98058,hair:0x15110e,shirt:0x455b70,pants:0x24282e,d:0},{n:'Monika',e:'👩🏻',sub:'Pracownica hurtowni',skin:0xf0c6a0,hair:0x6b3f22,shirt:0x9c3d8f,pants:0x3a2f45,d:1},{n:'Szymon',e:'👓',sub:'21 lat • blacharz – obróbki dekarskie',skin:0xe6b58e,hair:0x3b261b,shirt:0x245ca8,pants:0x202b3d,d:2,glasses:true},{n:'Czesław',e:'👴',sub:'Dziadek • starszy pracownik',skin:0xc98d68,hair:0x8a8a88,shirt:0x5a7a3a,pants:0x2e3440,d:3},{n:'Marcin',e:'👨🏻',sub:'Pracownik hurtowni',skin:0xe8b48a,hair:0x2c1c10,shirt:0x8a5a2b,pants:0x33302c,d:4},{n:'Tomek',e:'👨🏻',sub:'Pracownik hurtowni',skin:0xd9a783,hair:0x5a3b22,shirt:0x141416,pants:0x141416,jacket:0x141416,d:5},{n:'Grzegorz',e:'👴',sub:'Dziadek • starszy pracownik',skin:0xf0c6a0,hair:0xb4b4b0,shirt:0xb34b32,pants:0x252d38,d:6},{n:'Marcel',e:'👷',sub:'Pracownik hurtowni • magazynier',skin:0xd9a783,hair:0x3b261b,shirt:0x263c59,pants:0x24282e,d:-1}];
function setPlayerChar(i){playerChar=i;try{const c=CHARS[i];if(!c||!playerAvatar)return;playerAvatar.traverse(m=>{const r=m.userData&&m.userData.role;if(r&&m.material&&m.material.color&&c[r]!==undefined)m.material.color.set(c[r])});if(window.__INV_READY&&window.applyCharacterInventory)window.applyCharacterInventory(i)}catch(e){}}
function setDriver(i){playerChar=i;const c=CHARS[i];if(c&&c.d>=0)selectedDriver=c.d;FKS.forEach(f=>f.drivers.forEach((d,j)=>d.visible=!!f.on&&j===(c?c.d:-1)));$('driverChoices').querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===i));setPlayerChar(i);}
function openDriverMenu(){ $('mainMenu').style.display='none'; $('driverMenu').style.display='block'; if(document.exitPointerLock)document.exitPointerLock(); }
const CHAR_PHOTOS=["https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_91a66564.webp","https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_a9eae8e8.webp","https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_6ab438ec.webp","https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_d916a041.webp","https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_4f288f37.webp","https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_91a66564.webp","https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_4f288f37.webp"];
const characterPortraits=['https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_c3850558.webp','https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_887b5680.webp','https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_b4199e8a.webp','https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_a35f4806.webp','https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_acce9cba.webp','https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_9e3c9c14.webp','https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_1a218543.webp'];
$('driverChoices').innerHTML=CHARS.map((c,i)=>`<button class="sel driverChoice ${i===5?'on':''}" onclick="chooseDriver(${i})"><span class="avatar"><img src="${characterPortraits[i%characterPortraits.length]}" alt=""></span><b>${c.n}</b><small>${c.sub||'Pracownik'}</small></button>`).join('');
window.beginNewGameFlow=()=>{ $('mainMenu').style.display='none';$('customMenu').style.display='none';$('driverMenu').style.display='block';if(document.exitPointerLock)document.exitPointerLock();};
window.openCustomizeMenu=()=>{ $('driverMenu').style.display='none';$('customMenu').style.display='block';$('customName').textContent='Wybrana postać: '+CHARS[playerChar].n+' — ustaw wygląd i ubranie robocze.';setPlayerChar(playerChar);};
window.backToCharacterSelect=()=>{ $('customMenu').style.display='none';$('driverMenu').style.display='block';};
window.customizeColor=(part,color)=>{const c=CHARS[playerChar];if(!c)return;c[part]=color;setPlayerChar(playerChar);};
window.finishNewGame=()=>{
 $('customMenu').style.display='none';$('driverMenu').style.display='none';$('mainMenu').style.display='none';
 gameStarted=true;document.body.classList.add('started');menuInGame(true);setPlayerChar(playerChar);
 toast('Przygotowuję świat gry...');
};
window.chooseDriver=i=>setDriver(i);window.startWithDriver=()=>{ $('driverMenu').style.display='none'; if(gameStarted){$('mainMenu').style.display='none';toast('Twoja postać: '+CHARS[playerChar].n+(CHARS[playerChar].d>=0?' (pracownik)':' (na pieszo)'));}else{$('mainMenu').style.display='block';$('menuStatus').textContent='Postać wybrana: '+CHARS[playerChar].n+'. Kliknij „Nowa gra”, aby rozpocząć.';} setPlayerChar(playerChar);};setDriver(5);$('driverBtn').onclick=openDriverMenu;
function closeMainMenu(){ if(!gameStarted){$('menuStatus').textContent='Najpierw wybierz „Nowa gra” lub „Wczytaj grę”.';return;} $('mainMenu').style.display='none'; }
function menuInGame(on){$('saveBtn').style.display=on?'':'none';$('backBtn').style.display=on?'':'none'}
function newGameMenu(){gameStarted=true;document.body.classList.add('started');menuInGame(true);$('mainMenu').style.display='none';$('driverMenu').style.display='none';toast('Gra rozpoczęta. Powodzenia!');}
function showInfoMenu(){ $('mainMenu').style.display='none'; $('help').style.display='block';helpOpen=true; }
function saveGameMenu(){try{const {npcs:_n,...Ss}=S;const data={S:Ss,P:{x:P.x,z:P.z},selectedDriver,playerChar,thirdPerson,frontView,camDist};localStorage.setItem('dachekspert_save_v1',JSON.stringify(data));$('menuStatus').textContent='Gra została zapisana w tej przeglądarce.';}catch(e){$('menuStatus').textContent='Nie udało się zapisać gry w tej przeglądarce.';}}
function loadGameMenu(){try{const raw=localStorage.getItem('dachekspert_save_v1');if(!raw){$('menuStatus').textContent='Brak zapisu. Najpierw rozpocznij grę i wybierz „Zapisz grę”.';return;}const d=JSON.parse(raw);if(d.S)Object.assign(S,d.S);if(d.P){P.x=d.P.x;P.z=d.P.z;}if(Number.isInteger(d.playerChar))setDriver(d.playerChar);else if(Number.isInteger(d.selectedDriver))selectedDriver=d.selectedDriver;if(typeof d.thirdPerson==='boolean')thirdPerson=d.thirdPerson;frontView=!!d.frontView;if(d.camDist>=.5&&d.camDist<=2.6)camDist=d.camDist;gameStarted=true;menuInGame(true);document.body.classList.add('started');$('mainMenu').style.display='none';$('driverMenu').style.display='none';toast('Wczytano zapis gry.');}catch(e){$('menuStatus').textContent='Zapis jest uszkodzony lub nie można go odczytać.';}}
$('driverBtn').onclick=openDriverMenu;
const nearFK=()=>{let b=null,bd=3.2;FKS.forEach(f=>{if(f.npc)return;const d=Math.hypot(f.x-P.x,f.z-P.z);if(d<bd){bd=d;b=f}});return b};
/* audio */
let AC;function au(){if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume();return AC}
function tone(f,d,ty,v,f2){try{const a=au(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.linearRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.15,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start();o.stop(t+d)}catch(e){}}
const ping=()=>{tone(880,.18,'sine',.2);setTimeout(()=>tone(1320,.25,'sine',.2),160)};
const bendSnd=()=>{tone(160,.5,'sawtooth',.25,50);setTimeout(()=>tone(1200,.12,'square',.1,400),250)};
const siren=()=>{for(let i=0;i<6;i++)setTimeout(()=>tone(500,.3,'sawtooth',.2,950),i*320)};
let __spkT=0;function speak(t){try{const n=performance.now();if(n-__spkT<6000||(speechSynthesis.speaking&&n-__spkT<12000))return;__spkT=n;setTimeout(()=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='pl-PL';u.pitch=.5;u.rate=1.25;u.volume=1;speechSynthesis.speak(u)}catch(e){}},0)}catch(e){}}
let tt;function toast(t){const m=$('msg');m.textContent=t;m.style.opacity=1;clearTimeout(tt);tt=setTimeout(()=>m.style.opacity=0,3800)}
/* logika */
const HEAVY=k=>k=='laty'||k=='kontrlaty';let CAP=12;const bagN=()=>Object.values(S.bag).reduce((a,b)=>a+b,0);
const TPL=[()=>[{k:'rynna',n:3},{k:'haki',n:10},{k:'papa',n:2}],()=>[{k:'Parapet|7016|2',n:4}],()=>[{k:'Wiatrownica|8017|2',n:2}],()=>[{k:'laty',n:6},{k:'kontrlaty',n:6}],()=>[{k:'tile',n:2},{k:'papa',n:1},{k:'laty',n:3},{k:'kontrlaty',n:3}],()=>[{k:'Pas nadrynnowy|9005|2',n:3},{k:'haki',n:6}],()=>[{k:'Parapet|8017|2',n:2},{k:'rynna',n:2}],()=>[{k:'Parapet|8017|2',n:3},{k:'papa',n:1},{k:'haki',n:6}]];
const KLIENCI=['Dach-Bud Kowalski','Sebmar','Dekarz Nowak','Blachpol','Dachy Wiśniewski','Remo-Dach','Dom-Bud','Zieliński','Dach-Serwis','Kaczmarek','Pod Gontem','Mazur'];
const KL_ODB=['Dachpol','Bud-Mar','Tomasz Lis','Blach-Dach','Krzysztof Wrona','Dekarstwo Sowa','Jan Kalisz','Eko-Dach','P.H. Gontex','Adam Sikora','Dachy Pomorze','Piotr Bąk'];
function klNew(){if(S.klD!==S.day){S.klD=S.day;S.klN=0}S.kl=(S.kl||[]).filter(e=>S.npcs.some(n=>n.kid===e.id));if(S.klN>=12)return null;const e={id:(S.klid=(S.klid||0)+1),name:KL_ODB[S.klN%KL_ODB.length]};S.klN++;S.kl.push(e);return e}
function klDone(n){if(n.kid){S.kl=(S.kl||[]).filter(e=>e.id!==n.kid);n.kid=0}}
function mkOrder(from){if(S.wzD!==S.day){S.wzD=S.day;S.wzN=0}if(S.wzN>=12)return false;const klient=KLIENCI[S.wzN++];S.orders.push({klient,id:++S.oid,from,t:210+(from==='Monika'&&S.kMon?(S.kMon=0,90):0),lines:TPL[ri(0,TPL.length-1)]().map(l=>({k:l.k,n:l.n,d:0}))});return true}
function deliver(){let did=0,hv=0;for(const o of S.orders)for(const l of o.lines){
 let m=Math.min(l.n-l.d,S.bag[l.k]||0);
 if(m>0){l.d+=m;S.bag[l.k]-=m;did+=m}
 if(HEAVY(l.k)){const q=Math.min(l.n-l.d,FK.load[l.k]||0);if(q>0){l.d+=q;FK.load[l.k]-=q;did+=q;hv+=q}}
 if(!HEAVY(l.k)){const q=Math.min(l.n-l.d,PJ.load[l.k]||0);if(q>0){l.d+=q;PJ.load[l.k]-=q;did+=q;pjSyncLoad()}}
}
if(!did)return toast('Bus nie potrzebuje niczego z tego, co niesiesz ani na widłach.');
S.score+=did*10;S.issuedGoods=(S.issuedGoods||0)+did;if(mar.on)mar.done=1;tone(600,.15,'triangle',.2);
if(hv>0&&FK.on)spawnFly(hv);
S.orders=S.orders.filter(o=>{if(o.lines.every(l=>l.d>=l.n)){S.score+=50;S.completedOrders=(S.completedOrders||0)+1;S.customersServed=(S.customersServed||0)+1;awardSkillPoints(2,'Ukończono zamówienie WZ');toast('WZ-'+o.id+' zrealizowane! +50 zł');ping();return false}return true});if(window.refreshInventoryWorkspaces)window.refreshInventoryWorkspaces();if(did)toast('Załadowano '+did+' szt. na Busa (+'+did*10+' zł)')}
/* załadunek widłowym na Busa: pudła lecą z wideł na platformę, potem stos przy busie */
const FLY=[];let busPileG=null;
function spawnFly(n){
 const fx=FK.x-Math.sin(FK.h)*1.9,fz=FK.z-Math.cos(FK.h)*1.9,fy=.9+FK.lift*.8;
 const ry=bus.rotation.y,bx=bus.position.x-Math.sin(ry)*2.1,bz=bus.position.z-Math.cos(ry)*2.1;
 for(let i=0;i<Math.min(n,10);i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.55,.4,.7),M([0x8a6a48,0x6a5a3a,0x9c7a50,0x7a5c3e][i%4]));m.position.set(fx,fy,fz);scene.add(m);
  FLY.push({m,sx:fx,sy:fy,sz:fz,ex:bx+((i%3)-1)*.55,ey:.25+Math.floor(i/3)*.42,ez:bz+((Math.floor(i/4)%2)-.5)*.5,t:-i*.18,dur:1.3})}
}
function syncBusPile(){const n=Math.min(12,S.busPile||0);if(!busPileG){busPileG=new THREE.Group();scene.add(busPileG)}
 while(busPileG.children.length<n){const i=busPileG.children.length,m=new THREE.Mesh(new THREE.BoxGeometry(.55,.4,.7),M([0x8a6a48,0x6a5a3a,0x9c7a50,0x7a5c3e][i%4]));m.position.set((i%3-1)*.6,.22+Math.floor(i/3)*.42,(Math.floor(i/6)-.5)*.5);busPileG.add(m)}
 while(busPileG.children.length>n)busPileG.remove(busPileG.children[busPileG.children.length-1]);
 const ry=bus.rotation.y;busPileG.position.set(bus.position.x-Math.sin(ry)*2.95,.02,bus.position.z-Math.cos(ry)*2.95);busPileG.rotation.y=ry;busPileG.visible=false}/* towar wrzucony do busa znika w środku – nie leży stosem za autem */
/* drzwi rewowe busa klienta – otwierają się podczas załadunku paczek do środka */
const busDoorG=new THREE.Group();scene.add(busDoorG);(window.__DYN=window.__DYN||[]).push(busDoorG);/* ruchome – nie scalać w mergeStatic */
const busDoorL=new THREE.Group(),busDoorR=new THREE.Group();
busDoorL.position.set(-.98,0,-2.6);busDoorR.position.set(.98,0,-2.6);
box(.94,1.7,.07,0x2b3542,.47,.95,0,busDoorL);box(.94,1.7,.07,0x2b3542,-.47,.95,0,busDoorR);
busDoorG.add(busDoorL,busDoorR);let busDoorOpen=0,busLoadT=0;
function busLoad(fx0,fz0){busLoadT=3.4;const ry=bus.rotation.y,fx=Math.sin(ry),fz=Math.cos(ry);
 const ex=bus.position.x-fx*2.1,ez=bus.position.z-fz*2.1;
 for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.35,.6),M([0x8a6a48,0x6a5a3a,0x9c7a50,0x7a5c3e][i%4]));m.position.set(fx0+((i%2)-.5)*.7,1.0,fz0);scene.add(m);
  FLY.push({m,sx:m.position.x,sy:m.position.y,sz:m.position.z,ex:ex+((i%3)-1)*.42,ey:.75,ez:ez+((Math.floor(i/3)-.5))*.45,t:-i*.18,dur:1.15})}}
(window.__ANIM=window.__ANIM||[]).push(dt=>{busLoadT=Math.max(0,busLoadT-dt);busDoorOpen+=((busLoadT>0?1:0)-busDoorOpen)*Math.min(1,dt*4);
 busDoorL.rotation.y=0;busDoorR.rotation.y=0;/* drzwi busa zostają zamknięte (nie wchodzą w inne pojazdy) */
 const ry=bus.rotation.y;busDoorG.position.set(bus.position.x,0,bus.position.z);busDoorG.rotation.y=ry;busDoorG.visible=false});/* granatowe płaty „drzwi” z tyłu busa usunięte */
window.__ANIM.push(function(dt){for(let i=FLY.length-1;i>=0;i--){const f=FLY[i];f.t+=dt;const k=Math.min(1,Math.max(0,f.t)/f.dur);f.m.position.set(f.sx+(f.ex-f.sx)*k,f.sy+(f.ey-f.sy)*k+Math.sin(k*Math.PI)*1.1,f.sz+(f.ex-f.sz)*k);f.m.rotation.y+=dt*3;if(k>=1){scene.remove(f.m);f.m.geometry.dispose();f.m.material.dispose();FLY.splice(i,1);S.busPile=(S.busPile||0)+1}}syncBusPile()});
function near(){let b=null,bd=1e9;for(const z of Z){if(z.kind=='heater'&&(FK.on||PJ.on))continue;/* promiennik tylko pieszo */if(z.kind=='tir'&&tr.ph!='park')continue;if(z.kind=='bus'&&B.ph!='park')continue;if(inHall(P.x,P.z)!=inHall(z.x,z.z))continue;const d=Math.hypot(z.x-P.x,z.z-P.z);if(d<z.r+(FK.on||PJ.on?1.2:0)&&d<bd){bd=d;b=z}}return b}
function hideItem(z){if(z.items&&z.items.length){const i=Math.min(z.n|0,z.items.length-1);z.items[i].visible=false;z.n=(z.n|0)+1}}
function showItem(z){if(z.items&&z.n>0){z.n--;z.items[z.n].visible=true}}
function act(){if(S.over||bendOpen)return;au();if(window.__brama&&window.__brama(P))return;if(window.__piec&&window.__piec(P))return;if(window.__gebelsDoor&&window.__gebelsDoor(P))return;if(window.__deDoor&&window.__deDoor(P))return;if(window.__door2&&window.__door2(P))return;if(window.__blach1Door&&window.__blach1Door(P))return;if(window.__officeDoor&&window.__officeDoor(P))return;if(S.cyl&&!FK.on&&!PJ.on){const nf=nearFK();if(nf){installCyl(nf);return}}if(!PJ.on&&Math.hypot(P.x-PJ.x,P.z-PJ.z)<2.6){pjToggle();return}if(!FK.on&&!PJ.on&&nearFK()){fork();return}const z=near(),gp=nearPile();if(pileWins(z,gp))return takePile(gp);if(!z)return toast('Podejdź do regału, zaginarki, Busa, TIR-a lub towaru leżącego na ziemi.');
if(z.kind=='shelf'){
 if(HEAVY(z.k)&&!FK.on)return toast('Łaty i kontrłaty są za długie i ciężkie – weź wózek widłowy (F).');
 if(S.stock[z.k]<1)return toast('Brak towaru na stanie: '+nm(z.k));
 if(HEAVY(z.k)){if(Object.values(FK.load).reduce((a,b)=>a+b,0)>=fkCap())return toast('Wózek jest pełny (max '+fkCap()+' szt.)');FK.load[z.k]=(FK.load[z.k]||0)+1}
 else if(PJ.on){if(pjN()>=pjCap())return toast('Paleciak jest pełny (max '+pjCap()+')');PJ.load[z.k]=(PJ.load[z.k]||0)+1}
 else{if(bagN()>=CAP)return toast('Masz pełne ręce (max '+CAP+')');S.bag[z.k]=(S.bag[z.k]||0)+1}
 S.stock[z.k]--;hideItem(z);tone(300,.08,'triangle',.15)
}
else if(z.kind=='gas'){gasCage()}else if(z.kind=='guil'){window.guilCut&&window.guilCut()}else if(z.kind=='heater'){window.heaterToggle()
}else if(z.kind=='radio'){radioToggle()}else if(z.kind=='bend'){openBend()}
else if(z.kind=='bin'){let n=0;for(const k in S.bin){const m=Math.min(S.bin[k],CAP-bagN());if(m>0){S.bin[k]-=m;S.bag[k]=(S.bag[k]||0)+m;n+=m}}toast(n?'Zabrano '+n+' szt. obróbek':'Brak gotowych obróbek (albo pełne ręce)')}
else if(z.kind=='pj'){pjToggle()}
else if(z.kind=='bus')deliver();
else if(z.kind=='tir'&&tr.mode=='load'){loadVeh()}
else if(z.kind=='tir'){
 const k=Object.keys(tr.items).find(k=>tr.items[k]>0&&(FK.on||!HEAVY(k)));
 if(!k){if(left())toast('Zostały tylko łaty/kontrłaty – zdejmij je wózkiem widłowym (F).');return}
 if(HEAVY(k)){if(!FK.on)return toast('Łaty i kontrłaty zdejmuj wózkiem widłowym.');if(Object.values(FK.load).reduce((a,b)=>a+b,0)>=fkCap())return toast('Wózek jest pełny (max '+fkCap()+' szt.)');FK.load[k]=(FK.load[k]||0)+1}
 else if(PJ.on){if(pjN()>=pjCap())return toast('Paleciak jest pełny (max '+pjCap()+')');PJ.load[k]=(PJ.load[k]||0)+1}
 else{if(bagN()>=CAP)return toast('Pełne ręce – odłóż towar na regał (Q)');S.bag[k]=(S.bag[k]||0)+1}
 tr.items[k]--;if(mar.on)mar.done=1;tone(250,.1,'triangle',.15)
}}
function loadVeh(){let did=0;for(const k in tr.items){const m=Math.min(tr.items[k],S.bag[k]||0);if(m>0){tr.items[k]-=m;S.bag[k]-=m;did+=m}
 if(HEAVY(k)){const q=Math.min(tr.items[k],FK.load[k]||0);if(q>0){tr.items[k]-=q;FK.load[k]-=q;did+=q}}
 if(!HEAVY(k)){const q=Math.min(tr.items[k],PJ.load[k]||0);if(q>0){tr.items[k]-=q;PJ.load[k]-=q;did+=q;pjSyncLoad()}}}
 if(!did)return toast('HDS nie potrzebuje tego, co niesiesz ani co masz na widłach.');
 S.score+=did*10;if(mar.on)mar.done=1;tone(600,.15,'triangle',.2);toast('Załadowano na HDS '+did+' szt. (+'+did*10+' zł)')}
function drop(){if(S.over||bendOpen)return;au();const z=near();if(PJ.on&&z&&z.kind=='shelf'&&PJ.load[z.k]>0){PJ.load[z.k]--;S.stock[z.k]++;showItem(z);S.score+=2;pjSyncLoad();tone(220,.1,'triangle',.15);return toast('Odłożono z paleciaka: '+nm(z.k))}if(!z||z.kind!='shelf')return dropGround();
if(HEAVY(z.k)&&FK.on&&(FK.load[z.k]||0)>0){FK.load[z.k]--;S.stock[z.k]++;showItem(z);S.score+=2;tone(220,.1,'triangle',.15);return toast('Odłożono '+nm(z.k)+' z wideł na regał.')}
if(!(S.bag[z.k]>0))return dropGround();S.bag[z.k]--;S.stock[z.k]++;showItem(z);S.score+=2;tone(220,.1,'triangle',.15)}

/* ===== TOWAR NA ZIEMI ===== */
const GP=[];
function pileBuild(p){
 const g=p.g;while(g.children.length){const c=g.children[0];g.remove(c);if(c.geometry)c.geometry.dispose();if(c.material)c.material.dispose()}
 const k=p.k,n=p.n,b=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,g);
 const sheets=(w,d,col)=>{const m=Math.min(n,16);[-.4,.4].forEach(s=>b(w*.9,.08,.12,0x6e5238,0,.04,s*d));for(let i=0;i<m;i++)b(w,.05,d,col,0,.1+i*.06,0)};
 if(k=='laty'||k=='kontrlaty'){const c=k=='laty'?0xc89b5e:0xd9b87a,m=Math.min(n,32);[-1.2,0,1.2].forEach(x=>b(.14,.1,1.7,0x6e5238,x,.05,0));for(let i=0;i<m;i++){const l=Math.floor(i/4),cc=i%4;b(3,.12,.4,l%2?c-0x0a0a0a:c,0,.16+l*.13,-.6+cc*.4)}}
 else if(k=='tile'){const m=Math.min(n,8);for(let i=0;i<m;i++){const x=i%2?.6:-.6,z=Math.floor(i/2)%2?.6:-.6,y=Math.floor(i/4)*1.0;b(1.1,.1,1.0,0x9b7a4b,x,y+.05,z);for(let j=0;j<3;j++)b(.95,.2,.9,j%2?0x3c3f44:0xb5532f,x,y+.2+j*.2,z);const f=b(1.0,.7,.95,0xdfe6ea,x,y+.45,z);f.material.transparent=true;f.material.opacity=.22}}
 else if(k=='papa'){const m=Math.min(n,18);b(2.2,.08,2.2,0x8a6a48,0,.04,0);for(let i=0;i<m;i++){const x=(i%3-1)*.5,z=(Math.floor(i/3)%3-1)*.5,y=Math.floor(i/9)*.98;cyl(.23,.95,0x222222,x,y+.58,z,g);cyl(.22,.02,0x555a5e,x,y+1.07,z,g)}}
 else if(k=='rynna'){const m=Math.min(n,12);for(let i=0;i<m;i++)cyl(.18,3,0xaab2b8,0,.22+Math.floor(i/4)*.3,-.55+(i%4)*.37,g,0,Math.PI/2)}
 else if(k=='haki'){const h=.15+Math.min(n,30)*.02;b(1.3,h,.9,0x6a5a3a,0,h/2+.04,0);for(let i=0;i<Math.min(n,14);i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.1,.35,6),M(0x999b9d));m.position.set(-.55+(i%7)*.18,h+.2,(Math.floor(i/7)-.5)*.35);g.add(m)}}
 else if(k=='budmat')sheets(3,1.0,0x6a8f86);
 else if(k=='trapez')sheets(3,1.2,0x5e4034);
 else if(k=='blachodach')sheets(3,1.2,0x8e3328);
 else if(k[0]=='f')sheets(3,1.3,{f7016:0x4a525a,f8017:0x6b4a3f,f9005:0x1a1a1a}[k]||0x777777);
 else sheets(1.6,.5,0xaab2b8);
}
function pileAdd(k,n,x,z,ry){
 let p=GP.find(q=>q.k===k&&Math.hypot(q.x-x,q.z-z)<2.0);
 if(p){p.n+=n;pileBuild(p);return p}
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);p={k,n,x,z,g};GP.push(p);pileBuild(p);return p}
function pileRemove(p){const i=GP.indexOf(p);if(i>=0)GP.splice(i,1);scene.remove(p.g);disposeObj(p.g)}
const fkN=()=>Object.values(FK.load).reduce((a,b)=>a+b,0);
function nearPile(){
 const tx=FK.x-Math.sin(FK.h)*3,tz=FK.z-Math.cos(FK.h)*3;let b=null,bd=1e9;
 for(const p of GP){const d=Math.min(Math.hypot(p.x-P.x,p.z-P.z),FK.on?Math.hypot(p.x-tx,p.z-tz):1e9);if(d<(FK.on?2.8:2.4)&&d<bd){bd=d;b=p}}
 if(b)b.d=bd;return b}
function pileWins(z,gp){
 if(!gp)return false;if(!z||z.kind=='shelf')return !z||gp.d<Math.hypot(z.x-P.x,z.z-P.z);
 if(z.kind=='tir'){const can=tr.mode=='load'?(bagN()>0||fkN()>0||pjN()>0):Object.keys(tr.items).some(k=>tr.items[k]>0&&(FK.on||PJ.on||!HEAVY(k)));return !can}
 if(z.kind=='bus')return !(bagN()>0||fkN()>0||pjN()>0);
 return false}
function takePile(p){
 const k=p.k;let m;
 if(HEAVY(k)){if(!FK.on)return toast('Łaty i kontrłaty podnosisz tylko wózkiem widłowym (F).');
  const room=fkCap()-fkN();m=Math.min(p.n,room,10);if(m<=0)return toast('Wózek jest pełny (max '+fkCap()+' szt.)');FK.load[k]=(FK.load[k]||0)+m}
 else if(PJ.on&&!HEAVY(k)){const room=pjCap()-pjN();m=Math.min(p.n,room,6);if(m<=0)return toast('Paleciak jest pełny (max '+pjCap()+')');PJ.load[k]=(PJ.load[k]||0)+m;pjSyncLoad()}
 else{const room=CAP-bagN();m=Math.min(p.n,room,4);if(m<=0)return toast('Masz pełne ręce (max '+CAP+')');S.bag[k]=(S.bag[k]||0)+m}
 p.n-=m;if(p.n<=0)pileRemove(p);else pileBuild(p);tone(300,.08,'triangle',.15);toast('Podniesiono z ziemi: '+nm(k)+' ('+m+' szt.)')}
function dropGround(){
 let k=null,fromFk=false,fromPj=false;
 if(PJ.on){k=Object.keys(PJ.load).find(q=>PJ.load[q]>0);if(k)fromPj=true}
 if(!k&&FK.on){k=Object.keys(FK.load).find(q=>FK.load[q]>0);if(k)fromFk=true}
 if(!k)k=Object.keys(S.bag).find(q=>S.bag[q]>0);
 if(!k)return toast('Nic nie niesiesz. Towar odkładasz przy właściwym regale albo na ziemię (Q).');
 const have=fromPj?PJ.load[k]:fromFk?FK.load[k]:S.bag[k],m=Math.min(have,fromPj?6:fromFk?10:4);
 const hd=PJ.on?PJ.h:FK.on?FK.h:yaw,dir=[-Math.sin(hd),-Math.cos(hd)],d0=PJ.on?2.4:FK.on?3.6:1.8;
 let bx=null,bz=null;
 for(let d=d0;d>=0;d-=.4){const tx=P.x+dir[0]*d,tz=P.z+dir[1]*d;if(ok(tx,tz)){bx=tx;bz=tz;break}}
 if(bx===null)return toast('Tu nie ma miejsca na odłożenie towaru.');
 let x=null,z=null;
 for(const s of [0,2.4,-2.4,4.8,-4.8]){const tx=bx-dir[1]*s,tz=bz+dir[0]*s;if(ok(tx,tz)&&!GP.some(q=>q.k!==k&&Math.hypot(q.x-tx,q.z-tz)<2.4)){x=tx;z=tz;break}}
 if(x===null)return toast('Tu jest już zajęte – odłóż towar w innym miejscu.');
 if(fromPj){PJ.load[k]-=m;pjSyncLoad()}else if(fromFk)FK.load[k]-=m;else S.bag[k]-=m;
 pileAdd(k,m,x,z,hd+Math.PI/2);tone(220,.1,'triangle',.15);toast('Odłożono na ziemię: '+nm(k)+' ('+m+' szt.) – podniesiesz przez E')}
/* zaginarka */
let bendOpen=0,helpOpen=0,bs={r:'7016',p:'Parapet',l:2};
const RAL=[['7016','Grafit'],['8017','Brąz'],['9005','Czarny']],PR=['Parapet','Wiatrownica','Pas nadrynnowy'];
function openBend(){bendOpen=1;if(document.exitPointerLock)document.exitPointerLock();bendUI();$('bend').style.display='block'}
function closeBend(){bendOpen=0;$('bend').style.display='none'}
function bendUI(){$('bend').innerHTML='<h3 style="margin:0 0 6px">Zaginarka dekarska</h3><div>1. Kolor blachy płaskiej:</div>'+RAL.map(([r,n])=>`<button class="sel ${bs.r==r?'on':''}" onclick="bs.r='${r}';bendUI()">RAL ${r} ${n} (stan: ${S.stock['f'+r]})</button>`).join('')+
'<div>2. Profil:</div>'+PR.map(p=>`<button class="sel ${bs.p==p?'on':''}" onclick="bs.p='${p}';bendUI()">${p}</button>`).join('')+
`<div>3. Długość: <b>${bs.l} m</b></div><input type="range" min="1" max="3" step="0.5" value="${bs.l}" style="width:100%" oninput="bs.l=+this.value;this.previousElementSibling.innerHTML='3. Długość: <b>'+bs.l+' m</b>'">`+
`<div style="margin-top:6px"><button class="sel go" onclick="doBend()">Zagnij: ${bs.p} RAL ${bs.r}, ${bs.l}m</button><button class="sel" onclick="closeBend()">Zamknij (Esc)</button></div>`}
function doBend(){const k='f'+bs.r;if(S.stock[k]<1)return toast('Brak blachy RAL '+bs.r+' w magazynie!');S.stock[k]--;const key=bs.p+'|'+bs.r+'|'+bs.l;S.bin[key]=(S.bin[key]||0)+1;S.score+=5;S.bp=1;bendSnd();if(mar.on)mar.done=1;toast('Zagięto: '+nm(key)+'. Odbierz z „Gotowe obróbki”.');bendUI()}
$('help').innerHTML=`<h3 style="margin:0 0 6px">Sterowanie i zasady</h3><b>PC:</b> WASD / strzałki – ruch, <b>V</b> – przełączaj widoki: z oczu / zza pleców / zza pleców daleko / z góry / z boku, także na wózku widłowym (lub guzik widoku), <b>+ / −</b> lub kółko myszy – bliżej / dalej w widokach zza postaci, Shift – bieg, mysz – rozglądanie (kliknij w scenę), <b>E</b> – Podnieś/Użyj, <b>Q</b> – Odłóż na regał (albo na ziemię, gdy nie stoisz przy właściwym regale), <b>J</b> – paleciak (ręczny wózek paletowy: przewóz do 12 szt. drobnych towarów), <b>R</b> – usiądź / wstań (przy krześle w blacharni, pojawia się przycisk), <b>Spacja</b> – skok, <b>G / klik lewym przyciskiem myszy</b> – uderzenie pięścią, <b>M</b> – duża mapa (minimapa jest w lewym górnym rogu), <b>Czas:</b> dzień trwa 10 min (07:00–16:00 (firma pracuje tylko do 16), zegar obok minimapy); dziennie przyjeżdżają maks. 4 dostawy (TIR Budmat, TIR Lemar lub HDS – losowo, co 2–3 h gry, od ok. 8:00, nigdy dwie naraz). Towar z dostaw możesz odkładać na regały albo po prostu na ziemię (Q), a potem podnosić z ziemi (E). <b>Gaz:</b> wózki zużywają gaz podczas jazdy; gdy się skończy, zsiądź z wózka, weź pełną butlę ze stojaka obok biura (E, za darmo) i wymień ją w wózku (E przy wózku). <b>Blacharnia 1:</b> E przy gilotynie – utnij blachę, E przy promienniku gazowym – włącz / wyłącz ogrzewanie. <b>Wieża (blacharnia 1, przy drzwiach):</b> E – włącz muzykę, kolejne E – następny utwór, po ostatnim wyłączenie; <b>P</b> – sklepik: prezenty dla załogi, ulepszenia wózka, flagi i gadżety (za Twoją dniówkę), H – pomoc, Esc – zamknij okno.<br><b>Bez przechwycenia myszy:</b> przeciągaj myszą po scenie, aby się rozglądać; chodzić można też kółkiem w lewym dolnym rogu.<br><b>Telefon:</b> lewy joystick – ruch, przeciągnij po prawej stronie ekranu – rozglądanie, przyciski „Podnieś/Użyj”, „Odłóż”, „Skok”, „Pięść” oraz „Widok postaci” do zmiany widoku.<br><br><b>Operator:</b> przyciskiem „Operator” możesz zmienić postać na dowolnego pracownika ekipy; wybrana postać siedzi na wózku i jest widoczna podczas jazdy; kamera przełącza się wtedy na widok zza wózka.<br><br><b>Wózek widłowy:</b> podejdź i naciśnij <b>F</b> (przycisk „Wózek”) – W/S jazda, A/D skręt, udźwig 2 t (40 szt.) zamiast 12; ładunek (łaty i kontrłaty) jest widoczny na widłach także po zejściu z wózka; [Q] odłóż go przy regale lub załaduj na Busa; podnoszenie i opuszczanie ładunku jest animowane; do dyspozycji są dwa wózki; F ponownie – zsiadasz. <b>Łaty i kontrłaty</b> można brać (z regału i z TIR-a) tylko z wózka.<br><br><b>Zadania:</b> bierz towar z regałów (E), zanieś na <b>Busa Klienta</b> na placu (E przy busie). Obróbki blacharskie zaginasz przy zaginarce (E), odbierasz z „Gotowe obróbki” i niesiesz na busa. Szymon, Grzegorz lub Czesław sami wydają też gotowe obróbki na busa wózkiem widłowym – wtedy ten wózek jest zajęty, dopóki nie wróci na swoje miejsce. Co ok. 2 min przyjeżdża <b>TIR</b> albo <b>HDS</b> (żółta ciężarówka z dźwigiem) – zdejmuj palety (E) i odkładaj na regały (Q). HDS czasem przyjeżdża po załadunek: podaj mu towar z listy (E przy HDS). Gdy wejdzie <b>Szef Marcin</b>, w 20 s załaduj towar na busa, zdejmij paletę z TIR-a albo zegnij blachę – inaczej tracisz reputację. WZ mają limit czasu. Reputacja 0 = zwolnienie.<br><div style="margin-top:8px"><button onclick="openDriverMenu();toggleHelp()">Zmień operatora</button><button onclick="toggleHelp();$('mainMenu').style.display='block'">Wróć do menu głównego</button></div>`;
function toggleHelp(){helpOpen=!helpOpen;$('help').style.display=helpOpen?'block':'none';if(!helpOpen)setTimeout(()=>{window.focus();R.domElement.focus()},0);if(helpOpen&&document.exitPointerLock)document.exitPointerLock()}
$('helpb').onclick=()=>{if(document.exitPointerLock)document.exitPointerLock();$('mainMenu').style.display='block';};
/* sterowanie */
let SITD=0,JY=0,JV=0,thirdPerson=false,frontView=false,camDist=1;const P={x:-5.2,z:15},keys={};window.keys=keys;let yaw=0,pitch=0,jv={x:0,y:0};
// Model gracza oparty na dokładnie tej samej funkcji person() co Szymon i Wojtek.
// Zachowujemy proporcje, detale oraz pozycję stóp; zmieniamy tylko bluzkę na niebieską.
const avatarArms=[],avatarLegs=[];
const playerAvatar=person(0xf07a1a,'',0x5a3b22,'#1a3a6a',1,{
 v2:1,skin:0xd9a783,pants:0x141416,femHair:true,beard:true,beardColor:0x4a2e1a,shoes:0x5b3d24,glasses:false,reflect:true,logo:true,hat:true,hatColor:0xb3261e,jacket:true,jacketColor:0x141416,jacketTrim:0x2a2c30,thick:true,magVest:true,vestColor:0xf07a1a,vestDark:0x2a3038,gloveColor:0x7a5230,tools:true,radio:true
});
label('Tomek','#1a3a6a',.4,0,2.8,0,playerAvatar);
playerAvatar.traverse(m=>{if(m.userData&&m.userData.role==='skin'&&m.material&&m.material.color)m.material.color.set(0xd9a783)});
if(playerAvatar.userData.walkRig){
 avatarArms.push(playerAvatar.userData.walkRig.al,playerAvatar.userData.walkRig.ar);
 avatarLegs.push(playerAvatar.userData.walkRig.ll,playerAvatar.userData.walkRig.lr);
}
playerAvatar.position.set(P.x,0,P.z);
playerAvatar.visible=false;
setPlayerChar(playerChar);

/* DACHEKSPERT: pełna przebudowa modelu gracza po personalizacji */
(function(){
  let chosenGender='male';
  const rnd=(a)=>a[Math.floor(Math.random()*a.length)];
  const palettes={
    hair:[0x17120e,0x3b261b,0x5b3925,0x8a6a4d,0xaaa29a,0xd1b47b],
    shirt:[0x17191d,0x263c59,0xa51d22,0x777d38,0xd0a52e,0x245ca8,0x3d5547],
    pants:[0x17191d,0x303943,0x4b3329,0x263c59,0x344c3a,0x55585e],
    skin:[0xf0c6a0,0xd9a783,0xb97855,0x986344,0x754a35]
  };
  function updateGenderButtons(){
    const m=document.getElementById('genderMale'),f=document.getElementById('genderFemale');
    if(m){m.style.background=chosenGender==='male'?'#145cae':'#242d38';m.style.borderColor=chosenGender==='male'?'#68b7ff':'#7d8792';}
    if(f){f.style.background=chosenGender==='female'?'#a21d65':'#242d38';f.style.borderColor=chosenGender==='female'?'#ff8bc5':'#7d8792';}
  }
  window.setRandomGender=function(g){
    chosenGender=g==='female'?'female':'male';
    updateGenderButtons();
  };
  function rebuildAppearance(){
    const c=CHARS[playerChar]; if(!c||!playerAvatar||typeof person!=='function')return;
    const gender=c.gender||(c.n==='Monika'?'female':'male');
    const hairColor=c.hair||0x21180f;
    const opts={
      v2:1, skin:c.skin||0xd9a783, pants:c.pants||0x252a32,
      shoes:0x171b20, femHair:gender==='female',
      beard:gender==='male'&&!!c.beard,
      beardColor:c.beardColor||hairColor,
      mustache:gender==='male'&&!!c.mustache,
      glasses:gender==='male'&&!!c.glasses,
      reflect:false, logo:true, hat:!!c.hat, hatColor:0x20252d,
      jacket:true, jacketColor:c.shirt||0x202a38,
      thick:false, magVest:false, tools:false, radio:false
    };
    const replacement=person(c.shirt||0x202a38,'',c.bald?0:hairColor,'#1a3a6a',1,opts);
    const rootScale=playerAvatar.scale.clone();
    const oldChildren=[...playerAvatar.children];
    oldChildren.forEach(ch=>playerAvatar.remove(ch));
    oldChildren.forEach(ch=>{
      if(ch.traverse)ch.traverse(o=>{
        if(o.geometry&&o.geometry.dispose)o.geometry.dispose();
        if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(mat=>{if(mat&&mat.dispose)mat.dispose()})}
      });
    });
    const newChildren=[...replacement.children];
    newChildren.forEach(ch=>playerAvatar.add(ch));
    scene.remove(replacement);
    playerAvatar.scale.set(replacement.scale.x,rootScale.y,replacement.scale.z);
    playerAvatar.userData.walkRig=replacement.userData.walkRig;
    playerAvatar.userData.ph=replacement.userData.ph||Math.random()*6;
    if(typeof avatarArms!=='undefined'&&playerAvatar.userData.walkRig){
      avatarArms.length=0;avatarLegs.length=0;
      avatarArms.push(playerAvatar.userData.walkRig.al,playerAvatar.userData.walkRig.ar);
      avatarLegs.push(playerAvatar.userData.walkRig.ll,playerAvatar.userData.walkRig.lr);
    }
    playerAvatar.traverse(m=>{
      if(m.userData&&m.userData.role==='femhair')m.visible=gender==='female';
    });
    label(c.n||'Pracownik','#1a3a6a',.4,0,2.8,0,playerAvatar);
    playerAvatar.position.set(P.x,playerAvatar.position.y,P.z);
    playerAvatar.rotation.y=yaw+Math.PI;
    playerAvatar.visible=thirdPerson&&!FK.on;
    if(window.__INV_READY&&window.applyCharacterInventory)window.applyCharacterInventory(playerChar);
  }
  window.setPlayerChar=function(i){
    playerChar=i;
    const c=CHARS[i];if(!c)return;
    c.gender=c.gender||(c.n==='Monika'?'female':'male');
    rebuildAppearance();
    if(window.__INV_READY&&window.applyCharacterInventory)window.applyCharacterInventory(i);
  };
  window.customizeColor=function(part,color){
    const c=CHARS[playerChar];if(!c)return;
    c[part]=color;
    if(part==='shirt')c.jacket=color;
    rebuildAppearance();
  };
  window.generateRandomCharacter=function(){
    const c=CHARS[playerChar];if(!c)return;
    c.gender=chosenGender;
    c.skin=rnd(palettes.skin);
    c.hair=rnd(palettes.hair);
    c.bald=chosenGender==='male'&&Math.random()<.22;
    c.shirt=rnd(palettes.shirt);
    c.jacket=c.shirt;
    c.pants=rnd(palettes.pants);
    c.beard=chosenGender==='male'&&Math.random()<.48;
    c.mustache=chosenGender==='male'&&!c.beard&&Math.random()<.3;
    c.glasses=chosenGender==='male'&&Math.random()<.24;
    c.hat=false;
    if(chosenGender==='female'){c.beard=false;c.mustache=false;c.glasses=Math.random()<.2;c.bald=false;}
    rebuildAppearance();
    const genderName=chosenGender==='female'?'kobieta':'mężczyzna';
    const el=document.getElementById('customName');
    if(el)el.textContent='Wylosowano nowy wygląd: '+genderName+'. Zmiany są już widoczne na modelu postaci.';
    updateGenderButtons();
  };
  const oldOpen=window.openCustomizeMenu;
  window.openCustomizeMenu=function(){
    if(oldOpen)oldOpen();
    const c=CHARS[playerChar];chosenGender=(c&&(c.gender||(c.n==='Monika'?'female':'male'))) || 'male';
    updateGenderButtons();
    rebuildAppearance();
  };
  const oldFinish=window.finishNewGame;
  window.finishNewGame=function(){
    /* Najpierw odśwież wygląd; błąd personalizacji nie może przerwać startu. */
    try{rebuildAppearance();}catch(err){console.warn('[DachEkspert] Błąd wyglądu postaci – start będzie kontynuowany:',err);}
    let started=false;
    try{
      if(typeof oldFinish==='function'){oldFinish();started=!!gameStarted;}
    }catch(err){
      console.error('[DachEkspert] Standardowy start gry zgłosił błąd:',err);
    }
    /* Uzupełnij stan startu także wtedy, gdy poprzedni handler wykonał się tylko częściowo. */
    if(!started||!gameStarted){
      const byId=id=>document.getElementById(id);
      ['customMenu','driverMenu','mainMenu','setMenu'].forEach(id=>{const el=byId(id);if(el)el.style.display='none';});
      gameStarted=true;
      document.body.classList.add('started');
      try{menuInGame(true);}catch(err){console.warn('[DachEkspert] Nie udało się odświeżyć przycisków HUD:',err);}
      try{setPlayerChar(playerChar);}catch(err){console.warn('[DachEkspert] Nie udało się odświeżyć modelu postaci:',err);}
      try{toast('Gra rozpoczęta. Powodzenia!');}catch(err){}
    }
    /* Ukryj wszystkie warstwy menu niezależnie od wyniku odświeżania HUD. */
    ['customMenu','driverMenu','mainMenu'].forEach(id=>{const el=document.getElementById(id);if(el)el.style.display='none';});
    document.body.classList.add('started');
    gameStarted=true;
  };
  // Build selected character immediately, so the first game session also uses the chosen look.
  if(typeof playerChar!=='undefined')window.setPlayerChar(playerChar);
})();

/* ===== SIADANIE NA KRZESŁACH W BLACHARNI + ANIMACJA CHODU GRACZA ===== */
(function(){
 /* krzesła w blacharni 1: x,z środek siedziska; yaw – kierunek patrzenia siedzącego (ruch do przodu = (-sin yaw,-cos yaw)) */
 const SEATS_P=[{x:19.2,z:12.3,yaw:Math.PI/2},{x:14.8,z:15.2,yaw:-Math.PI/2},{x:18.0,z:15.2,yaw:Math.PI/2},{x:19.45,z:16.85,yaw:Math.PI/2}];
 const SIT={on:false,seat:null};window.__SIT=SIT;
 const btn=$('sitBtn');
 const near=()=>{if(FK.on||PJ.on||S.over||bendOpen)return null;let best=null,bd=1.4;SEATS_P.forEach(q=>{const d=Math.hypot(P.x-q.x,P.z-q.z);if(d<bd){bd=d;best=q}});return best};
 function sit(q){SIT.on=true;SIT.seat=q;P.x=q.x-(-Math.sin(q.yaw))*.0;P.z=q.z;yaw=q.yaw;pitch=0;sitPose(playerAvatar,true,'desk');if(!thirdPerson){}toast('Siedzisz. Ruch (WASD) – wstajesz.')}
 function stand(){if(!SIT.on)return;const q=SIT.seat,fx=-Math.sin(q.yaw),fz=-Math.cos(q.yaw);SIT.on=false;SIT.seat=null;sitPose(playerAvatar,false);
  const c=[[q.x+fx*.9,q.z+fz*.9],[q.x-fx*.9,q.z-fz*.9],[q.x-fz*.9,q.z+fx*.9],[q.x+fz*.9,q.z-fx*.9]];
  for(const [x,z] of c){if(ok(x,z)){P.x=x;P.z=z;return}}P.x=q.x+fx*.9;P.z=q.z+fz*.9}
 function toggle(){if(SIT.on)stand();else{const q=near();if(q)sit(q)}}
 btn.onclick=toggle;
 addEventListener('keydown',e=>{if(window.__keyMatch(e,'sit')&&!e.repeat&&!helpOpen)toggle()});
 const rig=playerAvatar.userData.walkRig;rig.x=P.x;rig.z=P.z;
 window.__ANIM.push(function(dt){
  /* ruch podczas siedzenia = wstanie */
  if(SIT.on&&(window.__keyDown('forward')||window.__keyDown('left')||window.__keyDown('back')||window.__keyDown('right')||keys.ArrowUp||keys.ArrowDown||keys.ArrowLeft||keys.ArrowRight||Math.hypot(jv.x,jv.y)>.3||FK.on||PJ.on))stand();
  if(SIT.on){P.x=SIT.seat.x;P.z=SIT.seat.z}
  const q=near();btn.style.display=(document.body.classList.contains('started')&&(SIT.on||q))?'block':'none';
  btn.textContent=SIT.on?'🧍 Wstań (R)':'🪑 Usiądź (R)';
  SITD+=((SIT.on?.26:0)-SITD)*Math.min(1,dt*9);
  /* animacja chodu gracza: nogi i ręce według przebytej drogi (jak u pracowników) */
  const r=rig,u=playerAvatar.userData;if(u.sitting||punchT>0)return;
  const dx=P.x-r.x,dz=P.z-r.z,dist=Math.hypot(dx,dz);r.x=P.x;r.z=P.z;
  r.al.rotation.z+=(-.16-r.al.rotation.z)*.3;r.ar.rotation.z+=(.16-r.ar.rotation.z)*.3;
  if(dist>.002&&dist<2&&JY<=(window.__plH||0)+.01){r.ph+=dist*2.6;const a=Math.sin(r.ph)*.5;r.ll.rotation.x=a;r.lr.rotation.x=-a;r.al.rotation.x=-a*.75;r.ar.rotation.x=a*.75}
  else{r.ll.rotation.x*=.85;r.lr.rotation.x*=.85;r.al.rotation.x*=.85;r.ar.rotation.x*=.85}
 });
})();

/* ===== WOJTEK GLB + AnimationMixer ===== */
window.__WOJTEK_MIXER=null;
window.__WOJTEK_CLIPS={walk:null,jump:null,punch:null,idle:null};
window.__WOJTEK_CUR=null;
window.__WOJTEK_GLB=null;

function wojtekPlayAnim(name,loop){
  if(!window.__WOJTEK_MIXER||!window.__WOJTEK_CLIPS[name])return;
  if(window.__WOJTEK_CUR===name)return;
  window.__WOJTEK_CUR=name;
  window.__WOJTEK_MIXER.stopAllAction();
  var clip=window.__WOJTEK_CLIPS[name];
  var action=window.__WOJTEK_MIXER.clipAction(clip);
  action.setLoop(loop===false?THREE.LoopOnce:THREE.LoopRepeat,Infinity);
  action.clampWhenFinished=true;
  action.reset().play();
}

/* Wojtek GLB disabled */
let lastViewLab='',viewMode='eyes';thirdPerson=false;frontView=false;
const PERSON_VIEWS=[['eyes','Z oczu postaci'],['back','Zza pleców'],['backFar','Zza pleców – daleko'],['iso','Z góry (izometryczny)'],['side','Z boku']];
const VEHICLE_VIEWS=[
 ['cab','Z fotela operatora'],
 ['vFork','Widok na widły'],
 ['vBack','Zza wózka'],
 ['vFar','Zza wózka – daleko'],
 ['vFront','Z przodu wózka'],
 ['vSide','Z boku'],
 ['vTop','Z góry']
];
const ORBIT_VIEWS=['back','backFar','iso','side','vFork','vBack','vFar','vFront','vTop','vSide'];
function viewList(){return FK.on?VEHICLE_VIEWS:PERSON_VIEWS}
function viewName(){const a=viewList().find(x=>x[0]===viewMode);return a?a[1]:'Widok'}
function syncViewLabels(){const a=viewName();if(a!==lastViewLab){lastViewLab=a;const b=$('viewBtn');b.innerHTML='<svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true" focusable="false"><path d="M4 7.5h3l1.5-2h7l1.5 2h3A1.5 1.5 0 0 1 21.5 9v9A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9A1.5 1.5 0 0 1 4 7.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="13.5" r="3.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M18 10h.01" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>';$('viewBtn').style.whiteSpace='normal';b.setAttribute('aria-label','Zmień widok postaci');b.title='Zmień widok postaci';}}
function setCameraView(mode){const list=viewList();if(!list.some(x=>x[0]===mode))return;viewMode=mode;thirdPerson=ORBIT_VIEWS.includes(mode);frontView=false;fist.visible=!thirdPerson&&punchT>0;playerAvatar.visible=thirdPerson&&!FK.on;syncViewLabels();$('viewMenu').style.display='none';toast(viewName())}
function renderViewMenu(){const vehicle=!!FK.on;$('viewMenuTitle').textContent=vehicle?'Widoki w pojeździe':'Widoki postaci';$('viewOptions').innerHTML=viewList().map(([id,label])=>`<button type="button" data-view="${id}" style="min-height:40px;padding:8px 10px;text-align:left;border:1px solid ${id===viewMode?'#ffd36a':'#718596'};border-radius:8px;background:${id===viewMode?'#385a38':'#263747'};color:white;font-weight:600">${label}</button>`).join('');$('viewOptions').querySelectorAll('button').forEach(b=>b.onclick=()=>setCameraView(b.dataset.view));}
document.addEventListener('pointerdown',e=>{const m=$('viewMenu');if(m.style.display==='block'&&!m.contains(e.target)&&e.target!==$('viewBtn'))m.style.display='none'});
function toggleViewMenu(){renderViewMenu();const m=$('viewMenu');m.style.display=m.style.display==='block'?'none':'block'}
function cycleView(){const a=viewList(),i=a.findIndex(x=>x[0]===viewMode);setCameraView(a[(i+1)%a.length][0])}
function zoomView(f){if(!thirdPerson)return;camDist=Math.max(.5,Math.min(2.6,camDist*f))}
addEventListener('keydown',e=>{if(e.code=='Equal'||e.code=='NumpadAdd')zoomView(1/1.25);if(e.code=='Minus'||e.code=='NumpadSubtract')zoomView(1.25)});
addEventListener('wheel',e=>{if(e.target.tagName==='CANVAS'&&e.deltaY)zoomView(e.deltaY>0?1.12:1/1.12)},{passive:true});
 function toggleStock(){const h=$('h2').classList.toggle('hid');window.__hideWZ=h;$('stockBtn').textContent=h?'📦 Pokaż stan (T)':'📦 Ukryj stan (T)'} $('stockBtn').onclick=toggleStock;$('viewBtn').onclick=toggleViewMenu;$('exitForkBtn').onclick=()=>{if(FK.on)fork()};
addEventListener('keydown',e=>{keys[e.code]=1;if(e.repeat)return;if(window.__keyMatch(e,'use'))act();if(window.__keyMatch(e,'drop'))drop();if(window.__keyMatch(e,'fork'))fork();if(window.__keyMatch(e,'pallet'))pjToggle();if(window.__keyMatch(e,'jump')){e.preventDefault();jump()}if(window.__keyMatch(e,'punch'))punch();if(window.__keyMatch(e,'view'))cycleView();if(window.__keyMatch(e,'stock'))toggleStock();if(window.__keyMatch(e,'inventory'))toggleInventory();if(e.code==='Tab'&&document.body.classList.contains('started')){const panel=document.getElementById('quickInventory');if(panel&&getComputedStyle(panel).display!=='none'){e.preventDefault();const slots=[...panel.querySelectorAll('.qslot')];const current=slots.findIndex(x=>x.classList.contains('active'));const next=(current+(e.shiftKey?-1:1)+slots.length)%slots.length;const b=slots[next];if(b&&window.selectQuickTool)window.selectQuickTool(b.dataset.tool==='empty'?'':b.dataset.tool)}}if(e.code==='Digit1')window.selectQuickTool&&window.selectQuickTool('tape');if(e.code==='Digit2')window.selectQuickTool&&window.selectQuickTool('pen');if(e.code==='Digit3')window.selectQuickTool&&window.selectQuickTool('wz');if(e.code==='Digit4')window.selectQuickTool&&window.selectQuickTool('measure');if(e.code==='KeyX')window.selectQuickTool&&window.selectQuickTool('');if(window.__keyMatch(e,'map'))toggleMap();if(window.__keyMatch(e,'shop'))toggleShop();if(e.code=='Escape'&&shopOpen)toggleShop();if(e.code=='Escape'&&bigOpen)toggleMap();if(e.code=='Escape'&&bendOpen)closeBend();if(e.code=='Escape'&&document.getElementById('inventoryPanel')&&document.getElementById('inventoryPanel').style.display==='block')toggleInventory()});
addEventListener('keyup',e=>keys[e.code]=0);
R.domElement.addEventListener('click',()=>{au();if(!touch&&!bendOpen&&!helpOpen&&!S.over){try{const q=R.domElement.requestPointerLock();if(q&&q.catch)q.catch(()=>{})}catch(e){}}});
addEventListener('mousemove',e=>{if(document.pointerLockElement){yaw-=e.movementX*.0025;pitch=Math.max(-1.2,Math.min(1.2,pitch-e.movementY*.0025))}});
const cv=R.domElement;cv.tabIndex=0;cv.style.outline='none';cv.addEventListener('click',e=>{if(document.pointerLockElement===cv&&e.button===0)punch()});const foc=()=>{try{window.focus();cv.focus()}catch(e){}};
let drag=null,mj=0;cv.addEventListener('mousedown',e=>{foc();drag=[e.clientX,e.clientY]});
addEventListener('mousemove',e=>{if(drag&&!document.pointerLockElement&&e.buttons){yaw-=(e.clientX-drag[0])*.005;pitch=Math.max(-1.2,Math.min(1.2,pitch-(e.clientY-drag[1])*.005));drag=[e.clientX,e.clientY]}if(mj)mjm(e)});
const mjm=e=>{const r=$('joy').getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}jv={x,y};$('knob').style.transform=`translate(${x*35}px,${y*35}px)`};
$('joy').addEventListener('mousedown',e=>{e.preventDefault();foc();mj=1;mjm(e)});
addEventListener('mouseup',()=>{drag=null;if(mj){mj=0;jv={x:0,y:0};$('knob').style.transform=''}});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0;drag=null;mj=0;jv={x:0,y:0};$('knob').style.transform=''});
[['bE',act],['bQ',drop],['bJ',jump],['bP',punch]].forEach(([i,f])=>$(i).addEventListener('mousedown',e=>{e.preventDefault();foc();f()}));
$('ctl').style.display=(window.__PHONE_CONTROLS!==false)?'block':'none';
if(touch){$('bP').addEventListener('touchstart',e=>{e.preventDefault();punch()});$('bE').addEventListener('touchstart',e=>{e.preventDefault();act()});$('bQ').addEventListener('touchstart',e=>{e.preventDefault();drop()});$('bJ').addEventListener('touchstart',e=>{e.preventDefault();jump()});
let jid=null,lid=null,lx=0,ly=0;const joy=$('joy'),kn=$('knob');
const jm=t=>{const r=joy.getBoundingClientRect();let x=(t.clientX-r.left-r.width/2)/(r.width/2),y=(t.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}jv={x,y};kn.style.transform=`translate(${x*42}px,${y*42}px)`};
joy.addEventListener('touchstart',e=>{e.preventDefault();jid=e.changedTouches[0].identifier;jm(e.changedTouches[0])},{passive:false});
R.domElement.addEventListener('touchstart',e=>{for(const t of e.changedTouches)if(lid===null){lid=t.identifier;lx=t.clientX;ly=t.clientY}},{passive:false});
addEventListener('touchmove',e=>{for(const t of e.changedTouches){if(t.identifier===jid)jm(t);else if(t.identifier===lid){yaw-=(t.clientX-lx)*.006;pitch=Math.max(-1.2,Math.min(1.2,pitch-(t.clientY-ly)*.006));lx=t.clientX;ly=t.clientY}}},{passive:false});
const te=e=>{for(const t of e.changedTouches){if(t.identifier===jid){jid=null;jv={x:0,y:0};kn.style.transform=''}if(t.identifier===lid)lid=null}};addEventListener('touchend',te);addEventListener('touchcancel',te)}
BL.push([-1.0,2.6,12.72,13.48],[-2.3,.1,13.5,17.1],[-2.3,.3,20.65,24.05],[-2.3,.3,24.55,27.85],[-2.3,.3,17.3,20.65],[3.25,6.75,19.15,20.05],[3.25,6.75,17.85,18.75],[3.25,6.75,16.55,17.45],[3.25,6.75,15.25,16.15],[3.25,6.75,13.95,14.85],[3.2,6.8,12.72,13.48],[-2.95,.95,28.15,29.05],...OFFBL,[26.6,28.2,6.2,9.8],[26.6,28.2,10.2,13.8],[26.6,28.2,14.2,17.8],[9.4,13.0,-2.55,-1.45],[9.4,13.0,-.95,.15],[9.4,13.0,.65,1.75],[9.4,13.0,2.25,3.35],[8.8,12.9,-5.85,-4.3]); /* usunięto niewidzialną kolizję x -10.9..-7.9, z 42.8..47.2 (plac przed bramą) */
/* wyrownanie blacharni 1 i 2 do wschodniej sciany magazynu (x=23.8) */
(function(){const inR=(x,z)=>x>=9&&x<=21.5&&z>=10&&z<=34.7,dxf=z=>z<=23?3.8:3.4;
scene.children.forEach(o=>{if(o.userData&&o.userData.ph!==undefined)return;const p=o.position;if(p.x>=9&&p.x<=21.5&&p.z>=10&&p.z<=34.5)p.x+=dxf(p.z)});
BL.forEach(b=>{if(b[0]>=9&&b[1]<=21.5&&b[2]>=10&&b[3]<=34.7){const d=dxf((b[2]+b[3])/2);b[0]+=d;b[1]+=d}});
Z.forEach(q=>{if((q.kind=='bend'||q.kind=='bin'||q.kind=='heater'||q.kind=='guil')&&inR(q.x,q.z))q.x+=dxf(q.z)})})();
/* regaly z rynnami, blachami i gasiorami: przysuniete razem z blacharniami (+3.8) */
(function(){const D=3.8;
scene.children.forEach(o=>{if(o.userData&&o.userData.ph!==undefined)return;const p=o.position;if(p.x>=.2&&p.x<=7.5&&p.z>=12.5&&p.z<=20.5)p.x+=D});
BL.forEach(b=>{if(b[0]>=-1.1&&b[1]<=7&&b[2]>=12.5&&b[3]<=20.5){b[0]+=D;b[1]+=D}});
Z.forEach(q=>{if((q.k=='rynna'||q.k=='f7016'||q.k=='f8017'||q.k=='f9005')&&q.x>=3&&q.x<=7&&q.z>=12&&q.z<=21)q.x+=D})})();
/* palety EURO, laty i kontrlaty: przysuniete razem z regalami (+3.8) */
(function(){const D=3.8;
scene.children.forEach(o=>{if(o.userData&&o.userData.ph!==undefined)return;const p=o.position;if(p.x>=-3.2&&p.x<=1.2&&p.z>=13&&p.z<=29.5)p.x+=D});
BL.forEach(b=>{if(b[0]>=-3&&b[1]<=1&&b[2]>=13&&b[3]<=29.5){b[0]+=D;b[1]+=D}});
Z.forEach(q=>{if((q.k=='laty'||q.k=='kontrlaty')&&q.x>=-3&&q.x<=1.5&&q.z>=18&&q.z<=27)q.x+=D})})();
/* dodatkowe stosy lat i kontrlat: obok obecnych, od strony wozkow (po 2 stosy w kazdym rzedzie) */
(function(){const ZS=[18.95,22.35,26.2],near=(v,t)=>Math.abs(v-t)<.02,isRow=z=>ZS.some(t=>near(z,t));
const add=[];scene.children.forEach(o=>{if(o.isGroup&&near(o.position.x,2.8)&&near(o.position.y,.13)&&isRow(o.position.z))add.push(o)});
add.forEach(g=>{const c=g.clone(true);c.position.x-=2.6;scene.add(c)});
scene.children.forEach(o=>{if(o.isSprite&&near(o.position.x,2.8)&&near(o.position.y,2.4)&&isRow(o.position.z))o.position.x-=1.3});
const nb=[];BL.forEach(b=>{if(near(b[0],1.5)&&near(b[1],4.1)&&b[2]>=17&&b[3]<=28)nb.push([b[0]-2.6,b[1]-2.6,b[2],b[3]])});nb.forEach(b=>BL.push(b));
const nz=[];Z.forEach(q=>{if((q.k=='laty'||q.k=='kontrlaty')&&q.x>1&&q.x<4&&q.z>=18&&q.z<=27)nz.push({k:q.k,x:q.x-2.6,z:q.z,r:q.r,kind:'shelf'})});nz.forEach(q=>Z.push(q))})();
/* dwa dodatkowe regaly na rynny: kontynuacja rzedu na poludnie */
(function(){const near=(v,t)=>Math.abs(v-t)<.02;let src=null;
scene.children.forEach(o=>{if(o.isGroup&&near(o.position.x,8.8)&&near(o.position.y,.13)&&near(o.position.z,19.6))src=o});
if(!src)return;
[20.9,22.2].forEach(z=>{const c=src.clone(true);c.position.z=z;scene.add(c);BL.push([7.05,10.55,z-.45,z+.45]);Z.push({k:'rynna',x:8.8,z,r:3.2,kind:'shelf',items:shelfItems(c)})})})();
/* Wypełnienie szczeliny nad białymi drzwiami Blacharni 2.
   Element dodany po przesunięciu hali (+3.4 w osi X), bez zmiany progu,
   skrzydła drzwi ani światła przejścia. Z zewnątrz blacha falista,
   od środka wykończenie OSB. */
try{const w=1.115,y0=2.45,y1=3.2,x=22.35,z=24.5;
 const infill=box(w,y1-y0,.30,0xffffff,x,(y0+y1)/2,z);
 if(typeof window.__sheet==='function')infill.material=window.__sheet(w,y0,y1);
 const osb=new THREE.Mesh(new THREE.PlaneGeometry(w,y1-y0),new THREE.MeshBasicMaterial({color:0xb58a55,side:THREE.DoubleSide}));
 osb.position.set(x,(y0+y1)/2,z+.152);scene.add(osb);
}catch(e){console.warn('Blacharnia 2 – wypełnienie nad drzwiami:',e)}
/* Odblokowane wejście do Blacharni 2: usuń niewidoczną kolizję w świetle bramy.
   Otwór znajduje się na przedniej ścianie budynku, na wysokości x≈19.25. */
for(let i=BL.length-1;i>=0;i--){
 const b=BL[i];
 // Otwarty korytarz dojścia od lewej strony przed wejściem do Blacharni 2.
 // Zachowaj kolizje ścian budynku, usuń tylko przeszkody/palety w przejściu.
 const doorway=(b[0]<20.45&&b[1]>18.15&&b[2]<25.55&&b[3]>23.45);
 const leftApproach=(b[0]<18.65&&b[1]>15.0&&b[2]<27.0&&b[3]>21.0
   && !(b[0]<=11.8&&b[1]<12.0));
 if(doorway||leftApproach)BL.splice(i,1);
}
/* Dodatkowe odblokowanie pustego korytarza przed Blacharnią 2.
   Usuwa wyłącznie prostokątne kolizje wyposażenia/palet w przejściu;
   nie narusza kolizji ścian budynków ani ogrodzenia. */
for(let i=BL.length-1;i>=0;i--){
 const b=BL[i];
 const overlapsPassage=b[0]<22.8&&b[1]>17.2&&b[2]<24.8&&b[3]>15.0;
 const isBuildingWall=(b[0]<12.5||b[1]>20.4||b[2]<12.0||b[3]>33.5);
 if(overlapsPassage&&!isBuildingWall)BL.splice(i,1);
}
/* Naprawa niewidzialnych kolizji palet z dachówkami.
   Modele palet są przesuwane wraz z ekspozycją o +16 w osi Z,
   ale stare prostokąty kolizji pozostawały w pierwotnym miejscu.
   Usuń wyłącznie osierocone kolizje w starym położeniu palet. */
for(let i=BL.length-1;i>=0;i--){
 const b=BL[i];
 if(b[0]>-2.4&&b[1]<23.5&&b[2]>-21.0&&b[3]<-19.4)BL.splice(i,1);
}
/* Przywrócenie kolizji ścian Blacharni 2.
   Poprzednie odblokowanie przejścia usunęło również część ścian z BL,
   przez co postacie mogły przechodzić przez budynek. Zachowujemy otwór
   wejściowy z przodu (x 18.55–19.95) i drzwi w ścianie bocznej. */
/* Współrzędne po przesunięciu Blacharni 2 (+3.4 w X): wejście w ścianie frontowej x 21.95–23.35. */
BL.push(
 [14.85,15.15,24.5,26.7],
 [15.0,21.65,24.35,24.65],
 [18.15,19.95,26.9,30.1]
);
/* Bezpieczna granica przy ogrodzeniu za Blacharnią 2.
   Korytarz między ścianą budynku (x≈20.3) a płotem (x≈28.8)
   pozostaje dostępny; blokujemy tylko wyjście poza ogrodzenie,
   gdzie nie ma terenu gry i postać mogła wypaść poza mapę. */
BL.push([28.15,29.45,-21.2,36.2]);
/* Usunięto niewidzialną ścianę kolizji na parkingu (x -7..28.95, z 35.85..36.55).
   Blokowała ruch postaci na dużej części placu, mimo że nie odpowiadała
   widocznemu ogrodzeniu. Pozostałe kolizje ogrodzenia i bramy pozostają. */
// Usunięcie osieroconej kolizji po dawnym stojaku przy Blacharni 2.
// Obszar dawnego stojaka: x 15–18, z 13–14.4; usuń tylko prostokąty
// wyposażenia w tym obszarze, nie dotykając obrysów ścian.
for(let i=BL.length-1;i>=0;i--){const b=BL[i];
 const hit=b[0]<18.2&&b[1]>14.8&&b[2]<14.7&&b[3]>12.7;
 const wall=b[0]<12.6||b[1]>20.0||b[2]<11.8||b[3]>33.7;
 if(hit&&!wall)BL.splice(i,1);
}
/* Kolizja stojaka na obrobki po przeniesieniu przed Blacharnie 2. */
BL.push([1.45,5.65,33.6,34.8]);
/* Kontener na odpady z blach (x15.9,z15.7) i paleta Gotowe obróbki (x15.8,z18.5): wcześniej kolizja kontenera była usuwana przez czyszczenie 'stojaka', a paleta nie miała jej wcale. */
BL.push([15.05,16.75,14.1,17.3],[14.85,16.75,17.85,19.15]);
/* ===== PIEC NA DRZEWO (E) + WIATA NA OBROBKI – szczelina miedzy Blacharnia 1 a 2, obok niebieskich drzwi ===== */
(function(){try{
const GY=.125,OX=23.75,OZ=20.75;
const cv2=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)};
const rustTex=base=>{const t=cv2(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
for(let i=0;i<520;i++){const a=r();g.fillStyle=a<.5?'rgba(150,70,30,'+(.08+r()*.18)+')':a<.8?'rgba(40,18,10,'+(.08+r()*.2)+')':'rgba(190,110,50,'+(.06+r()*.12)+')';g.beginPath();g.arc(r()*w,r()*h,2+r()*14,0,7);g.fill()}
for(let i=0;i<30;i++){g.fillStyle='rgba(30,12,6,'+(.08+r()*.12)+')';g.fillRect(r()*w,r()*h*.6,2+r()*3,20+r()*80)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
const LM=c=>new THREE.MeshLambertMaterial({color:c});

/* ---------- podloze: przypalone miejsce pod piecem ---------- */

/* ---------- PIEC (wg zdjec: rdzewiejaca beczka, 2 drzwiczki, komin nierdzewny, 2 rury) ---------- */
const O=new THREE.Group();O.position.set(OX,GY,OZ);O.rotation.y=Math.PI/2;scene.add(O);
const rm=new THREE.MeshLambertMaterial({map:rustTex('#6a3322')});rm.map.repeat.set(2,1);
const drum=new THREE.Mesh(new THREE.CylinderGeometry(.31,.31,1.0,32),rm);drum.position.y=.62;O.add(drum);
const topP=new THREE.Mesh(new THREE.CylinderGeometry(.335,.335,.04,32),new THREE.MeshLambertMaterial({map:rustTex('#7a4128')}));topP.position.y=1.14;O.add(topP);
box(.14,.12,.1,0x6a3322,0,.06,.27,O);box(.14,.12,.1,0x6a3322,0,.06,-.27,O);
/* komin nierdzewny */
const chT=cv2(128,8,(g,w)=>{const gr=g.createLinearGradient(0,0,w,0);[[0,'#5b4a2a'],[.18,'#d8c48a'],[.32,'#fff2c2'],[.5,'#b8a064'],[.7,'#8d8a86'],[.85,'#cdbb82'],[1,'#5b4a2a']].forEach(([o,c])=>gr.addColorStop(o,c));g.fillStyle=gr;g.fillRect(0,0,w,8)});
const chim=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,1.3,24),new THREE.MeshBasicMaterial({map:chT}));chim.position.set(0,1.16+.65,-.06);O.add(chim);
cyl(.108,.05,0xc9a24a,0,1.19,-.06,O);cyl(.105,.04,0xb8b0a0,0,2.44,-.06,O);
/* mala rura z pokrywka (lewa z przodu) */
cyl(.07,.3,0x5a2e1f,-.19,1.31,.03,O);cyl(.08,.03,0x4a2a1c,-.19,1.475,.03,O);box(.03,.1,.03,0x2a1a12,-.265,1.25,.03,O);
/* wysoka rura: brazowa + czarna z drutem (prawa z przodu) */
cyl(.09,.26,0x5b3a2e,.2,1.29,.07,O);cyl(.1,.3,0x15161a,.2,1.57,.07,O);cyl(.104,.025,0x2a2a2e,.2,1.62,.07,O);cyl(.104,.025,0x2a2a2e,.2,1.52,.07,O);box(.03,.1,.03,0x2a1a12,.285,1.25,.07,O);
/* drzwiczki gorne (paleniskowe) z zawiasem po lewej */
box(.42,.32,.12,0x4a2b1e,0,.8,.37,O);box(.4,.06,.1,0x5a3322,0,.97,.35,O).rotation.x=-.5;
box(.34,.2,.02,0x120806,0,.8,.425,O);
const coals=box(.3,.12,.01,0xff6a10,0,.8,.436,O);coals.visible=false;
const Dg=new THREE.Group();Dg.position.set(-.21,.8,.44);O.add(Dg);
box(.42,.3,.03,0x3b2218,.21,0,0,Dg);box(.36,.035,.05,0x211812,.21,.07,.03,Dg);box(.36,.035,.05,0x211812,.21,-.07,.03,Dg);
box(.03,.12,.05,0x211812,-.01,0,.03,Dg);
const slit1=box(.34,.02,.01,0xff7a1a,.21,.07,.056,Dg),slit2=box(.34,.02,.01,0xff7a1a,.21,-.07,.056,Dg);slit1.visible=slit2.visible=false;
/* drzwiczki dolne (popielnik) */
box(.44,.24,.12,0x4d2a1d,0,.27,.37,O);box(.4,.03,.06,0x211812,0,.33,.44,O);box(.4,.03,.06,0x211812,0,.21,.44,O);box(.03,.1,.05,0x211812,-.2,.27,.44,O);
const vent=box(.3,.02,.01,0xff5a10,0,.27,.436,O);vent.visible=false;
const light=new THREE.PointLight(0xff8a30,0,6.5,1.6);light.position.set(OX+.9,GY+.75,OZ);scene.add(light);
label('Piec (E)','#8a3a22',.26,OX,2.78,OZ);

/* dym z komina */
const smT=cv2(64,64,g=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(215,220,230,.9)');gr.addColorStop(1,'rgba(215,220,230,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)});
const puffs=[];for(let i=0;i<18;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:smT,transparent:true,opacity:0,depthWrite:false}));s.visible=false;scene.add(s);puffs.push({s,t:-1,life:3.6})}

/* ---------- LAWKA z siekiera, SKRZYNIA NA DRZEWO, WIADRO ---------- */
const B=new THREE.Group();B.position.set(20.75,GY,22.0);scene.add(B);
box(.38,.07,1.15,0x4a3426,0,.42,0,B);box(.06,.4,1.05,0x3d2b20,-.14,.2,0,B);box(.06,.4,1.05,0x3d2b20,.14,.2,0,B);
box(.05,.05,.52,0xc9a56a,0,.485,.12,B).rotation.y=.25;box(.1,.09,.03,0x8a8f94,.07,.5,-.12,B);box(.04,.05,.2,0x3fae4f,.0,.49,.3,B).rotation.y=.25;
scene.remove(B);/* stolik usunięty */
const C=new THREE.Group();C.position.set(28.15,GY,25.0);C.rotation.y=-Math.PI/2;scene.add(C);
[[-.55,-.25],[.55,-.25],[-.55,.25],[.55,.25]].forEach(([x,z])=>box(.07,.75,.07,0x6b5a47,x,.375,z,C));
[.12,.4,.68].forEach(y=>{box(1.2,.05,.04,0x7d6a55,0,y,.27,C);box(1.2,.05,.04,0x7d6a55,0,y,-.27,C)});
box(1.08,.6,.42,0x9a6b3a,0,.38,0,C);
[-.38,0,.38].forEach(x=>box(.17,.7,.02,0x9aa7b4,x,.37,.295,C));box(.1,.7,.02,0x3a2c22,-.2,.37,.31,C);box(.1,.7,.02,0x3a2c22,.2,.37,.31,C);
const tarp=box(1.3,.07,.7,0xdcd8cf,0,.8,0,C);tarp.rotation.z=.05;box(.4,.05,.3,0xcfc9bb,-.45,.86,.1,C).rotation.z=-.2;
cyl(.14,.3,0xdedede,28.2,GY+.15,26.0);cyl(.141,.1,0x2f6f9f,28.2,GY+.15,26.0);

/* ---------- WIATA NA BLACHY (regal z tylu) + podloga ---------- */
const __wn0=scene.children.length;
const x0=17.45,x1=20.65,zb=19.72,zf=21.55,xm=(x0+x1)/2,zm=(zb+zf)/2,WD=0xb9772f;
const sl=Math.atan(.12/3.2),sx=Math.atan(.8/1.83),yr=(x,z)=>2.7-(x-x0)*(.12/3.2)-(zf-(z===undefined?zm:z))*(.8/1.83);
/* podloga: deska na betonowych bloczkach */
[[x0+.3,zb+.3],[xm,zb+.3],[x1-.3,zb+.3],[x0+.3,zf-.2],[xm,zf-.2],[x1-.3,zf-.2]].forEach(([x,z])=>box(.32,.12,.22,0xa9a9a4,x,GY+.06,z));
box(3.5,.05,2.1,0x4b3b30,xm,GY+.145,zm);box(3.5,.05,.06,0x3a2d24,xm,GY+.145,zf+.02);
const DK=GY+.17;
/* slupy */
[[x0+.08,zf-.08],[x1-.08,zf-.08],[x0+.08,zb+.08],[x1-.08,zb+.08]].forEach(([x,z])=>{const h=yr(x,z)-DK-.02;box(.1,h,.1,WD,x,DK+h/2,z)});
/* tyl: plyta OSB + listwy */
box(3.2,.95,.03,0xc9a56a,xm,DK+.48,zb+.03);
[1.2,1.5].forEach(y=>box(3.2,.12,.04,WD,xm,DK+y-.1,zb+.04));box(3.2,.1,.04,WD,xm,DK+.98,zb+.04);
/* poprzeczki z przodu i bok */
box(3.2,.1,.06,WD,xm,yr(xm,zf-.08)-.14,zf-.08);[x0+.08,x1-.08].forEach(x=>{box(.06,.1,2.0,WD,x,yr(x,zm)-.14,zm).rotation.x=-sx});
/* dach: blacha trapezowa + latki */
const roof=new THREE.Group();roof.position.set(xm,yr(xm,zm+.3)+.02,zm+.3);roof.rotation.set(-sx,0,-sl);roof.rotation.order='ZXY';scene.add(roof);
const rT=cv2(128,8,(g,w)=>{for(let i=0;i<w;i++){const k=(i%16)/16;g.fillStyle=k<.5?'#8793a0':'#6f7b88';g.fillRect(i,0,1,8)}});rT.wrapS=THREE.RepeatWrapping;rT.repeat.set(3.7/.9,1);
const rp=new THREE.Mesh(new THREE.BoxGeometry(3.75,.035,2.9),new THREE.MeshLambertMaterial({map:rT}));rp.position.y=.06;roof.add(rp);
// Opcjonalne efekty śniegu/lodu na połaci dachu budynku oraz łatach/kontrłatach.
const buildingRoofSnow=new THREE.Mesh(new THREE.BoxGeometry(3.72,.025,2.88),new THREE.MeshPhongMaterial({color:0xf5f8fc,transparent:true,opacity:.8,depthWrite:false}));
buildingRoofSnow.position.set(0,.085,0);buildingRoofSnow.visible=false;buildingRoofSnow.renderOrder=8;roof.add(buildingRoofSnow);
const buildingRoofIce=new THREE.Mesh(new THREE.BoxGeometry(3.72,.018,2.88),new THREE.MeshPhongMaterial({color:0x9bdff5,transparent:true,opacity:.4,shininess:120,depthWrite:false}));
buildingRoofIce.position.set(0,.105,0);buildingRoofIce.visible=false;buildingRoofIce.renderOrder=9;roof.add(buildingRoofIce);
const roofWeatherSurface={snow:buildingRoofSnow,ice:buildingRoofIce};window.__roofWeatherSurface=roofWeatherSurface;

// Osobne, cienkie warstwy śniegu na papie/blachodachu, łatach i kontrłatach.
const roofPartsSnow=new THREE.Group();roofPartsSnow.visible=false;roofPartsSnow.renderOrder=12;roof.add(roofPartsSnow);
const roofPartSnowMat=new THREE.MeshPhongMaterial({color:0xf7fbff,transparent:true,opacity:.9,shininess:12,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3});
const membraneSnow=new THREE.Mesh(new THREE.BoxGeometry(3.72,.012,2.86),roofPartSnowMat);membraneSnow.position.set(0,.083,0);roofPartsSnow.add(membraneSnow);
[-1.05,-.4,.25,.9,1.5].forEach(z=>{
 box(3.7,.05,.07,WD,0,.0,z,roof);
 const cap=new THREE.Mesh(new THREE.BoxGeometry(3.68,.012,.075),roofPartSnowMat);cap.position.set(0,.032,z);roofPartsSnow.add(cap);
});
[-1.6,-.55,.55,1.6].forEach(x=>{
 box(.06,.06,2.85,WD,x,-.02,0,roof);
 const cap=new THREE.Mesh(new THREE.BoxGeometry(.075,.012,2.82),roofPartSnowMat);cap.position.set(x,.012,0);roofPartsSnow.add(cap);
});
window.__roofPartsSnow=roofPartsSnow;
/* blachy / obrobki oparte o tyl */
const cl=[0xb0302c,0x8a9199,0x59616a,0xcfd3d6,0x2f343a,0x7d858d,0x3b4148,0xe3e5e6,0xa23a30,0x6b737b,0x4a5057,0xc4c9cd];
for(let i=0;i<12;i++){const h=1.3+((i*37)%7)*.07,x=x0+.35+i*.24,w=.2,m=cl[i%cl.length];
const sh=box(w,h,.025,m,x,DK+h/2+.02,zb+.35);sh.rotation.x=-.13;sh.rotation.z=(((i*53)%5)-2)*.012;
const lip=box(.045,h,.055,0x232629,x+w/2,DK+h/2+.02,zb+.36);lip.rotation.x=-.13}
[0,1,2].forEach(i=>{const l=box(.035,1.9,.035,0xe0b878,x0+.22+i*.07,DK+.95,zf-.38);l.rotation.x=-.2;l.rotation.z=.02});
label('Wiata – obróbki','#4a525a',.3,xm,3.2,zm);
/* wiata jak na zdjeciach: na wschodnim koncu przejscia, posrodku miedzy niebieskimi (lewo) i bialymi (prawo) drzwiami, front na zachod w strone biura, za piecem */
{const WG=new THREE.Group(),nw=scene.children.slice(__wn0);nw.forEach(o=>{scene.remove(o);o.position.x-=xm;o.position.z-=zm;WG.add(o)});WG.position.set(26.6,0,22.3);WG.rotation.y=-Math.PI/2;scene.add(WG)}

/* ---------- kolizje (po wyrownaniu blacharni, wiec w nowych wspolrzednych) ---------- */
BL.push([OX-.4,OX+.4,OZ-.4,OZ+.4],[27.75,28.55,24.35,25.65],[25.65,27.55,20.7,23.9],[28.05,28.35,25.85,26.15]);

/* ---------- logika pieca: klawisz E ---------- */
let lit=false,doorA=0,doorT=0,emit=0,crk=0,last=performance.now();
const dPiec=P=>Math.hypot(P.x-(OX+.35),P.z-OZ),dDoor=P=>Math.hypot(P.x-22.4,P.z-24.5);
const inR=P=>dPiec(P)<1.9&&dPiec(P)<dDoor(P);
const setLit=v=>{lit=v;coals.visible=slit1.visible=slit2.visible=vent.visible=v};
window.__piec=function(P){if(!inR(P))return false;
 if(!lit){setLit(true);doorT=1.4;toast('Piec rozpalony – z komina idzie dym.');tone(140,.3,'sawtooth',.09)}
 else{setLit(false);doorT=.8;toast('Piec zgaszony.');tone(110,.2,'triangle',.08)}
 return true};
window.__piecHint=function(P){return inR(P)?(lit?'Piec na drewno · [E] ZGAŚ':'Piec na drewno · [E] ROZPAL'):''};
const PIECO=window.__PIEC={get lit(){return lit},x:OX,y:GY,z:OZ,setLit:setLit,light:light,forceDoor:false,boost:1};
(window.__ANIM=window.__ANIM||[]).push(function(dt){const now=performance.now();
 if(PIECO.forceDoor)doorT=.4;if(doorT>0)doorT-=dt;const tg=doorT>0?1.35:0;doorA+=(tg-doorA)*Math.min(1,dt*7);Dg.rotation.y=-doorA;
 coals.visible=lit&&doorA>.4;
 light.intensity=lit?(1.15+Math.sin(now*.021)*.25+Math.sin(now*.047)*.15)*PIECO.boost:0;
 if(lit){const f=.85+Math.sin(now*.03)*.15;coals.material.color.setRGB(1,.35+.2*f,.06);emit-=dt;if(emit<=0){emit=.2;const p=puffs.find(q=>q.t<0);if(p){p.t=0;p.s.position.set(OX-.06+(Math.random()-.5)*.06,GY+2.55,OZ+(Math.random()-.5)*.06);p.s.visible=true}}
  crk-=dt;if(crk<=0){crk=.35+Math.random()*.7;if(Math.hypot(P.x-OX,P.z-OZ)<9)tone(200+Math.random()*500,.035,'square',.018)}}
 puffs.forEach(p=>{if(p.t<0)return;p.t+=dt;const k=p.t/p.life;if(k>=1){p.t=-1;p.s.visible=false;return}
  p.s.position.y+=dt*(.5+.25*k);p.s.position.x+=dt*(.1+.25*k);p.s.scale.setScalar(.28+k*1.5);p.s.material.opacity=.55*(1-k)*Math.min(1,p.t*3)})});
}catch(e){try{console.error('piec',e)}catch(_){}}})();

/* kolizja gracza ze skrzydłami drzwi – liczona z ich aktualnego położenia (zamknięte i otwarte) */
window.__leafs=window.__leafs||[];
window.__leafHit=(x0,z0,x1,z1)=>window.__leafs.some(f=>{const [ax,az,bx,bz]=f();
 const dist=(x,z)=>{const vx=bx-ax,vz=bz-az,t=Math.max(0,Math.min(1,((x-ax)*vx+(z-az)*vz)/(vx*vx+vz*vz)));return Math.hypot(x-ax-vx*t,z-az-vz*t)};
 const side=(px,pz,qx,qz,rx,rz)=>(qx-px)*(rz-pz)-(qz-pz)*(rx-px);
 const cross=side(ax,az,bx,bz,x0,z0)*side(ax,az,bx,bz,x1,z1)<0&&side(x0,z0,x1,z1,ax,az)*side(x0,z0,x1,z1,bx,bz)<0;
 return cross||(dist(x1,z1)<.25&&dist(x1,z1)<dist(x0,z0)-1e-6)});
let _gdN=-1,_gd=[];const ok=(x,z,npc)=>{if(z<=35.3&&x<(z<-5.6?-18.7:-17))return 0;if(z>35.3&&z<36.7)return !window.__gateClosed&&x>-13.7&&x<-7.5;if(x>(z<=35.3?28.4:40)||x<-(z<=35.3?24:40)||z<-20.9||z>64)return 0;const doors=window.__DOORS||[];if(doors.length!==_gdN){_gdN=doors.length;_gd=doors.filter(D=>D.name==='Brama magazynu')}for(const D of _gd){if(!D.leaves)continue;for(const leaf of D.leaves){const cx=D.x+leaf.group.position.x;if(Math.abs(z-D.z)<.38&&x>cx-1.09&&x<cx+1.09)return false;}}const g=window.__BLG,L=g?g.get(Math.floor(x/2)*1000+Math.floor(z/2))||[]:BL;return!L.some(b=>{const staleGate=false;return!staleGate&&!(npc===true&&b.auto)&&!(b.top!==undefined&&window.__plY!==undefined&&window.__plY>=b.top-.3)&&x>b[0]&&x<b[1]&&z>b[2]&&z<b[3]})};
function go(o,tx,tz,sp,dt){const dx=tx-o.position.x,dz=tz-o.position.z,d=Math.hypot(dx,dz);if(d<.12){o.position.y=0;window.npcPlayAnim(o,"idle");return 1}const s=Math.min(d,sp*dt);o.position.x+=dx/d*s;o.position.z+=dz/d*s;o.rotation.y=Math.atan2(dx,dz);if(!o.userData.mixer)o.position.y=Math.abs(Math.sin(S.t*8+o.userData.ph))*.07;window.npcPlayAnim(o,"walk");return 0}
function navPath(sx,sz,tx,tz){
 const step=.8, key=(x,z)=>Math.round(x/step)+','+Math.round(z/step);
 const xy=k=>k.split(',').map(Number);
 let goal=key(tx,tz);const start=key(sx,sz),dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 const pos=k=>{const [x,z]=xy(k);return [x*step,z*step]};
 const free=(x,z)=>okf(x,z);
 let [gx,gz]=pos(goal);
 if(!free(gx,gz)){
  let found=null;
  for(let r=1;r<12&&!found;r++)for(let dx=-r;dx<=r&&!found;dx++)for(let dz=-r;dz<=r;dz++){
   if(Math.max(Math.abs(dx),Math.abs(dz))!==r)continue;
   const x=gx+dx*step,z=gz+dz*step;if(free(x,z)){found=key(x/step,z/step);break}
  }
  if(found)goal=found;
 }
 const [gex,gez]=pos(goal);const open=[{k:start,f:0}],came=new Map(),gscore=new Map([[start,0]]),closed=new Set();
 let guard=0;
 while(open.length&&guard++<18000){
  let bi=0;for(let q=1;q<open.length;q++)if(open[q].f<open[bi].f)bi=q;const cur=open[bi];open[bi]=open[open.length-1];open.pop();if(closed.has(cur.k))continue;
  if(cur.k===goal){const path=[];let k=goal;while(k!==start){path.push(pos(k));k=came.get(k);if(!k)break}return path.reverse()}
  closed.add(cur.k);const [x,z]=pos(cur.k);
  for(const [dx,dz] of dirs){const nx=x+dx*step,nz=z+dz*step,nk=key(nx/step,nz/step);
   if(closed.has(nk)||!free(nx,nz))continue;
   if(dx&&dz&&(!free(x+dx*step,z)||!free(x,z+dz*step)))continue;
   const ng=gscore.get(cur.k)+(dx&&dz?1.414:1);
   if(ng<(gscore.get(nk)??Infinity)){came.set(nk,cur.k);gscore.set(nk,ng);open.push({k:nk,f:ng+Math.hypot(gex-nx,gez-nz)/step})}
  }
 }
 return [];
}
function goNav(n,tx,tz,sp,dt){
 const _tk=tx+','+tz;if(!n.nav||n.navTarget!==_tk||(!n.nav.length&&performance.now()-(n.navAt||0)>700)){
  n.nav=navPath(n.o.position.x,n.o.position.z,tx,tz);n.navTarget=_tk;n.navAt=performance.now();
 }
 while(n.nav.length&&Math.hypot(n.nav[0][0]-n.o.position.x,n.nav[0][1]-n.o.position.z)<.55)n.nav.shift();
 if(!n.nav.length){n.o.position.y=0;return 0}
 const [wx,wz]=n.nav[0],dx=wx-n.o.position.x,dz=wz-n.o.position.z,d=Math.hypot(dx,dz),s=Math.min(d,sp*dt);
 const nx=n.o.position.x+dx/d*s,nz=n.o.position.z+dz/d*s;
 // Ostateczna kontrola kolizji przy każdym kroku NPC; nie pozwala wejść w ścianę,
 // nawet gdy trasa została wcześniej unieważniona przez zmianę geometrii.
 if(okf(nx,nz)){n.o.position.x=nx;n.o.position.z=nz;}
 else {n.nav=null;n.navTarget=null;n.o.position.y=0;return 0;}
 n.o.rotation.y=Math.atan2(dx,dz);
 n.o.position.y=Math.abs(Math.sin(S.t*8+(n.o.userData.ph||0)))*.07;return 0;
}
/* Otwarty przesmyk przy rurach i rynnach: przejście za końcami regałów 1 i 2.
   Usuwamy wyłącznie małe, osierocone prostokąty kolizji w tym pasie;
   regały, rury, rynny i ściany pozostają na swoich miejscach.
   Korytarz jest wspólny dla obu kierunków ruchu. */
(function(){
 const x0=13.05,x1=17.35,z0=-18.28,z1=-17.48;
 for(let i=BL.length-1;i>=0;i--){
  const b=BL[i];
  const hit=b[0]<x1&&b[1]>x0&&b[2]<z1&&b[3]>z0;
  const w=b[1]-b[0],d=b[3]-b[2];
  // Duże obrysy ścian i granic hali nie są ruszane.
  if(hit&&w<4.2&&d<3.0)BL.splice(i,1);
 }
})();
const okP=(x,z)=>{if(!ok(x,z))return 0;/* wąskie przejście za końcami regału 1 i 2 – mniejszy obrys postaci, bez zmiany kolizji samych regałów */const aisle=x>14.45&&x<15.75&&z>-15.65&&z<-14.55;const r=aisle?.18:.3;const cl=(a,b)=>ok(a+r,b)&&ok(a-r,b)&&ok(a,b+r)&&ok(a,b-r);return cl(x,z)||!cl(P.x,P.z)};
const okf=(x,z)=>{
 // Wąskie dojście do Regału 1 od strony rur/rynien przy tylnej ścianie.
 // W tym wyłącznie korytarzu zmniejszamy zapas obrysu postaci,
 // pozostawiając sprawdzanie rzeczywistych prostokątów kolizji przez ok().
 const aisleToRack1=x>14.45&&x<15.75&&z>-15.65&&z<-14.55;
 if(aisleToRack1){
  const r=.18;
  return ok(x,z)&&ok(x+r,z)&&ok(x-r,z)&&ok(x,z+r)&&ok(x,z-r);
 }
 return ok(x,z)&&ok(x+.85,z)&&ok(x-.85,z)&&ok(x,z+.85)&&ok(x,z-.85);
};
const fkPen=(x,z)=>(ok(x,z)?0:1)+(ok(x+.85,z)?0:1)+(ok(x-.85,z)?0:1)+(ok(x,z+.85)?0:1)+(ok(x,z-.85)?0:1);
function gateAssist(s,dt){if(Math.abs(FK.v)<.2||Math.abs(FK.z-3.9)>3.5||FK.x<15.9||FK.x>21.1)return;const t=Math.max(17.25,Math.min(19.75,FK.x)),d=t-FK.x;if(d)FK.x+=Math.sign(d)*Math.min(Math.abs(d),3*dt);if(Math.abs(s)<.1){const e=Math.atan2(Math.sin(2*FK.h),Math.cos(2*FK.h))/2;if(Math.abs(e)<.6){const c=Math.sign(e)*Math.min(Math.abs(e),1.2*dt);FK.h-=c;yaw-=c}}}
function driveFK(f,s,dt){gateAssist(s,dt);FK.v+=((FK.gas>0?f*(f>0?8:4)*fkSpd():0)-FK.v)*Math.min(1,dt*2.5);const dh=-s*1.7*dt*Math.max(-1,Math.min(1,FK.v/3));FK.h+=dh;yaw+=dh;const dx=-Math.sin(FK.h)*FK.v*dt,dz=-Math.cos(FK.h)*FK.v*dt;const inV=fkVsVeh(FK.x,FK.z,FK.h),inF=fkVsFk(FK.x,FK.z,FK.h),pen0=fkPen(FK.x,FK.z);const mvOK=(nx,nz)=>{const pn=fkPen(nx,nz);return (pn===0||pn<pen0)&&(inF||!fkVsFk(nx,nz,FK.h))&&(inV||!fkVsVeh(nx,nz,FK.h))};if(mvOK(FK.x+dx,FK.z))FK.x+=dx;else FK.v*=.6;if(mvOK(FK.x,FK.z+dz))FK.z+=dz;else FK.v*=.6;P.x=FK.x;P.z=FK.z}
function fork(){if(S.over||bendOpen||PJ.on)return;au();if(FK.on){if(bagN()>baseCap())return toast('Najpierw odłóż towar z rąk – pieszo uniesiesz max '+baseCap()+' szt.');FK.on=0;CAP=baseCap();FK.v=0;if(!PERSON_VIEWS.some(x=>x[0]===viewMode)){viewMode='back';thirdPerson=true;frontView=false;}P.x=FK.x+Math.cos(FK.h)*1.6;P.z=FK.z-Math.sin(FK.h)*1.6;if(!ok(P.x,P.z)){P.x=FK.x;P.z=FK.z}const n=Object.values(FK.load).reduce((a,b)=>a+b,0);toast(n?'Zsiadłeś z wózka. '+n+' szt. materiałów pozostaje na widłach.':'Zsiadłeś z wózka.')}else{const nf=nearFK();if(nf){FK=nf;FK.on=1;CAP=fkCap();yaw=FK.h;playerAvatar.visible=false;if(!VEHICLE_VIEWS.some(x=>x[0]===viewMode)){viewMode='vBack';thirdPerson=true;}toast('Wózek widłowy 2 t: ładunek zostaje na widłach także po zejściu. W/S jazda, A/D skręt, Q odłóż przy regale, V – widok z kabiny / zza wózka.')}else toast('Podejdź do wózka widłowego (E).')}}
/* ===== PALECIAK – ręczny wózek paletowy: przewóz drobnych towarów (bez łaci/kontrłat) ===== */
const PJ={x:16.0,z:-3.0,h:0,v:0,on:0,load:{}};
const pjN=()=>Object.values(PJ.load).reduce((a,b)=>a+b,0),pjCap=()=>12;
let pjG=null,pjLoadG=null,pjCount=-1;
function pjSyncLoad(){const n=pjN();if(n===pjCount||!pjLoadG)return;pjCount=n;while(pjLoadG.children.length){const c=pjLoadG.children[0];pjLoadG.remove(c);if(c.geometry)c.geometry.dispose();if(c.material)c.material.dispose()}
 const m=Math.min(n,12);if(!m)return;box(.95,.09,1.05,0x9b774c,0,.02,0,pjLoadG);[-.35,.35].forEach(x=>box(.1,.09,1.05,0x765638,x,.02,0,pjLoadG));
 for(let i=0;i<m;i++){const bx=(i%3-1)*.27,by=.09+Math.floor(i/3)*.26,bz=(Math.floor(i/3)%2-.5)*.38;box(.22,.2,.22,[0x8a6a48,0x6a5a3a,0x9c7a50,0x7a5c3e][i%4],bx,by,bz,pjLoadG)}}
function pjBuild(){pjG=new THREE.Group();pjG.position.set(PJ.x,0,PJ.z);scene.add(pjG);
 const fb=new THREE.Group();pjG.add(fb);
 box(.07,.05,1.15,0x9aa2a8,-.26,.1,-.62,fb);box(.07,.05,1.15,0x9aa2a8,.26,.1,-.62,fb);
 box(.09,.09,.5,0x666e74,-.26,.16,-.35,fb);box(.09,.09,.5,0x666e74,.26,.16,-.35,fb);
 box(.5,.42,.45,0xe3b01a,0,.35,.45,fb);box(.07,.95,.07,0x17191c,0,.75,.62,fb);box(.07,.07,.55,0x17191c,.28,.95,.4,fb);
 const gg=new THREE.Group();pjG.add(gg);pjLoadG=new THREE.Group();pjLoadG.position.set(0,.3,-.7);pjG.add(pjLoadG);pjSyncLoad();
 if(window.ghLoadGLB)window.ghLoadGLB('sztaplarka','pallet_jack.glb').then(function(e){if(!e||!e.scene||!pjG)return;const sc=e.scene.clone();
  const bb=new THREE.Box3().setFromObject(sc),sz=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z,1e-4),k=1.3/sz;sc.updateMatrixWorld(true);{const c=bb.getCenter(new THREE.Vector3()),lim=bb.min.y+(bb.max.y-bb.min.y)*.75,v=new THREE.Vector3();let hx=0,hz=0,n=0;sc.traverse(o=>{const a=o.isMesh&&o.geometry.attributes.position;if(a)for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);if(v.y>lim){hx+=v.x-c.x;hz+=v.z-c.z;n++}}});if(n)gg.rotation.y=-Math.round(Math.atan2(hx,hz)/(Math.PI/2))*Math.PI/2}sc.scale.setScalar(k);
  sc.position.set(-(bb.min.x+bb.max.x)/2*k,-bb.min.y*k+.13,-(bb.min.z+bb.max.z)/2*k);gg.add(sc);gg.visible=true;fb.visible=false})}
function pjVsFk(x,z){return FKS.some(f=>Math.hypot(x-f.x,z-f.z)<1.9)}
function drivePJ(f,s,dt){PJ.v+=((f>0?f*4.4:f*2.4)-PJ.v)*Math.min(1,dt*3);PJ.h+=-s*1.9*dt*Math.max(-1,Math.min(1,PJ.v/2));yaw=PJ.h;
 const dx=-Math.sin(PJ.h)*PJ.v*dt,dz=-Math.cos(PJ.h)*PJ.v*dt;
 if(okf(PJ.x+dx,PJ.z)&&!pjVsFk(PJ.x+dx,PJ.z)&&!vehHit(PJ.x+dx,PJ.z,.3))PJ.x+=dx;else PJ.v*=.3;
 if(okf(PJ.x,PJ.z+dz)&&!pjVsFk(PJ.x,PJ.z+dz)&&!vehHit(PJ.x,PJ.z+dz,.3))PJ.z+=dz;else PJ.v*=.3;
 pjG.position.set(PJ.x,window.__fkh?window.__fkh(PJ.x,PJ.z):0,PJ.z);pjG.rotation.y=PJ.h;
 P.x=PJ.x+Math.sin(PJ.h)*.95;P.z=PJ.z+Math.cos(PJ.h)*.95}
function pjToggle(){if(S.over||bendOpen)return;au();
 if(PJ.on){PJ.on=0;PJ.v=0;P.x=PJ.x+Math.sin(PJ.h)*1.4;P.z=PJ.z+Math.cos(PJ.h)*1.4;if(!ok(P.x,P.z)){P.x=PJ.x;P.z=PJ.z}const n=pjN();toast(n?'Zsiadłeś z paleciaka. '+n+' szt. ładunku zostaje na nim.':'Zsiadłeś z paleciaka.');return}
 if(FK.on)return toast('Najpierw zsiądź z wózka widłowego (F).');
 if(Math.hypot(P.x-PJ.x,P.z-PJ.z)>2.4)return toast('Podejdź do paleciaka i naciśnij J.');
 PJ.on=1;PJ.h=yaw;toast('Paleciak: W/S pchanie, A/D skręt, E/Q – załadunek (max '+pjCap()+'). J – zejdź.')}
const ZPJ={k:'pj',x:PJ.x,z:PJ.z,r:2.6,kind:'pj'};Z.push(ZPJ);
pjBuild();
let punchT=0;const fist=new THREE.Group();
// Gładka dłoń pierwszoosobowa: obły przedramię, nasada dłoni, kciuk i palce zamiast kanciastych pudełek.
const skinHand=new THREE.MeshStandardMaterial({color:0xc98b65,roughness:.82,metalness:0,side:THREE.DoubleSide,transparent:false,depthWrite:true});
skinHand.needsUpdate=true;
const armMesh=new THREE.Mesh(new THREE.CylinderGeometry(.072,.105,.48,24,1,true),skinHand);armMesh.rotation.x=Math.PI/2;armMesh.position.set(0,-.075,.20);fist.add(armMesh);
const wrist=new THREE.Mesh(new THREE.SphereGeometry(1,24,18),skinHand);wrist.scale.set(.092,.075,.105);wrist.position.set(0,-.005,-.025);fist.add(wrist);
const palm=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),skinHand);palm.scale.set(.112,.078,.145);palm.position.set(0,.018,-.105);fist.add(palm);
const makeHandCapsule=(radius,length,segments=12)=>{
 const g=new THREE.Group();
 const shaft=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,length,segments),skinHand);
 g.add(shaft);
 const capGeo=new THREE.SphereGeometry(radius,segments,10);
 const top=new THREE.Mesh(capGeo,skinHand),bottom=new THREE.Mesh(capGeo,skinHand);
 top.position.y=length/2;bottom.position.y=-length/2;g.add(top,bottom);
 return g;
};
const finger=(x,y,z,sx,sy,sz,rz=0)=>{const m=makeHandCapsule(.027,.105,12);m.scale.set(sx,sy,sz);m.position.set(x,y,z);m.rotation.set(Math.PI/2,0,rz);fist.add(m);return m};
// Cztery naturalnie zagięte palce i osobny kciuk, z delikatnie zaokrąglonymi końcówkami.
finger(-.075,.015,-.205,.82,.86,.82,-.12);finger(-.025,.025,-.235,.84,.92,.82,-.04);finger(.028,.022,-.23,.82,.9,.8,.05);finger(.075,.005,-.205,.78,.82,.78,.13);
const thumb=makeHandCapsule(.032,.105,14);thumb.scale.set(.9,.95,.9);thumb.position.set(-.112,-.018,-.105);thumb.rotation.set(Math.PI/2,-.18,-.72);fist.add(thumb);
fist.position.set(.48,-.48,-.72);cam.add(fist);fist.visible=!thirdPerson;
fist.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material=skinHand;o.material.side=THREE.DoubleSide;o.material.transparent=false;o.material.depthWrite=true;o.material.needsUpdate=true;}});
// Narzędzia z dolnego paska — modele 3D przypięte do dłoni kamery.
let selectedQuickTool='';const heldToolGroup=new THREE.Group();fist.add(heldToolGroup);
function makeHeldTool(id){const g=new THREE.Group();const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.72,metalness:.12});
 const add=(geo,color,pos,rot)=>{const m=new THREE.Mesh(geo,mat(color));m.position.set(...pos);if(rot)m.rotation.set(...rot);g.add(m);return m};
 if(id==='tape'){add(new THREE.TorusGeometry(.105,.035,10,24),0xf0c62e,[0,.15,-.17],[Math.PI/2,0,0]);add(new THREE.CylinderGeometry(.045,.045,.045,16),0x333b45,[0,.15,-.17],[Math.PI/2,0,0]);}
 if(id==='pen'){add(new THREE.CylinderGeometry(.018,.014,.34,10),0x1767c5,[0,.16,-.18],[0,0,-.12]);add(new THREE.ConeGeometry(.018,.06,10),0x252a32,[.021,-.04,-.18],[0,0,-.12]);add(new THREE.CylinderGeometry(.022,.022,.045,10),0xd6dce4,[0,.32,-.18],[0,0,-.12]);}
 if(id==='wz'){add(new THREE.BoxGeometry(.27,.36,.025),0xf0eee4,[0,.15,-.19],[0,0,-.12]);add(new THREE.BoxGeometry(.19,.018,.008),0x2d6eaa,[0,.25,-.171],[0,0,-.12]);for(let i=0;i<3;i++)add(new THREE.BoxGeometry(.18,.008,.008),0x69727b,[0,.17-i*.055,-.171],[0,0,-.12]);}
 if(id==='measure'){add(new THREE.BoxGeometry(.19,.16,.075),0xe6b51e,[0,.14,-.18],[0,0,-.1]);add(new THREE.BoxGeometry(.12,.018,.012),0x242a31,[0,.14,-.135],[0,0,-.1]);add(new THREE.BoxGeometry(.23,.018,.012),0xe9cf54,[.18,.14,-.18],[0,0,-.1]);}
 return g;}
const quickToolModels={tape:makeHeldTool('tape'),pen:makeHeldTool('pen'),wz:makeHeldTool('wz'),measure:makeHeldTool('measure')};
Object.values(quickToolModels).forEach(g=>{g.visible=false;heldToolGroup.add(g)});
window.selectQuickTool=function(id){selectedQuickTool=quickToolModels[id]?id:'';Object.entries(quickToolModels).forEach(([k,g])=>g.visible=k===selectedQuickTool);fist.visible=!thirdPerson;document.querySelectorAll('#quickInventory .qslot').forEach(el=>el.classList.toggle('active',el.dataset.tool===selectedQuickTool||(el.dataset.tool==='empty'&&!selectedQuickTool)));};
window.selectQuickTool('');
function punch(){if(S.over||bendOpen||helpOpen||FK.on||PJ.on||punchT>0)return;au();punchT=.32;
 if(!thirdPerson){fist.visible=true;fist.position.set(.48,-.48,-.72);fist.rotation.set(0,0,0);
  fist.traverse(o=>{if(o.isMesh){o.visible=true;o.material=skinHand;o.material.needsUpdate=true;}});}
 else{fist.visible=false;}
 avatarArms[1].rotation.x=0;tone(180,.07,'square',.07,95);setTimeout(punchHit,110)}
function jump(){if(S.over||bendOpen||helpOpen||FK.on||PJ.on||JY>(window.__plH||0)+.01)return;au();JV=5.2;
 /* wskakiwanie na palety / łaty / płyty: skok dobiera siłę do platformy przed graczem */
 try{const fx=-Math.sin(yaw),fz=-Math.cos(yaw);for(const b of (window.__PLAT||[])){if(!(b.top>JY+.35))continue;
  const qx=Math.max(b[0],Math.min(b[1],P.x)),qz=Math.max(b[2],Math.min(b[3],P.z)),vx=qx-P.x,vz=qz-P.z,d=Math.hypot(vx,vz);
  if(d<1.15&&d>.001&&(vx*fx+vz*fz)/d>.3)JV=Math.max(JV,Math.min(7.9,Math.sqrt(28*(b.top+.2-JY))))}}catch(e){}
 tone(380,.12,'sine',.08,560)}
/* petla */
function update(dt){S.t+=dt;if((S.buffT||0)>0){S.buffT=Math.max(0,S.buffT-dt);if(S.buffT===0){S.buffM=1;toast('Bonus energii się skończył.');}}
 if(FK.on&&Math.abs(FK.v||0)>.35){
  S.skillForkAcc=(S.skillForkAcc||0)+dt;
  S.skillForkTotal=(S.skillForkTotal||0)+dt;
  while(S.skillForkAcc>=60){S.skillForkAcc-=60;awardSkillPoints(1,'Jazda sztaplarką');}
 }if(punchT>0){punchT=Math.max(0,punchT-dt);const k=1-punchT/.32;const swing=Math.sin(Math.min(1,k*2)*Math.PI/2);if(!thirdPerson){fist.position.set(.48,-.48,-.72-.28*swing);fist.rotation.x=-.18*Math.sin(k*Math.PI)}else{fist.visible=false;avatarArms[1].rotation.x=-1.25*swing;avatarArms[1].rotation.z=-.12*swing}if(punchT<=0){fist.visible=!thirdPerson;fist.position.set(.48,-.48,-.72);fist.rotation.set(0,0,0);
 fist.traverse(o=>{if(o.isMesh){o.visible=true;o.material=skinHand;o.material.needsUpdate=true;}});
 avatarArms[1].rotation.set(0,0,0)}}const mult=mar.on?.4:1;
// Pracownicy od czasu do czasu rzucają krótkie teksty nad głowami.
WK.forEach(w=>{if(w.talkLeft>0){w.talkLeft-=dt;if(w.talkLeft<=0&&w.talkSprite){w.o.remove(w.talkSprite);w.talkSprite.material.map.dispose();w.talkSprite.material.dispose();w.talkSprite=null;}}else if((w.talkNext-=dt)<=0)workerTalk(w)});

if(!(window.__gateBlock&&window.__gateBlock())&&(S.nKl=(S.nKl===undefined?15:S.nKl)-dt)<=0){S.nKl=rnd(40,70);if(S.npcs.filter(q=>q.cl).length<2&&S.gh<15){const cols=[0x6a7a3a,0x7a4a2a,0x3a5a7a,0x8a6a2a,0x5a3a6a],hairs=[0x3a2a1a,0x222222,0x8a6a3a,0x999999];const o=person(cols[Math.floor(Math.random()*cols.length)],"Klient",hairs[Math.floor(Math.random()*hairs.length)],"#3a5a3a");o.position.set(-9.6,0,.5);const ke=klNew();if(ke){o.position.set(-9.6,0,.5);S.npcs.push({o,f:"Klient",cl:1,w:0,kid:ke.id,kname:ke.name})}else{scene.remove(o);disposeObj(o)}}}
if(!(window.__gateBlock&&window.__gateBlock())&&(S.nWZ-=dt)<=0){S.nWZ=rnd(35,55);if(S.orders.length<5&&S.gh<15){const free=['Monika','Marcel'].filter(nm=>!S.npcs.some(q=>q.f===nm)&&(nm!=='Monika'||S.gh>=8));if(free.length){const f=free[Math.floor(Math.random()*free.length)];const o=f=="Monika"?person(0xc0508a,"Monika",0x5a3018,"#6a2a4a",1,{skin:0xf0c6a0,pants:0x3a2f45,shoes:0x1a1520,dress:1}):person(0x1a1a2a,"Marcel",0x222222,"#1a2a3a",1,{skin:0xe8b48a,pants:0x224488,shoes:0x151515,beard:true,mustache:true,beardColor:0x222222});o.position.set(-9.6,0,.5);S.npcs.push({o,f,w:0})}}}
S.npcs=S.npcs.filter(n=>{
 const M_=n.f==='Monika';
 if(n.cl&&n.br===undefined)n.br=Math.random()<.5?0:1; // klient: 0 = magazyn, 1 = blacharnia
 const _ck=(n.cl?1:0)+'|'+n.br+'|'+((B.ph==='park'&&bus.visible)?1:0);let stops;if(n._stk===_ck&&n._stops){stops=n._stops}else{
 const T=[
  {x:-13.4,z:1.25,w:5,face:-Math.PI/2,say:M_?'Dzień dobry! Chciałabym złożyć zamówienie.':'Dzień dobry, mam zamówienie do odbioru.',order:1,desk:1},
  {x:-9.0,z:1.4,via:1},{x:-4,z:6.5,via:1},{x:8,z:6.5,via:1},{x:18.5,z:6,via:1},
  {x:19.3,z:-2.5,w:4,say:M_?'Idę po towar na magazyn.':'Biorę materiały z magazynu.'},
  {x:18.5,z:6,via:1},{x:13,z:8,via:1},{x:13.2,z:21,via:1},
  {x:12.4,z:21.6,w:4,say:M_?'Odbieram gotowe obróbki, dziękuję!':'Odbieram obróbki, dzięki panowie!'},
  {x:12.6,z:21.3,via:1},
  {x:13.2,z:21,via:1},{x:13,z:8,via:1},{x:-4,z:6.5,via:1},
  {x:-9.6,z:.5,exit:1,say:M_?'Dziękuję, wszystko odebrane. Do widzenia!':'Wszystko mam. Do zobaczenia!'}];
 // Po biurze klient idzie albo na magazyn po odbiór, albo do blacharni (losowo), potem wychodzi.
 const CL_SAY={0:'Dzień dobry, przyszedłem po odbiór zamówienia.',5:'Odbieram towar z magazynu.',9:'Odbieram swoje obróbki, dzięki!',14:'Dziękuję, wszystko mam. Do widzenia!'};
 const route=n.cl?(n.br===1?[0,1,2,3,7,8,9,10,11,12,13,14]:[0,1,2,3,4,5,6,7,13,14]):[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14];
 stops=route.map(i=>{const q=T[i];if(!n.cl)return q;const r={...q};if(CL_SAY[i])r.say=CL_SAY[i];if(i===0)delete r.order;
  if(i===(n.br===1?9:5))r.take=['rynna','blacha','paleta'][Math.floor(Math.random()*3)];return r});
 if(n.cl){const last=stops.pop();const mid=[];
  if(B.ph==='park'&&bus.visible){const ry=bus.rotation.y,fx=Math.sin(ry),fz=Math.cos(ry),sx=Math.cos(ry),sz=-Math.sin(ry);
    /* klient podchodzi do tyłu busa (twarzą do auta) i wrzuca towar przez tylne drzwi */
    let st=null;for(const d of [3.7,4.1,4.6])for(const l of [0,.7,-.7]){const x=bus.position.x-fx*d+sx*l,z=bus.position.z-fz*d+sz*l;if(!st&&(typeof wFree!=='function'||wFree(x,z)))st={x,z}}
    mid.push(st?{x:st.x,z:st.z,w:3,face:ry,say:'ładuję zamówienie do auta…',bus:1}:{x:bus.position.x+Math.cos(ry)*2.5,z:bus.position.z-Math.sin(ry)*2.5,w:3,say:'ładuję zamówienie do auta…',bus:1})}
  mid.push({x:-10.6,z:33.2,w:4,exit:1,say:last.say||'Do widzenia!'});stops.push(...mid)}
 n._stk=_ck;n._stops=stops}
 const clr=()=>{if(n.talkSprite){n.o.remove(n.talkSprite);n.talkSprite.material.map.dispose();n.talkSprite.material.dispose();n.talkSprite=null}};
 const go2=q=>{n.tx=q.x;n.tz=q.z;n.path=null;n.pathIndex=0;n.stuck=0;n.retryPath=0;n.ph=0;n.sk=0;if(q.exit){clr();n.talkSprite=customerTalk(n.o,q.say)}};
 if(n.st===undefined){n.st=0;go2(stops[0])}
 const sp=stops[n.st]||stops[n.st=stops.length-1];/* trasa mogla sie skrocic po odjezdzie busa */
 if(n.ph===0){
  n.sk+=dt;
  let arr=workerGo(n,dt,2.4);
  if(!arr&&n.sk>15){if(wFree(sp.x,sp.z)){n.o.position.x=sp.x;n.o.position.z=sp.z}arr=true}
  if(arr){
   if(sp.exit){klDone(n);clr();scene.remove(n.o);disposeObj(n.o);return 0}
   if(sp.via){n.st++;go2(stops[n.st])}
   else{n.ph=1;n.w=sp.w*rnd(1.7,2.5)+3;clr();n.talkSprite=customerTalk(n.o,sp.say);if(sp.take){setCarry(n.o,sp.take);n.o.userData.carryKind=sp.take;klDone(n)}if(sp.bus){setCarry(n.o,null);busLoad(n.o.position.x,n.o.position.z)}if(sp.face!==undefined)n.o.rotation.y=sp.face;if(sp.desk){const si=(n.cl?[0,1]:[2,3]).find(k=>!seatTaken(k,n));if(si!==undefined){n.seat=si;n.o.position.set(SEATS[si].x,0,SEATS[si].z);n.o.rotation.y=SEATS[si].r;sitPose(n.o,true,si<2?'lap':'desk');n.w+=rnd(6,10)}}if(sp.order&&mkOrder(n.f)){ping();toast('Nowy dokument WZ od: '+n.f)}}
  }
 }else if((n.w-=dt)<=0){clr();if(n.seat!==undefined){sitPose(n.o,false);n.o.position.set(-13.45,0,SEATS[n.seat].z);n.seat=undefined}n.st++;go2(stops[n.st])}
 return 1;
});
S.orders=S.orders.filter(o=>{if((o.t-=dt)<=0){S.rep-=8;toast('WZ-'+o.id+' przeterminowane! -8 reputacji');return 0}return 1});
/* BUS */
{const need=S.orders.length>0||mar.on;
 if(B.ph=='park'){B.t=need?0:B.t+dt;if(B.t>4&&TRAF.start('bus',()=>TRAF.fnPoses(s=>routeAt(BUS_OUT,s),BUS_OUT.len,1),TRAF.dimsBus())){B.ph='out';B.t=0;B.s=0}}
 else if(B.ph=='away'){bus.visible=false;B.t=(need&&!(window.__gateBlock&&window.__gateBlock()))?B.t+dt:0;if(B.t>2&&TRAF.start('bus',()=>TRAF.fnPoses(s=>routeAt(BUS_IN,s),BUS_IN.len,1),TRAF.dimsBus())){newVan();B.ph='in';B.s=0;B.t=0;bus.visible=true;placeBus(routeAt(BUS_IN,0));toast('Bus klienta wjeżdża na plac.')}}
 else{const r=B.ph=='in'?BUS_IN:BUS_OUT,q=routeAt(r,B.s),bsp=(q[1]<42?4.5:9);let badv=bsp*dt;
 /* bus staje przed autem, TIR-em, wózkiem i każdą postacią na drodze */
 if(TRAF.holdAlong('bus',TRAF.dimsBus(),[bus.position.x,bus.position.z,Math.sin(bus.rotation.y),Math.cos(bus.rotation.y)],dd=>routeAt(r,Math.min(r.len,B.s+dd)),bsp,dt))badv=0;
 B.s=Math.min(r.len,B.s+badv);placeBus(routeAt(r,B.s));if(B.s>=r.len){TRAF.release('bus');if(B.ph=='in'){B.ph='park';B.t=0}else B.ph='away'}}}
/* TIR */
if(schedDue()&&(tr.ph!='none'||TRAF.start('truck',()=>TRAF.fnPoses(s=>tpAt(TP.office,s),tpLen(TP.office),1.2),[6.9,1.55]))){if(tr.ph=='none'){schedTake();tr.ph='arr';tr.dest='office';tr.back=Math.random()<.5?1:0;tr.path=TP[tr.dest];tr.len=tpLen(tr.path);tr.s=0;{const q=tpAt(tr.path,0);tr.ry=tr.back?Math.atan2(-q[2],-q[3]):Math.atan2(q[2],q[3])}{const zz=Z.find(o=>o.k=='tir');zz.x=TZ[tr.dest][0];zz.z=TZ[tr.dest][1]}tr.veh=S.curType||"tir";tr.tot=null;tr.snap=1;veh=tr.veh=="hds"?hds:tr.veh=="lemar"?lemar:tir;tir.visible=lemar.visible=hds.visible=false;veh.visible=true;if(tr.veh!='tir')window.ghLoadRandom("dostawcy").then(function(entry){if(entry&&window.__GH_DELIVERY_GRP){var grp=window.__GH_DELIVERY_GRP;while(grp.children.length){grp.remove(grp.children[0])}var sc=entry.scene.clone();sc.traverse(function(o){if(o.name&&/asphalt|renderbox|shadow/i.test(o.name))o.visible=false});var tk=entry.len>0.1?(12.0/entry.len):1;sc.scale.setScalar(tk);sc.position.set(-entry.cx*tk,-entry.miny*tk+.135,-entry.cz*tk);grp.add(sc);grp.visible=true;grp.position.copy(veh.position);grp.rotation.copy(veh.rotation);veh.visible=false;veh=grp;
if(tr.veh=='tir'){var bb2=new THREE.Box3().setFromObject(sc),sw=bb2.max.x-bb2.min.x,sh=bb2.max.y-bb2.min.y,sl=bb2.max.z-bb2.min.z,cy2=(bb2.max.y+bb2.min.y)/2,cz2=(bb2.max.z+bb2.min.z)/2;
var rp=new THREE.Mesh(new THREE.PlaneGeometry(sw*.95,sh*.6),new THREE.MeshBasicMaterial({map:budmatRearTexture(),side:THREE.DoubleSide}));rp.position.set(0,cy2,bb2.min.z-.03);rp.rotation.y=Math.PI;grp.add(rp);
[1,-1].forEach(s=>{var sm=new THREE.Mesh(new THREE.PlaneGeometry(sl*.85,sh*.55),new THREE.MeshBasicMaterial({map:budmatSideTexture(s>0),side:THREE.DoubleSide}));sm.position.set(s*(sw/2+.02),cy2,cz2);sm.rotation.y=s>0?-Math.PI/2:Math.PI/2;grp.add(sm)})}}});tr.mode=tr.veh=='hds'&&Math.random()<.5?'load':'unload';
if(tr.veh=='tir'||tr.veh=='lemar'){tr.items=tr.veh=='lemar'?{papa:ri(3,5),f7016:ri(1,3),f8017:ri(1,3),f9005:ri(1,2)}:{rynna:ri(3,4),haki:ri(8,12)};tr.tot={...tr.items};toast(tr.veh=='lemar'?'TIR Lemar wjeżdża bramą – rozładunek pod biurem!':'TIR Budmat wjeżdża bramą – rozładunek pod biurem!')}
else{const ks=['laty','kontrlaty','tile'].sort(()=>Math.random()-.5).slice(0,ri(2,3));tr.items={};ks.forEach(k=>tr.items[k]=k=='tile'?ri(2,4):ri(3,7));tr.tot={...tr.items};
 toast(tr.mode=='load'?'HDS przyjechał po załadunek – podaj mu towar z listy (E)!':'HDS przywiózł towar – zdejmij go dźwigiem/ręcznie (E)!')}}else S.nTIR=8}
if(tr.ph=='arr'){let adv=7*dt;if(truckBlocked()){tr.yt=(tr.yt||0)+dt;if(tr.yt<3.5)adv=0}else tr.yt=0;
 if(adv>0&&TRAF.holdAlong('truck',TRAF.dimsTruck(),[veh.position.x,veh.position.z,Math.sin(veh.rotation.y),Math.cos(veh.rotation.y)],dd=>tpAt(tr.path,Math.min(tr.len,tr.s+dd)),7,dt))adv=0;
 tr.s+=adv;tirMove(Math.min(tr.s,tr.len),tr.back);if(tr.back&&(tr.beep-=dt)<=0){tone(1000,.2,'square',.08);tr.beep=.5}if(tr.s>=tr.len){TRAF.release('truck');tr.ph='park';tr.t=200;toast(tr.veh=='tir'?'Budmat TIR przyjechał – rozładunek przy biurze (E)!':tr.veh=='lemar'?'Lemar TIR przyjechał – rozładunek przy biurze (E)!':(tr.mode=='load'?'HDS przyjechał – podaj towar z listy (E)!':'HDS przywiózł towar – zdejmij go (E)!'))}}
else if(tr.ph=='park'){if(((tr.t-=dt)<=0||!left())&&TRAF.start('truck',()=>TRAF.fnPoses(s=>tpAt(tr.path,s),tr.len,1.2),[6.9,1.55])){const nmv=vname();if(left()){S.rep-=5;toast(nmv+(tr.mode=='load'?' odjechał niezaładowany do końca! -5 reputacji':' odjechał z nierozładowanym towarem! -5 reputacji'))}else{S.score+=100;awardSkillPoints(2,'Zrealizowano dostawę');toast(nmv+(tr.mode=='load'?' załadowany! +100 zł':' rozładowany! +100 zł'))}tr.ph='out';tr.s=tr.len}}
else if(tr.ph=='out'){let adv=8*dt;if(truckBlocked()){tr.yt=(tr.yt||0)+dt;if(tr.yt<3.5)adv=0}else tr.yt=0;
 if(adv>0&&TRAF.holdAlong('truck',TRAF.dimsTruck(),[veh.position.x,veh.position.z,Math.sin(veh.rotation.y),Math.cos(veh.rotation.y)],dd=>tpAt(tr.path,Math.max(0,tr.s-dd)),8,dt))adv=0;
 tr.s-=adv;if(tr.s<=0){TRAF.release('truck');tr.ph="none";tir.position.set(4,0,111);tir.rotation.y=0;lemar.position.set(4,0,111);lemar.rotation.y=0;hds.position.set(4,0,111);hds.rotation.y=0;tir.visible=lemar.visible=hds.visible=false;veh=tir;if(window.__GH_DELIVERY_GRP){window.__GH_DELIVERY_GRP.visible=false;window.__GH_DELIVERY_GRP.position.set(10,0,111)}}else{tirMove(tr.s,tr.back)}}
/* dźwig HDS */
if(tr.veh=='hds'){const pk=tr.ph=='park',pu=HD.pulse>0;if(pu)HD.pulse-=dt;HD.legs.visible=pk;HD.crane.rotation.y+=((pk?(pu?Math.sin(S.t*6)*.9:Math.sin(S.t*.5)*.7):0)-HD.crane.rotation.y)*Math.min(1,dt*(pu?6:2));HD.grab.rotation.z=pk?Math.sin(S.t*(pu?6:1.3))*(pu?.15:.06):0;const l_=tr.ph=='park'?left():-1;if(HD.l!==l_){if(HD.l>=0&&l_>=0)HD.pulse=1.2;HD.l=l_}}
hdsCargo(dt);
/* Szef Marcin */
if(!(window.__gateBlock&&window.__gateBlock())&&(S.nMar-=dt)<=0){S.nMar=rnd(360,520);if(!mar.on){mar.on=1;mar.t=20+(S.duck?15:0);mar.done=0;mar.b=6;mar.st=0;mar.o=person(0x8b1a1a,'SZEF MARCIN',0x2c1c10,'#b00020',1.12,{skin:0xe8b48a,pants:0x33302c,shoes:0x1a1510});mar.o.position.set(-5,0,56);mar.sit=0;mar.seated=0;mar.lv=0;mar.areaStage=0;mar.wi=0;mar.w=null;{const si=[2,3].find(k=>!seatTaken(k,null));if(si!==undefined){mar.sit=1;mar.seatI=si;mar.t+=18;mar.w={o:mar.o,tx:-13.4,tz:SEATS[si].z,path:null,pathIndex:0,stuck:0,retryPath:0}}}siren();mar.n=8;marSay(S.duck?'Kto mi tu położył gumową kaczkę?!':marPick(MAR_IN));S.duck=0}}
if(mar.on){mar.t-=dt;/* Jednorazowe kwestie przy przejściu przez blacharnię i magazyn. */if(!mar.sit&&mar.areaStage===0&&mar.o&&mar.o.position.z<36){mar.areaStage=1;mar.n=11;marSay(marPick(MAR_BLA))}else if(!mar.sit&&mar.areaStage===1&&mar.o&&mar.o.position.z<17){mar.areaStage=2;mar.n=11;marSay(marPick(MAR_MAG))}if((mar.n-=dt)<=0){mar.n=8+Math.random()*4;marSay(marPick(mar.done?MAR_OK:MAR_NAG))}if(mar.b>0){mar.b-=dt;const _mbt='Szef Marcin: '+mar.msg;if($('mb').style.display!=='block')$('mb').style.display='block';if($('mb').textContent!==_mbt)$('mb').textContent=_mbt}else if($('mb').style.display!=='none')$('mb').style.display='none';
if(mar.sit){if(!mar.seated&&(workerGo(mar.w,dt,4)||mar.t<5)){mar.seated=1;mar.o.position.set(SEATS[mar.seatI].x,0,SEATS[mar.seatI].z);mar.o.rotation.y=SEATS[mar.seatI].r;sitPose(mar.o,true,'desk')}}else{const WP=[[-11.6,38.5],[-9,33],[-9,6.5],[-3,6.5]];if(marGo(WP[mar.wi][0],WP[mar.wi][1],dt)&&mar.wi<WP.length-1)mar.wi++}if(mar.t<=0){mar.on=0;$('mb').style.display='none';if(mar.done){S.score+=50;toast('Szef Marcin odchodzi zadowolony. +50 zł');marBye(marPick(MAR_BYE_OK))}else{S.rep-=15;toast('Szef Marcin: nic nie zrobiłeś! -15 reputacji');marBye(marPick(MAR_BYE_BAD))}}}
else if(mar.o&&mar.sit){if(mar.seated){sitPose(mar.o,false);mar.seated=0;mar.o.position.set(-13.45,0,SEATS[mar.seatI].z);Object.assign(mar.w,{tx:-5,tz:58,path:null,pathIndex:0,stuck:0,retryPath:0});mar.lv=0}mar.lv+=dt;if((workerGo(mar.w,dt,4)&&mar.o.position.z>46)||mar.lv>40){scene.remove(mar.o);disposeObj(mar.o);mar.o=null;mar.sit=0}}
else if(mar.o){mar.lv=(mar.lv||0)+dt;const arr=marGo(-5,58,dt);if((arr&&mar.o.position.z>46)||mar.lv>45){scene.remove(mar.o);disposeObj(mar.o);mar.o=null;mar.w=null;mar.lv=0}}
/* warsztat */
if((S.pr-=dt*mult*(WK[0].boost>0?2:1))<=0){S.pr=18;const need=[];S.orders.forEach(o=>o.lines.forEach(l=>{if(l.k.includes('|')&&l.n-l.d>(S.bin[l.k]||0))need.push(l.k)}));
if(need.length){const k=need[ri(0,need.length-1)],f='f'+k.split('|')[1];if(S.stock[f]>0){S.stock[f]--;S.bin[k]=(S.bin[k]||0)+1;S.bp=1;tone(160,.4,'sawtooth',.1,60);toast('Blacharze zagięli: '+nm(k))}}}
WK.forEach(w=>{if(w.pair)return;if((w.late&&w.hid)||w.entry)return;if(w.name==='Szymon'){if(SZ.ph==='idle'&&jobTick(w,dt,mult))return;w.o.position.y=WORKER_GROUND_OFFSET;return}
 if(jobTick(w,dt,mult))return;
 if(w.wait>0){w.wait-=dt;w.o.position.y=0;return}
 if(workerGo(w,dt,mult*(w.boost>0?1.5:1))){workerTarget(w)}});
S.bp=Math.max(0,S.bp-dt*2.2);blade.position.y=1.45-.35*Math.sin(S.bp*Math.PI);
{const A_=(window.__ANIM||[]).slice();if(window.__PROF){const Q=window.__PROF;A_.forEach((f,i)=>{const t0=performance.now();f(dt);const d=performance.now()-t0,k=i+': '+(f.name||f.toString().replace(/\s+/g,' ').slice(0,60)),e=Q.a[k]||(Q.a[k]={t:0,m:0});e.t+=d;if(d>e.m)e.m=d})}else A_.forEach(f=>f(dt))}
/* gracz */
if(!bendOpen&&!S.over){const f=(window.__keyDown('forward')||keys.ArrowUp?1:0)-(window.__keyDown('back')||keys.ArrowDown?1:0)-jv.y,s=(window.__keyDown('right')||keys.ArrowRight?1:0)-(window.__keyDown('left')||keys.ArrowLeft?1:0)+jv.x,sp=((window.__keyDown('run')||keys.ShiftRight)?9:6)*(1+.1*(S.upSpd||0))*(S.buffT>0?(S.buffM||1):1),sy=Math.sin(yaw),cy=Math.cos(yaw);
if(FK.on)driveFK(f,s,dt);else if(PJ.on)drivePJ(f,s,dt);else{window.__plY=JY;const nx=P.x+(-sy*f+cy*s)*sp*dt,nz=P.z+(-cy*f-sy*s)*sp*dt;if(!(window.__leafHit&&window.__leafHit(P.x,P.z,nx,P.z))&&!(window.__npcBlock&&window.__npcBlock(P.x,P.z,nx,P.z))&&okP(nx,P.z)&&(!blockHit(nx,P.z,.35)||blockHit(P.x,P.z,.35)))P.x=nx;if(!(window.__leafHit&&window.__leafHit(P.x,P.z,P.x,nz))&&!(window.__npcBlock&&window.__npcBlock(P.x,P.z,P.x,nz))&&okP(P.x,nz)&&(!blockHit(P.x,nz,.35)||blockHit(P.x,P.z,.35)))P.z=nz;window.__plY=undefined}}
if(PJ.on){const r=playerAvatar.userData.walkRig;if(r){r.al.rotation.x=r.ar.rotation.x=-.75}}
FKS.forEach(f=>{
 f.drivers.forEach((d,j)=>{d.visible=f.npc?j===f.npcD:(!!f.on&&thirdPerson&&j===selectedDriver);const o=window.__seat(FKS.indexOf(f));d.position.set(0,-.07+(f.glbOk?o.y:0),f.glbOk?o.z:0)});
 window.__seatUI(FK.on&&f===FK&&f.glbOk&&thirdPerson,FKS.indexOf(f),f===FK);
 f.mast.visible=f.glbOk?false:!(f.on&&!thirdPerson);
 if(f.glb)f.glb.visible=!(f.on&&!thirdPerson);
 f.doors.forEach(d=>{const target=(f.on||f.npc)?0:d.side*1.02;d.pivot.rotation.y+=(target-d.pivot.rotation.y)*Math.min(1,dt*7)});
 const heavyCount=Object.values(f.load).reduce((n,v)=>n+v,0);
 const targetLift=heavyCount>0?1.05:0;
 f.lift+=(targetLift-f.lift)*Math.min(1,dt*2.8);
 f.cargo.visible=heavyCount>0||f.lift>.04;
 f.cargo.position.y=f.lift;
 f.cargo.scale.set(1,1,1);
 f._y=(f._y||0)+((window.__fkh?window.__fkh(f.x,f.z):0)-(f._y||0))*Math.min(1,dt*10);f.fk.position.set(f.x,f._y,f.z);f.fk.rotation.y=f.h
});if(FK.on||PJ.on){JY=0;JV=0}else{const H=window.__platH?window.__platH(P.x,P.z,JY):0;window.__plH=H;if(JY>H+.001||JV>0){JV-=14*dt;JY+=JV*dt;if(JV<=0&&JY<=H){JY=H;JV=0}}else{JY=H;JV=0}}ZPJ.x=PJ.x;ZPJ.z=PJ.z;PCH+=((window.__ch?window.__ch(P.x,P.z):0)-PCH)*Math.min(1,dt*14);playerAvatar.position.set(P.x, JY+(window.__fh?window.__fh(P.x,P.z):0)-SITD+(window.__pfoot||0), P.z);playerAvatar.rotation.y=yaw+Math.PI;playerAvatar.visible=thirdPerson&&!FK.on;
if(FK.on){
 const fx=Math.sin(FK.h),fz=Math.cos(FK.h),baseY=FK._y||0;
 let tx=FK.x+fx*5.4*camDist,ty=baseY+2.8*camDist,tz=FK.z+fz*5.4*camDist;
 let lx=FK.x,ly=baseY+1.15,lz=FK.z;
 if(viewMode==='cab'){
   tx=FK.x+fx*.12;tz=FK.z+fz*.12;ty=baseY+1.72;
   cam.position.x+=(tx-cam.position.x)*Math.min(1,dt*10);
   cam.position.y+=(ty-cam.position.y)*Math.min(1,dt*10);
   cam.position.z+=(tz-cam.position.z)*Math.min(1,dt*10);
   cam.rotation.set(pitch,FK.h,0,'YXZ');
 }else{
   if(viewMode==='vFork'){
     tx=FK.x-fx*1.35;tz=FK.z-fz*1.35;ty=baseY+1.45;
     lx=FK.x-fx*7.0;lz=FK.z-fz*7.0;ly=baseY+1.05;
   }else if(viewMode==='vTop'){
     tx=FK.x+fx*2.1*camDist;tz=FK.z+fz*2.1*camDist;ty=baseY+8.5*camDist;ly=baseY+.7;
   }else if(viewMode==='vSide'){
     tx=FK.x+fz*5.8*camDist;tz=FK.z-fx*5.8*camDist;ty=baseY+2.25*camDist;
   }else if(viewMode==='vFront'){
     tx=FK.x-fx*6.2*camDist;tz=FK.z-fz*6.2*camDist;ty=baseY+3.0*camDist;
   }else if(viewMode==='vFar'){
     tx=FK.x+fx*8.0*camDist;tz=FK.z+fz*8.0*camDist;ty=baseY+4.0*camDist;
   }else{
     tx=FK.x+fx*5.3*camDist;tz=FK.z+fz*5.3*camDist;ty=baseY+3.0*camDist;
   }
   cam.position.x+=(tx-cam.position.x)*Math.min(1,dt*7);
   cam.position.y+=(ty-cam.position.y)*Math.min(1,dt*7);
   cam.position.z+=(tz-cam.position.z)*Math.min(1,dt*7);
   cam.lookAt(lx,ly,lz);
 }
}
else if(ORBIT_VIEWS.includes(viewMode)){
 let tx=P.x, tz=P.z, ty=1.7+JY+PCH-SITD, lx=P.x, lz=P.z, ly=1.2+JY+PCH-SITD;
 const sy=Math.sin(yaw),cy=Math.cos(yaw);
 if(viewMode==='back'){const d=3.1*camDist;tx+=sy*d;tz+=cy*d;ty=1.9*camDist+.6+JY+PCH-SITD;lx-=sy*2.2;lz-=cy*2.2;ly=1.45+JY+PCH-SITD;playerAvatar.visible=true;}
 if(viewMode==='backFar'){const d=6.4*camDist;tx+=sy*d;tz+=cy*d;ty=3.6*camDist+.8+JY+PCH-SITD;lx-=sy*3;lz-=cy*3;ly=1.0+JY+PCH-SITD;playerAvatar.visible=true;}
 if(viewMode==='iso'){const d=4.2*camDist;tx+=sy*d;tz+=cy*d;ty=7.2*camDist+JY+PCH-SITD;ly=.9+JY+PCH-SITD;playerAvatar.visible=true;}
 if(viewMode==='side'){const d=3.6*camDist;tx+=cy*d;tz-=sy*d;ty=1.7*camDist+.5+JY+PCH-SITD;ly=1.2+JY+PCH-SITD;playerAvatar.visible=true;}
 ty=Math.max(ty,(window.__fh?window.__fh(tx,tz):0)+1.35);
 cam.position.x+=(tx-cam.position.x)*Math.min(1,dt*7);cam.position.y+=(ty-cam.position.y)*Math.min(1,dt*7);cam.position.z+=(tz-cam.position.z)*Math.min(1,dt*7);cam.lookAt(lx,ly,lz);
}
else{playerAvatar.visible=false;cam.position.set(P.x,1.7+JY+PCH-SITD,P.z);cam.rotation.set(pitch,yaw,0,'YXZ')}
if(FK.on)playerAvatar.visible=false;{const _xb=$('exitForkBtn'),_xv=FK.on?'block':'none';if(_xb.style.display!==_xv)_xb.style.display=_xv}
syncViewLabels();
if(S.rep<=0&&!S.over){S.over=1;closeBend();if(document.exitPointerLock)document.exitPointerLock();$('over').style.display='block';$('over').innerHTML=`<h2 style="margin:0 0 6px">Zwolniony!</h2>Reputacja hurtowni spadła do zera.<br>Twoja dniówka: <b>${S.score} zł</b><br><button class="sel go" onclick="location.reload()">Zagraj ponownie</button>`}}
/* ===== PALENIE PAPIEROSOW ===== */
(function(){
  /* tworzy obiekt papierosa/e-papierosa przy postaci */
  function makeCig(o, isEcig){
    var g=new THREE.Group();
    var body=new THREE.Mesh(
      new THREE.CylinderGeometry(isEcig?0.018:0.008, isEcig?0.018:0.008, isEcig?0.12:0.07, 6),
      new THREE.MeshLambertMaterial({color:isEcig?0x2a2a4a:0xf5f0e8})
    );
    body.rotation.z=0.4;
    g.add(body);
    if(!isEcig){
      var tip=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,0.015,6),new THREE.MeshLambertMaterial({color:0xff4400}));
      tip.position.set(0.04,0.03,0);tip.rotation.z=0.4;g.add(tip);
    } else {
      var led=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.008,6),new THREE.MeshLambertMaterial({color:0x00aaff,emissive:0x0066ff,emissiveIntensity:0.8}));
      led.position.set(0.05,0.045,0);g.add(led);
    }
    g.position.set(0.03,1.63,0.22);
    g.rotation.set(0.25,0.0,0.1);
    o.add(g);
    return g;
  }

  /* dymek nad papierosem */
  function puff(o){
    var p=new THREE.Mesh(
      new THREE.SphereGeometry(0.06,6,6),
      new THREE.MeshLambertMaterial({color:0xdddddd,transparent:true,opacity:0.5})
    );
    p.position.set(0.2,1.8,0.15);
    o.add(p);
    var t=0;
    var anim=function(dt){
      t+=dt;
      p.position.y+=dt*0.3;
      p.material.opacity=Math.max(0,0.5-t*0.4);
      p.scale.setScalar(1+t*1.5);
      if(t>1.2){o.remove(p);p.geometry.dispose();p.material.dispose();const ai=window.__ANIM.indexOf(anim);if(ai>=0)window.__ANIM.splice(ai,1);}
    };
    window.__ANIM.push(anim);
  }

  /* stan palenia dla kazdego pracownika */
  var smokeSt={};

  /* Szymon (WK[0]) - e-papieros co 45-90s */
  window.__ANIM.push(function(dt){
    if(!WK[0]||!WK[0].o)return;
    if(WK[0].hid||WK[0].entry)return;
    var w=WK[0];
    if(!smokeSt.szymon)smokeSt.szymon={t:rnd(30,60),smoking:false,cig:null};
    var ss=smokeSt.szymon;
    ss.t-=dt;
    if(ss.t<=0&&!ss.smoking){
      ss.smoking=true;
      ss.t=rnd(8,15);
      ss.cig=makeCig(w.o,true);
      w.forceMsg='*zaciaga sie e-papierosem*';
      workerTalk(w);
    }
    if(ss.smoking){
      ss.t-=dt;
      if(ss.t<=0){
        puff(w.o);
        ss.t=rnd(2,4);
      }
      if(ss.t<=0&&ss.cig){
        w.o.remove(ss.cig);ss.cig=null;ss.smoking=false;ss.t=rnd(45,90);
      }
    }
  });

  /* Grzegorz (WK[2]) - normalny papieros co 60-120s */
  window.__ANIM.push(function(dt){
    if(!WK[2]||!WK[2].o||WK[2].hid)return;
    var w=WK[2];
    if(!smokeSt.grzegorz)smokeSt.grzegorz={t:rnd(50,90),smoking:false,cig:null,puffT:0};
    var ss=smokeSt.grzegorz;
    ss.t-=dt;
    if(ss.t<=0&&!ss.smoking){
      ss.smoking=true;ss.cig=makeCig(w.o,false);ss.puffT=rnd(3,6);
      w.forceMsg='*odpala papierosa*';workerTalk(w);
    }
    if(ss.smoking){
      ss.puffT-=dt;
      if(ss.puffT<=0){puff(w.o);ss.puffT=rnd(3,5);ss.t-=1;}
      if(ss.t<=-15){w.o.remove(ss.cig);ss.cig=null;ss.smoking=false;ss.t=rnd(60,120);}
    }
  });

  /* Monika - normalny papieros, wychodzi za biuro co 90-150s */
  window.__ANIM.push(function(dt){
    if(!smokeSt.monika)smokeSt.monika={t:rnd(70,120),smoking:false,cig:null,puffT:0};
    var ss=smokeSt.monika;
    ss.t-=dt;
    var mon=S.npcs.find(function(n){return n.f==='Monika'});
    if(!mon)return;
    if(ss.t<=0&&!ss.smoking){
      ss.smoking=true;ss.cig=makeCig(mon.o,false);ss.puffT=rnd(3,6);
      mon.o.userData.smokeMsg=1;
    }
    if(ss.smoking){
      ss.puffT-=dt;
      if(ss.puffT<=0){puff(mon.o);ss.puffT=rnd(3,5);ss.t-=1;}
      if(ss.t<=-20){if(ss.cig)mon.o.remove(ss.cig);ss.cig=null;ss.smoking=false;ss.t=rnd(90,150);}
    }
  });
})();

/* ===== MARCEL Z TELEFONEM NA BLACHARNI ===== */
(function(){
  var marcelSt={t:rnd(120,200),visiting:false,npc:null,msgT:0,msgs:[
    'Klient bedzie jutro o 7 rano! Wszystko gotowe??',
    'Hej, klient pyta czy na 7:00 bedzie wszystko!',
    'No panowie, jutro siodma! Dachowka musi byc!',
    'Dzwoni klient, pyta o jutrzejsza dostawe...',
    'Uwaga - jutro klient na siodma rano! Nie spimy!'
  ]};
  var phone=null;

  function makePhone(o){
    var g=new THREE.Group();
    var body=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.11,0.01),new THREE.MeshLambertMaterial({color:0x1a1a1a}));
    var screen=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.09,0.005),new THREE.MeshLambertMaterial({color:0x224488,emissive:0x112244,emissiveIntensity:0.5}));
    screen.position.z=0.008;
    g.add(body);g.add(screen);
    g.position.set(0.2,1.55,0.15);g.rotation.set(-0.3,0,0.3);
    o.add(g);return g;
  }

  window.__ANIM.push(function(dt){
    marcelSt.t-=dt;
    if(marcelSt.t<=0&&!marcelSt.visiting){
      var m=S.npcs.find(function(n){return n.f==='Marcel'});
      if(!m)return;
      marcelSt.visiting=true;
      marcelSt.npc=m;
      phone=makePhone(m.o);
      marcelSt.msgT=0;
      /* wyslij go na blacharnie - x=18, z=27 */
      m.tx=18;m.tz=27;
    }
    if(marcelSt.visiting&&marcelSt.npc){
      marcelSt.msgT+=dt;
      if(marcelSt.msgT>3&&marcelSt.msgT<4){
        var msg=marcelSt.msgs[Math.floor(Math.random()*marcelSt.msgs.length)];
        marcelSt.npc.forceMsg=msg;
        workerTalk({o:marcelSt.npc.o,name:'Marcel',talkSprite:null,forceMsg:msg});
        toast('Marcel (biuro): '+msg);
      }
      if(marcelSt.msgT>18){
        if(phone&&marcelSt.npc.o)marcelSt.npc.o.remove(phone);phone=null;
        marcelSt.visiting=false;marcelSt.t=rnd(180,300);
        marcelSt.npc.tx=-9.6;marcelSt.npc.tz=0.5;
      }
    }
  });
})();
let hc=0,hl='';
const RANKS=[['🥬 Młody Leszcz',0,'#8fbf6f'],['🪶 Bambik',400,'#6fb7d6'],['🧔 Boomer',1000,'#e8a33d'],['👑 Hujograjca Roku',2000,'#e04a4a']];
const rankOf=s=>{let r=RANKS[0];for(const q of RANKS)if(s>=q[1])r=q;return r};
function hud(){const mm=mar.on?`<div class="wz" style="border-color:#f33;background:#5a1520">⚠ SZEF MARCIN: ${Math.ceil(mar.t)} s – ${mar.done?'✅ praca wre':'wydaj towar lub zegnij blachę!'}</div>`:'';
const rk=rankOf(S.score),nx=RANKS.find(q=>S.score<q[1]);
{const st='',e=$('stats');if(e._h!==st)e.innerHTML=e._h=st}{const n=(S.wzD===S.day?S.wzN:0)+(S.klD===S.day?S.klN:0),t='👥 Klienci dziś: '+n,c=$('cnt');if(c&&c._h!==t)c.textContent=c._h=t}{const box=$('warehousePlayerStats');if(box){const n=(S.wzD===S.day?S.wzN:0)+(S.klD===S.day?S.klN:0),r=rankOf(S.score);const _w='<b>👥 Klienci dziś:</b> '+n+'<br><b>⭐ Reputacja:</b> '+Math.max(0,Math.round(S.rep));if(box._hh!==_w){box._hh=_w;box.innerHTML=_w}}}
const _h1=`${mm}`+(window.__hideWZ?'':(mm?'<hr style="border:0;border-top:1px solid #556">':'')+'<b>WZ – załadunek na Busa</b>'+(S.orders.map(o=>`<div class="wz"><b>WZ-${o.id}</b> <i>${o.from}</i> ⏱${Math.ceil(o.t)}s<br>👤 ${o.klient}${o.pal&&o.pal.nr?' · 📦 paleta '+o.pal.nr:''}<br>`+o.lines.map(l=>`${l.d>=l.n?'✅':'▫'} ${l.n-l.d}/${l.n} ${nm(l.k)}`).join('<br>')+'</div>').join('')||'<br><i>czekamy na Monikę / Marcela…</i>')+(()=>{const L=(S.kl||[]).filter(e=>S.npcs.some(n=>n.kid===e.id));return '<hr style="border:0;border-top:1px solid #556"><b>Klienci po odbiór</b>'+(L.map(e=>{const n=S.npcs.find(q=>q.kid===e.id);return `<div class="wz">👤 ${e.name}<br><small>${n&&n.br===1?'po obróbki – blacharnia':'po towar – magazyn'}</small></div>`}).join('')||'<br><i>brak oczekujących</i>')})());{const _e1=$('h1');if(_e1._hh!==_h1){_e1._hh=_h1;_e1.innerHTML=_h1}_e1.style.visibility=_h1?'':'hidden'}
const bag=Object.keys(S.bag).filter(k=>S.bag[k]>0).map(k=>S.bag[k]+'x '+nm(k)).join(', ')||'nic',bn=Object.keys(S.bin).filter(k=>S.bin[k]>0).map(k=>S.bin[k]+'x '+nm(k)).join(', ')||'puste';
const tl=tr.ph=='park'?(tr.mode=='load'?'załadunek (':'rozładunek (')+Math.ceil(tr.t)+'s): '+(Object.keys(tr.items).filter(k=>tr.items[k]>0).map(k=>tr.items[k]+'x '+SN[k]).join(', ')||'pusty'):tr.ph=='none'?nextDelText():'TIR w drodze…';
const _h2='<b>Stan magazynu</b><br>'+Object.keys(N).map(k=>`${SN[k]}: <b style="color:${S.stock[k]<3?'#ff7070':'#9f9'}">${S.stock[k]}</b>`).join(' · ')+`<hr style="border:0;border-top:1px solid #556"><b>Niesiesz (${bagN()}/${CAP}):</b> ${bag}<br><b>Gotowe obróbki:</b> ${bn}<br><b>${vname()}:</b> ${tl}`+gasHud();{const _e2=$('h2');if(_e2._hh!==_h2){_e2._hh=_h2;_e2.innerHTML=_h2}}}
const clk=new THREE.Clock();
/* ===== BETONOWA PŁYTA między blacharniami i przed nimi (obniżona o 15 cm) ===== */
let PCH=0;const RAISE=0;window.__ch=()=>0;
const CONC=[[12.2,17.2,9.6,19.3,.122],[12.2,23.7,19.3,24.4,.122],[9.9,15,24.4,29.55,.122],[.9,15,29.55,33.5,.122],[17.2,23.7,10.6,19.8,.143],[15,23.7,24.5,33.5,.143]];

/* ===== NAJAZDY gumowe dla wózka (4 szt.) na krawędziach podwyższonego betonu ===== */
const RMPE=9.6,RMPL=1.8,RMPW=1.25,RMPH=.18,RAMPS=[0,1,2,3].map(i=>12.825+i*1.25);   /* 4 najazdy w rzędzie na końcu betonu od strony magazynu (z=10.6) */
window.__fkh=()=>0;
(function(){try{
 // Zachowujemy widoczne gumowe progi/najazdy, ale nie wpływają one na wysokość terenu.
 // Ruch postaci i wózka korzysta z płaskiego poziomu podłoża (__ch/__fkh = 0).
 const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(RMPL,0);sh.lineTo(RMPL,RMPH);sh.lineTo(0,.02);sh.lineTo(0,0);
 const geo=new THREE.ExtrudeGeometry(sh,{depth:RMPW,bevelEnabled:false});
 const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');
 g.fillStyle='#1d1d1f';g.fillRect(0,0,128,128);g.fillStyle='#2e2e31';
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*32+16,y=j*32+16,o=(i+j)%2;g.fillRect(o?x-12:x-2,o?y-2:y-12,o?24:4,o?4:24)}
 const tx=new THREE.CanvasTexture(cv);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(.9,1.2);
 const topM=new THREE.MeshLambertMaterial({map:tx}),sideM=new THREE.MeshLambertMaterial({color:0x1a1a1c});
 const al=Math.atan2(RMPH,RMPL);
 RAMPS.forEach(xc=>{
  const m=new THREE.Mesh(geo,[topM,sideM]);m.rotation.y=-Math.PI/2;
  m.position.set(xc+RMPW/2,0,RMPE-RMPL);m.userData.noLift=1;scene.add(m);
  [-.3,.3].forEach(k=>{
   const b=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.01,14),new THREE.MeshBasicMaterial({color:0x050505}));
   const u=.62;b.position.set(xc+k,RMPH*u*.97+.014,RMPE-RMPL+u*RMPL);
   b.rotation.x=-al;b.userData.noLift=1;scene.add(b);
  });
 });
}catch(e){console.warn('progi gumowe',e)}})();
(function(){try{
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
 g.fillStyle='#9a9c9b';g.fillRect(0,0,512,512);let sd=11;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let i=0;i<3500;i++){const v=r();g.fillStyle=v<.5?'rgba(255,255,255,'+(.04+r()*.08)+')':'rgba(60,62,64,'+(.04+r()*.1)+')';g.fillRect(r()*512,r()*512,1+r()*3,1+r()*3)}
 for(let i=0;i<14;i++){const x=r()*512,y=r()*512,R=20+r()*70,gr=g.createRadialGradient(x,y,2,x,y,R);gr.addColorStop(0,'rgba(45,47,50,'+(.18+r()*.2)+')');gr.addColorStop(1,'rgba(45,47,50,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,2*R,2*R)}
 g.strokeStyle='rgba(40,42,44,.55)';g.lineWidth=3;g.strokeRect(0,0,512,512);
 CONC.forEach(([x0,x1,z0,z1,y])=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set((x1-x0)/4,(z1-z0)/4);
  const hh=(y<.15)?.3:.006,m=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,hh,z1-z0),new THREE.MeshLambertMaterial({map:t}));m.position.set((x0+x1)/2,(y<.15)?0:y-.15,(z0+z1)/2);m.userData.noLift=1;scene.add(m)})
}catch(e){console.warn('beton',e)}})();
/* ===== MINIMAPA (lewy górny róg) + DUŻA MAPA (klawisz M) ===== */
const MX0=-40,MZ0=-24,MW=72,MH=92,MK=10;let mapBgC=null,bigOpen=0;
function mapBg(){
 if(mapBgC)return mapBgC;
 const c=document.createElement('canvas');c.width=MW*MK;c.height=MH*MK;const g=c.getContext('2d');
 g.scale(MK,MK);g.translate(-MX0,-MZ0);
 g.fillStyle='#4f7a3d';g.fillRect(MX0,MZ0,MW,MH);
 g.fillStyle='#8f8d86';g.fillRect(-17.2,-21,46,57);          // plac (kostka)
 g.fillStyle='#3e4147';g.fillRect(MX0,39,MW,29);              // droga
 g.fillStyle='#e8d34a';for(let x=MX0;x<MX0+MW;x+=3)g.fillRect(x,49.9,1.6,.2);
 g.fillStyle='#6f6c66';g.fillRect(-14.2,35.5,7.2,1.5);        // brama
 g.fillStyle='#b4b5b1';CONC.forEach(([x0,x1,z0,z1,y])=>g.fillRect(x0,z0,x1-x0,z1-z0));   // beton
 const fl=(x0,x1,z0,z1,col)=>{g.fillStyle=col;g.fillRect(x0,z0,x1-x0,z1-z0)};
 fl(-16.44,-10.8,-5.12,6.12,'#d9cdb6');                         // biuro
 fl(13.2,23.8,-15.9,3.9,'#cfd3d6');                            // magazyn (hala)
 fl(17.2,23.7,10.6,19.4,'#a9aaa6');                            // blacharnia 1
 fl(15,23.7,24.5,33.5,'#a9aaa6');                              // blacharnia 2
 fl(-16.3,-11.3,-15.2,-9.7,'#b9bec3');                         // GEBELS

 // Rozszerzony parking przed placem: nawierzchnia, miejsca i zaparkowane auta.
 g.fillStyle='#555b60';g.fillRect(-38.5,4.5,17.2,20.5);
 g.strokeStyle='#e7e1c9';g.lineWidth=.16;g.strokeRect(-38.2,4.8,16.6,19.9);
 g.setLineDash([.35,.25]);g.lineWidth=.12;
 for(let z=6.2;z<23.8;z+=3.25){g.beginPath();g.moveTo(-38,z);g.lineTo(-21.7,z);g.stroke()}
 g.setLineDash([]);
 g.strokeStyle='#f4edcf';g.lineWidth=.12;
 for(let x=-36.8;x<-22.4;x+=2.35){g.beginPath();g.moveTo(x,5.1);g.lineTo(x,24.2);g.stroke()}
 const parkCar=(x,z,col)=>{g.fillStyle='#171b20';g.fillRect(x-.72,z-.34,1.44,.68);g.fillStyle=col;g.fillRect(x-.58,z-.29,1.16,.58);g.fillStyle='#a9c5d3';g.fillRect(x-.28,z-.23,.56,.46);g.fillStyle='#111';g.fillRect(x-.58,z-.39,.28,.12);g.fillRect(x+.3,z-.39,.28,.12);g.fillRect(x-.58,z+.27,.28,.12);g.fillRect(x+.3,z+.27,.28,.12)};
 parkCar(-35.6,7.8,'#a43e32');parkCar(-32.8,7.8,'#dedede');parkCar(-30,7.8,'#263f68');
 parkCar(-27.2,7.8,'#a8a8a0');parkCar(-35.6,11.4,'#343b45');parkCar(-32.8,11.4,'#d4b14e');
 g.fillStyle='#8c8c88';g.fillRect(-21.4,11.4,4.5,3.2);
 g.fillStyle='#e7e1c9';g.fillRect(-21.4,11.35,4.5,.12);g.fillRect(-21.4,14.55,4.5,.12);

 g.fillStyle='#4b535b';BL.forEach(b=>{const x0=Math.max(b[0],MX0),x1=Math.min(b[1],MX0+MW),z0=Math.max(b[2],MZ0),z1=Math.min(b[3],MZ0+MH);if(x1>x0&&z1>z0)g.fillRect(x0,z0,Math.max(x1-x0,.18),Math.max(z1-z0,.18))});
 g.strokeStyle='#222';g.lineWidth=.18;g.setLineDash([.5,.35]);g.strokeRect(-17.2,-21,46,57);g.setLineDash([]);
 return mapBgC=c}
const MLAB=[[-13.6,.5,'BIURO'],[18.5,-6,'MAGAZYN'],[20,15,'BLACHARNIA 1'],[19.4,29,'BLACHARNIA 2'],[-13.8,-12.4,'GEBELS'],[-10.6,34.4,'DACH EXPERT'],[-29.5,13,'PARKING'],[10.2,-5,'MAG. ZEWN.'],[2,14,'PLAC'],[-2,50,'DROGA'],[-6,-19.4,'EKSPOZYCJA']];
function mapMarkers(g,px,big){
 const r=px,dot=(x,z,col,rad)=>{g.fillStyle=col;g.beginPath();g.arc(x,z,rad*r,0,7);g.fill();g.strokeStyle='#000';g.lineWidth=r;g.stroke()},sq=(x,z,col,w,h)=>{g.fillStyle=col;g.fillRect(x-w*r/2,z-h*r/2,w*r,h*r);g.strokeStyle='#000';g.lineWidth=r;g.strokeRect(x-w*r/2,z-h*r/2,w*r,h*r)};
 Z.forEach(q=>{if(q.kind=='bend')sq(q.x,q.z,'#ff8a2a',6,6);else if(q.kind=='bin')sq(q.x,q.z,'#ffe14a',5,5);else if(q.kind=='gas')sq(q.x,q.z,'#4ad0e0',5,5)});
 // Oznaczenie parkingu.
 sq(-29.5,13,'#2585e8',5,5);g.fillStyle='#fff';g.font='bold '+(3.2*r)+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('P',-29.5,13);
 if(B.ph!=='away')sq(bus.position.x,bus.position.z,'#4aa3ff',7,11);
 if(tr.ph!=='none'&&veh)sq(veh.position.x,veh.position.z,tr.veh=='hds'?'#ffd000':'#e8e8e8',7,13);
 FKS.forEach(f=>sq(f.x,f.z,f.on?'#ff9d00':'#c98200',6,9));if(SEB.car&&SEB.car.visible)sq(SEB.car.position.x,SEB.car.position.z,'#8a7bff',6,10);if(SEB.p&&SEB.p.parent)dot(SEB.p.position.x,SEB.p.position.z,'#ffb347',3.2);
 WK.forEach(w=>{if(!w.hid)dot(w.o.position.x,w.o.position.z,'#c6f22a',3.2)});
 S.npcs.forEach(n=>dot(n.o.position.x,n.o.position.z,n.cl?'#6fdc6f':'#ff8ad0',3.2));
 if(mar.o)dot(mar.o.position.x,mar.o.position.z,'#ff2a2a',4);
 if(big){g.textAlign='center';g.textBaseline='middle';g.font='bold '+(12*r)+'px system-ui';MLAB.forEach(([x,z,t])=>{g.lineWidth=3*r;g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(t,x,z);g.fillStyle='#fff';g.fillText(t,x,z)})}
}
function arrow(g,x,z,rot,px){g.save();g.translate(x,z);g.rotate(rot);g.scale(px,px);g.beginPath();g.moveTo(0,-9);g.lineTo(6.5,7);g.lineTo(0,3.5);g.lineTo(-6.5,7);g.closePath();g.fillStyle='#35a7ff';g.fill();g.lineWidth=2;g.strokeStyle='#fff';g.stroke();g.restore()}
const mini=$('mini'),mg=mini.getContext('2d');
function drawMini(){
 const W=mini.width,H=mini.height,sc=Math.min(W/150,H/150)*3.4,cx=W/2,cy=H/2;
 mg.clearRect(0,0,W,H);mg.save();mg.beginPath();mg.roundRect(0,0,W,H,18);mg.clip();
 mg.fillStyle='#1b2a1d';mg.fillRect(0,0,W,H);
 mg.translate(cx,cy);mg.rotate(yaw);mg.scale(sc,sc);mg.translate(-P.x,-P.z);
 mg.drawImage(mapBg(),MX0,MZ0,MW,MH);mapMarkers(mg,1/sc,0);mg.restore();
 arrow(mg,cx,cy,0,Math.min(W,H)/150*1.15);
 const a=cy-13*H/150;mg.font='bold '+(16*H/150)+'px system-ui';mg.textAlign='center';mg.textBaseline='middle';
 mg.lineWidth=4;mg.strokeStyle='#000';mg.strokeText('N',cx+Math.sin(yaw)*a,cy-Math.cos(yaw)*a);mg.fillStyle='#ff5a4a';mg.fillText('N',cx+Math.sin(yaw)*a,cy-Math.cos(yaw)*a)}
const bigC=$('bm'),bigG=bigC.getContext('2d');
function sizeBig(){const dpr=Math.min(devicePixelRatio||1,2),hh=Math.min(innerHeight*.78,innerWidth*.88*MH/MW),ww=hh*MW/MH;bigC.style.width=ww+'px';bigC.style.height=hh+'px';bigC.width=Math.round(ww*dpr);bigC.height=Math.round(hh*dpr)}
function drawBig(){
 const k=bigC.width/MW;bigG.setTransform(1,0,0,1,0,0);bigG.clearRect(0,0,bigC.width,bigC.height);
 bigG.setTransform(k,0,0,k,-MX0*k,-MZ0*k);bigG.drawImage(mapBg(),MX0,MZ0,MW,MH);
 const px=1/k*(devicePixelRatio>1?1.6:1.2);mapMarkers(bigG,px,1);arrow(bigG,P.x,P.z,-yaw,px*1.5);
 bigG.setTransform(1,0,0,1,0,0)}
function toggleMap(){if(!gameStarted)return;bigOpen=!bigOpen;$('bigmap').style.display=bigOpen?'block':'none';if(bigOpen){if(document.exitPointerLock)document.exitPointerLock();sizeBig()}else setTimeout(()=>{try{window.focus();R.domElement.focus()}catch(e){}},0)}
bigC.onclick=toggleMap;addEventListener('resize',()=>{if(bigOpen)sizeBig()});

/* ===== SKLEPIK DLA ZAŁOGI (klawisz P / przycisk 🛒): wydajesz swoją dniówkę ===== */
let shopOpen=0,flW=null,flP=null;
const baseCap=()=>12;
const fkCap=()=>40+10*(S.upFkCap||0);
const fkSpd=()=>(1+.15*(S.upFkSpd||0))*((S.pepsiT||0)>0&&playerChar==5?1.3:1);
const SHOP_GIFTS=[['orzech','🥜 Orzeszki dla Czesława','Czesław pracuje szybciej przez 90 s',6],['pepsi','🥤 Pepsi dla Tomka','Tomek (operator wózka) jedzie szybciej przez 90 s',8],['piwo','🍺 Piwo bezalkoholowe dla Szymona','Szymon szybciej gnie blachy przez 90 s',7],['kawaG','☕ Kawa dla Grzegorza','Grzegorz pracuje szybciej przez 90 s',8],['kawaM','☕ Kawa dla Moniki','Jej następne zamówienie ma +90 s na realizację',8],['kielbasa','🌭 Kielbasa dla Wojtka','Wojtek przenosi towar szybciej przez 90 s',6],['bigos','🍲 Miska bigosu dla Czesława','Czesław rośnie w siłach – szybciej o 90 s',7]];
const SHOP_FK=[['upFkSpd','🚜 Mocniejszy silnik wózka','+15% prędkości wózków',[200,400,600]],['upFkCap','🏗 Wzmocniony maszt wózka','+10 szt. udźwigu na wózku (bazowo 40)',[180,360,540]]];
const SHOP_DECO=[['flagW','🔴⚪ Sztandar Widzewa','Powiewa na boku blacharni przez 3 min. Wojtek wniebowzięty',90],['flagP','⚓ Flaga Pogoni','Powiewa na boku blacharni przez 3 min. Szymon dumny jak paw',90]];
const SHOP_FUN=[['pizza','🍕 Pizza dla całej załogi','Wszyscy pracują szybciej przez 60 s, +3 reputacji',45],['radio','📻 Radio na blacharni','Wszyscy pracują w rytmie przez 120 s',60],['kaczka','🦆 Gumowa kaczka dla Szefa Marcina','Następna wizyta szefa jest o 15 s dłuższa… i dziwna',50],['majtek','🩲 Majtki na maszcie wózka','Wózki „powiewają” na placu przez 120 s – wszyscy się śmieją',55],['balon','🎈 Balonik nad biurem','Klienci się śmieją – reputacja +2',30]];
const SHOP_REP=[[5,'⭐ Ulotki i uśmiech do klienta',100],[15,'🌟 Szkolenie BHP + kampania w radiu',250]];
const SHOP_BOSS=[['kawaS','☕ Ciepła kawa dla Szefa Marcina','Następna wizyta trwa +30 s… i jest weselsza',45],['cygaro','🚬 Cygaro dla Szefa Marcina','Wizyta skrócona o 15 s. Podobno to ulga.',30]];
function buyRep(n,pr){if(S.rep>=100||!pay(pr))return;S.rep=Math.min(100,S.rep+n);toast('Reputacja +'+n+' (teraz '+Math.round(S.rep)+')');shopUI()}
function gift(name,msg,sec){const w=WK.find(x=>x.name==name);if(!w)return;w.forceMsg=msg;workerTalk(w);w.boost=Math.max(w.boost||0,sec)}
function mkFlag(x,z,draw){const g=new THREE.Group();g.position.set(x,0,z);cyl(.07,7.4,0xc9ced2,0,3.7,0,g);cyl(.13,.12,0x888e94,0,7.45,0,g);
 const c=document.createElement('canvas');c.width=512;c.height=320;const tex=new THREE.CanvasTexture(c);draw(c.getContext('2d'));const f=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.62),new THREE.MeshBasicMaterial({map:tex,side:2}));f.position.set(1.35,6.4,0);g.add(f);g.userData.f=f;scene.add(g);if(draw._img&&!draw._img.complete)draw._img.onload=()=>{draw(c.getContext('2d'));tex.needsUpdate=true};return g}
window.__FW=new Image();window.__FW.src='https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_1f8ef28e.png';
window.__FP=new Image();window.__FP.src='https://cdn.jsdelivr.net/gh/tomeksz276-spec/DachEksperttest@main/assets/img/img_13218967.png';
const drawW=g=>{g.fillStyle='#d4151f';g.fillRect(0,0,512,170);g.fillStyle='#f4f4f4';g.fillRect(0,170,512,150);const im=window.__FW;
 if(im.complete&&im.naturalWidth){const s2=Math.min(300/im.naturalWidth,220/im.naturalHeight);g.drawImage(im,256-im.naturalWidth*s2/2,160-im.naturalHeight*s2/2,im.naturalWidth*s2,im.naturalHeight*s2)}
 else{g.textAlign='center';g.textBaseline='middle';g.font='bold 100px system-ui';g.fillStyle='#fff';g.fillText('WIDZEW',256,88);g.fillStyle='#d4151f';g.fillText('ŁÓDŹ',256,248)}};
const drawP=g=>{g.fillStyle='#1a4f9c';g.fillRect(0,0,512,160);g.fillStyle='#f4f4f4';g.fillRect(0,160,512,160);const im=window.__FP;
 if(im.complete&&im.naturalWidth){const s2=Math.min(300/im.naturalWidth,220/im.naturalHeight);g.drawImage(im,256-im.naturalWidth*s2/2,160-im.naturalHeight*s2/2,im.naturalWidth*s2,im.naturalHeight*s2)}
 else{g.textAlign='center';g.textBaseline='middle';g.font='bold 100px system-ui';g.fillStyle='#fff';g.fillText('POGOŃ',256,84);g.fillStyle='#1a4f9c';g.fillText('SZCZECIN',256,244)}};
drawW._img=window.__FW;drawP._img=window.__FP;
(window.__ANIM=window.__ANIM||[]).push(dt=>{CAP=FK.on?fkCap():baseCap();
 if(S.pepsiT>0){S.pepsiT-=dt;if(S.pepsiT<=0){S.pepsiT=0;toast('Pepsi przestała działać na Tomka.')}}
 WK.forEach(w=>{if(w.boost>0)w.boost-=dt});
 [['flagW',drawW,16.72,13.6,'flW'],['flagP',drawP,16.72,16.4,'flP']].forEach(([id,dr,x,z,vn],i)=>{
  const cur=vn=='flW'?flW:flP;
  if(S[id]>0){S[id]-=dt;const g=cur||mkFlag(x,z,dr);if(vn=='flW')flW=g;else flP=g;
   const f=g.userData.f;f.rotation.y=Math.sin(S.t*2.2+i*2)*.28;f.scale.x=1+Math.sin(S.t*3.1+i)*.04}
  else if(cur){scene.remove(cur);if(vn=='flW')flW=null;else flP=null}});});
function shopUI(){
 const m=S.score,btn=(pr,fn,txt)=>'<button class="sel shopBuy" '+(m<pr?'disabled':'')+' onclick="'+fn+'">'+(txt||'KUP')+'<span>'+pr+' zł</span></button>',row=(t,d,b)=>'<article class="row shopItem"><div class="shopItemText"><b>'+t+'</b><small>'+d+'</small></div>'+b+'</article>';
 let h='<header class="shopHero"><div class="shopLogo">🏗️</div><div class="shopHeroText"><div class="shopKicker">CENTRUM ZAOPATRZENIA • HURTOWNIA DEKARSKA</div><h2>SKLEP ZAŁOGI</h2><p>Sprzęt, premie i wyposażenie ekipy</p></div><div class="shopBalance"><small>TWOJA DNIÓWKA</small><strong>💰 '+m+' zł</strong></div></header>';
 h+='<nav class="shopNav"><a href="#shop-gifts">🎁 Prezenty</a><a href="#shop-upgrades">⚙️ Ulepszenia</a><a href="#shop-flags">🚩 Flagi</a><a href="#shop-fun">🎉 Gadżety</a><a href="#shop-rep">⭐ Reputacja</a></nav><div class="shopScroll">';
 h+='<section class="shopSection" id="shop-gifts"><h3>🎁 DLA ZAŁOGI <small>Małe wsparcie dla ekipy</small></h3><div class="shopGrid">';
 SHOP_GIFTS.forEach(([id,t,d,pr])=>h+=row(t,d,btn(pr,"buyGift('"+id+"')")));h+='</div></section>';
 h+='<section class="shopSection" id="shop-upgrades"><h3>⚙️ ROZWÓJ SPRZĘTU <small>Ulepsz wózek widłowy</small></h3><div class="shopGrid">';
 SHOP_FK.forEach(([id,t,d,pr])=>{const lv=S[id]||0,mx=pr.length;h+=row(t+' <small>('+lv+'/'+mx+')</small>',d,lv>=mx?'<button class="sel shopBuy" disabled>MAKS. POZIOM</button>':btn(pr[lv],"buyFk('"+id+"')"))});h+='</div></section>';
 h+='<section class="shopSection" id="shop-flags"><h3>🚩 OZNACZENIA HURTOWNI <small>Flagi i sztandary</small></h3><div class="shopGrid">';
 SHOP_DECO.forEach(([id,t,d,pr])=>h+=row(t,d,btn(pr,"buyDeco('"+id+"')",S[id]>0?'PRZEDŁUŻ':'KUP')));h+='</div></section>';
 h+='<section class="shopSection"><h3>👔 DLA SZEFA <small>Upominki specjalne</small></h3><div class="shopGrid">';
 SHOP_BOSS.forEach(([id,t,d,pr])=>h+=row(t,d,S[id]?'<button class="sel shopBuy" disabled>WRĘCZONO ✔</button>':btn(pr,"buyBoss('"+id+"')")));h+='</div></section>';
 h+='<section class="shopSection" id="shop-fun"><h3>🎉 GADŻETY I ATRAKCJE <small>Trochę luzu na placu</small></h3><div class="shopGrid">';
 SHOP_FUN.forEach(([id,t,d,pr])=>h+=row(t,d,btn(pr,"buyFun('"+id+"')")));h+='</div></section>';
 h+='<section class="shopSection" id="shop-rep"><h3>⭐ REPUTACJA HURTOWNI <small>Aktualnie '+Math.max(0,Math.round(S.rep))+'/100</small></h3><div class="shopGrid">';
 SHOP_REP.forEach(([n,t,pr])=>h+=row(t,'Zwiększa reputację hurtowni o '+n+' punktów',S.rep>=100?'<button class="sel shopBuy" disabled>MAKSIMUM</button>':btn(pr,'buyRep('+n+','+pr+')')));
 h+='</div></section></div><footer class="shopFooter"><span>🛠️ Dobre zakupy, dobra robota!</span><button class="shopClose" onclick="toggleShop()">✕ &nbsp; ZAMKNIJ SKLEP <kbd>P / ESC</kbd></button></footer>';
 $('shop').innerHTML=h;
}
function pay(pr){if(S.score<pr)return 0;S.score-=pr;tone(560,.12,'triangle',.16);return 1}
function buyGift(id){const g=SHOP_GIFTS.find(x=>x[0]==id);if(!g||!pay(g[3]))return;S.rep=Math.min(100,S.rep+1);
 if(id=='orzech')gift('Czesław','Orzeszki! Teraz to się chce pracować!',90);
 else if(id=='pepsi'){S.pepsiT=90;toast(playerChar==5?'Tomek: Pepsi! Jadę jak burza!':'Tomek dostał Pepsi – wybierz go jako operatora (👤 Operator), żeby ruszył z kopyta.')}
 else if(id=='piwo')gift('Szymon','Zero procent, a humor na sto!',90);
 else if(id=='kawaG')gift('Grzegorz','Kawa! Zaraz wszystko przeniosę!',90);
 else{S.kMon=1;toast('Monika dostała kawę ☕ – jej następne zamówienie będzie miało +90 s.')}
 shopUI()}
function buyFk(id){const u=SHOP_FK.find(x=>x[0]==id),lv=S[id]||0;if(!u||lv>=u[3].length||!pay(u[3][lv]))return;S[id]=lv+1;toast('Kupiono: '+u[1]+' (poziom '+S[id]+')');shopUI()}
function buyDeco(id){const d=SHOP_DECO.find(x=>x[0]==id);if(!d||!pay(d[3]))return;S[id]=180;
 if(id=='flagW')gift('Wojtek','Widzew! Do boju!',60);else gift('Szymon','Pogoń! Portowcy!',60);
 toast('Powieszono na 3 min: '+d[1]);shopUI()}
function buyFun(id){const f=SHOP_FUN.find(x=>x[0]==id);if(!f||!pay(f[3]))return;
 if(id=='pizza'){S.rep=Math.min(100,S.rep+3);const L={Szymon:'Pizza! Dawno nie jadłem!',Wojtek:'Z pieczarkami? Biorę!',Grzegorz:'Pizza, to ja zaraz wracam do roboty.',Czesław:'Panowie, jedzmy, bo ostygnie!'};WK.forEach(w=>gift(w.name,L[w.name],60))}
 else if(id=='radio'){const L={Szymon:'Ale to radio gra!',Wojtek:'Podgłośnij trochę!',Grzegorz:'Z muzyką lżej się nosi.',Czesław:'Dawać głośniej, panowie!'};WK.forEach(w=>gift(w.name,L[w.name],120))}
 else{S.duck=1;toast('Kaczka czeka na wizytę Szefa Marcina 🦆')}
 shopUI()}
function toggleShop(){if(!gameStarted||S.over)return;shopOpen=!shopOpen;$('shop').style.display=shopOpen?'block':'none';if(shopOpen){if(document.exitPointerLock)document.exitPointerLock();shopUI()}else setTimeout(()=>{try{window.focus();R.domElement.focus()}catch(e){}},0)}
$('shopBtn').onclick=toggleShop;

/* ===== CZAS W GRZE: dzień 7:00–17:00, stałe dostawy (4 × TIR Budmat + 2 × HDS dziennie) ===== */
const DAY_H0=6+58/60,DAY_H1=16;   // dzień zaczyna się o 6:58 (pracownicy czekają pod bramą)
/* Tempo czasu (mnożnik względem prawdziwego czasu): 6:58–7:20 = 1.5x, 7:20–8:00 = 4x, 8:00–8:20 = 1.5x, od 8:20 = 40x (wcześniej ok. 54x) */
const T_REAL_END=7+20/60,T_FAST_END=8,T_REAL2_END=8+20/60,X_FAST=4,X_LATE=40;
const X_REAL=1.5;/* "prawie jak naprawdę" – troszkę szybciej niż 1x */
const timeMul=h=>h<T_REAL_END?X_REAL:h<T_FAST_END?X_FAST:h<T_REAL2_END?X_REAL:X_LATE;
const fmtH=h=>{const tm=Math.floor(h*60+1e-6),hh=Math.floor(tm/60),mm=tm%60;return String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')};
function makeSched(){const T=['tir','lemar','hds'],n=Math.random()<.65?4:3,h0=rnd(7.6,8.4),gs=[];for(let i=0;i<n-1;i++)gs.push(rnd(2,3));
 // ostatnia dostawa musi zmieścić się przed końcem dnia (15:30)
 let sum=gs.reduce((a,b)=>a+b,0);if(h0+sum>15.4){const cut=h0+sum-15.4;gs[gs.length-1]=Math.max(1.6,gs[gs.length-1]-cut)}
 let h=h0;S.sched=[];for(let i=0;i<n;i++){S.sched.push({h,type:T[ri(0,2)],taken:0});h+=gs[i]||0}
  {let cnt=0;S.sched.forEach(it=>{if(it.type!=='lemar'){if(cnt>=2)it.type='lemar';else cnt++}})}
 S.sched[0]={h:7+3/60,type:'hds',taken:0};S.sched.sort((a,b)=>a.h-b.h);
 S.sebV=3;S.seb=[{h:7+5/60,done:0,pick:false},{h:11,done:0,pick:true}]}
function initDay(){S.day=S.day||1;S.gh=DAY_H0;S.dayScore0=S.score;makeSched()}
function schedDue(){if(!S.sched||S.dayEnd)return false;if(window.__gateBlock&&window.__gateBlock())return false;const it=S.sched.find(x=>!x.taken);return !!it&&S.gh>=it.h}
function schedTake(){const it=S.sched.find(x=>!x.taken);it.taken=1;S.curType=it.type}
function nextDelText(){const it=(S.sched||[]).find(x=>!x.taken);return it?'następna: '+(it.type=='hds'?'HDS':it.type=='lemar'?'TIR Lemar':'TIR Budmat')+' ok. '+fmtH(it.h):'na dziś koniec dostaw'}
let lastClk='';
(window.__ANIM=window.__ANIM||[]).push(dt=>{
 if(!S.sched)initDay();
 if(!S.dayEnd){
   S.gh+=dt*timeMul(S.gh)/3600;
   S.skillTimeAcc=(S.skillTimeAcc||0)+dt*timeMul(S.gh)/3600;
   S.skillGameHours=(S.skillGameHours||0)+dt*timeMul(S.gh)/3600;
   while(S.skillTimeAcc>=2){S.skillTimeAcc-=2;awardSkillPoints(1,'Czas spędzony w grze');}
   if(S.gh>=DAY_H1){S.gh=DAY_H1;endDay()}
  }
 const k=fmtH(S.gh)+'|'+S.day;if(k!==lastClk){lastClk=k;const pr=Math.min(100,(S.gh-DAY_H0)/(DAY_H1-DAY_H0)*100);$('clk').innerHTML='🕒 '+fmtH(S.gh)+'<div class="bar"><i style="width:'+pr+'%"></i></div>';const dayHud=document.getElementById('miniDay');if(dayHud)dayHud.textContent='📅 Dzień '+S.day}});
function endDay(){S.dayEnd=1;if(document.exitPointerLock)document.exitPointerLock();if(shopOpen)toggleShop();if(bigOpen)toggleMap();
 const got=S.sched.filter(x=>x.taken).length,tot=S.sched.length;
 $('dayEnd').style.display='block';$('dayEnd').innerHTML='<h2 style="margin:0 0 8px">🌇 Koniec dnia '+S.day+'</h2><div style="opacity:.85;margin-bottom:6px">Firma pracuje do 16:00 – koniec zmiany</div>Zarobiłeś dziś: <b>'+(S.score-S.dayScore0)+' zł</b><br>Dniówka łącznie: <b>'+S.score+' zł</b><br>Reputacja: <b>'+Math.max(0,Math.round(S.rep))+'</b><br>Dostawy: <b>'+got+'/'+tot+'</b><br><button class="sel go" style="margin-top:10px" onclick="nextDay()">▶ Zacznij dzień '+(S.day+1)+' (06:58)</button>'}
function nextDay(){S.day++;S.dayEnd=0;S.gh=DAY_H0;S.dayScore0=S.score;makeSched();lastClk='';$('dayEnd').style.display='none';toast('Dzień '+S.day+' – 06:58. Powodzenia!');setTimeout(()=>{try{window.focus();R.domElement.focus()}catch(e){}},0)}

/* ===== KŁÓTNIE: Szymon (Pogoń) kontra Wojtek (Widzew) – co jakiś czas, gdy są blisko siebie ===== */
const ARG_D=[
 [['Szymon','Pogoń to jest klub, nie to co Widzew!'],['Wojtek','Widzew ma tradycje, Szymon, tradycje!'],['Szymon','A Pogoń ma morze i Portowców!'],['Wojtek','A Widzew ma mistrzostwa i Ligę Mistrzów!'],['Szymon','Dawno to było… Pogoń jeszcze się pokaże!'],['Wojtek','Pokaże, pokaże… za sto lat!']],
 [['Szymon','Jak tam twój Widzew?'],['Wojtek','Lepiej niż twoja Pogoń!'],['Szymon','Zobaczymy w tabeli.'],['Wojtek','Zobaczymy, zobaczymy!'],['Szymon','Tylko Pogoń!'],['Wojtek','Tylko Widzew!']],
 // Luźne rozmowy pod bramą – nie tylko o pracy i piłce
 [['Wojtek','Szymon, ty wiesz, która jest godzina?'],['Szymon','Wiem. Taka, że piwo powinno już być zimne.'],['Wojtek','A ja myślałem, że taka, że trzeba wstać.'],['Szymon','Nie psuj mi poranka takimi szczegółami.']],
 [['Szymon','Widziałeś wczoraj ten mecz?'],['Wojtek','Widziałem. Sędzia chyba oglądał inny.'],['Szymon','To akurat prawda, ale Pogoń i tak dała radę!'],['Wojtek','Jasne. A ja jestem królem strzelców.']],
 [['Wojtek','Kupiłem sobie budzik, który sam wstaje.'],['Szymon','I co, działa?'],['Wojtek','Nie wiem, jeszcze śpię.'],['Szymon','To kup sobie taki, co chłodzi też piwo.']],
 [['Szymon','Wiesz, co jest najtrudniejsze w poniedziałek?'],['Wojtek','Wstać?'],['Szymon','Nie. Udawać, że człowiek jest wypoczęty.'],['Wojtek','Ja nawet w piątek tak nie umiem.']],
 [['Szymon','Robiłeś kiedyś grilla w deszczu?'],['Wojtek','Pewnie. To się nazywa grill po łódzku.'],['Szymon','A w Szczecinie nazywamy to sportem wodnym.'],['Wojtek','Byle kiełbasa nie potrzebowała kapoka.']],
 [['Wojtek','Mam plan na weekend: nic nie robić.'],['Szymon','Ambitny plan. Masz już harmonogram?'],['Wojtek','Tak. Od rana do wieczora odpoczywanie.'],['Szymon','Nie zapomnij o przerwie na odpoczynek.']],
 [['Szymon','Podobno śmiech przedłuża życie.'],['Wojtek','To dlatego tak długo żyję.'],['Szymon','Bo się śmiejesz?'],['Wojtek','Nie, bo wszyscy czekają, aż skończę opowiadać.']],
 [['Wojtek','Co byś zrobił, gdybyś wygrał milion?'],['Szymon','Najpierw sprawdziłbym, czy to nie mandat.'],['Wojtek','A potem?'],['Szymon','Kupiłbym spokój. I może porządną kanapę.']],
 [['Szymon','Wojtek, ty zawsze masz ostatnie słowo?'],['Wojtek','Oczywiście.'],['Szymon','To teraz ja kończę rozmowę.'],['Wojtek','Dobrze, ale ja mam ostatnie słowo: dobra!']],
 [['Szymon','Wczoraj kupiłem roślinę do domu.'],['Wojtek','I jak, rośnie?'],['Szymon','Na razie patrzymy na siebie i ustalamy zasady.'],['Wojtek','Daj jej tydzień. Potem zacznie tobą rządzić.']],
 [['Wojtek','Mam wrażenie, że mój telefon mnie podsłuchuje.'],['Szymon','Skąd taki pomysł?'],['Wojtek','Wspomniałem o pizzy i od razu pokazała mi się reklama.'],['Szymon','To może telefon też jest głodny.']],
 [['Szymon','Wiesz, co robię, żeby oszczędzać?'],['Wojtek','Nie kupujesz piwa?'],['Szymon','Kupuję mniejsze.'],['Wojtek','Czyli oszczędzasz na rozmiarze, a nie na liczbie. Sprytne.']],
 [['Wojtek','Mój sąsiad zaczął biegać o szóstej rano.'],['Szymon','Też powinieneś.'],['Wojtek','Nie mogę. Ktoś musi pilnować, żeby nie uciekł.'],['Szymon','Ty to zawsze znajdziesz wymówkę.']],
 [['Szymon','W sobotę idę na zakupy.'],['Wojtek','Po co?'],['Szymon','Po jedną rzecz.'],['Wojtek','Czyli wrócisz z dwiema torbami i bez tej jednej rzeczy.']],
 [['Wojtek','Zrobiłem wczoraj porządek w szafie.'],['Szymon','Ile czasu ci to zajęło?'],['Wojtek','Dziesięć minut. Potem nie mogłem znaleźć niczego.'],['Szymon','Czyli porządek perfekcyjny.']],
 [['Szymon','Widziałeś prognozę pogody?'],['Wojtek','Tak. Ma padać.'],['Szymon','A jutro?'],['Wojtek','Jutro też. Chyba chmury mają abonament.']],
 [['Wojtek','Kupiłem sobie inteligentny zegarek.'],['Szymon','I co mierzy?'],['Wojtek','Głównie to, jak często zaglądam, która godzina.'],['Szymon','Czyli zwykły zegarek, tylko bardziej obrażony.']],
 [['Szymon','Wojtek, znasz jakiś dobry dowcip o windzie?'],['Wojtek','Znam, ale nie będę go rozwijał.'],['Szymon','Dlaczego?'],['Wojtek','Bo to temat, który ma swoje piętra.']],
 [['Wojtek','Wczoraj próbowałem medytować.'],['Szymon','Udało się wyciszyć?'],['Wojtek','Tak, dopóki nie przypomniałem sobie, że nie wyłączyłem żelazka.'],['Szymon','Spokój ducha do pierwszej myśli.']],
 [['Szymon','Podobno człowiek powinien pić dwa litry wody dziennie.'],['Wojtek','Ja piję.'],['Szymon','Wodę?'],['Wojtek','No… kawa też kiedyś była wodą.']],
 [['Wojtek','Ktoś mi powiedział, że jestem uparty.'],['Szymon','I co odpowiedziałeś?'],['Wojtek','Że wcale nie.'],['Szymon','No i proszę. Dowód od razu.']],
 [['Szymon','Zrobiłem listę rzeczy do zrobienia na weekend.'],['Wojtek','Długa?'],['Szymon','Jedna pozycja: zrobić listę.'],['Wojtek','Lubię ludzi, którzy planują z rozmachem.']],
 [['Szymon','Wojtek, masz jakiś talent?'],['Wojtek','Jasne. Potrafię zasnąć w pięć minut.'],['Szymon','To nie talent, to zmęczenie.'],['Wojtek','Nie odbieraj mi marzeń.']],
 [['Wojtek','Zamówiłem nową poduszkę.'],['Szymon','Wygodna?'],['Wojtek','Nie wiem, kurier jeszcze śpi.'],['Szymon','Może testuje ją po drodze.']],
 [['Szymon','Wczoraj oglądałem film do końca.'],['Wojtek','I jaki był?'],['Szymon','Nie wiem, zasnąłem przed napisami.'],['Wojtek','Czyli recenzja: początek obiecujący.']],
 [['Wojtek','Mam nową dietę.'],['Szymon','Jaką?'],['Wojtek','Jem wszystko, ale myślę o tym, że to ostatni raz.'],['Szymon','Od ilu dni trwa ten ostatni raz?']],
 [['Szymon','Co robisz, kiedy nie możesz znaleźć kluczy?'],['Wojtek','Szukam ich.'],['Szymon','A jak nie możesz znaleźć telefonu?'],['Wojtek','Dzwonię na niego. Tylko muszę najpierw znaleźć telefon.']],
 [['Szymon','W sobotę chciałem posprzątać garaż.'],['Wojtek','I posprzątałeś?'],['Szymon','Nie, znalazłem stare zdjęcia i wspominałem.'],['Wojtek','Klasyczne sprzątanie. Przenosisz kurz z miejsca na miejsce.']],
 [['Wojtek','Pogoń ma dobry sezon?'],['Szymon','Oczywiście! A Widzew?'],['Wojtek','Też ma swoje momenty.'],['Szymon','Czyli nie chcesz ryzykować odpowiedzi.'],['Wojtek','Wolę zachować przyjaźń do przerwy na kawę.']],
 [['Szymon','Widzew ostatnio grał całkiem nieźle.'],['Wojtek','Powtórz, bo chcę to nagrać.'],['Szymon','Nie przesadzaj. Pogoń nadal jest moim numerem jeden.'],['Wojtek','Wiedziałem, że zaraz wrócisz do siebie.']],
 [['Wojtek','Kupiłem szalik Widzewa.'],['Szymon','Przecież masz już trzy.'],['Wojtek','Ten jest na specjalne okazje.'],['Szymon','Czyli kiedy Pogoń przegra?'],['Wojtek','Wtedy zakładam dwa naraz.']],
 [['Szymon','W Szczecinie wieje dziś jak szalone.'],['Wojtek','W Łodzi też.'],['Szymon','To może wiatr kibicuje obu drużynom.'],['Wojtek','Byle nie wywiał nam czapek.']],
 [['Wojtek','Słyszałem, że Pogoń ma nową taktykę.'],['Szymon','Jaką?'],['Wojtek','Nie zdradzajcie jej Widzewowi.'],['Szymon','Spokojnie. Wasza taktyka też jest tajemnicą nawet dla was.']],
 [['Szymon','Kto wygra derby?'],['Wojtek','Widzew, wiadomo.'],['Szymon','Ale gramy z Pogonią.'],['Wojtek','To tym bardziej trzeba mieć optymizm.']],
 [['Wojtek','Zrobiłem test, który klub jest bardziej popularny.'],['Szymon','I co wyszło?'],['Wojtek','Wyszło, że za długo siedzę w internecie.'],['Szymon','Pierwszy rozsądny wynik dzisiaj.']],
 [['Szymon','Wojtek, słyszałeś nową piosenkę kibiców?'],['Wojtek','Tak, ale nasza jest lepsza.'],['Szymon','Każdy tak mówi o swojej.'],['Wojtek','No widzisz. Wreszcie się ze mną zgadzasz.']],
 [['Wojtek','Gdyby Pogoń i Widzew zagrały na neutralnym boisku?'],['Szymon','To i tak byłoby pełno naszych.'],['Wojtek','Moich, chciałeś powiedzieć.'],['Szymon','Dobra, niech będzie pełno kibiców. Byle dobry mecz.']]];
const ARG={on:0,cd:25,i:0,t:0,d:null,rot:0};
// Luźne dialogi ARG są wyłącznie pod bramą, gdy obaj stoją w swoim miejscu oczekiwania.
// Po odejściu na teren firmy dialog jest przerywany, a pracownicy zachowują zwykłe teksty WORK_TALKS.
function workersWaitingAtGate(sz,wj){
 if(!sz||!wj||sz.hid||wj.hid||sz.entry||wj.entry||sz.job||wj.job||SZ.ph!=='idle')return false;
 const near=(w,x,z,r)=>Math.hypot(w.o.position.x-x,w.o.position.z-z)<=r;
 return near(sz,22.4,16.1,2.35)&&near(wj,18.8,15.9,2.35);
}
(window.__ANIM=window.__ANIM||[]).push(dt=>{
 const sz=WK[0],wj=WK[1];if(!sz||!wj)return;
 const busy=w=>w.o.userData.stun>0;
 if(!ARG.on){
  ARG.cd-=dt;
  const dx=sz.o.position.x-wj.o.position.x,dz=sz.o.position.z-wj.o.position.z;
  if(ARG.cd<=0&&workersWaitingAtGate(sz,wj)&&Math.hypot(dx,dz)<8&&!busy(sz)&&!busy(wj)){
   ARG.on=1;ARG.i=0;ARG.t=0;ARG.d=ARG_D[Math.floor(Math.random()*ARG_D.length)];ARG.rot=sz.o.rotation.y;
   wj.wait=ARG.d.length*3.6+1;wj.path=null;wj.pathIndex=0;wj.o.position.y=0;
   wj.o.rotation.y=Math.atan2(dx,dz);sz.o.rotation.y=Math.atan2(-dx,-dz)}
 }else{
  if(!workersWaitingAtGate(sz,wj)||busy(sz)||busy(wj)){ARG.on=0;ARG.cd=40;sz.o.rotation.y=ARG.rot;wj.wait=0;return}
  ARG.t-=dt;
  if(ARG.t<=0){
   if(ARG.i>=ARG.d.length){ARG.on=0;ARG.cd=70+Math.random()*60;sz.o.rotation.y=ARG.rot;wj.wait=Math.min(wj.wait,1);return}
   const [who,msg]=ARG.d[ARG.i++],w=who=='Szymon'?sz:wj;w.forceMsg=msg;workerTalk(w);sz.talkNext=wj.talkNext=Math.max(sz.talkNext,wj.talkNext,10);ARG.t=3.6}
 }});

/* ===== GAZ W WÓZKACH WIDŁOWYCH (propan-butan): zużycie podczas pracy + wymiana butli przy stojakach ===== */
FKS.forEach((f,i)=>Object.defineProperty(f,'gas',{get(){return (S.fkGas||(S.fkGas=[100,100]))[i]},set(v){(S.fkGas||(S.fkGas=[100,100]))[i]=v}}));
Z.push({k:'gas',x:-11.8,z:-6.4,r:3.2,kind:'gas'},{k:'gas',x:-11.8,z:-8.4,r:3.2,kind:'gas'});
function installCyl(f){if(f.gas>=90){toast('Ten wózek ma jeszcze prawie pełną butlę ('+Math.round(f.gas)+'%).');return}f.gas=100;f.w20=f.w0=0;S.cyl=0;tone(500,.12,'square',.12);setTimeout(()=>tone(760,.15,'square',.12),120);toast('Wymieniono butlę – gaz 100%. Pusta butla wraca na stojak.')}
function gasCage(){
 if(FK.on)return toast('Zsiądź z wózka (F), weź butlę ze stojaka (E) i wymień ją w wózku pieszo.');
 if(S.cyl)return toast('Już niesiesz pełną butlę – zanieś ją do wózka i naciśnij E.');
 S.cyl=1;tone(300,.1,'triangle',.15);toast('Wziąłeś pełną butlę gazu (za darmo). Zanieś ją do wózka i naciśnij E.')}
function gasHud(){return '<hr style="border:0;border-top:1px solid #556"><b>⛽ Gaz wózków:</b> '+FKS.map((f,i)=>(i+1)+': <b style="color:'+(f.gas<20?'#ff7070':'#9f9')+'">'+Math.round(f.gas)+'%</b>').join(' · ')+(S.cyl?'<br>🧯 niesiesz pełną butlę':'')}
(window.__ANIM=window.__ANIM||[]).push(dt=>{
 FKS.forEach(f=>{if(!f.on)return;
  f.gas=Math.max(0,f.gas-(.03+Math.abs(f.v)*.04)*dt);
  if(f.gas<20&&!f.w20){f.w20=1;toast('⛽ Niski poziom gazu w wózku ('+Math.round(f.gas)+'%). Wymień butlę przy stojaku (przy biurze).')}
  if(f.gas<=0&&!f.w0){f.w0=1;tone(160,.5,'sawtooth',.2,70);toast('⛽ Skończył się gaz! Podjedź do stojaka z butlami i wymień butlę (E).')}
  if(f.gas>=25)f.w20=0;if(f.gas>0)f.w0=0});
 const g=$('gasHud');if(FK.on){const v=Math.round(FK.gas);g.style.display='block';g.innerHTML='⛽ Gaz: '+v+'%'+(v<=0?' – PUSTA BUTLA!':'')+'<div class="bar"><i style="width:'+v+'%;background:'+(v<20?'#ff5a4a':'#4ad06a')+'"></i></div>'}else g.style.display='none'});

/* ===== RADIO / WIEŻA: własne utwory syntezowane w przeglądarce (E przy wieży: włącz → kolejny utwór → wyłącz) ===== */
const TRACKS=[
 {name:'Dach na rauszu',bpm:128,bass:[45,41,48,43],mel:[[76,0,72,76,81,0,79,76],[77,0,74,77,81,0,77,74],[76,0,72,76,79,0,76,72],[74,0,71,74,79,0,74,71]],lead:'square',style:'pah'},
 {name:'Blachy w rytmie',bpm:100,bass:[38,34,41,36],mel:[[74,0,77,0,81,77,74,0],[74,0,77,0,82,77,74,0],[72,0,77,0,81,77,72,0],[72,0,76,0,79,76,72,0]],lead:'triangle',style:'swing'},
 {name:'Wiatrownica w górę',bpm:150,bass:[48,43,45,41],mel:[[79,76,72,76,79,76,84,79],[79,74,71,74,79,74,83,79],[81,76,72,76,81,76,84,81],[81,77,72,77,81,77,84,81]],lead:'sawtooth',style:'rock'},
 {name:'VOX FM',mp3:1}
];
const RADIO={on:0,tr:0,step:0,next:0,g:null,nb:null,mg:null,el:null,an:null,ad:null};
const FM_B64=window.__FM_B64;
function fmInit(){
 if(RADIO.el)return;const a=au();
 const bin=atob(FM_B64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
 const el=new Audio(URL.createObjectURL(new Blob([u],{type:'audio/mpeg'})));el.loop=true;el.preload='auto';
 const src=a.createMediaElementSource(el);RADIO.mg=a.createGain();RADIO.mg.gain.value=.8;
 RADIO.an=a.createAnalyser();RADIO.an.fftSize=256;RADIO.ad=new Uint8Array(RADIO.an.frequencyBinCount);
 src.connect(RADIO.an);RADIO.an.connect(RADIO.mg);RADIO.mg.connect(a.destination);RADIO.el=el}
function fmStop(){if(RADIO.el){RADIO.el.pause();RADIO.el.currentTime=0}}
const rmf=m=>440*Math.pow(2,(m-69)/12);
function rVoice(f,t,d,type,v,f2){const a=au(),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(RADIO.g);o.start(t);o.stop(t+d+.03)}
function rNoise(t,d,v,hp){const a=au();if(!RADIO.nb){RADIO.nb=a.createBuffer(1,a.sampleRate*.2,a.sampleRate);const c=RADIO.nb.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=a.createBufferSource();s.buffer=RADIO.nb;const f=a.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=a.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(RADIO.g);s.start(t);s.stop(t+d+.02)}
function rStep(T,t,st){
 const bar=Math.floor(st/8)%4,i=st%8,sd=60/T.bpm/2,n=T.mel[bar][i];
 if(n)rVoice(rmf(n),t,sd*1.7,T.lead,.07);
 if(i%2==0)rVoice(rmf(T.bass[bar]+(i==4?12:0)),t,sd*1.8,'triangle',.16);
 if(T.style=='pah'){if(i%4==0)rVoice(140,t,.12,'sine',.35,45);if(i==2||i==6)rNoise(t,.1,.18,1800);rNoise(t,.03,.05,7000)}
 else if(T.style=='swing'){if(i==0||i==5)rVoice(130,t,.14,'sine',.35,45);if(i==4)rNoise(t,.13,.2,1500);if(i%2==0)rNoise(t,.03,.05,7000)}
 else{if(i==0||i==3||i==4)rVoice(150,t,.1,'sine',.3,45);if(i==2||i==6)rNoise(t,.09,.2,1500);rNoise(t,.025,.06,8000)}
 RADIO.beat=1}
function radioToggle(){
 const a=au();if(!RADIO.g){RADIO.g=a.createGain();RADIO.g.gain.value=.25;RADIO.g.connect(a.destination)}
 if(!RADIO.on){RADIO.on=1;RADIO.tr=0}else if(RADIO.tr<TRACKS.length-1)RADIO.tr++;else{RADIO.on=0;fmStop();toast('Wieża wyłączona.');return}
 fmStop();
 if(TRACKS[RADIO.tr].mp3){fmInit();const pr=RADIO.el.play();if(pr&&pr.catch)pr.catch(()=>toast('Przeglądarka zablokowała dźwięk – kliknij i spróbuj jeszcze raz.'))}
 RADIO.step=0;RADIO.next=a.currentTime+.05;toast('🎵 Wieża gra: '+TRACKS[RADIO.tr].name+' ('+(RADIO.tr+1)+'/'+TRACKS.length+')')}
(window.__ANIM=window.__ANIM||[]).push(dt=>{
 if(!RADIO.on||!AC)return;
 const d=Math.hypot(P.x-23.3,P.z-18.82);RADIO.g.gain.value=.3*Math.max(.15,1-d/30);
 if(RADIO.next<AC.currentTime-.2)RADIO.next=AC.currentTime+.05;
 const T=TRACKS[RADIO.tr];
 if(T.mp3){if(RADIO.mg){RADIO.mg.gain.value=.9*Math.max(.15,1-d/30);RADIO.an.getByteFrequencyData(RADIO.ad);let s=0;for(let i=0;i<8;i++)s+=RADIO.ad[i];RADIO.beat=Math.max(RADIO.beat||0,Math.min(1,s/8/200))}return}
 while(RADIO.next<AC.currentTime+.15){rStep(T,RADIO.next,RADIO.step++);RADIO.next+=60/T.bpm/2}});
/* ===== MEBLE ZE ZDJĘĆ (blacharnia 1, wschodnia ściana): szafa z instrukcjami BHP, szafka z szufladą, regał z narzędziami – bryły 3D z frontami ze zdjęć ===== */
(function(){
 const B=23.53,z0=17.27,WD=0xb35a22,WD2=0x9a4519,TL=new THREE.TextureLoader();
 const T=u=>TL.load('data:image/jpeg;base64,'+u);
 const fp=(w,h,t,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,color:0xe8e8e8,side:2}));m.position.set(x,y,z);m.rotation.y=-Math.PI/2;scene.add(m);return m};
 /* SZAFA 0,46 x 2,0 m, głęb. 0,5 – górna część drzwi (plakaty BHP, klamka) ze zdjęcia, dolna to gładkie drewno */
 {const w=.46,d=.5,h=2.0,zc=z0+w/2,cx=B-d/2,fr=cx-d/2;
  box(d,h,w,WD,cx,h/2,zc);box(d+.02,.03,w+.02,WD2,cx-.01,h+.015,zc);
  fp(w,1.32,T('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAKuAPADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDvvE9uNW17V9RhujatqFutqQ9p5jwhSp3I3mLgnYvUdqpaVp9lY6dLb6hLqOq3bsSt39qe2MQwMAIpZTg5OT60mlM/9kWPmpIknkJvVhgg7RnNThhntXhzrTb1Pep4aCWmnzMqTwzb3Aw+qa8AeuLxf6x1HD8OdNu7mKMatr48yRUy12hAyQO0YrcXAOegq1p8oW+tjzgTRn/x4VMJvmLnTSi7Ek/wN8O6eqG/1ycbun2iZ/m/J1zUQ+D3gXgyuLoescd2/wD6DKa9D1mea0l1m6gYJPBYxvG5UEry5OM/QVl2UXi3UNIlvGv5I5mUNbwhIv3gIBzuHTr3r244eG/6ny9XMKylyx1+X/BRzVt8H/h+pGdN1F/922usf+PbqvJ8NvBFuNsOhX8nsdN3D/x+Oup8E3d/c2V4mpSySXMF00RDkHbhV44465rpBT9jBdCqeJq1IKV7X8jzeL4d+EpDgeC5Zfd7G1T+YU1fh8DeG7VR5HgZ0I5ynkIfzEgruaqap9o+zL9m37/Oizt67fMXd/47mn7OHYp1Kn87Obi0OOI4g8M3MQ/2tR2j/wAdc1bj0qfH/IDsiO3nXzt/NDVPSLTxE7W39qG5chikhSYopQxoN3DAhs7uMHnJBHBpH0XXk8kw3F1tWy8ple6diZikuWJLkH5inbP3cEBSKfs4dkTz1P53/XyL76PI2f8AintA990hP/tKo/7Ausgx6V4bh/7dy/8ARaptpWvT3E07s0cEtvMiwSzDMcjPMysSCR8qlFwM/e/2atXGmXFxbeTFBaWkAgniKtOWCq7KSCB0wozgHHYEDmmoxXQV5PeTNC3sdWgGFn0mL2js2/8AjgqSS11pxhdUtI/dbMn+clGlzw2enW9rcX1q8sESo7LIMHC8Nz6gZqwdTsQCTe23A3H94vAzjP58Uxcl+r+9lIaZrRbL6+2PRLSMfzzUw0y8xhtbvs+0cI/9krRoxRcXs15/ezKbRJ3+9req4/2WjX+SUkWg+SS66lqbybSA0lwWAPrt6fpWrR3ouP2cTzzx3cPdaF4fuJtvmC+ZHK9C3kzKT+JFcsp5ANdJ4ng8nwfpiSctFqzD8zMP61zida8jHr94e5ljvQQ24H8WMg85qvuxwAcVNOCe/HpUGCOMmuNHoodlW6HpSEZ5BxSAbeaXqOaYx8ZORkd+tfPWsJ5eqX6AcC5lx9N5r6DwMjHXNeCeKECeItVQcAXUn/oRNb0N2YVtjJh4M/rhf601jTouGm75Vf50xutdZzo+mojutoyAFG3gBtwH0Peo3JzUWkyLPpNrNwS6luGzxk4/SpHU5ryr+87noW7D0bNWLd9s8TDs6/zFU1UjvT1kw6YOCGHP4iqj8SJmvdZ6tqFmdRvtVslcK0+noik9ASZB/hWRZeFPEVrpk+nHULJoJxhtxdmQYxhemBxXRx4/4SKf1+yR/j871k3OoWdzdrK0JMagKVkgV8gHnkvx+VfSJux8ZKhCcuZ769S54V8Py+HrOaCWdJmll8zKjGPlAx+lbRYAdQK5P7TbMqxM0hBOERbSMnPoBk54z+GazNe8caP4Ruo7DUba8naSMO0It4du3PBbgenQZo1ZtTgoRUY7I6SXT5hNLJ/bW3e27a7NhBkHGA47ZGf5cgyQ6Xci3VX1iSSMkESD7x5BGGLEdeOnIOKzLfXLCWGOa30izaKRQ6MpA3KRkH7npWpDrCvpU119lRFgcJ5Ybj+Hvjjr6UihLDTrYTxyQapNc+Qxyvmq453DB4z3Pft7Uw+EtPMaR7rgIiFMCTqCQSTxnOV/U1QivkknOTqGXzhUuCc+wHFbEMDiJTi52gbRvlcsR155znk/pQBGvhqzjMhjkuIzI29irgHOCOOOOvb0HpViPR7aOIw/O0ZDjaSB9/73QCsrWY78w508K0q4CpLJN8/A4yrjB46kY56jmuPPi7XNJuA02n28DklQZRMwbHBwTIQfwp2FsegXHhzSrnPm2aMDjgEgDHTAB4/CpYdHsbd2eKEqXUK3zsQwHTIz27elUfCOtXGvaSby6WJZPNZMRKQMDHqT61eNzPllHUDP+ofH0zSGXaSqK3VwxwwiQEE5beuPTqtN+0zLky3FtGMZBE45/NKBmhRWcLo4XzNQhQnJGJkO780q3atuj3i4E6k8MCpH5gCkBwPitzceFZnLECDW1VfxlC/+zGuXDYXODXSeLnEPgzU27priH/yYSuYZjn0xXmZgvfR62Uu9EJCSOODUGeoPUVIzepqPrXCeohM0oORjmmkY6ilXIoGLnnivC/GIK+KdYBz/AMfT/wA690b5WDV4t8QozF4x1YEqxMobIORyin+tb0PiMK+xzMX35feMH/x4U0jNSRD94+e8Z/mKQiutnNE+gPCbeZ4bsGGSdjA56nDsK0QxLYOax/AzpL4TsT15lH/kV62xFt+6w+hryqvxs9ClrBMYyjqDS4O3oPrmnlWJ+YCkdT5TEdQOKIPVDmtGewLgeI3462a4P/Az/wDWrmJCA7gKOGPT610qn/iowPWyyP8Avv8A+uK5qPwtrN9NcMniG0hUSNtSKBZSozwCTgg19KmfId/U3dBgs441lSaKa7dAXKnJQH+EDqB7kDPf2x9f8I+GvF+olrtbiG9i+eV4hsfaAowxIIIwBjHqcdTUqaFPpcUMstzBcPbkO0gXBODnO0D9BUniK4uIdMuNY09IZg9m6SHfyq9m4445z68DtQUZdlFDaW0VvHGfJjRUQE/MqgYHPrit7RbqGz0q7nlbZFHMGZiOgwvpXkjatfuADe3P4SEfyrvfAajVvC2pW17PNIklzsZmckhSqdz+NNoDqYZLByVtZIomb5jGMYJ+nUVZgeRFZNhkKjOQ3GfSsqS40jSpCIoWnlxsPJI6d88fkDTIvEM3mAEW0UXRYvmz+YBGPwFIDY89yyrJbMGOOAd2D/h71JLZW9yhEkaurLtIYZBHoc1Qguzc7j5kDndl0U7sjsD/AI1S/wCEiCeKptHdwG8tHiPYtjLL+oI+hosFy/oGlrpMd5bxhRCblpI1H8KlV49sc0hhYMyhBjk8QSAduh3dauo0kil02Kd2W+XO7j6jB6VQhEyEsYFAJ5za9e/Z/wDOaBk6hSwG+fIB5MUw/XNM/wBHBKma7DZxnE2Pw5/zihTKhLLFEik4IFm2f0bmpRNKM4C8/d/0WQfnQIaZbfDgXc6jPPJOMfUHjmrFu8MoLRvuK8E5qJLqUkluEXHSCQEjv1H+fap7eV5VJdNhBxj5v6gUDPNfGrf8UD4nb/nnrCn6fvoq51sl2+tdH8Qf3fw58YhRkjUFP/kSE1zQ5OR35rzMf8SPVyj+C/UCOME4zTG+U+1LIwAPIB96gZvSuBHrEpPvzSgFhxUIbJqVeORke9DAcxGAMHivGPiEuPF2ocYzsP8A44K9mL5Oa8f+JJH/AAl1zgdYYj/47W1D4jKsvdOVi/1x/wCubfzFIRQn/HwP91v5UNXYcqPa/hk/neCdPbjO6bP/AH9aurC47VxvwncHwRZAZIEsw5/66Gu0U7uOK8mvpUkvM7qT/dx9BduFyP0qN5F8p/8AdPX6VNyp4HFV50/dv9DURepT2PXBxr1vzkGybB9fnT/EVz934ev7y4eWDXdPgQyMybIwxAyeDknmtyAg6pprZ+/YSY/OOrM00GV8x5LbkgAyBM89cZr6hbI+Rtq/U5j/AIRjU5HJu/FazbFbah+VVbsxUHDY64PfFc/H8I7FJUkPiaN9mRGrIGVM9cfPXo5ltWODelCv/TZeaXdBJnZqJ467ZEOP0qrjscNH8KfNjDx67G6noy2uQf8Ax+t7SfBw0XQNT06TURIt2GJmMWwRgpt6bjnpnqK6FZbf7wmjOOM7xUeoMsmmXRRgQYXwQcjoaVwscxp/hq2sbKK1Ou20nlE4YRgcEk4xv96ddWml2KiS61+xt1J2h5gFBPoMvVLPFOvfA2keLdMs576S7hkiaRd0UgXJJweCCP4R2FMReWzso2RxqyEghlKwN+HeqWoaLpd9rbav/bM0U29HULbsdhUAD+VTXOl22klLGzL+Ra28a/O24g9ACfUjBxVXIzmgDr7WaC+QtbXDlUfJ2grk46EHqOaqm3QxlhaR556wxnPt97+tQ+FiDFdf76n9K0RYg4B8vgBf9WvTGPSkMp/Z5WG54kGBnBtgT19npWi2BMwIo4Vf9GJwT1OA/T2/nU8WlLH82Y95Jy3lJ+XTpilk0qJ2DbbcEDA3QKQB7UAJbW7SlCwcKM7vldCT2x839DV8DaAozxxycmqEmmK+Nv2dcDBJtwSfTv0xVqCIQR7AsY5yfLTaPyoGed+PEL+BPG8R423IkHuP3Tf0rlbVhJBEcdY1PP0Fdp42Tz/DHj2BF+ZYxIee3kof/ZTXC6Y/madZv6wR/wDoIrzcx3R6mUP9215k8nfOMnpVcgnJq3Io29hiqjY3cc15yZ66EDEHtUobiq7nPPQ0B/XNUxlhnwQW5HvXkvxNA/4Sl2HG63iP6GvUS9eYfEznxBE572yfoTWlD4jKt8Jx6c3UfPZv/QTQeTQnFzEfdv8A0E0E12s5EevfCJT/AMIbCpJ+S4mHP+9n+tduhCKePyrjfhYUPhf5DkG5kI/Ja7RQB1NeViP4svU7KP8ADj6DlOetNlAaJ/XBo6fShsYIPQ1ki2en2bA3WiOD9+xcfpGf6VoXsc7spi8/GMERsg/9CFZOnNuXw5Jn71oy/nGp/pWleQbWRoY2GSWby1j5Pr81fUQ+FHyb+KXqM8i6Vgu+629c7ouv5VZiDuMvAEI6bmBz+VVEMiS+Z9nkbsFKxDHvw1TpdzO2DAU9yUOPf7/SrAn2HIISPI7+lRX5b+zbrOCfJfp/umn20skyFnTYRxg4z9eCaW4TzbeaPn5kZeB6ikB5L/wmtntB8mT671rqvCmt/wBp6UFWN0h82VWbPCch1JPQA7mFef22iavAw8/wzf3MfQobeVT+DKP55rv7LxNrhghtrfw/fNIo2IJrR4gABxliVUcelU0Sil4l1eex1uWFLG7uI7p0aKRVOJjsAwuByRz0rJuvEstnKYbrS7i3kxnZNlDj1wR0rovEWpeJLawCxC7/ALQbbsTT7FpYoxnnfI6nccegHNcFd6V4l1C+kvb+0128mkAGZrWTCAZ4UBcKO/HemgPRPh/q41X+0SIjF5flZG7Oc7/8K66uD+GNlfWL6mbuxu7cOsRXzoWj3kb843AZ6iuvbVY1IAhlcEAgq0ePp97tUspMvZqvbfa/Mn+0tblN/wC58sEHZj+LJ6/SoJNUSMgeTMwJIypTgcc8tnHP6fSk/tVRGH+y3HUjA2EgevDf/XoAvk4pjM2UwRgt82fTB/riqS6tuB/0K7yCBj93+ed+KtM8bbT5ijaQ3JoC5x3iSMGw8fLgnfpu7H/bu4/pXm+hPv0XT3z1t4/5V6pqlv5+o+JLQ4IutIXGe/Ei/wBa8o8OfPoOmgHrAnH4V52Y7RPSyd6TXn+pqyfjVWXA+tWJX2gn0Bqv5vmKrYIHvXlxPaIWG7kY+lNIIPTH1FSMCT0FNJwOf51YyJ2BPQ++a84+KAxqtiQPvWxz/wB9tXosgBII6V5/8UlP2vTT/wBMX/8AQ60o/GZ1vhOGT/j4i/3iP0NBFAOJ4v8AfFD9a7WcaPV/hCxXwo0eeUu5P5LXdrIFHPJrzz4TygeHrojOBeN/6AldsJPM55ry8Uv3sjtw6/dxLxlAHNKGDrVVGLDHNTwgqOaxRq0el6Swex8MP/0zKj6eUf8AAVtXkHnlP3auBnIKK2PzIrB0Vs6N4aJPSUr/AOQ5BWnf63FZTNCDEZVIyrs68EA9Qhr6in8CPkZ6VJepYaw3EfNCAB0MCmj7DgY3Rdc58lc1RTxFGwfcLYEfdAlfn65jGP1pYfEAeRRKlrGpPzEXDEgewKDNWLQu/wBnrzzHk9/JX/CpjEXh8t5HJ/vr8h/SoP7WsD/y9xfnUkF9bXL7IZ45HAzhTnigCC4kuUlfYZNoPH7rI/PcKaJLxSeZGzyCIRgf+P026txJcyN5KN7m3Vu3qTzUIt9pDLbqGHRltUHPry1IC0txcjJ2yN2/1a8f+P1JFPcSMFMZXnlmQYx+D1TEMQQB7OQnOSVihAz+JpwWLepjhkLcFSiwZz7UwNTgkD3rz5RhQPTiu9h3bVL78nnD7cr7fLxXHMdCkcqdatbORGkSWOeVdwYOR0LAj/DH4iJZSzjNWbGAXt3BbhsNKxGccAAZ/kDTjbadLxB4h0yT1+dT/JqdDFZ2M8Uw16zzEwbasYYkdx9/uMjp3piM7S/C/iewlv59WvrO6tgC0SxghwQSTgbRxt7ZP86tWZxe2pIwPOT/ANCFdBHdw3YQpqCOY3WQIiYJGcHjJ4wSCa5LVtX0jw/PDbSatb3F2JURbaBCz/eHJIyB6kHH1oHsdQyY8Y/ZsErLpJXce+2XH/s1ePeG1Mei2SYPyxkY+jEV7PeOIvGGlEj/AFttcx5+hRv6V5HaWzWolgO39zNLEefSVh/SvOzH4Ez0cnfvzRO2SD71DKPLiG1cAcYpI599zNCRxEqEsD3bPH5AH8abcH93x615KVj3U77DN64701iDTEc9Kdz1yKu47CMAfb3FeffFEfPprd8SL9eQa9AZty1wfxSTFtpj858yRf0WrpP30RU+Fnn54li/66L/ADpGOWNBz5sZ54kQ/wDjwpHOGNd5xI9L+D5D6BeL1Auz/wCgJ/hXfIAnB71578G4z/wj96x43XZK/TYo/pXfh9jZLV5eL/jSO3Cr9zEsBAOQaeSWXimJIXHSjds4NYJmp6JoDk+GvD7k523hBP4yD+ZpviPjV5fdVP6U3w4R/wAIhpLL/BfgfnMR/WtHWtBvtS1MTW93aww7AreZCztkemGAr6eg/wB3H0Pkq6tWmvMxNHbTb7VJNOuriX7Sqh0toww3rjli4HGM9AQfzrqF0rT4gI/sLScY3FCcfi3P61jT/DvSru5W8vprmaZVCZVhGowTggDnuepNOfwhEkkRiu5lkh/1UsqEyD0/eDbj9c981qQjjviD4tsPCeoR2GnWF3JPgO/nORCy85KscsTkY/u/Wui+H+rwa20N/AGVJoJBtbqrBgCPzB5qh8RPCWhaulpca1riWV7ErRo8jxI04HO3HBPPpnG6qfw11q3OrWel21gLaFIZAmJN2MDPPHU8nNPoLqeiXcR+0GQRKxABBNrvP/fWRTkkvGI3eaAf+mSj/wBmNPnsYriUyOkRJGPmj3H9T/SmJpyf8tBC2AANsKjA/HNIoaz3SE/PMw7YWIfzNRm4uNgPnyj1JaAf41ZOnw4AXCgdhHH/APE0sVosMnmB2JxjBRB/JQaAsLaMzISZxOCeGBU49vlAFczezaOL65Evh3TppBKwaR4ky5z1Py9TXWd64vWEI1S9IU7VkG4gcDcMjP15oQmKbjQx/wAyvpn/AH7j/wDiKovqlkmvjSX+HuI2TK3ItgUJxnn93wO2fXtVvSUkk1O1SIJv37wWHGACT+n64reSaWLR3a3eTUH8uREuIiNw64zls8H0yeKYrGSmrWCWzW0eh2yW8nLRpIFV/qAvP41UdtECE/8ACN2YA5wsmOn/AAGrc+l391Es/wBmdrgkiRAu0v8A7RzhQfoeevB65HmxSS3FqJIzPB8s0SuGaIkdGAPB60xHVasdviPw/LkcvOmfrFn+leZagoi1jUwACFv7g4Ix1lY/1r0bUmy3hyYk5F4i5/3oWrgfEqCLxFqijvcs358/1rz8xX7tHflL/fTX9dDAuILoXTXkbkhpgzQxcDZs25O48nhe/FTyA7OQPfmnuwxjn8qZIR5ZHOa8hyvue9CHLsVye9KrYOCc0nHqDTlUDrRc0BgFJAZTjvzXD/FHnTtNPpPJ/wCgj/Cu3f5R0zXF/FJc6Rp7Y/5eWH/jlXR+NEVPgZ5s5+ZD6Op/UUsgxIw9zTZ22ru9CD+tPnGJ5BngMa9E4Ueq/D9VtNJuol4SKReQP9mugima4mjEZJX+I965fwG/mwXbrnHyfhkGu0slVFzgAn2rzMVb2jbO3C6UkWIyyYyMU5xvwaXtjimK+0Y71zI2O+8LkDwXan/nnqKd/Wdf8a0vE58VvepBoMFkts6DfczEbo3yc8EkYxj+E1leGWz4Nc/3L+M/+RIzXX30Ck+YsO6UnBZUQtgepbtX0+Hf7qJ8pif48zKs9LvdLtHnvJr7W7xxh0Dokf0VCVRR7nn+Vczrcvj/AFNWgtNHGmWp4xDcRNKw933cf8BAPvXYM8kceGMi85LGSJc0huFEiRm4wex+1KCfwAra5jY8Xk+GWvC+e+fSbqSd23lnlDnd65zyfrXS+A/Dms6X4ss7i70y6hhCyK0jJ8q5Q9T9a9Gie3lUAXcu8/wrO7fyIzVuOQHCkuT0yY2X9TTuFjB1HWZIr94/9IHkSn7kwAcZzgjaeO1VrjxLIJTOXniQkDb56BB27x55+tV9bBGsXQI/jB/QVmad4ss9C12W11G3WGN0V473lnRSANu0KeCwbp6c9qEgub51vUTkLaamcgAMqAgcdQfJx/Si38SywyGORppih+cO8eR7HbGMfzq7beKdJvBvsr+B0yELMsgIP+0SP51g/FLxA2h+Ho7tLS3uZTcLAkkmf3WVJyu0g8hexH49KBM6G08Rx3VzFb/Z3RpG2g7gQKydS0GSHxDe6nba9Z2clyqBoJhgjCgDJDqe2cdK4/4ceLZfEOoJFdRIlxbSREyIMLIGJHTnByPXHPatTxnqV/F4tmsrX7EgeKJ988ioRkYON7qCeOBTtqDZvxR3cS4OuadMxGD/AKQEGe5GAT+ZNE7eInLCz1TQir/eEshbP0KqP603+2LbwlpHmXBuFZnAJkMTzTMR6IdoH5YA9etLTviFpWsXEtlqEK2sMgOyW4ddp47nACnjPJ/HNKwXLM9v45uQBFqegR47qZCf1U1zEXwl1yKSeeK705ZZ2LyOs0mWbJOfuepPHvXStfaVb2ks6rpEsEQyzx6jM/H4RsT+FYWreK9NtppbaKyhl/diSK4tbsSrk/wsCoI9weR6U0LQ6jW7eey0zw3DM4M0F/aRyMucFsFWIzz1zXFeMo/J8Uaguc/Mhz/2zWu0mm+1eFvD9wUC757F8dcZZf8AGuP8dxI3iu+baNymMj6+UtcOYfwjuyp2xEvQwCRx3qKYk4AqXBAGRUcxOM44FeIj6REYGSBkZ96eB2I596izz0NORufWm2Ow4kngDofWuQ+KCBtCtZB/Dcgf+OmuvPfGBmuU+JSf8UyjdcXUfT6NVUfjRnU+FnlNycROfQE1Lc/8fEnH8RqC4P7qTPTaafdki4k9dx716h56PTvhu4k0+VlI6JnHfGa7hH6DgYrgvhnIiabeR/N5kdwVYnqR1H867eJ93Oa8rFfxGehh4tQsy4CKYAQxp8Jz2pJCPM/CuZbmp3PhYj/hCb49kvFbP0MZrtLuOSU8LDImPuPEGOfXlgK4jwrz4K1YdAJ8/ohrvup9a+nwutKJ8pi/94miiI2jYlbBen8McY/XfUrGbK4tW49JQv8AI1ZIPoajeKVp4ZFmZI03b4tgIkyOMk8jHtW5iRKh3fOkqrt/hncnP0H86dFHEsgKm4z/ALbyEf8AjxxU9HU0AZN34d06/vpLqYXZlYgsI7qVFOAB91WA7CiFNDiuJEtksJLpB86RKrzAf7QGW/OsfXPCC+JtRa6n128TT2IU2aqQgK8HBJwDkf3a1INOstIsTZaLNp1k/GTIN+4+rAMCx9yaBEdx4f0UTfbzp1tBhSXkhZ4iR1+ZV2g/jXIeLPHngRdKm0Jy+rKzYENoCyhuoPmEgDnupJ9jU+r+DdT1sh73xbbXQ3fKjEJGCPRVOM++M1lt8I9ReQTR3GkmTGPM3uCfx2GqVha9Dn/BTtpetafbWjeXFNeQiYbVYv8AOBySM/rXttxHIow2yY7icm2L4GeBwa890v4Ya3p+qWV3JPp5jguI5W2SOThWBOMoPSvQbuyL4ZAJPmdj5o8w89hlhge3SiVugRKZ0+1mO6fSrSXPXdZoC34s1QHS9EH+t0PSQ2eQYIAf/QjVtLKSOMhbcrg7lCwwrz69TUscFxHu2xyjcckkwr+PyrSGUP7M0KOPf/YeiopOMlIRn8hSjw/oFw5R9K0xSOMR43A5xjAArSEREf7yW7VuCQpJx17qOaVGjgXZuupTJ3ZZG6fXgfpSuFjK8SW8VroNrHaqIore6tQir/CBKoArivHnyeKbzI5YRt/5DUf0ru/E+H0p+eDc2uPb98lcF8Q2/wCKtuF9IYv5GuTH/wAE68r/AN6foc65JGBxUchIjbk0pfFRykkcYxjpXhH06IFYnvzUgPTNQbjkggg05TkVQWLG7OMfzrmPiVn/AIRRyB0uYj+prp4xwM4rnPiMm7wnOeu2aI/+PU6Xxoip8LPH7g5icYzkYp87CSV3XoTmmzAmNh7U0jp9BXr9DzFuejeBh9k1rXrbGFDo45z1Lc13tqiuM7iDXIeH4FXxPq4XZ80MTEAd+e/frXX2h28YPNeRXd5HrpWVi9EAg602YfMCOcikBA+lKcOM9K5kB2nhA48Ga6vo5P8A44td3dhZ42jUJIcj5SA36EiuO+HdvHNompRTrut5pdjA9xsGf51vx2epwIqWmo2bRKPkM2nsz47ZZJFB/IV9Ng/4MT5THXWIk0rk32Rw6uLXlfSKIH9Sad9nnB4R0x/dKDP5KTUYGvKcm40uUehtZY/13tQbnWV62+ksP+vx1/8AaZroOTn7pk/kXJPJGP8Ar5fn8AoxVqMzZxIqYz1Vv6YrN+36x0Gn6ZJ7LqLZ/WKnLqOrYy+guf8ArldRt/6FtoD2sfP7mWb+MOUfyvMYAjOxGI/76NVVumgG4SlQcjl4VH6Zp39q3q/e8P6l/wABktz/AO1aadelQ/vNF1df+2SP/wCguadg9rH+kyyZ7oAuPmXAIIYkH8kppnnbiREx1Y+RI/Xp2FQjxFAT89lqyfWwlP8AJTTJvEdojBi93EmOfM0y46/XaKLMPbU+5o20aqvmbI9x7rEYzj0weamrE/4SzSQh3ahAjfw+ZG8YJ9wRT18UaWwBOraT9PtSr/OizD2tP+ZfebFJ+FZcXiPTpCFGo6c57+XdIfyG6pRqdpd4VJQ4bgKF3Z+vXFKw1OL2ZoYpj8EHtzUbCTYAy5zzjBI/HA5oWRsfMr56n5GPP5UMtMx/GEoj0FyCAyzQPtBwcCZa4P4hn/isrsEH/j3gI/8AHv8ACu28b7v7GkXDBX8sDsC3nR4H16/rXF/Et/8AisnHT/QID/4/LXLjl+5OnLH/ALU/T/M5d8EjFMY5XFOYHPvTHUhcivCPqRrD0NR7iDyMj2pfNIODTGJz8rUwLEchJHGOwrF8foW8I3n+8n/oVbEJfI3dBWT43G7wpft6BT/48B/WiHxoip8LPGn7imOc4P8Asj+VSvyKh28AegFeueWj13w3tl8T6xv3ttgjwSMc5PbtXRCTDYBwK4zwtO0vinW2QAKI40POTnJx/WuujDHrzXkVl7x7D3ZfSQuAOtSAdu9V4yUxVkSBjXOJnbeDr2a18FazNbttnhkZlbrg7F5pfEes2vhzV4NMWw1K9llRGEv9sTxs7McYwDjr/Oo/CBH/AAiXiHgqRk/+Qx/hV3xXd6rpPii21DTNJnvFa1WKZ/s7yrt3ZwNvRvqe9fUYLWlE+IzpuNWTTtt0v+BVbxBbWWpxabqWna7YXUrIqqurSygbjgHO/GM11v8AYbxn91rGrR/WZX/9DVq4jxTrtxq+o2aQaJPDEksT/aLm0ZJgQ/IB7Dp+telt1NdMtEjjwlpymm7pbaWMw6Vejp4g1T8Y7Y/+0qqTWV0JTAPEqmYJ5hjnt4GYL/eIAU4963awfEGl6e73F/e3SwNLCtvC0jEJG+GGSM4JIY9fSpudrpLz+9ksWnakD8l9pD9s/wBmknP1EoqR7XxAFwl5pZPoLSWMfmJTWBdeHY3kjhk1KwRrO7kucPKufmYSBWBTK8L1BzgE5xmq48KSLJeyNqVlc2sysIIhOAF+dCvUEECNEyDwfoc0yeRef3nQLD4hUjzIdOk9St/cR/ptapxNrkQ+TTdPb66lIf5w1hz6d4gkglNjCi3ErQnfDeYiKxoTwTlss/XI5XAJ71oazpWtXeo3F3Z309tEtltjhVziSUiQYHzhVIJQ7ipPAwRzQHI+7/r5Ej6n4h34fRJQuetteQt/6Gq1Mmo355l0fV5B/dZ7Q/ykrmb1PF0CZ083wjaJ41Ev7x48SSOr85Jbaqpzz849KsSX/iFJrlZJdRiiWb55EsA5jXdNjZ8mHG0Q5xnr1GaBWf8AM/w/yNK71aE8T+EtTfPBJtIpf/QXNQK2izYaTw8I89Q+gSk/oprpYyWjRzkEqCQRtOcenalxRcXsX3/BHMXB8Iwp/pelLGo7/wBkzIB/45VRZfAUjjy5IYm6DM80GP1Fdn0pdx9TRcX1fyX3f8EwNMtfDV1dJLZ3FteT243qDftceWP7wVmOPriuB+JE+7xxIvIxp0ByR1+eT/GvQPGCLHo7ahtAuLKSOaKXHzJ865APoRkH615/8U4tnjmKQAYk0xP0lf8A+tXJjdaTZ6GVLlxHLZfI5zJz1psrEjkk0nH+TUbjrXgXPrEIcbjxTCmGzyKaQc9KlUblOe1UBJGWZGx2rL8XKT4S1LnkRdv94VoiTgLnoaz/ABSd3hrU16nyCf1FKPxIiezPHGGKhbHH0FTsOtQyD7v+6K9joeWen/D2HzodavDk77lYwSMdBnp+NdVGuOB+tc58Odo0G84IJvHJ5z2FdGrYbJ5ryq7vI9Km9/UsqrAAcVLAVOQRkiohIQvyiiNm35IxkVzWNGd74SA/4RDxDj3/APRYrvZ7pIXRG/jHHzKP0JB/IV5/4QH/ABR/iEnvkfhsFd1fb8x7DJgDkIWH/oKmvpcGv3MT5TGf7zIkF/bnpIzf7qlv5A04XCFsbZhn1icD8yKoyB5SDibKjoUmIb8yoqJo4lgxKsKMGzsMca7vf5mP55roMC9dalFbIDxKxONiyRqR7/Oy0Siw1KIRTC2uU4fy3KuAfXHPvzUOyQIjAyRockJFtwvp91M8/WhBM+Hk87oQMGY8+6/Ln64oAdc6Dpt9NJPNZRSSSj53GQW4x1B9OKbHoOnxI0aWpAYljukZjkrtzkknoAPwqAwosReaKMlWwd6Lkgj/AG3NIGto1Kwm2B6Ha0Y3dD/CpOQfagVkOuPDOnXNnNaMsypOyu7LIQ24EnIPbqahPhvR7nd9ndkfa6hreUApuVVOMcdF756mtSyJ8lSxOcnOWJ/Ugfyqt9nukY8NIrcEEs5x7bpBj8BTCyKreGp1kMkWsaim7zAwLfKd/UgDHI5we3pT7bR76G8iuJdYnlRGYvHtYLLnHBBcgY7bQPfNEFlGzvGluiqQVLbIeP1YnkdxVmGxuIVKhUAC4Q7wu0+22McfnQFi7nnvRVA210oL7v3gI2gTSMMe43KDSKl8iZ/eEtnhAMqfXLSMMfhSAv8AajFUgLmMkvNcEEDoqHGevAQnIpvn3cZaM72J5DmN3/lGB+tAXK3jAf8AFLal/wBcc/qK4D4sD/irLCTHDacf0lP+Nd74i8y48J6r5w2sIHI+QrwBnoSa4T4sZ/trQz62Euf++krnxf8ABZ0Zd/va9P8AM45XOScCh2zjpTGPtUZP0r58+tHMTnjmkBOcbuetRtJg4PFKHXofzpgO2urgnoap+IAx0HUlI62z1oKwKgKapa1IzaPqEZJ+a3kAyOvymkviRMtmeOvwM1E44U+1Stn8ahfiOP6H/wBCNewjyT1z4cR/8Ujdv8pP25+nbpWw8m3tzWJ8OHx4Z1aIk/ur5jzxkECtYgO2ck+1eVW+Nno0evqWoJdx561aDZx0qpCo3DirG1iegrK1zRs7rwgw/wCER8QAHkg/+gCu4vJ2RolSQx7l/voM/wDfQNcF4OP/ABSniDHXaT/45XeSJLJ5TxNjaoz+8K5/AA5/SvosJ/BifK43/eZCLeS4OHV2/wBnL/8AoK043N2mDgEY5/cEf+hOKhe0d1wyBj6bmYe3BYCmi1lP7w25DkclY4h/Msa6TnG+fO5J+1zRHOSDJD/Xeant5rhZcmeScN/AwGFP1WIfqaJEnQgIJguMEDfx/wB8L/WoyrNuGGC9cyRvk4/3nGKBGiZJI/8AlhI3+4y/1IpPPkb71tOo9yh/kxrLiWLcR+6Tfw5/cj+W41KkrciJ3YAjld7Yx04RAP1pDNGPb1VSozyCpXmqZguo3LqW5zwJHbj6FwBU9lu8kbt+Qx+9uz/48Sag/clzHFfJ5pJG1pTn6BQwxTGRSWKStuOnBgDn96sTE/iSahOmqgdjYwl3bJcINx/74iqZ5JLdyplnYZxlLaWQH6HLUy6ucho5ZJCjgfLMhRex7w/1pCJR5jhXTz0cN825ZtuPXGVBpYhO74iaTaDhpN2QT7ZkJH5VRc2dqSgvLOCTO1h9rKnn2DJg1ct457aWTyI7iUNwN8pkC4/3pT+goEOle8+dt0yf3VGCPxxGx/nUiXUsShZond+DlFZhg++wDPtViT7SuAsMTHuWlK/+ymkDzBSXiXPHCPn+YFMZm+IZ/P8AC+qsqOpNrKMNjP3fY1558X2x4g0BM/8ALlN/6EleheKHLeF9UZkZD9mcYbGensTXm3xkfHi7w6uetlN/MVz4r+DI2wH+9r+u5ypzjrUXfmptuFPOfwqPbk5989K+eufXiygHqKgkhDAjkfjVlkz1qMj1o5hWEgAVQAenrTNTUPpl6M/8u8n/AKCalQbeRUd7l7G7GesEgx6/KaSeqE9jxg/dH0qN/wDVxf8AAv8A0I0/PyKfao3P7tMcct/6Ea9hHldT0b4bakRaa3YmJGaQxS5zyDyP6V1ER2kEgfjXN6Lp76drE0iiZ45YypkcAA9+g/riuh8wuDgcD0rzq+s7o9KnFxWp0Wi232yKZjgbehx/WmXMGxsKT75qHQLoW4k9W9atXEvmvkVt7vskupye/wC1fY6LwYSPD/iJGPHlZH/fBrs7pgY7ZtyAhAcsVGeB3IP6Vxfg75tJ8QdgIOn/AAFq7T7U9tbWxXGGjXPTjgdyRXq4X+Ejwcb/ALxIFd8KqPI4cfwu7Y/75AFWGkliBXdIuD1x/VmqEXaGNTJDC7MejNncPUYDZqzBFEUEiWCA5IIjQKf1C10HOVp1iupFmlEb4AXcTGSPphWP4Zq3Awgj8u3dwMk5e3lb+opB9tjIVVjaNjna6kFB6E7z+gpIizTmKewgCE/fVXbJ7ZzGB+tAyc3flr+8urbdnHPyD9SaRJGk+aJbR26HbN0H4LSxm3zsXbGW4wuUP4YxTlECnasx3e8pY8/Uk0ASxlsDcAD6A5qg0U8gZkaUgEk/PIMfTG3NX40KcF2bnOW7VlTQpNOFaDc7E/fRMn0xvYnp7UALIY43AlUFSv8Ay1xkevLydfwpip5QABEasQWRPLz7HCxk9/WniYq2YAAwwoWPDKB7bIz+VKVJiYskpJUjDh8Dnrh2UD8KBEnmyRxTRs05JICsRKc8+vygfgarFkEjLM0UZAOTJ5ef/HpGP6VLHDA0fkKySkkM5jWMnHoR81SYk8hA/wBoUqdgCb+e+TtVcUARSRR7B5KLIzncW2gOB/wCM8H1/WrJuJoYCGXDLgDKHA9zkrn9PWqzZlAhY4VyX/e/MSB0HzyZ9e1MiSM7Ut1g8wEhmGwHnjBKo3H+c0AR+IJ2n8I6lI+AfJYfLjB5Hozfzrzf40Hb4y8M4xk2ko5+tej68rnwfqQfcCIHPOe31A/kK8z+Np2+MvCnX/j2lH6isMT/AAWb4B/7Uvl+piEDb0qHpUr/ACr0NQt67TxXzR9ehHbg1AzHoOlSFuCKgOeeatICaJiPTHpUkyK9tPnvC/T/AHTVVSCeetThN9vOAefKf/0E0tmiXseLdVFRv/q0Huf51KeF/GmdYwP9o17CZ5fU9GsfEl1c+IZ9LhtobKwZGcRRrvkcjGC8jZY9T0wPaugt22Iyg43da5i3kz4+ndWLI0cm0kjkZH610bDca4sQ/eO2hFct7l+CRkHymraXJOPl+pFZsDEcGrqdOa5uZmrijtvAo83TPEHOf9HH/oL11xwLGzO5A3krjcQP4R6g1yHw7XNn4hXg5tlOP+AvXbWszw6XYt8vNuhbJA/hHckV7+Dd6KPlsf8A7zIhDbnXG8kAE7TI4P5AAVIFRpsyRJg8jeiD/wBCYn9KkW8UEMiwOT97bJuYfgqmrS3RRVd4nAbp0H/oWK6TmIUuI2XaIVVT8w8mR8n/AL4H9alEy+UfluY9oLZdiP1f+tQG6mwPtK20qscgYxkewBfNPhkyQTYQxRk43ruBH5xrQA6K4jkJ230rAEjgxNn/AL5GamEnnbvmbZjjzLdxj8TjNPNujDaxlI9pWH8jUTaZbEfKirjnOxWI/wC+gaBk1tsEeFaFgDg+Uu0Z+mTVREljn4SQZfO5VIHX/Zj/AJmrdvCIU2biwJzkgD+QFZ0sUN1dszRwyzKdo3Fcgf7yoSPzoAnkt7gTl1Utk8ZJfZ7/ADSD9BTPszxlnSEwyYOSkcYDj8AxzUDws+SXuYQgxzJOq4/GRR+OKUXMk6uIr+RJFGfkkiOcYHTbJigRNG0iwu7eerHgZEpHvxtTH1p1zeFGZI3ZdoXkyRjAx33MT+n59ajtPtxfm4llxyRJFnI9jsjFTGTVBIwDQKik4Jtz8w9sSn9RQAefOzs8UhZNofaDux7YWM5/MmkubyUQo7RjbjDmWMKM/wDA3Wh5ZJW2mwhlk3cF94BHY5MZAPXjP41D9qjtxKF0rYFJ+aExJkDudzIR/nmkBV1uSKXwfqrwrCqmFwfK24JwOflJGfxrzL47nZ408L46eRKP/Hq9S8RSJL4U1KSNmKvbsxzJvweOM5I/I4ryj4+kjxb4WbPBt5P/AEL/AOvWWIV6TRtgtMUvl+pjO4pMgioWOW6n8acAMV800fYjJDnPB4qPcpXiNg3dt3H5Y/rTj19aQqR0qkxMQLyCBVhThHI7qR+lQpksBVpBjIz1BqXuJ7Hib8Ajng1Epyh9Ax/kKklzucdMMf50xRiM/wC8f5CvYWx5fU7qz8l/FZlWRWn8tldRzgV1C5rhPDpeXxfJcZJjxIpAGB/niu7VNx+Vwf0NcmKWqfkdmHsuaK6MmUmrKSkDFUSXj6gipYpdxwRXIzoaPQ/hmwk/txcnBtVz/wCP129jFJcaPpxV9jfZ0J5H90exrhvhWP8ASdXTs1qv82rttOhW70DTQxQZt4z8wBz8o9a97Au9FHyuYr/aX6Ez21yY1U4bH+0Tn68rTDZyggLHjaOoVBn89xqT7FcIAAqqB3WUrn8AopBHeRklfM29gpDH83c/yrrOQdsnlyio4A/vNIM/ltH60otXT92sBCNjOQmAcdeSx/Sq72jFmkaGQM/LOEO4n6xoP50+CVoJN80jDg4DyMqj6h5Ov4UCJVaSLACzEkYPyOf/AEFQKQXEkILGUZA5Dtt+v3nJ4qxDfxS7RzvPZFLj8wCKl+1wqCWlEYHUv8v88UFDLGVpYizvvIbGdwP8gBTJLF5GLGXKk5w+9v8A2fH6VPHNFNlo5I5BnkowP6iqZhtkkkkadoixOS8aJj/gW0H9aAD7E0B8yNLf5VPOFTHv9wnj61GLm1n2Qx6rbF8fcaYlj+Adc/lUihZJP3GoRHHAG9nI+v7zB/KpZIr8gDzvMBPKswVSP++GP60CIxp4dGEYt5Nw+YhAMnsckN29c077LPDEVXO44HEpGPoBt9qzidMkDP5eiSsBg4EUjA+mSVq0kYKbhZsgYYHlO0Y4Hby2bA6UATKtzEykLMU/iBYN/N2/lTRNeQ8He/IIYqzH6YWMD9aS1f7LuUxXAyB9+aaUZ+sgGKl/tKAymMkDnAbzEIP5Nn9KAKXiB3n8M6uXOSsEgHyFcgDPQk15J+0A23X/AAi/cwS/zX/GvXvEUqy+GdVaMkj7LLztI6L714/+0Cd2seEJBgr5Ev8ANKzrfw2a4T/eV8jDHWpVyOxqNOgqTeR3NfMM+yIccE5phbFSjLde9Rso6kUwFTB6nNWYiN6j3qpEcNzj8atwHMyYA6ipe4meKzgiaTPXcen1qNR8h/3j/IVNdYFxNjpvb+dRAfJ/wL+gr2VseX1O00jwtqmiazp1zdMpt7+Bpkwc4yM4PvXWA+WeK6TxhYx2On6YioN0DmNW74Cf/Wrly+TzXBWnz2bOjC7N+ZaSTcNufwpVGOgqvE4DYJxnpU6t83Wuc7DvfhMxOqaijc7rYfzP+NdxpkTXHh3Tgih8QqCCM9seorhvhQ3/ABPbhAPvWx/9CFdvpW4eHLEIWBVdvy7s8Ej+HmvfwDvRR8rmemJ+RObd4wqrAQQOSuBj8FBP60b5oQGHnkD724OM/ixApFnlibElw6pjJ+6GH/fZNWUugwHl3DsTyGeAkD8VwK6zjKCw2JlaTZbu7fxKse4n/gKls/jViMSwyrKvn57KWk2n8GcL+lPCfN/x/wCTnJQuMH8G3YqWKO+iwfMEkYPKKqk49AfkAoABqBaUJ5UZk6YDlmH4KGx+dStfGLd5kMile+5QP/HiM095hj95DNgj+5u/DjNQqLGEhljihJ5B8vy/6CgCykyS8q6tjggEHB9DiszMSXcj7lJViGKBCw/BVLfmRWjAYsERSbwDz+8L4P4k4qs0lrLKyMZNwJyBKSP++Qx/UUAQOky7WkZgh+YFyxC/Xcy/lioI2hckwiDeP+eRjJP4Irn9attDaktLukRlGctCqE/8CZR/Oq6XfnOGC3J/HzcZ74jlIH5UATxtLJxIWjQDlpVkCr3z8xX+VLalVcra3VtMS24xo6qD65wpOfxqujQ28xCqElY48xoGhwfZjGc/nTRdwkgLdwTSDgKLvePbILqPwxQBrM8yfetyx/6ZuD/6FtoE7bRvimTPY4bH/fJNUTp7lFdBF1yFCoijPXkI3P0P404wThslZmzk4SViAew5dRjp2oAh8QMsnhrVtiMo+yy5DRlOdp7ED868f+Pa7ZvBciDA8hwBn/rnXsOpiZ9B1VZgQTbS4Bxx8h9M/wAzXkHx8G6x8FSY/wCWbj/x2Ks638NmmF/3mP8AXUw06A88innJ71FHyif7opxbH8Rr5l7n2YBjkjOKbMQzHB4pAwPPWgjNAEYHPIqxE2HT61HgDmpITmRRgdRzUsDx68H+lXH/AF0b+ZqJB8p/3v6CrOoDF9dADH75/wD0I1WQ8N/vf0r2I7I8vqe9fEC+U3umWqk/P5kmPwxXPBeeBmovF2oLdeN7a2RjmGIoee+CT+lSqD0zXHXhyqPoaYB3jL1HDFSxnDZ7UwYxzT1YHpXOd53fwqlx4nKjobZ/5rXf6IoGg26GBZwrOu1hnOHPsf5V5x8MJceK4AMDMUg/lXo2kO0WkMAzDZczLnj/AJ6H1r28v1pHy+a6YleheiuYrVDi3+zrnooCjP47aHuIpohJHbrOxPG5cr/30A1RQ3su7mVSCO6k4/ID+dSR6i0jhVjR2Pbfgn8BnFdpwEf2qMZEttJGQOkU4APt95f5Uge0ZhiO8iYjBItjIfxYK386Vrm9Sbb5sCLySJIuP++t6/ypEuhI+42ltImfvqWJ9zgIf50AWFgMsavb3LAHjLB/5Blx+VPMV2i4WfefqF/mrU3zbPlfPVPYSlP0yKkMLsBsuJkX22tn8SDQMki8wL+9IJz65z+grOuBJ5z7jJ5YY5DeZgj8Sq/zrQRWXhnL+5AH8qpyXVykrKCNgb7zxEgD65UfzoBlbzYzv2MgbqNmwsPyVj0p0m4x+bKJDgjIbeV/J2UfpVl71ywhdYZS2MBnxuz3AAY4+tIJIldm+wFWGSXQKufU7m25+tAinHtR0MSovOSIdoP1+RGP61K7su5pzJtxgCQsBn33uAfyqOWTzWfyrcTx9g1xK2DjphVdTUsSwRKHkmW0fGDH8qKD7HYpP6UwIbZY7ZjJaxxhmGGMUSgEZyP9XGSe/U1aN7Kir5jRpzyXQIPp8zg9vSk+yfasbbiOdMdG3Sfzcj9KRbGaF8xLGijsrhP/AEFAf/HqQDby6+2aFqLYjH+jSrhH3fwH/PevH/js27RPArkcMpz/AN8RV7MYGNrcpI27zY2XGWOPlIxksf0xXivxnimufBnge+2kxxFYWx6mNcf+gGoq/wANl4Z/7REyozAYk/1ittHoR/So35pYQfJjyMfKOtOK8V8w9z7VFbkcipVbKg8U1o+CP5UqKV4zQMdxjpzSIcSrjjJp3rkikRcuOR1qWI8n1QY1G6H/AE2f/wBCqoowrH/a/pV7WhjV74elxIP/AB41SXo/1FevH4Ty3udVZ376p4pbUWbJd2bJ98gfzrrElPWuO0W2NtqUMXmJLgnLJkqeO2QD+ldYjjOM1OZRtNJdicplem35lgEE81Iq7ec8VCADUoIUcV5tj1Tq/hwxXxfYgHGQ4/8AHTXqmlAfY7tWfYqXk3zenzZryX4fnPjDS8E8u3/oDV61pUPmLqcZOB9tkwQBx0Ne3l38JnzObfx4+hPDBHI4ZbqOUA5+X5mB+pJ/lUxsjvLieUHsCSAPwBFRjT8Bh5gcMMYcE/1/pUGFWYxR3NvuU4MMcwRh+A5/M13nnF0x3nmKY5gV7r0/HoT+tRulycmS2jmOMZ2r/Vv6VWudPaYhrizWbZ91pUVyPYE7j/KlRjYcoPLDADY7OVHuNzBR+ApASsCqgm2dAOoidxz9AAP1pgNmxZwrIeh4QkH9TU8N48zYWNDgZJD8/kBj9acL+NshlcEdVJBOPXAPSgY6z2iNtkkrjd/y0UqR+f8ASqEphW7kwkOQxJBKZP6M38q0LYwsGMMYQE8/uyuT69BmqstxZm7aCRnWTOP9fgH/AICG/pQBHKHVwX3mMjJJLkdOOrKo/Ko0yj+aEAaT7pRU+b3yisf1q0LeBnIR5kO7H+pGCe3zMnP51Vdo2uZY1eSYqSGJBmXnr8qvx/3yKYDppJAE3uY8fKGcNwPX53AP5GiHELbFLR5yN0SZJ/BEGB75zTUks7WFi8gsg2F3tAYBj6sq9frU0cEF7AGguYLtGHDbvNGR6ElvyoERTxWwYCa4tjxgLc5J5H+2x/lToLNmVjGyMv8ACYpsAH6Rqg/WntaXKoqqI02jG5JChb8FVf0NRz20kjLmJnZerkIcn1G5mx+RNAFuwSZSyTq/PQkk/wA3Y/yryT4kw+b8H9GJGfIvkHPbDSLXq+nKYrgxqjrGMYyhXPPoEC/kTXm3j6Hf8IrpD1ttSI47YuSP/Zqmp8DHSdsRD+uxxcRARR6KKc2MAcc00dACQaXK55Ir5VvU+2RXeTaxGO9NVwTgnApkuS554zQoOeuaYybjcQGBx3FKiYcc55puAKerDI4qGB5VrIxqt7/18Sf+hGqSdH+o/rWhrn/IXvRgj98/86oIOW59P617EPhR5j3Z1Wgsq3cRbljkZ/A10SuMmuZ0zIv4iD36fhXSAVWafGjDJ/4b9SeNsnrVkc88VTjIDVcQgj3ryWeydH4DJXxbpRH/AD1Of++Gr1xLldHuLwXUc4hnmM0c0cTSLyBkHaCVII715D4LO3xPpfr5+P8Ax017HNqJlup7a2sWulhIWVmkVEyRnaM9Tz+tezl0v3bufO5tTcqq5Rya9pMmdupWm4DOwyhW/wC+TzViM2uqWyyBIrmFuhZQwP51T+1KkPl3Oi3sUf8AdMCSr+SFj+lZ6W/hSJyFS3sJHOT9+0bP/jtehdHlclTqr/18zabTLTOUhMLesLtH/wCgkUotnXGy5uFAHRmD/qwJ/WqsenrIA1jq+oKuONk6zr/5EDfzp32fVomOzU7WUelxZkE/ijgfpTIcpLeJZeB3cF/s8i/7cWT+ef6VYPIx2rOW51dPv6fZTAf88Lwhj+DIB/49R/a8iD9/pGpxe6oko/8AIbMf0osx+0j1L6oiE7VVc9cDGaz5S4vZN3m7MnDYkI/IALj8TQ3iLS4+JrlrY/8AT1DJCPzdQKni1G3vFBsLuyuj6LOCMf8AAc0AqkXszPjcmYO5RXAO0s0YIA9Mbj+tKzyqhlIYoeGDqwHPqHZB+laZM5AE1qSD12sGA+u7H8qhEcSEg2IQBuGQAZ9+MYoKM+L5VaSBVKH+KMjIP/bJDk/8Cp0sryuGuFV0UBR5qBB1773JP5Zq4Le2uEMf70Z6rI5bP4NkUv2FIo/LidkJ5O0Bd3pnZtoCxXt5nXzI7eOJFDZJjRnwPQAIoP50v9qMoAdFRgdpMhVVY+wDsR+VK2ndDIIZsfMQ6Ek8f3mZqlGn4Ujz5yTzy2AD/wAA28e1AxFv5QrP9nQ7Gx8shx27sqjv681w/i+ISfDnxVFjiLUpG+n79D/Wuwn03yLS4bdGT5TZKRhW/M5J/Oua1+HzfBXjSLk7bh5OfpG9KfwsmL/fQZ5fngZprEZPWlXoDnmnIu4nmvlHufcrYplgWNKD83vQwAYjHekRMuTRcdh+84pVcBhwT7U0jBIxTlypBHb1GaNBHmev863fdv3zcfjVAfxfhWl4hJbXL5iBzM3QYrNz978K9aHwo8x7nSaQQ19COuTj9K6xYhs6jNcZpDLNf28isVAYkj8K6pJS3TINGaazT8jLKVaDT7kpG01YjOORiq4Jbr+dWIcnivKPXOi8GS/8VTpXH/Lcf+gmvQPGIL+G/EqoCSLhW469Erz7wkmzxHpbd/tC/wAjXrUmlw6w2uWFy0iRyzJuMZww+RfUH0r1sCr02keNjpqFeMn0OMsvCesWvhWPUrbXr2DURH9oFuly2wx+mM9cYrrfCOuyz+CoNV1OeSdvn81yMk4bA4qCTwNLFarDp+tz27rH5IlmhWRxH/dzx+dXvD3hldI8NjQ7qYXMYLZZAVyC2fwrrpU3GS7HLisTGpTet3ftbQZHd+FdRxOEsQ0ilvMaDy2x3O7AI+uatWljp86k6bqtz0zmC/MwH4MWH6VnnwzpPh7/AImCXk9nbxSGSQHDKNwwecZAOfWqN/4fglubdodUsfPjt0jWKVhHvHJDevP5V08qPMVSR0rWOpJgR6t5n/X1ao3/AKBspM61EceVp1wPVZZIT+W1/wCdczbaR4ls5bmZZ5pLaSAeWltc7vLfdliM9Tt4HvVvUvEGqWUGLSx1KRo7cY+0Wu4u5cDnb1O3PH50+UftO6Nwanfx5WTSLzjqYJopF/VlP6VTu7vRr0/8THTGJHe70xyB/wAC2EfrTdS8Q3Ftd2a2dg15DNbG4fZkMoHfPQDnvUVh4vNzPFA2mXCzSZ5jlVkztDBQzbcnB6cUrMblTejiEEXhad9tneWsDf3LPUGgP/fKOP5VoLo8yDdbaxq8QI4DOkw/ORGP61VXxHpWoRf6XBMi+Qbgrc2+8CMZ+Yldw7HvUUcPhKZ08n+zIZJFLKInFvIQOpwpVhij3ifZ0Xsrf18i8bbWIzhNVtJwO1zZHJ/FXUfpULDWdxZrTTpjjGYb2SL/AMdKEfrU40ZAM22papCPVLsyj/yJvFIbDU0/1Wsl8f8AP1aI/wD6Bso5n2D2Efsyf4/8EgS7vYYyJ9E1NsZyY5oJc/8Aj4J/KnjxBaRKDNDqdt6+fYTYH4qpH60/GuRY+XSbn3Bktz/7UpRqGpQ/63RZm97W6jkH/j5Q/pRzLsHsJ/Zlf7v+AM/4SLQrqKSNtZ00q6lWU3KIefYniue1GSC48F+Mrm0YPayNL5Mi/ddViQEr6jIIz7V0E+tWcilb+w1CNRyftFi8ij/gShl/Wq3i6SK58C6xJbSRSQNYyFGjOVIx2xSlJcrsEaNRVIyn0PElXpn0py5XJpqOSBzxjvUmRt9TXystz7eOxTb7xz609MUrp3xTFO00hkw2uMGmMpU5zkUA9xTvvr1FIR5l4gyNcvs/89TWdj734VpeIhjXb7nIEp/kKzRwW/CvYj8KPLl8TLvh+Y/2jbxnozYzXdpFiuE8PRs+p2rAcbq9APB71ljn7yRWXL3W/MRevWpomOcZqHk06Pg5rgPSOk8KPjxFpff/AEhf617Rp7f8TTV88YmT/wBAFeHeFJwfEulqf+fhRXuGnMp1XVx/01Q4/wCACvXy74WeBmvxr0NFZUcna6sQcHB6U6s+5illlIB3qDkKCjc/QgfzqNY5EIb94gHJ3b0/kSDXp2PHNKSOOaMxyosiNwVYZB+oNVLzSLG+XE1shPGGX5WGBgYI9KYbuR5WEUwPovyt+mQakW6lRHeVV+Uf3WQk/jmgCpL4ZsmyYXntpNpCvE+0g4xnjGfX61Amj63bSF4fEDyJggRyxZ57HJJ/IYrVivFk5KFQejblIP65/Sj7VFIdgkdGzjlCv5ZFArIo3ba7Cwkt47K5wiIUZcMx/i53AAZ7c1k2kbRTJPP4RhtJIXaRDbynDEfxEIuDx03E1uyRX7Ni11K2JBJ2y2+/8PlYdKTzdZi+9Z2NwB3inaIn8GU/zoA5m6l0G6voLXfdWc32eS0PmQq2I8sDhiCVOTnORkVZudL0ATWMkWoWVlZzQq/kumPOVSxDAkjkl+cgmurP72MCVAcgEo2GAPpUEun2k8LRPbxlGTZhRtwuc4BGCOfSi4uU4e08HamunXkNjq1peSTvH+8WVl2lWLPyB3IQf4VbaDxlFrM905uRYysjpAkgcod8QYYBORgOR6c1t3PhDSrmPyyLqNSCvyTt0JBIOc55A9+KvaVpg0qGSFbiadXYEGU5KgDGKLhYpeF77Vb6C9/ta3mglW5Z4RJGEJhbleB6cjnn1FbQFFLikUhAMHIODXLawgXRvG9uihY1iZ1UDgFoQW/M811Ncxq+DZ+OB/07D/0nqJm9HqeMxNujU56inuxUDpVeGQ+UhA7CpSdwAI/Ovlpbn2MVoODb1IOKgYbTSrIFYjtUhw65AyRSGQBiM5NPUgDNROwzSBqBHn/iLnXb5j3kz+grLHVvpWt4iUf23enPWT+grJwcsfavYh8KPLkveZteG5NlxboOMn8eldijZOOa4Dw7ewy6pbYIGH6V6B945GK58crTRWWu9NjwnNPAAXpWv4e8Ja14j3tptjJOiHDOSFQH03MQM+1a2qeAZ/DsAm1+/tbGNx8ojDSux7jAFc0aU5K6Wh1zxFKDtKWph+F/l8S6Weo+0rXutj8urasT/fjz/wB814j4bksG8Raf9mneUrdIoLAL39K9tsAw1nVgSD80f/oNetgE1Fo8bM5XkmuxOyJNK/y2kjDoM4b8ackbRsf3U8YwR8ku5fwBpl8yh0LMozkc7f61CjeWpCCRS3cbhz7EZAr0UeOSSTYyJJwB/duIf6inLvfMiQwSgjbvgnKn/Co0upVyiy7sdcsrn6Y4NT29xgN5oWPHORGVH+FAEMkQ8vEi3QBP3XVZQP5mhpkZtjXEBkUfIpJjYH8z/Krsc8Uv+rlR/wDdYGnsNwwwBHuKAsZiWrFtz27TL6I6OPzIBp8MU4VkjBiGRkkspH0yWFWTZW2SRCik9So2/wAqlAwAB0FFwKyG4ikO4TyR89dh+nTBphv3ijzIg3Z6ujxLj6kEZq7QCfWgCut62dr275xu+Rlbj6Zz+lP+1xKivIxiDZx5ilafJDFL/rIo3/3lBqNLSFGDIrIQc4V2A/LOKAJYp4bgZhljkGcZVgeakIK9Riqk1uw3v9sdF6kOqFR+Yz+tRrpzwq5Cpnqvls8WT74JFIC8fWuY1X/j28bj/p1B/wDJc1uQpcJMu5p9hPILo6j8cBqxdUTMHjXnraL/AOiGqZG1LqeJwcwR+u0U8jbUdsf3Uf8Auinu2DxXys/iZ9lHZEEgPmHBqWI4XrxTT609QNnGKVxg4jbnHNQMoB9KlApdm/g0CPPvEf8AyGrvGMFs/oKyT1b3Fa3iQbdZuhno39KycZJ57V7FP4UeXP4mZ3hhCNcsyCOJM/pXr+mWM2p3sVrbD95K2B7Dua4Oy8DajpWsW0yMk8CPlip5A967zR9cbw/fLcovzAYzjpRXUa1WNtjDDzlRoyfU980a5sfBfhc+ZLNFbWqFjhAS7Hrz6k14Z8RvGOqeJy00k7xwD5VTvj+QH861/FHjS88UabawM+LVTvKrxvI7muJ1nLW+Bz6iprVuWSpw2LweE5o+1qatknw5Z4fEFhnLf6ZGRk+4FfTFlJnWtVJ4x5R/SvmTwW4j13T/AFNzH/6EK+lNMbGtaoOg/dH9DXThXucuYK1l5FuSIyzMyyRkHsXKkf0oFs8ak+QVf+9gN/LBq00cco/eIrf7wBpos4UOUVo/9xiP06V3HklLcOfNbHHO8lQfwcf1pqIAu4A7D1Maf1Qn+VXmSWNSwun2gch0DfyqEgSnPlWkwHoxRs0xDfNhwFeCOQY6sw3/AJMBTkNsgDqLiEE992P6ihokA5iu0X/ZIkH5c0sRs0QK0qq3X5v3bH8OKAJ0uYZceXNG2fRhUuDVZ7NJ/mWZj352uP1FRiwkiyYmjA9Fyn8iR+lAy5S1TcXUALBpnAI4wr/4GpvtkQQtJviA6+YhWiwXJqWmRTRzDdFKkg9VINPPHWlYChrsV1PpUsVpbxXMjkAxSNtDLnnByMH3/SsaZ9Ra4EEuk3NuJr9ZXmtn3oOACegOOBk8V1FFO9hNCtyxIrm9S/1XjPj/AJdE/wDRDV0dc3qXMXjMZ/5dB+H7g1Ejel1PErTmCLj+AfyqSQYNQ2LbrWE8ZMang+1TMSTzXy0/iZ9jD4UR9c8E4604EDrTHB5y2AO1APvWZYpX0pVyORQDk9aJWQMoVSD35oJPPvE/GuXfuwP6Csk/eP0rW8UHOt3P1H8hWQCSx+le1T+BHlz+JnoMV7KrnDnaRjFU7/7iHPOTmq9vdkugxnJqe+b5F7HNZUY2qIwnrRkaenkfYIcnsf51BqUS/ZmbvVjTUDadCeOQT+tV9QGYiM4NYV/4zO/C/wAFFPwsdviLT/8Ar6iP/j4r6a08Z1vUhnGUiwR9DXzJ4eBTXbAnoLmI/wDj4r6a00/8T3UOf+WUX9a9PCdTysx3RpGO4TJSVW9A6/1FAluB963DepR/6GputJXceSRG6UId4khPqyZx+XFMz53SS1nU9cjBqwzFUYhtuB97GcVVbE/DNaTj0YYNCEWEkkUhDbsFA4KkEUhvICSjsV7EOpFQrEVfYLeaBf70cmR+VAm2/evCFHVZowP14pgSi3tJstGkRz3jOP5VOq7VAGcCqfkiU7ha2svo8UmD/L+tBIV8k3cOOem5f60CLtHUYqvbzq77ftUU3oMAN+VSXMjwwNJHC0zL/ApwTQMJLeCU5khiY+pUZprWqbAiPLEB02OR/OpVJKhipUkA4PUe1LQBD5NwrfLdbh6PGD+RGKR3uk5EEUoz/DJg4+hGP1pNQuZbOzkuIbV7p0x+6T7zDvjg1St/EEczOj2F7A6OiFXRcgv07/yzigRoCfMgQxSrk4BK8H8RWBqnEXjLA5Nkp/8AILV0h64rn77lvFgPI+xJ/wCinqZG1LqeFaYM2Fu2Osa9/apyMk1X05safb8/8sx/Kpt1fKz+Jn2UPhQwkk9KQ9KaT8x9KcGDcelQWIHYH3pkzsWVj0pskhRl44z1qVhvXpQJo4HxS4Gszk4y20/pWShy5x/d/rWt4qX/AInM3H93+VZCf63HtXsU/gR5U/jZt2dxmePnPIrbuIzIFxXJabMWvoV6gsK6+ceUy9gfehLlqowWtCRqaa5isolyM8/zpmolHgJYYb1qO3Y/Z4x9c/nSXbAxEZ59648Qv3rPQwq/coqaMpGrWZXnE8f/AKEK+lNN4128HrBEf51816XldRtjjgTJ/wChCvpDTXxrtyOrNbRnP4mvTwb3PKzFbG8KKqS3bW8m1xGR/vbT+tP+2JgErIuf9nP8s13nkMmc4QndswOuM4qspMhP/HrMPU8Gp0lRwGVgQaDFG5y0aH3IpiIYo9sufInj9w+V/LNIJjnAvEI/uzR4/WkdrWzdneSaILjJJYrzSxTfaVzBeW10D2YA/wAqBDvIV1DNbwOQesTYxU8M5lJBjljK/wB4YH51GrPbrgWvy9xER/Lil+2xDG/dGT2dcUDJ+CQSASOhpT7U1ZEcZVgfoaUUABUdaNp7MaKKAD5h6Gk3Hjcp4PHfFZ3iKZYNHmka5ntQrKfOhGSnI5xkZHqKyLHUb+acC1122vEM0a+Xcx+XIQR9B17AD8aYrnU1z97zJ4r7/wChp/6KaugbG446Zrnr3Ik8VjPJslIH/bJqzkbUup4TpgLabbnjmMfyqWodI/5BVtz/AMsxU+Pxr5ap8TPsofCiFs5puOc5qwsWSTSSR4AqDS5EwDD3p6EqOxFAAxyKcuFGMUhM4Lxc27WZT1wqjP4Vhof3o9xW74sGdamHoF/lWGqHzevavZpfAjyZ/Gx2jsTqVr/10Fd1q6MlqJUGWQ8j2rg9GIXUrYnj5xXpOQ4IOCDUYifJUUhYSl7SlKLK+mzm40xLgKDsJWTHO361ZBsZ0PmX0EP+9kmq9rF/Z87S2+U3/fUfdb6io9WQXUe5EjQ98DmolKjUfNszWMK9KPItUS2Mlot5EI3EjCReR0PzCvofTht16XHINmh+vJr5i0mxmt7pHz/y0X+Yr6esCTruOxsUx/31XbhLXdjz8wvaLZoSCNpD5iyK2Mkq2R+VRC3t3LGOZRk87l2nP1GKknkiD7Zo43cdOMH86ZmCQFiZo9p6E7gf516CPGHPFMxJeNXQrtCqQR9ecfzqI7oV+QNCB1JYrk/qKnSG0c5ibaf9h8H8qlEUytlZyQf4XUH9RQBFFdOFUmXercbQoY/+O1EY7W8dvNsYJCOC4IyP0BFTtExPz2cL+6EAj88VG5gChHaeEEch1yD9c5FADFtrW3kPk3V5b4G0KzsyfgGyKmH27cDDd2s6YAxImDn6qf6UQW0ZJ2zIwxx5Z2kfrinpZBJhIWV8dN0Y3Z+ooAgMkzTL9p0hiV6SxOrj+hqT+2rEPslmNu+cbZ1KEn8acIbhEYiVwwGQEO7d/wB9UwXU4iK3C7mJ4DxlR/WmBeByMjkGlzUDXWyQo0MuAPvLhh+QOf0pyXMUmcNgjqGBUj86Q7lTXpTDpM0guzaEFcShSwXkdR6VjWNxdy+ZNFPpmor9oibzlQI2QOrcj8PvV0zKkqFWVJFPUEAg1Um0bTppPNezh8zesnmKu1ty9DkelO4mmXm4Y4rAukMl14nQHl7JBz7o4rdJySe5rGk/4/8AxDz1s4//AEF6iZtS6ngWkFW0m3PQ7Kn6d6r6Sw/sq3wf4as8EdK+WqfEz7Gn8KFVwoOQaQusgIbimc5NKYz161kXYYq4PXApW4AxzzTc7etO3ZWgZw/is/8AE6m/3U4/CsUf63/gJra8V4OsyEdNi9PXFYwX94Mehr2KXwI8ufxMraQ4/tCDpkOOtekRk9ea8z0jnULcnn94p/WvTVGwccj1rPGrVFZc/dY7O7rUNyh8s/0pxcZxkH8ad9ohi2+dkhjjaBkmuSEW3ZHbVqKEXJlewk2SqDx8w/nX0daHGtxZPWwXkfUVwT+FfBN3ojXNnNJBJFHkXLuY0nkxnGHJIx6AZPau709g2q2bY5awGfzFezhKbg3c+exuIjWtymnK80S5Vw47hkz/ACqDz4WG3yFBbqYztP5cGpb9AUGRnn0FVQGb93yM9Ac/1/xrvPKJDHa53GZlHQCVeM/596kEVxu3xOHB5+SQgH8DkVWUEjOCMdxwD+WRSIgLHauGXoR/9j/hSAuPc3EZJKfL7qf5jNPS+VkJZenGEO7P4VWSaXBCSsXX+EEHP54NPedmwJ4InP8AtAqf1H9aAJ82lwpJVR2JZdpH40824xmKaSPjjaQw/WmC8gZcSIQvuu4fpmkjjs5STCyhj3jbH6UASbbpAMPFL7MpUn8R/hSm4kX79tJ9UIYf40xYJohhLlm9pVDfqMVJumUoCisD95lOMfhQBFJJYyS7ZvJ8wcDeMNT0tUEbiN3IcY+Zt4/Wke6iOVmR1X/ponFEcdrJtMWz5enltj9BTAjSxeBWETR8jBwvln8x/hT2NxFGNpdmJ5+XftHp2P407yZkzsuCfQSKCP0xS77lRzDHJ7o+P0NAEUV6xkWN1Qbjjup/Ij+tUJB/xMteHrZJ/JhWoLpWcK0cqHtuT+o4rPKZ1vVk/v2EZ/VxUSNab3PnrRsf2Tbf7tXhjHFUNIBGmwqR0Bz+dXjwvBNfL1fiZ9lSfuIjyfM4qTfgdKgMmGNKz7uB3rOxYjSDdTXJxxQy7etJ2z6UWGcd4oz/AGs2euxf5VjDiQfQ1teJju1QnGPkFY2Myj0wa9Wl8CPMqfEyhoyk6pa/9dBXp0lqzI3luQSOO1eX6M27VLbt+8Xn8a9YUnbxzUY2VponAawZxunXiaXNPDNJIJC/zMSCSfxqxD4zv7HVMae6BSMAyRq2786t634Y/tGc3FuyxyN94Efe96yLTwfqJvQ0gSKJDneWHI+lddPEUXG7smcdXDV1Oyu0X38QXWo3pfWr24kXI2pEoVV9gowK+nNLuBJqlhgbQdPzg9hxXzJNpLNeR7OTvUAY5PNfTNjEY9XtlAx5enqCPxH+FbYefNsYYul7PQ2r04h5IAz6gfz4qoq4G4ADPpx/LirKzW8w8t3ZG9MkGkWyw29ZQ/1X+orrPMKyqFUkMW91HT/vnFCvuc5If/ZBB/ng1Ya3uASdhb6EN/gahZSrDIKjPIbjP4N/jQAEsQVUEZHRiQT+DD+tEYZYxuURgdhkZ/EZFOBbBYsEXoMEj/EU0AHc+wkgYDL/APY0wHRTTR8wFSCfm+XIH4rUwnQlTJAjMTjcpGf1war7fMcIXAPsQ3+BpzKScEsQo5U/4MP60AW4rm2j/dhjGc5xJkfqasqwZdwII9RVItbkD/WREDsOP6ik+yq/zQzRuc8nofzWkFy/mmGOMtvMa7v72OfzqvF58JIdJHXHZg3+Bp/2yEHa7+W3o4x/OmAG12j91PPF7btw/I5pxFwqqAY5D3J+WpAwYAqQQe4NFAEIuZFYLJbSrk43LhgPyqlGc+Jr5ezaen/oT1pmsxAB4rcn+OwA/Jz/AI1LNKfU+edMGLNF9GYH/vo1db5VqtYgqjrjG2Vx/wCPGrMn3RXy9de+z7Gh8C9CnIAZCM4NPhO1uTzSFNzmpFTjpWZqNlkAIBOAe9J8pHrVe8heYBUbaQeD6VdjIiX5o1ckY57e9AHFeJwBqnHTYKxgP3y/Q1t+JgDqXAxhBxWGeJl/GvTpP3UedU+JlDRCBqNsT2kBr1eMZAI4FeT6MM6jbDv5i/zr1qFugJFY49+8hZevcZKq7aV+VPAp4AI4NMPGRmvPueiVLCJG1eyWQqim4TcznAA3Dqa+gTG0d0upWYju4zF5bosgBxnIIPSvni5B3E+tMsby9s5M2l3cWpz1hkKZ+uDzXp4TEqmrNHn4zBus7pn0Gl9aSu0jpdWrdTvgJUf8CXIqzaTbiWtZYpz32MG/PFeOad8RPFmmjbHqKzp/dnhVgfqRg/rW7B8TvtJX+2PDtpO3ee3fY4+mef8Ax6vQjjqT3djyZ5ZVWyueoi9kUgSRg/TipUvIpBjJXsQ1cRYeNvD1zhY9Wv8ATWPSO8TzE/EnPH/AhXQ21xNdxiS0l03U48/ftpdjfl8w/UV1RqxlszjnQnD4kawgt5CTGFDf3ozj+VMaxyP9YW/66AH9Ris6W6WD5biC7tPUvDuX/vtcip7S888AW11FMg/55MGP4iruYuLJ/s0qfeG8egII/WoXZg2HyoP94FR+uRU4u5Y/9cq/TvUsV4kpA+ZT79KYikNyMSihR/e5H/oPFIFEr7lQMR1K4J/MYNX3tYHOTEu71HB/Smm2cSB452XAxhlDf/XoAZG8ZBSK4eMjs+Tj/vqpSbnb0imH12/40jfaNu2SOGZcdBwT+BqFI7cMF8mWBug25A/TigBwWIHLWjxMerIOB+IpI/vFYr7P+y+Gx/I1MIp0+5cbvZ1z+oxTJFZ+JrRJR6qQf50AWBkAZ5Pc1mtx4qg9GsXX/wAfFXYoI4m3IGXIxtycD8KpzDHifTT/AHrecf8AoJqZGlPc8DljEGoX8Y/hu5h+TmmyyE4qxqqeXreqpjGL6f8A9GGqzqSBXzFf42fX4f8Ahx9BsedxNWI0DdaijTHpU27YOeK57m7IZURTy2KYJBIpAfJFSttccjOarRwhMsvBpoRynigbNQGepQdKwesi+vNbnis51BcnJ2CsIf61fx/lXp0fhRwVPiZm6SxXUbcg/wAY616rFLwCea8q0tv9PgwP4xXqKMBg+1Rjt0LLfhZeSQ46mnZJ6mq0UgY4qxtyuRXmnpFafrUCD5xippVOc5qFepNXF6BYtIRirS84wKoxklgKvxnpTbJJGChQCtVhFsnE0TyQyDo8bFWH4jmrEu7pVc53c0KTWxPKnubOn+PPEulsBBrEs0Y/guQJQfxPP61twfFD7QFOs+H7K7YdZoD5b/gDn/0IVwTD5jQD78V1U8VVjszCeCoz3ietWHj/AMNXIGzU9U0pz/yzul82MfidwA/EV0dlfPfx77K70nVY/W3l2N/7MP5V4DnJwTTo1CuHHyuOjLwR9DXVDMpL4kcVTKYP4WfQbXskI/0i3v7UD+LZ5i/mmf1Aq1a6rbXMYEFxFcyD7yo43fka8QsPGviLTAq2+sXJVf4Zm80f+PZP5VvQ/FK4n2rrGi6dqA/vIDGw/Pd/SuqGY0pb6HDUyqrHbU9aFwnAbchPZhinhlLbdwz6Zrz6w+IHhubCi71fR3P8L5ljH4fMAPyrorHUW1FN+n6lpOrKOu1/Lk/HG4Z/AV1wrQl8LOKeGqQ+JHQ8CmSF2Q+SU39i3I/Ssp9SuLZcXGn3sQ7nHmoB7Fcn8wKls9bgvpWjgKuVHZl3fl1FaXMeVmpjmsNTjxJpyhQoBuBwOvyitlHy3zAg9gaxZFkj8TaezqVVmm2knr8opPYunuePeJI/L8T6uncXch/M5/rVFhjFafiwY8W6x/19N/Sst84r5jE/xJH12G/hR9BAcH3oIL59KidipFTwyYGfWuc3ZFjbkU3GCQKnlYNjAqPC55UYoEcV4uyuooeATH2+tYStiQVt+MCBqSY6bOD+NYKn94Pxr1KL91HDU+JlDS8fb4OP4x0r05fmAx0968z00D7dAP8AbFenKuMdKzxz95Cy74WWIFUDFWkGBiqcZ+ar0YyteZLc9JkUyDBNUP4jWlKAVNZ7IQ5PatIIRLAMtknmrsMZLdeKo2xOTV+BmXsMU2Sx8ileahOAankfcMYqH1qQRUdfmODTRycVZZQfamFQDmquUiLZg0/oPepdo44ocfLTuBEOnSkyae6MowQQSMios+1AEgYmnABWDDhh0I6j8ahzzTlJYjvTTsJq+50Om+L9f0wAW2q3QXrslbzB9Pmzj8MV0Nv8S57gbdZ0aw1Bf76jYwH47ufyrhEPsc1YXH0rSGLqw2Zy1MHSnvE9MsPG/hqXAS91XR3J4WTMsf5HeAPyro9HNrqmoQ6j/b0GqG3VlhSDYqpu6khSSTXiJIIOeaSNVDhwAGHRh1H412QzOX21c5J5XF/A7Gp4pw3i3WcYOLph+grNkxtwKFA3s+SzMcsSckn1NJIMY65rz6s+eTl3PRpQ5IKPYp3jCJNx6URyEquOlOvIzNGVHemiMqox1AqVsWTBx7c04jjpxUG1m571Ojsq8ipYHFeNV26jFjnKf1rnRw4rpPG2TqUJB4Mf9a5teZFr1KPwI4avxMo6eyi+gwf+Wgx+deoHKKCfSvPbOzjN3Cw4+cH9a74szgAnIxUY+OqJy13iyRHyeT1rRikG3FU4YFIGBz71LtKHrXmM9Ow+SXHA6VWfJqZgSKjxVREEGQ2K0o/uVnKj8+WMtjjNWoXkjUbyN2OcU2JkjNg8ikRgQTTHYk5NCEBSakEN3gkjPNMc1Hk7u2KVz61aQxPP2gA1IjBj61WIBPAqVOlAE7Lu7k1Ey49amTpSSDIwaAKxOKfF/rBTXjOfpT4s570DJwOTUqmo4+TyKmKccGpZIhzjOKFP1FHTjNKQdtIByUknXrSRimyqxcEdAKaEIRupCPYilDbTz1pRIKoCGSSOBN8jBVHc1IrhlB7GhwrjDDIzSjlulJiOP8cALewFemwiuWBIkUgd66zxwp+027YwCprlCcSp1xmvRofAjiq/Eypp1w4u4QG/jAr0qIfKvfIrzGxXN5Dj++K9OgbGFPUcUsc9UTl3wsuwngDHNTFcLUcAAI6VYcZGK8w9Mqs2KZuyakaPPWowoBPzVSAtWqjBNTMoIzUdmPXpUspAPBoZBAyfhSEYGMmnsRjgimljRYohHBNPZQ4qNj8xxUkbArzTQEXlnPFSInalYgc0ivz0pgShcYApT1oDDb1qNmosAjAk5pFQ5oDZFSJ2oAeowKlI4FNUVLtwBmk9SRuOnTNDfdpduTQyjiiwDohjqKZctsZAoPzHn2qSMgCoZz5k0Y6Y5qkIYw96YVYH1+lTOvbFKiED3osFyJZB0YVYChxxxULAA9BUqjj0PtRYGcl48QiW1yQTtY/rXHNgyqD612Xj/AFo2TuwR+FcUX2yKc9DmvRw691HBXerKVg2L2Ef7Y/CvTEwMDvivNrBc3cHH8Yr0sKAFI9Kzx26DLdmW7Z2U+oq8vIyazInKMMVoROHFedJHpMRxVZwA5q03tVaQZJFERliEEICD+VI7HPJNEXCikkcZC85NMkQNSn60wjB4pDTGRs3PSnxtmoWByeKfEaY7E3J4pvfIp2D2FKE5zTEKrZpGORgU8pjoKaRzQIFXtUqLTVPPSpF5PpTE2SooqRhjFIgqRxj1qREeMUkmCKk60xxxRYAjBxUEwPnR+lWVHy8VE6ksCR0qkguOAycYqXZgZqJDtbJqYsCvB60yGyB15xinKmepqGbO7IPTrUyjIFJlHG/EpxAlnk5J3f0rE8EeC9R8b3zMj/ZtPgP765I7/3VHdv5Vq/EuF55tLhT78jNGv1JUCvYdJ0u38O6Tb6bYoRFbIBjAyzfxMfcnNdDr8lNJbs4KkbzfkfMulzEXsHf5x/OvUgoKA47CvKtN+W9gP8Atj+deqxviNR7CtcetUGWv3WOAwatwtiqi8mrEeevFecz0yyTu+tVdrGUj3qcN602LHmknFJDJtuBxTWBPWlZu9MJyevApki7RjFRsuRxUqrxTWzQMh2URjmpQhOTQqEN0qguPA4p6pk+9IoqRQaYmDLjjFMMdWUXJ4pzgYximTcqBSKkQUhBHSpEOBjrQFx6N61ISGIqMDIoXO6gklC1HLxino2aJMMcYoART8uKQ9DxUgGBTW4BIoQFcyBjxmn7ugpvG6nHGciqENZCRkUIxHan54ph+WlYLnMeME8/X/DkXOXuR/6EtexO8csh2ZDE42/4V4j8Q7qSxn0q8i4khl8xfqOa9T0bxBaeINOt9QspVdXALqDho27gjsa0qU+aCZwVJuNR2PnGxXbdQn/aFengEIn0FebWQIu4SOu4fzr0pQSq/QV047dFZbsxwarEb1XGO4p68c15zPULW+mjliQKYp4zmnhwOO9SBIM9wacsefxpyjcAe1TIg9KZIJGO9RugzxVvaMe9V5BzQkK4xFGMU7YPrQtSYz3qrBcYAB0pyipUjGelSLEKewDIBjrzTnXNSbdvbpSNjb70XEVivNKwC08daZIvPpTuBIlIy9SBSpyKeOhoERoePelB5oK4FMztcUCJyTimn7p/rQW9qa7YU00IY3tTQDT0wx5qTbwTiqC5GCQKbIc05hikoEcL8Tcm2sj0wzCuP0bW9Q0G7Fzp9y8LEjcuco49x3ruPicoOnWTAj/Wn+VebjO8fWvRoWdPU83E/wAQ0bAn7ZDwfvivSs4QfSvOLBf9Ki6/eFejE7wDjqBWOO3RtluzG+Zhqerk9KgkBz3qe39DXn2PUJ4xkVII8nNIgFWE4pWEOiXaMZzVmFTuqKPGeauQqD68UrENgQMe9Vn781cZeKrOo60wRGq1MuBQi8UAVQEic1Mg4yKro2DmpUkwaAJPLzyeaikHNTFxgVEetAhirx6U1gCal28VEVyetADkHGaAeKcopGGBxRcA6A571Xf7/PSpuwpjjNUgAtimMcnGe1PK9qbtwc0yRUI+lSLJ8u3PHXFRAc0YOaYDiCaTJXilUUpXPFAjjviYudLtG9JT/KvNWOGHbmvTfiUmNHt/Xzuv4V5iw+Yc4r0cN8B5uJXvmnYH/Sosddwr0jJVV9cV5tYk/a4cf3x/OvTUjVwB7da58fujfLdmRKhb3qRFx25qYQFe1SLED2rgPSuMUHNWol45pnlkDpVqKPKA0ybi7R2qzB93OKrYOcYq3HhVAoJY44IqBhirBwRgGopFwKAQsaZFNKYY+lSwjAoYgnimMrlSD7U4daewHUCkxQAbuKQdetKFzSldgoAeuCKZ3pu7FNzzQKxKtI3PFKuacUyBQBGRxTCuSM1MVxSEYoAaVB4prrgU8DBobJU55qriI4lHNNZSKFBXkjFPYkirJGR0rZHI5pEx2qT60Acj8SDv0KE9CJh/I15a55Feq/EpANAiP/TcfyNeUyE5rvw3wHn4n4zUsFLXcIGeXHT616xBBhRxzivLdNjJu4CM/fH869ctU+UcVhjt0aZe7RYLBnrzTliGOBVpYx2FDLg5xxXnne5FZosCnx/KuKkc5XIFRIcHBqkFyQLzmnK3agZwBSdOtMCQHHemsctSB8U0sSc0hkycEUHI6U1DxTw/OCKAGbvam7qUgEkVGQd2BQBYi5Gcc1HKCx9KUHYMc04YI9KAISD3pOpqTjJpuORTsBKo4qU5GKYnSpGHIoExj+1RkVJJUePmoAaoxzSs2KcwwPeopCR1xTQmIDluaUnIxTFIJNO27u9aEkeCDxUinI5oC0NwKLAcv8RwW8PL6CZf615TJjuK9W+ILbvD4GT/AK5f615ZKuBk13Yb4Tz8SveOm02D/SYiezg/rXqECjav0rzuzjPnxkD+IdfrXokL5QY4rHG7oeAejLgOFwaQjIqINjmnbx3NcB6BE/GajB5zmnysCTUKyAnk1SQywsmB1pC9QiQZNKSCOtVYZJu9qN3rUYJ9adkClYCdCMCnn1qurEVIHyKVhgWG6nLjduzxSEAimAYosA+Q5PHNN3e1JnNHIHrTAXNKtRFuKdH19RQBbUcD1pzHBFNj9ac3JpCGOc01FyTilbg0gyD1oQARzjFDxjHPNOQAGiYnbVITK6gA0pGDUWfmPWn5zgHpVJEjweKGwR/hSbfSkDZ46GmBzvjqPd4fbjo6mvKbnIHFeteOADoDj0dTXk9z04rsw+xw4nc7i1QCRM8AGupguDx6YrEihHXoavJNtA6ZrPE6kYF6NGus2VpRLms+Kc9KnWUFq4z0SeSXiq5Yk9ac7buKaFppjHo2WJzUwbPeokXHNSAUxi55zmphggVEAM1MijFK47Bt96ei5+tMJ46U6NucUhkgGOKXaGGelAYbu1SLgnipuAzyu4pu3g1Y5HBFRuOpFNDRXKg9aEXFOyT7UKeaYMsIemaeTg8VCp5BqYYJ60iRjHJphPFPbrTBnPPShDHDjBocgimH2pC+etUhMhAJcj0pWzupwHzE00kYJqyWPVvWkbrTYmyvWlY0EmH41GfDsx771wf+BCvJbskZNeteMD/xTtwOeCpH515Ld8g12YfY48TuenrkZAFMXhs1pLApUn0GazM5NZ4hmeBV7lhCQeKsxNnmqkZ4qdGIPFcbPURaJAFPQ5xziqpl9aejcVOwWLiEHipsjjFUkf61OshHIp8xViXd83vSF9uRxUZbJzTJJMKeKXMFiXzBt681GlwQ3Jqr5jDqc0ivlqLlqJqJMGAIqdZ9prMRzipkkJNK4NGmkocUrYqirFSCDzU4lJ60JktWFfA5NRAqTUpYEZxVfdyTTuBaQ+lODc1Cjd6kBHSgTQ8HNMYY7UmcE00tnmmhDWYigk9R1pj4xnmgNhM1aIZIjkD5vzqKThSaQyZH1qJ2IIHamIfEePanliKhik9BjnFPOTmgDI8YZPh6fB9M/nXk91xmvVPF8h/sKZfUivKbzgNnmu3DLQ4sS9T/2Q=='),fr-.002,h-.66,zc);}
 /* SZAFKA 0,46 x 0,8 m z szufladą i drzwiczkami */
 {const w=.46,d=.45,h=.8,zc=z0+.46+w/2,cx=B-d/2,fr=cx-d/2;
  box(d,h-.04,w,WD,cx,(h-.04)/2,zc);box(d+.04,.04,w+.02,0xc9a074,cx-.02,h-.02,zc);
  fp(w-.01,.74,T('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'),fr-.002,.375,zc);
  [-.12,.0,.11].forEach((dz,i)=>cyl(.032,.26,[0x9fb7c4,0xb9cfae,0xe8e2cf][i],cx-.02,h+.13,zc+dz-.04));
  box(.28,.012,.22,0xe8761a,cx+.02,h+.006,zc+.05).rotation.y=.4;box(.2,.004,.28,0xffffff,cx-.05,h+.012,zc-.1)}
 /* REGAŁ 0,95 x 2,0 m, głęb. 0,3 – front z narzędziami, puszkami, kubkiem itd. ze zdjęcia */
 {const w=.95,d=.3,h=2.0,zc=z0+.92+.0+w/2-.0,cx=B-d/2,fr=cx-d/2;
  [-1,1].forEach(s=>box(d,h,.025,WD2,cx,h/2,zc+s*(w/2-.0125)));
  box(d,.03,w,WD,cx,h-.015,zc);box(.01,h,w,0x4a2a14,B-.005,h/2,zc);
  fp(w-.05,1.7,T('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'),fr-.002,.3+.85,zc);
  box(.02,.3,w-.05,0x4a2a14,fr+.005,.15,zc);box(.25,.2,.4,0xb98f5f,B-.2,.1,zc+.15);box(.2,.14,.3,0x8a6a48,B-.2,.07,zc-.25)}
 /* półka łącząca szafę z regałem nad szafką (jak na zdjęciu) */
 box(.3,.03,.5,WD,B-.15,1.985,z0+.46+.25);
 /* rzeczy na szafie: karton z narzędziami, garnek z łyżkami, rolka papieru, czarny wspornik */
 box(.3,.22,.3,0xd8d0c0,B-.28,2.11,z0+.2).rotation.y=.3;cyl(.07,.12,0xb8bcc0,B-.25,2.1,z0+.34);cyl(.09,.14,0xf4f1ea,B-.4,2.08,z0+.12);box(.34,.015,.3,0x222426,B-.2,2.05,z0+.25).rotation.z=.1;
 /* kartony na podłodze: Avaline przed szafą, karton z elektronarzędziami pod regałem */
  box(.5,.3,.6,0xc7a77a,B-.4,.15,18.9).rotation.y=-.05;box(.3,.1,.4,0xe0b020,B-.4,.33,18.9);
 /* wg zdjęcia: rolka papieru na pręcie i granatowa kurtka z gumą po lewej stronie szafy, torba w przerwie nad szafką */
 box(.2,.012,.012,0x9a9fa4,B-.1,1.85,z0-.12);cyl(.075,.11,0xf7f5f0,B-.12,1.85,z0-.12,null,0,Math.PI/2);
 box(.07,.8,.3,0x2b3a4f,B-.05,1.3,z0-.2);box(.012,.6,.012,0xc0262a,B-.095,1.3,z0-.06);
 box(.12,.5,.3,0x2b2f33,B-.05,1.35,z0+.46+.22).rotation.z=.06;
 /* na półce nad szafką i na regale: rolka folii z żółtym uchwytem, czerwona skrzynka, rękawice, czarna obudowa */
 cyl(.095,.2,0xf3f3f3,B-.15,2.12,z0+.46+.3);cyl(.04,.16,0x1b1b1b,B-.15,2.3,z0+.46+.3);box(.3,.1,.2,0xd0301f,B-.15,2.065,z0+.46+.05);
 box(.22,.12,.26,0x15151a,B-.15,2.07,z0+.46+.62);box(.28,.01,.4,0x2a2c30,B-.15,1.87,z0+.46+.95).rotation.z=.02;
 BL.push([B-.54,B+.1,17.25,19.2]);
})();
/* ===== WIEŻA LIFETEC (blacharnia 1) – na regale ze zdjęcia, przy wschodniej ścianie; stara szafa i stare radio usunięte ===== */
(function(){
 const PX=23.54-.03,zc=18.82,y0=2.0,bw=.236,bh=.40,bd=.22,cx=PX-.012-bd/2,fr=cx-bd/2,leds=[],cones=[];
 const tex=new THREE.TextureLoader().load('data:image/jpeg;base64,'+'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');
 /* korpus wieży + przód wycięty ze zdjęcia */
 box(bd,bh,bw,0x8d9196,cx,y0+bh/2,zc);
 const fp=new THREE.Mesh(new THREE.PlaneGeometry(bw,bh),new THREE.MeshBasicMaterial({map:tex,color:0xdcdcdc,side:2}));
 fp.position.set(fr-.002,y0+bh/2,zc);fp.rotation.y=-Math.PI/2;scene.add(fp);
 /* głośniki po bokach (czarne skrzynki jak na zdjęciu) */
 [-.30,.24].forEach(d=>{const z=zc+d;box(.2,.27,.2,0x1b1a19,cx+.01,y0+.135,z);box(.01,.23,.16,0x0f0e0d,fr-.004+.0,y0+.135,z);
  const w=cyl(.065,.014,0x303035,fr-.012,y0+.105,z,null,0,Math.PI/2);cones.push(w);cyl(.025,.014,0x45454b,fr-.012,y0+.215,z,null,0,Math.PI/2)});
 /* diody equalizera w okienku kasety – świecą tylko gdy gra */
 const bm=new THREE.MeshBasicMaterial({color:0x39d353});
 for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.004,1,.011),bm);m.position.set(fr-.005,y0+bh*.31,zc+(-.075+i*.025));m.scale.y=.001;scene.add(m);leds.push(m)}
 label('Wieża [E]','#5a3a1a',.26,cx-.1,y0+bh+.28,zc);
 Z.push({k:'radio',x:fr-.45,z:zc,r:2.4,kind:'radio'});
 (window.__ANIM=window.__ANIM||[]).push(dt=>{RADIO.beat=Math.max(0,(RADIO.beat||0)-dt*5);
  const base=y0+bh*.31;
  leds.forEach((m,i)=>{const v=.5+.5*Math.sin(S.t*(3+i*.8)+i*1.7),h=RADIO.on?.006+.045*v*(.5+.9*(RADIO.beat||0)):.001;m.scale.y=h;m.position.y=base+h/2});
  const k=1+(RADIO.on?.22*(RADIO.beat||0):0);cones.forEach(c=>{c.scale.x=k;c.scale.z=k})});
})();
function drawMaps(){if(!gameStarted)return;drawMini();if(bigOpen)drawBig()}


/* ===== KOLIZJA Z WÓZKAMI WIDŁOWYMI + BICIE POSTACI ===== */
// Obrys wózka w jego układzie lokalnym (przód = -z): korpus + widły, a z ładunkiem także szeroka wiązka na widłach.
function fkRect(f,x,z,r){
 const dx=x-f.x,dz=z-f.z,c=Math.cos(f.h),s=Math.sin(f.h);
 const lx=dx*c-dz*s,lz=dx*s+dz*c;
 // Zwężony obrys samego wózka: pozwala przejść pieszo między dwoma zaparkowanymi wózkami.
 if(Math.abs(lx)<.68+r&&lz>(window.__fkFull?-3.2:-1.65)-r&&lz<1.75+r)return true;
 // Ładunek nadal blokuje przejazd, ale nie tworzy przesadnie szerokiej niewidzialnej ściany.
 if(f.cargo&&f.cargo.visible&&Math.abs(lx)<1.15+r&&lz>-2.55-r&&lz<-2.15+r)return true;
 return false;
}
function fkHit(x,z,r,skip){for(const f of FKS){if(f===skip||f===window.__FKSKIP)continue;if(fkRect(f,x,z,r||0))return true}return false}
// Prowadzony wózek kontra pozostałe wózki (punkty próbkowane po obrysie).
function fkVsFk(x,z,h){
 const c=Math.cos(h),s=Math.sin(h),pts=[];
 for(const lx of [-.9,0,.9])for(const lz of [-3.1,-1.6,0,1.7])pts.push([x+lx*c+lz*s,z-lx*s+lz*c]);
 window.__fkFull=1;const hit=pts.some(q=>fkHit(q[0],q[1],.1,FK));window.__fkFull=0;return hit;
}
// NPC i pracownicy: omijają wózki w planowaniu trasy i przy każdym kroku.
// Zaparkowany TIR / HDS jest przeszkodą dla klientów i pracowników.
function truckHit(x,z,r){
 if(tr.ph!=='park'||!veh)return false;
 const dx=x-veh.position.x,dz=z-veh.position.z,c=Math.cos(veh.rotation.y),s=Math.sin(veh.rotation.y);
 const lx=dx*c-dz*s,lz=dx*s+dz*c;
 return Math.abs(lx)<(tr.veh==='hds'?1.85:1.6)+r&&Math.abs(lz)<6.95+r;
}
function busHit(x,z,r){if(B.ph!=='park'||!bus.visible)return false;const dx=x-bus.position.x,dz=z-bus.position.z,c=Math.cos(bus.rotation.y),s=Math.sin(bus.rotation.y),lx=dx*c-dz*s,lz=dx*s+dz*c,L=(VANS[vanLast]||VANS[0]).L;return Math.abs(lx)<1.15+r&&Math.abs(lz)<L/2+.15+r}
// TIR / HDS / Lemar w ruchu i na postoju – twarda przeszkoda dla gracza, wózków i NPC (obrys wg szerokości naczepy / podpór HDS).
function truckMove(x,z,r){
 if(tr.ph==='none'||!veh)return false;
 const dx=x-veh.position.x,dz=z-veh.position.z,c=Math.cos(veh.rotation.y),s=Math.sin(veh.rotation.y),lx=dx*c-dz*s,lz=dx*s+dz*c;
 return Math.abs(lx)<(tr.veh==='hds'?1.85:1.6)+r&&Math.abs(lz)<6.95+r;
}
// Czy jadaacy TIR/HDS ma kogoś na wprost przed soba (-promyk ~2.4 m) – wtedy stoi.
function truckBlocked(){if(!veh||(tr.ph!=='arr'&&tr.ph!=='out'))return false;const ahead=tr.ph=='out'?-2.4:2.4,q=tpAt(tr.path,Math.min(tr.len,Math.max(0,tr.s+ahead))),c=Math.cos(veh.rotation.y),s=Math.sin(veh.rotation.y),chars=[P];S.npcs.forEach(n=>chars.push(n.o.position));WK.forEach(w=>chars.push(w.o.position));if(mar.o)chars.push(mar.o.position);return chars.some(p=>{const dx=p.x-q[0],dz=p.z-q[1];return Math.abs(dx*c-dz*s)<2.2&&Math.abs(dx*s+dz*c)<7.6})}
// Separacja postaci: czy punkt jest za blisko innej postaci (klienci, ekipa, szef, Seb, gracz).
function npcCharHit(x,z,r,skip){const cs=[];S.npcs.forEach(n=>{if(n.o!==skip&&n.o.parent)cs.push(n.o.position)});WK.forEach(w=>{if(w.o!==skip&&w.o.parent)cs.push(w.o.position)});if(mar.o&&mar.o!==skip&&mar.o.parent)cs.push(mar.o.position);if(SEB.p&&SEB.p!==skip&&SEB.p.parent)cs.push(SEB.p.position);cs.push(playerAvatar.position);
 for(const p of cs){const dx=x-p.x,dz=z-p.z;if(dx*dx+dz*dz<r*r)return true}return false}
/* ===== RUCH POJAZDÓW: jedna wspólna kontrola kolizji =====
   Pojazdy (bus klienta, TIR / Lemar / HDS, auto Sebmara, poranne auta: Peugeot, Ford, Szymon, Grzegorz, Czesław)
   • jadą pojedynczo po wspólnej drodze (żeton ruchu) i startują tylko wtedy, gdy cała trasa jest wolna od innych pojazdów,
   • w czasie jazdy zatrzymują się przed każdym autem, wózkiem i każdą postacią na drodze (czekają, a nie wjeżdżają),
   • postacie i gracz nie wchodzą w jadące pojazdy (obrysy w vehHit / wFree / chodzenie skryptowe). */
const TRAF=(function(){
 const T={holder:null,holdT:0,dead:0,clk:0,V:[],PP:[],cool:{},wait:{},pw:{},force:{},horn:0};
 const mk=(cx,cz,fx,fz,hl,hw)=>({cx,cz,fx,fz,hl,hw});
 T.rect=mk;
 /* stałe auta: Volkswagen Touran na parkingu i dwa ciemne auta przy płocie */
 T.ST=[mk(-14.1,11.3,1,0,2.25,.95),mk(-6.18,51.8,-1,0,1.85,.9),mk(-6.28,54.9,-1,0,1.85,.9)];
 function gapR(a,b){let g=-1e9;const ax=[a.fx,a.fz,-a.fz,a.fx,b.fx,b.fz,-b.fz,b.fx];
  for(let i=0;i<8;i+=2){const nx=ax[i],nz=ax[i+1];
   const ra=a.hl*Math.abs(a.fx*nx+a.fz*nz)+a.hw*Math.abs(-a.fz*nx+a.fx*nz),rb=b.hl*Math.abs(b.fx*nx+b.fz*nz)+b.hw*Math.abs(-b.fz*nx+b.fx*nz);
   const d=Math.abs((b.cx-a.cx)*nx+(b.cz-a.cz)*nz)-ra-rb;if(d>g)g=d}
  return g}
 const inR=(R,x,z,r)=>{const dx=x-R.cx,dz=z-R.cz;return Math.abs(dx*R.fx+dz*R.fz)<R.hl+r&&Math.abs(-dx*R.fz+dz*R.fx)<R.hw+r};
 T.dimsBus=()=>{let L=5.2;try{L=(VANS[vanLast]||VANS[0]).L}catch(e){}return[Math.max(2.75,L/2+.15),1.12]};
 T.dimsTruck=()=>[tr.veh==='hds'?6.2:6.9,1.55];
 function alive(){const h=T.holder;try{
  if(h==='bus')return B.ph==='in'||B.ph==='out';
  if(h==='truck')return tr.ph==='arr'||tr.ph==='out';
  if(h==='seb')return SEB.ph==='drive'||SEB.ph==='leave';
  const mc=window.__morningCars?window.__morningCars():[];return mc.some(m=>m.id===h&&m.mv)}catch(e){return false}}
 T.refresh=function(dt){
  if(!(dt>0))return;
  T.clk+=dt;
  const V=[];
  try{if(bus&&bus.visible&&B.ph!=='away'){const ry=bus.rotation.y,d=T.dimsBus();V.push({id:'bus',kind:'bus',cx:bus.position.x,cz:bus.position.z,fx:Math.sin(ry),fz:Math.cos(ry),hl:d[0],hw:d[1],mvp:B.ph==='in'||B.ph==='out'})}}catch(e){}
  try{if(tr.ph!=='none'&&veh){const ry=veh.rotation.y,d=T.dimsTruck();V.push({id:'truck',kind:'truck',cx:veh.position.x,cz:veh.position.z,fx:Math.sin(ry),fz:Math.cos(ry),hl:d[0],hw:d[1],mvp:tr.ph==='arr'||tr.ph==='out'})}}catch(e){}
  try{if(SEB.car&&SEB.car.visible&&SEB.ph!=='idle'){const ry=SEB.car.rotation.y;V.push({id:'seb',kind:'car',cx:SEB.car.position.x,cz:SEB.car.position.z,fx:Math.cos(ry),fz:-Math.sin(ry),hl:2.2,hw:.95,mvp:SEB.ph==='drive'||SEB.ph==='leave'})}}catch(e){}
  try{const mc=window.__morningCars?window.__morningCars():[];mc.forEach(m=>{const ry=m.rig.rotation.y;V.push({id:m.id,kind:'car',cx:m.rig.position.x,cz:m.rig.position.z,fx:Math.cos(ry),fz:-Math.sin(ry),hl:m.hl,hw:m.hw,mvp:m.mv})})}catch(e){}
  T.V=V;
  const PP=[],add=(o,pl)=>{if(o&&o.parent&&o.visible!==false&&!(o.userData&&o.userData.sitting))PP.push({x:o.position.x,z:o.position.z,o,pl})};
  try{S.npcs.forEach(n=>add(n.o));WK.forEach(w=>{if(!w.hid)add(w.o)});add(mar.o);add(SEB.p);PP.push({x:P.x,z:P.z,o:null,pl:1})}catch(e){}
  T.PP=PP;
  if(T.holder){T.holdT+=dt;T.dead=alive()?0:T.dead+dt;if(T.dead>.4||T.holdT>150){T.holder=null;T.dead=0}}
  for(const k in T.force)if(T.force[k]>0)T.force[k]-=dt;
 };
 /* zgoda na ruszenie: nikt inny nie jedzie i cała trasa (poses = [x,z,fx,fz]) jest wolna od innych pojazdów */
 T.start=function(id,posesFn,dims){
  if(T.holder===id)return true;
  if(T.holder)return false;
  if((T.cool[id]||0)>T.clk)return false;
  let ps;try{ps=posesFn()}catch(e){return true}
  for(let i=0;i<ps.length;i++){const p=ps[i],r=mk(p[0],p[1],p[2],p[3],dims[0],dims[1]);
   for(const v of T.V){if(v.id!==id&&gapR(r,v)<-.05){T.cool[id]=T.clk+.5;return false}}
   for(const s of T.ST){if(gapR(r,s)<-.15){T.cool[id]=T.clk+.5;return false}}}
  T.holder=id;T.holdT=0;T.dead=0;return true};
 T.release=function(id){if(T.holder===id)T.holder=null};
 T.fnPoses=function(fn,len,step){const a=[];for(let s=0;s<=len+.001;s+=step)a.push(fn(Math.min(s,len)));return a};
 T.polyPoses=function(P_){const a=[];for(let i=1;i<P_.length;i++){const dx=P_[i][0]-P_[i-1][0],dz=P_[i][1]-P_[i-1][1],d=Math.hypot(dx,dz)||1,n=Math.max(1,Math.ceil(d/.6));
  for(let k=0;k<=n;k++)a.push([P_[i-1][0]+dx*k/n,P_[i-1][1]+dz*k/n,dx/d,dz/d])}return a};
 function nudge(p,mx,mz){const o=p.o;if(!o||!o.parent||(o.userData&&(o.userData.sitting||o.userData.stun>0)))return false;
  const sx=-mz,sz=mx;for(const k of [2.4,-2.4,3.4,-3.4]){const nx=p.x+sx*k,nz=p.z+sz*k;if(ok(nx,nz)&&wFree(nx,nz)){o.position.x=nx;o.position.z=nz;return true}}return false}
 /* true = pojazd musi stać (coś / ktoś jest na drodze przed nim). ahead(d) = [x,z,fx,fz] punkt d metrów dalej na trasie */
 T.holdAlong=function(id,dims,cur,ahead,spd,dt){
  if((T.force[id]||0)>0)return false;
  const g=Math.max(1.4,Math.min(6,1.2+.55*spd)),c=mk(cur[0],cur[1],cur[2],cur[3],dims[0],dims[1]);
  let by=null,isP=false;
  outer:for(const k of [.34,.67,1]){
   const q=ahead(g*k),r=mk(q[0],q[1],q[2],q[3],dims[0],dims[1]);
   for(const v of T.V){if(v.id!==id&&gapR(r,v)<-.06&&gapR(c,v)>-.12){by=v;break outer}}
   for(const s of T.ST){if(gapR(r,s)<-.06&&gapR(c,s)>-.12){by=s;break outer}}
   for(const p of T.PP){if(inR(r,p.x,p.z,.45)&&!inR(c,p.x,p.z,.25)){by=p;isP=true;break outer}}
   try{for(const f of FKS){if(fkRect(f,c.cx,c.cz,c.hl))continue;for(const a of [-.7,0,.7]){if(fkRect(f,r.cx+r.fx*r.hl*a,r.cz+r.fz*r.hl*a,r.hw*.9)){by=f;break outer}}}}catch(e){}
   try{if(!PJ.on&&inR(r,PJ.x,PJ.z,.5)&&!inR(c,PJ.x,PJ.z,.4)){by={x:PJ.x,z:PJ.z,o:null,pl:0};isP=true;break outer}}catch(e){}}
  if(!by){T.wait[id]=0;T.pw[id]=0;return false}
  if(isP){const w=T.pw[id]=(T.pw[id]||0)+dt;
   if(w>1.2&&T.clk>T.horn){T.horn=T.clk+3.5;try{tone(420,.18,'square',.05)}catch(e){}if(by.pl)try{toast('🚗 Pojazd czeka – zejdź mu z drogi.')}catch(e){}}
   if(w>4&&by.o){const m1=ahead(1),mx=m1[0]-cur[0],mz=m1[1]-cur[1],ml=Math.hypot(mx,mz)||1;if(nudge(by,mx/ml,mz/ml))T.pw[id]=0}}
  else{const w=T.wait[id]=(T.wait[id]||0)+dt;if(w>14){T.force[id]=6;T.wait[id]=0}}
  return true};
 /* postacie / gracz / wózki: jadący pojazd jest przeszkodą (obrys) */
 T.hitMov=(x,z,r)=>{for(const v of T.V)if(v.mvp&&inR(v,x,z,r))return true;return false};
 T.hitCar=(x,z,r)=>{for(const v of T.V)if(v.kind==='car'&&inR(v,x,z,r))return true;for(const s of T.ST)if(inR(s,x,z,r))return true;return false};
 T.bodyHit=(x,z,r,fx,fz)=>{for(const v of T.V)if(v.mvp&&inR(v,x,z,r)&&!inR(v,fx,fz,r*.6))return true;return false};
 /* krok postaci chodzącej „po skrypcie": czeka lub omija jadący pojazd zamiast wchodzić w jego bryłę */
 T.walk=function(o,sx,sz,dt){const x0=o.position.x,z0=o.position.z,nx=x0+sx,nz=z0+sz;
  if(!T.bodyHit(nx,nz,.35,x0,z0)){o.position.x=nx;o.position.z=nz;o.userData.vw=0;return true}
  o.userData.vw=(o.userData.vw||0)+dt;
  if(o.userData.vw>3){o.position.x=nx;o.position.z=nz;return true}
  const a=Math.atan2(sx,sz),sp=Math.hypot(sx,sz);
  for(const da of [.9,-.9,1.7,-1.7]){const tx=x0+Math.sin(a+da)*sp,tz=z0+Math.cos(a+da)*sp;if(!T.bodyHit(tx,tz,.35,x0,z0)){o.position.x=tx;o.position.z=tz;return true}}
  return false};
 window.__TRAF=T;
 return T})();
(window.__ANIM=window.__ANIM||[]).unshift(function(dt){TRAF.refresh(dt)});
const vehHit=(x,z,r)=>truckMove(x,z,r)||busHit(x,z,r)||TRAF.hitCar(x,z,r)||TRAF.hitMov(x,z,r);
const blockHit=(x,z,r)=>fkHit(x,z,r)||vehHit(x,z,r);


function fkVsVeh(x,z,h){
 const c=Math.cos(h),s=Math.sin(h);
 for(const lx of [-.9,0,.9])for(const lz of [-3.1,-1.6,0,1.7])if(vehHit(x+lx*c+lz*s,z-lx*s+lz*c,.1))return true;
 return false;
}
const _wFree=wFree;wFree=function(x,z){return _wFree(x,z)&&!fkHit(x,z,.3)&&!truckHit(x,z,.3)&&!busHit(x,z,.3)&&!truckMove(x,z,.3)&&!TRAF.hitMov(x,z,.3)};
const _workerGo=workerGo;workerGo=function(w,dt,m){if(w.o.userData.stun>0)return false;
 if((tr.ph=='arr'||tr.ph=='out')&&veh&&truckMove(w.o.position.x,w.o.position.z,.3)){
  const dx=w.o.position.x-veh.position.x,dz=w.o.position.z-veh.position.z,d=Math.hypot(dx,dz)||1,sp=1.05*m*dt*1.7;
  for(const k of [1,1.6]){const nx=w.o.position.x+dx/d*sp*k,nz=w.o.position.z+dz/d*sp*k;if(wFree(nx,nz)&&!truckMove(nx,nz,.3)){w.o.position.x=nx;w.o.position.z=nz;w.o.rotation.y=Math.atan2(-dx,-dz);break}}
  w.path=null;w.pathIndex=0;w.stuck=(w.stuck||0)+dt*.4;return false}
 const _x=w.o.position.x,_z=w.o.position.z,r=_workerGo(w,dt,m);
 return r};
const _go=go;go=function(o,tx,tz,sp,dt){
 if(o.userData.stun>0)return 0;
 const x0=o.position.x,z0=o.position.z;
 if((tr.ph=='arr'||tr.ph=='out')&&veh&&truckMove(o.position.x,o.position.z,.3)){
  const dx=o.position.x-veh.position.x,dz=o.position.z-veh.position.z,d=Math.hypot(dx,dz)||1,sp2=sp*dt*1.8;
  for(const k of [1,1.6]){const nx=o.position.x+dx/d*sp2*k,nz=o.position.z+dz/d*sp2*k;if(ok(nx,nz)&&!blockHit(nx,nz,.3)){o.position.x=nx;o.position.z=nz;o.rotation.y=Math.atan2(-dx,-dz);break}}
  return 0}
 const r=_go(o,tx,tz,sp,dt);
 if(blockHit(o.position.x,o.position.z,.3)&&!blockHit(x0,z0,.3)){
  o.position.x=x0;o.position.z=z0;
  const a=Math.atan2(tx-x0,tz-z0);
  for(const da of [1.1,-1.1,1.9,-1.9]){const nx=x0+Math.sin(a+da)*sp*dt,nz=z0+Math.cos(a+da)*sp*dt;if(!blockHit(nx,nz,.3)){o.position.x=nx;o.position.z=nz;o.rotation.y=a+da;break}}
  return 0;
 }
 return r;
};

// Miękka separacja postaci: nakładające się postacie są delikatnie rozpychane zamiast się blokować.
(function(){
 function list(){const c=[];
  S.npcs.forEach(n=>{if(n.o&&n.o.parent)c.push({o:n.o})});
  WK.forEach((w,i)=>{if(w.o&&w.o.parent)c.push({o:w.o,fix:i===0})});
  if(mar.o&&mar.o.parent)c.push({o:mar.o});
  if(SEB.p&&SEB.p.parent)c.push({o:SEB.p});
  c.push({o:playerAvatar,fix:true});
  return c}
 const R=.42;
 function mov(c){const u=c.o.userData||{};return !c.fix&&!u.sitting&&!(u.stun>0)}
 function tryMove(o,nx,nz){const free=(typeof wFree==='function')?wFree(nx,nz):ok(nx,nz);if(ok(nx,nz)&&free&&!blockHit(nx,nz,.25)){o.position.x=nx;o.position.z=nz;return true}return false}
 (window.__ANIM=window.__ANIM||[]).push(function(dt){
  const cs=list();
  for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++){
   const A=cs[i],B=cs[j],pa=A.o.position,pb=B.o.position;
   if(Math.abs(pa.y-pb.y)>1.2)continue;
   let dx=pb.x-pa.x,dz=pb.z-pa.z,d2=dx*dx+dz*dz;if(d2>=R*R)continue;
   let d=Math.sqrt(d2);if(d<1e-4){const t=(i*7+j*13)%6.28;dx=Math.cos(t);dz=Math.sin(t);d=1e-4}else{dx/=d;dz/=d}
   const pen=Math.min(R-d,.12),ma=mov(A),mb=mov(B);if(!ma&&!mb)continue;
   const fa=ma&&mb?.5:ma?1:0,fb=ma&&mb?.5:mb?1:0;
   if(fa){if(!tryMove(A.o,pa.x-dx*pen*fa,pa.z-dz*pen*fa)){tryMove(A.o,pa.x-dz*pen*fa,pa.z+dx*pen*fa)||tryMove(A.o,pa.x+dz*pen*fa,pa.z-dx*pen*fa)}}
   if(fb){if(!tryMove(B.o,pb.x+dx*pen*fb,pb.z+dz*pen*fb)){tryMove(B.o,pb.x+dz*pen*fb,pb.z-dx*pen*fb)||tryMove(B.o,pb.x-dz*pen*fb,pb.z+dx*pen*fb)}}
  }
 });
})();

// Postacie, które można uderzyć.
const PUNCH_REP={cust:-3,boss:-8,work:0}; // kara do reputacji za uderzenie klienta / szefa / pracownika
function punchTargets(){
 const a=[];
 S.npcs.forEach(n=>a.push({o:n.o,nm:n.f,kind:'cust',n}));
 WK.forEach(w=>{if(!w.hid)a.push({o:w.o,nm:w.name,kind:'work',n:w})});
 if(mar.o)a.push({o:mar.o,nm:'Szef Marcin',kind:'boss'});if(SEB.p&&SEB.p.parent&&SEB.w)a.push({o:SEB.p,nm:'Sebus',kind:'cust',n:SEB.w});
 return a;
}
const HIT_SAY={
 cust:['Au! Co się stało?!','Hej, proszę uważać!','Za co to było?!','Ojej, ale zaskoczenie!'],
 work:['Ej, Tomek! Spokojnie!','Au! Ja tu tylko pracuję!','Tomek, ręce przy sobie!','Co jest?! Dzień dopiero się zaczął!'],
 boss:['TOMEK! Do mnie, natychmiast!','To ma być sposób na rozmowę?!','Jeszcze raz i porozmawiamy w biurze!','Au! Będzie o tym raport!']
};
const HIT_SAY_BY_NAME={
 'Szymon':['Tomek, co ty?! Jeszcze przed przerwą zaczynasz?!','Ej, magazynierze, palety się tak nie ustawia!','Spokojnie! To nie derby, nie musisz od razu faulować!','Dobra, dobra! Zgłaszam to do VAR-u!'],
 'Wojtek':['Au! A ja myślałem, że dziś będzie spokojnie!','Tomek, może napij się Pepsi?!','Ej! Ja tu przyszedłem pośmiać się, nie oberwać!','Oho, ktoś chyba nie dostał premii!'],
 'Czesław':['Za moich czasów to się pięścią gwoździe wbijało, ale nie ludzi!','Tomek, kultury trochę!','Oj, młody, nerwy zostaw na koniec zmiany!','Co ty wyprawiasz? Kręgosłup już mnie boli od samego patrzenia!'],
 'Marcin':['Tomek! Co to ma znaczyć?! Do biura po wyjaśnienia!','To nie jest sposób na załatwianie spraw!','Jeszcze jeden taki numer i wpisuję to do raportu!','Czy ja mam tu zamontować kamery w każdym kącie?!'],
 'Marcel':['Tomek, ja tylko przyniosłem dokumenty!','Ej, bez takich! Mam jeszcze faktury do ogarnięcia!','Au! To nie było w procedurze biurowej!','Spokojnie, zaraz wystawię ci fakturę za ten cios!'],
 'Monika':['Tomek! Proszę natychmiast przestać!','Czy to ma być nowy sposób składania reklamacji?!','Au! Tak się nie załatwia spraw w biurze!','Zaraz wpiszę to do notatki służbowej!'],
 'Grzegorz':['Ej, Tomek! Ja tu jestem od roboty, nie od boksu!','No pięknie, a chciałem tylko spokojnie przejść!','Tomek, ręce opuść, bo jeszcze coś uszkodzisz!','Dobra, tego nie było w planie na dzisiaj!']
};

// ===== HP PRACOWNIKÓW + ZWOLNIENIE L4 =====
function workerHpBar(w){
 const o=w.o;if(!o||!o.userData)return;
 const u=o.userData;
 if(!u.workerHpSprite){
  const c=document.createElement('canvas');c.width=256;c.height=42;
  const tex=new THREE.CanvasTexture(c);
  const mat=new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false});
  const sp=new THREE.Sprite(mat);sp.scale.set(1.05,.17,1);sp.position.set(0,2.18,0);
  o.add(sp);u.workerHpSprite=sp;u.workerHpCanvas=c;u.workerHpCtx=c.getContext('2d');
 }
 const hp=Math.max(0,Math.min(5,w.hp===undefined?5:w.hp)),ctx=u.workerHpCtx,c=u.workerHpCanvas;
 ctx.clearRect(0,0,c.width,c.height);
 ctx.fillStyle='rgba(12,16,20,.88)';ctx.beginPath();ctx.roundRect(2,2,252,38,10);ctx.fill();
 ctx.fillStyle='#28323b';ctx.fillRect(10,10,236,22);
 ctx.fillStyle=hp>=3?'#38d66b':hp===2?'#ffb52e':'#ed4141';
 if(hp>0)ctx.fillRect(10,10,236*hp/5,22);
 ctx.strokeStyle='white';ctx.lineWidth=2;ctx.strokeRect(10,10,236,22);
 ctx.fillStyle='white';ctx.font='bold 17px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText('HP '+hp+'/5',128,21);
 u.workerHpSprite.material.map.needsUpdate=true;
 u.workerHpSprite.visible=true;
}
function showL4Card(name){
 let el=document.getElementById('workerL4Card');
 if(!el){
  el=document.createElement('div');el.id='workerL4Card';
  el.style.cssText='position:fixed;z-index:100;left:50%;top:24%;transform:translateX(-50%);width:min(360px,88vw);box-sizing:border-box;background:#f7f3e8;color:#20242a;border:3px solid #c92d2d;border-radius:8px;padding:18px 20px;text-align:center;box-shadow:0 8px 30px #0009;font:14px system-ui;display:none;pointer-events:none';
  document.body.appendChild(el);
 }
 el.innerHTML='<div style="font-size:30px;font-weight:900;letter-spacing:2px;color:#b51f2b">L4</div><div style="font-size:20px;font-weight:800;margin:5px 0 8px">ZWOLNIENIE LEKARSKIE</div><div>Pracownik: <b>'+String(name).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]))+'</b></div><div style="margin-top:7px">Przewidywana nieobecność w pracy: <b>7 dni</b></div><div style="font-size:11px;color:#666;margin-top:8px">Dokument kadrowy • Symulator Hurtowni Dekarskiej</div>';
 el.style.display='block';clearTimeout(el._hideTimer);el._hideTimer=setTimeout(()=>{el.style.display='none'},4200);
}
function damageWorker(w){
 if(w.hid)return;
 if(w.hp===undefined)w.hp=5;
 w.hp=Math.max(0,w.hp-1);workerHpBar(w);
 if(w.hp>0)return;
 const o=w.o;w.l4Absent=true;w.hid=true;
 if(o){o.visible=false;if(o.userData.workerHpSprite)o.userData.workerHpSprite.visible=false}
 showL4Card(w.name);
 // 120 000 ms czasu rzeczywistego, niezależnie od zegara gry.
 clearTimeout(w.l4Timer);
 w.l4Timer=setTimeout(()=>{
  w.l4Absent=false;w.hid=false;w.hp=5;
  if(o){o.visible=true;o.rotation.x=0;o.position.y=0;o.userData.stun=0;o.userData.kbx=o.userData.kbz=0;workerHpBar(w);}
  w.path=null;w.pathIndex=0;w.nav=null;w.tx=o?o.position.x:w.x;w.tz=o?o.position.z:w.z;
  toast(w.name+' wrócił z L4.');
 },120000);
}

function hitReaction(t){const list=HIT_SAY_BY_NAME[t.nm]||HIT_SAY[t.kind]||HIT_SAY.work;return list[Math.floor(Math.random()*list.length)]}
function punchHit(){
 if(S.over||FK.on)return;
 const fx=-Math.sin(yaw),fz=-Math.cos(yaw);
 let best=null,bd=2.0;
 for(const t of punchTargets()){
  const o=t.o;if(!o.parent||o.userData.stun>0)continue;
  const dx=o.position.x-P.x,dz=o.position.z-P.z,d=Math.hypot(dx,dz);
  if(d>bd)continue;
  if(d>.05&&(dx*fx+dz*fz)/d<.45)continue; // tylko to, co jest przed pięścią (~60°)
  best=t;bd=d;
 }
 if(!best)return;
 const o=best.o,u=o.userData;
 if(best.kind==='work')damageWorker(best.n);
 u.stun=u.stunMax=best.kind==='boss'?1.2:1.8;
 u.kbx=fx*3.2;u.kbz=fz*3.2;
 u.fallRx=(Math.sin(o.rotation.y)*fx+Math.cos(o.rotation.y)*fz)<0?-1.45:1.45;
 if(best.n){best.n.path=null;best.n.pathIndex=0;best.n.nav=null}
 if(u.hitSprite){o.remove(u.hitSprite);u.hitSprite.material.map.dispose();u.hitSprite.material.dispose()}
 const reaction=hitReaction(best);u.hitSprite=customerTalk(o,reaction);u.hitSprite.position.y=3.65;
 tone(110,.14,'sawtooth',.22,55);setTimeout(()=>tone(520,.12,'square',.08,300),70);
 const pen=PUNCH_REP[best.kind]||0;
 if(pen){S.rep+=pen;toast('Uderzyłeś: '+best.nm+'! '+pen+' reputacji');}
 else toast('Uderzyłeś: '+best.nm+'! 👊');
}
// Animacja upadku / podnoszenia się, odrzut oraz wypychanie postaci spod wózka.
(window.__ANIM=window.__ANIM||[]).push(dt=>{
 for(const t of punchTargets()){
  const o=t.o,u=o.userData;if(!o.parent)continue;
  if(u.stun>0){
   u.stun-=dt;const el=u.stunMax-u.stun;
   let k=el<.18?el/.18:(u.stun<.5?u.stun/.5:1);k=Math.max(0,Math.min(1,k));
   o.rotation.order='YXZ';o.rotation.x=(u.fallRx||-1.45)*k;
   if(u.kbx||u.kbz){
    const nx=o.position.x+u.kbx*dt,nz=o.position.z+u.kbz*dt;
    if(ok(nx,nz)&&!fkHit(nx,nz,.3)){o.position.x=nx;o.position.z=nz}else{u.kbx=u.kbz=0}
    const dec=Math.max(0,1-6*dt);u.kbx*=dec;u.kbz*=dec;
   }
   o.position.y=.14*k;
   if(u.stun<=0){u.stun=0;o.rotation.x=0;o.position.y=0;if(u.hitSprite){o.remove(u.hitSprite);u.hitSprite.material.map.dispose();u.hitSprite.material.dispose();u.hitSprite=null}}
   else if(u.hitSprite&&u.stun<.6){o.remove(u.hitSprite);u.hitSprite.material.map.dispose();u.hitSprite.material.dispose();u.hitSprite=null}
  }else{
   // jeśli wózek najechał na postać – delikatnie wypchnij ją poza obrys
   for(const f of FKS){
    if(!fkRect(f,o.position.x,o.position.z,.1))continue;
    const dx=o.position.x-f.x,dz=o.position.z-f.z,c=Math.cos(f.h),s=Math.sin(f.h),lx=dx*c-dz*s;
    const side=lx>=0?1:-1,nx=o.position.x+c*side*2.2*dt,nz=o.position.z-s*side*2.2*dt;
    if(ok(nx,nz)){o.position.x=nx;o.position.z=nz}
   }
  }
 }
});

/* ===== PARKING PRZY BRAMIE (dziedziniec z kostki brukowej przed bramą wjazdową) =====
   Teren dodany wyłącznie pod parkowanie: kostka, sąsiedzi (sto, żółty budynek, firma z autobusami),
   auta klientów i „innych ludzi”, miejsca na 2 samochody w rogu przy płocie.
   Środkowy pas (z 43–52) zostaje wolny – jeżdżą tamtędy bus klienta i Sebus. */
(function(){try{
const TL=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);try{t.anisotropy=8}catch(e){}return t};
const pln=(w,h,t,x,y,z,ry,p)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true}));m.position.set(x,y,z);m.rotation.y=ry||0;(p||scene).add(m);return m};
const X0=-29.5,X1=-4.2,Z0=36.7,Z1=61;

/* --- kostka brukowa (sześciokąty jak na zdjęciach) --- */
const hexT=TL(256,177,g=>{g.fillStyle='#4d4a47';g.fillRect(0,0,256,177);const A=51.2,R=A/Math.sqrt(3),P=1.5*R;
 for(let j=0;j<4;j++)for(let i=0;i<5;i++){const cx=i*A+(j%2)*A/2,cy=j*P,v=((i*37+j*53+i*j*11)%24)-8,s=1.6+((i*7+j*3)%3)*.4;
  for(const ox of[-256,0,256])for(const oy of[-177,0,177]){const X=cx+ox,Y=cy+oy;if(X<-A||X>256+A||Y<-A||Y>177+A)continue;
   g.fillStyle=`rgb(${122+v},${123+v},${127+v})`;g.beginPath();for(let k=0;k<6;k++){const an=Math.PI/6+k*Math.PI/3,r=R-s;g.lineTo(X+Math.cos(an)*r,Y+Math.sin(an)*r)}g.closePath();g.fill()}}});
hexT.wrapS=hexT.wrapT=THREE.RepeatWrapping;hexT.repeat.set((X1-X0)/2.4,(Z1-Z0)/1.66);
// Główna nawierzchnia parkingu: lokalny, proceduralny asfalt działa również
// bez internetu i przy uruchomieniu gry bezpośrednio z pliku HTML.
function makeParkingAsphaltTexture(){
 // Chłodny, grafitowy asfalt z widocznym kruszywem – bez brązowych/ziemistych plam.
 const c=document.createElement('canvas');c.width=c.height=1024;
 const g=c.getContext('2d');
 g.fillStyle='#35393d';g.fillRect(0,0,1024,1024);
 let seed=381729;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 // Bardzo delikatne, chłodne różnice tonalne typowe dla ubitego asfaltu.
 for(let i=0;i<95;i++){
  const x=rnd()*1024,y=rnd()*1024,rx=18+rnd()*95,ry=10+rnd()*55;
  const v=Math.floor(48+rnd()*22);
  g.fillStyle=`rgba(${v},${v+3},${v+6},${.025+rnd()*.045})`;
  g.beginPath();g.ellipse(x,y,rx,ry,rnd()*Math.PI,0,Math.PI*2);g.fill();
 }
 // Kruszywo mineralne: drobne, nieregularne szare i grafitowe ziarenka.
 for(let i=0;i<115000;i++){
  const x=rnd()*1024,y=rnd()*1024,r=.35+rnd()*1.25;
  const v=Math.floor(65+rnd()*105),a=.12+rnd()*.34;
  g.fillStyle=`rgba(${v},${v+1},${v+2},${a})`;
  g.beginPath();g.ellipse(x,y,r,r*(.55+rnd()*.8),rnd()*Math.PI,0,Math.PI*2);g.fill();
 }
 // Nieliczne ciemne ślady opon i wygładzone miejsca, bez efektu błota.
 for(let i=0;i<9;i++){
  const x=rnd()*1024,y=rnd()*1024;
  g.strokeStyle=`rgba(18,21,24,${.08+rnd()*.09})`;g.lineWidth=3+rnd()*8;
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+35,y+18,x-25,y+65,x+45,y+105);g.stroke();
 }
 // Cienkie, sporadyczne mikropęknięcia.
 for(let i=0;i<18;i++){
  let x=rnd()*1024,y=rnd()*1024;g.beginPath();g.moveTo(x,y);
  for(let j=0;j<4;j++){x+=(rnd()-.5)*34;y+=(rnd()-.5)*30;g.lineTo(x,y);}
  g.strokeStyle='rgba(15,17,19,.48)';g.lineWidth=.6+rnd()*.7;g.stroke();
 }
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(5,5);t.anisotropy=Math.min(R.capabilities.getMaxAnisotropy(),(window.__SET&&window.__SET.quality>=2)?8:4);
 if(THREE.SRGBColorSpace)t.colorSpace=THREE.SRGBColorSpace;
 t.needsUpdate=true;return t;
}
const startParkingMaterial=new THREE.MeshStandardMaterial({map:makeParkingAsphaltTexture(),color:0xffffff,roughness:1,metalness:0});
const startParkingGround=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0,Z1-Z0),startParkingMaterial);
startParkingGround.rotation.x=-Math.PI/2;
startParkingGround.position.set((X0+X1)/2,.071,(Z0+Z1)/2);
startParkingGround.receiveShadow=true;scene.add(startParkingGround);
// Opcjonalnie podmień lokalną teksturę na pełną mapę Poly Haven, jeśli sieć pozwala.
// Błąd pobierania nie wpływa już na wygląd parkingu – pozostaje tekstura lokalna.

[[-28.6,37.0,1.2,.9],[-21,37.1,2.6,.6],[-16.2,37.2,1.6,.7],[-9.2,37.4,.9,.5]].forEach(([x,z,w,d])=>box(w,.08,d,0x7a7a45,x,.1,z));

const CON=0x8c9093,CON2=0x6f7377;
function fenceC(x0,z0,x1,z1,h,skip){const alongX=Math.abs(x1-x0)>=Math.abs(z1-z0),L=alongX?Math.abs(x1-x0):Math.abs(z1-z0),n=Math.max(1,Math.round(L/2.4)),sg=L/n;
 for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;box(.26,h+.15,.26,CON2,x,(h+.15)/2,z)}
 for(let i=0;i<n;i++){const t=(i+.5)/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;if(skip&&skip(x,z))continue;
  if(alongX){box(sg-.22,h,.12,CON,x,h/2,z);box(sg-.22,.12,.18,CON2,x,h+.05,z);box(sg-.22,.1,.14,CON2,x,h*.5,z)}
  else{box(.12,h,sg-.22,CON,x,h/2,z);box(.18,.12,sg-.22,CON2,x,h+.05,z);box(.14,.1,sg-.22,CON2,x,h*.5,z)}}}

fenceC(X0,36.3,-22.0,36.3,1.9);
[-22.0,-17.6].forEach(x=>box(.3,2.5,.3,0x2a2f35,x,1.25,36.3));
/* droga dojazdowa sto: od bramy na wprost (na północ), między budynkiem sto a naszym płotem */
{const t2=hexT.clone();t2.needsUpdate=true;t2.wrapS=t2.wrapT=THREE.RepeatWrapping;t2.repeat.set(7/2.4,16/1.66);const m=new THREE.Mesh(new THREE.PlaneGeometry(7,16),new THREE.MeshLambertMaterial({map:t2,color:0xcfcfcf}));m.rotation.x=-Math.PI/2;m.position.set(-20.8,.07,28.4);scene.add(m)}
[-1,1].forEach(s=>{const gx=s<0?-22.0:-17.6,g=new THREE.Group();g.position.set(gx,0,36.3);g.rotation.y=s*-1.2;scene.add(g);
 box(1.95,.06,.06,0x8a929a,-s*.98,1.7,0,g);box(1.95,.06,.06,0x8a929a,-s*.98,.35,0,g);box(.06,1.4,.06,0x8a929a,-s*1.95,1.0,0,g);
 for(let k=1;k<5;k++)box(.02,1.35,.02,0xb0b6bb,-s*(k*.39),1.03,0,g)});
box(14,5.3,11.5,0x9da3a9,-31,2.65,27.9);box(14.4,.35,11.9,0x40454a,-31,5.45,27.9);
[-36,-33.4,-30.8].forEach(x=>box(1.6,1.1,.06,0xffe9a8,x,2.3,22));
[-36.2,-33.6,-31,-28.4].forEach(x=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.0),new THREE.MeshBasicMaterial({color:0xfff0b8}));m.position.set(x,2.3,33.7);scene.add(m)});
box(2.8,3.0,.1,0x555b61,-26.3,1.5,33.72);
BL.push([X0,-22.0,36.15,36.45],[-38,-24,22.15,33.65]);

/* --- samochody (nadwozie + kabina + koła) --- */
const weatherCarSurfaces=[];
let snowOnCars=false,iceOnCars=false;let snowOnBuildings=false,iceOnBuildings=false,snowOnRoofParts=false;
function mkCar(c,len,kind){const g=new THREE.Group(),L=len||4.3,GL=0x1d252d,BK=0x1b1c1e,b=(w,h,d,col,x,y,z,rz)=>{const m=box(w,h,d,col,x,y,z,g);if(rz)m.rotation.z=rz;return m};
 b(L,.55,1.76,c,0,.58,0);b(.16,.24,1.8,BK,L/2,.4,0);b(.16,.24,1.8,BK,-L/2,.4,0);
 if(kind==='van'){b(L*.72,.9,1.7,c,-L*.1,1.4,0);b(.05,.5,1.5,GL,L*.26+.02,1.5,0)}
 else{const cl=L*.46,cx=-.35;b(cl,.5,1.5,c,cx,1.11,0);b(cl-.1,.05,1.5,c,cx,1.38,0);b(cl-.1,.32,1.54,GL,cx,1.12,0);
  [-.45,.45].forEach(d=>b(.07,.34,1.56,c,cx+d*cl*.9,1.12,0));
  b(.56,.04,1.42,GL,cx+cl/2+.14,1.11,0,-1.0);b(.56,.04,1.42,GL,cx-cl/2-.14,1.11,0,1.0)}
 [-1,1].forEach(e=>{b(.05,.15,.38,0xfff2b0,L/2,.74,e*.62);b(.05,.14,.3,0xc0271f,-L/2,.74,e*.66);b(.12,.1,.16,c,.5,.98,e*.92);
  [-L*.31,L*.31].forEach(d=>{cyl(.33,.22,0x141414,d,.33,e*.8,g,Math.PI/2);cyl(.2,.24,0xc9ced2,d,.33,e*.8,g,Math.PI/2)})});
 b(.03,.14,.8,0x141414,L/2+.02,.62,0);b(.03,.11,.5,0xf2f2ee,L/2+.09,.42,0);b(.03,.11,.5,0xf2f2ee,-L/2-.09,.42,0);
 return g}
function park(c,x,z,ry,len,kind){const g=mkCar(c,len,kind),L=len||4.3;g.position.set(x,.07,z);g.rotation.y=ry;scene.add(g);
 // Oddzielne, opcjonalne pokrywy pogodowe na dachu auta (również dostawczego).
 const roofX=kind==='van'?-L*.1:-.35,roofY=kind==='van'?1.865:1.385,roofW=kind==='van'?L*.72:L*.46,roofD=kind==='van'?1.58:1.42;
 const snowRoof=new THREE.Mesh(new THREE.BoxGeometry(roofW,.035,roofD),new THREE.MeshPhongMaterial({color:0xf4f7fb,transparent:true,opacity:.82,shininess:18}));
 snowRoof.position.set(roofX,roofY,0);snowRoof.visible=false;g.add(snowRoof);
 const iceRoof=new THREE.Mesh(new THREE.BoxGeometry(roofW,.022,roofD),new THREE.MeshPhongMaterial({color:0x9bdff5,transparent:true,opacity:.42,shininess:120,specular:0xffffff,depthWrite:false}));
 iceRoof.position.set(roofX,roofY+.025,0);iceRoof.visible=false;g.add(iceRoof);
 const wetRoof=new THREE.Mesh(new THREE.BoxGeometry(roofW,.018,roofD),new THREE.MeshPhongMaterial({color:0x52798e,transparent:true,opacity:.28,shininess:125,specular:0xffffff,depthWrite:false}));
 wetRoof.position.set(roofX,roofY+.05,0);wetRoof.visible=false;g.add(wetRoof);
 weatherCarSurfaces.push({snow:snowRoof,ice:iceRoof,wet:wetRoof});
 /* Kolizja dopasowana do rzeczywistego obrysu auta, z węższym marginesem.
    Pozostawia prześwit przy ogrodzeniu; sam model samochodu i płot bez zmian. */
 const alongZ=Math.abs(Math.sin(ry))>.5,hx=alongZ?.82:Math.max(.5,L/2-.2),hz=alongZ?Math.max(.5,L/2-.2):.82;
 BL.push([x-hx,x+hx,z-hz,z+hz])}

/* --- „inna firma” po zachodniej stronie: długi parterowy budynek (kremowy tynk, 3 okna, niebieskie drzwi) --- */
/* budynek biura: oś W-E, front (3 okna + drzwi) od strony placu (+z), jak na rysunku */
{const X0b=-33,X1b=-21,Z0b=44,Z1b=47.6,XC=(X0b+X1b)/2,ZC=(Z0b+Z1b)/2;
 box(X1b-X0b,3.4,Z1b-Z0b,0xd8cba5,XC,1.7,ZC);box(X1b-X0b+.3,.25,Z1b-Z0b+.3,0x2c2f33,XC,3.5,ZC);
 [-23.4,-26.0,-28.6,-31.2].forEach(x=>{box(1.8,1.45,.07,0xf2f2ee,x,1.95,47.63);box(1.5,1.15,.08,0x20262b,x,1.95,47.64);box(.07,1.15,.09,0xf2f2ee,x,1.95,47.65);box(1.9,.08,.16,0xe8e4d8,x,1.2,47.67)});
 box(.08,2.15,1.0,0x2f6fb5,-20.96,1.075,45.8);box(.09,.9,.9,0x2a8fd0,-20.955,.45,45.8);box(.09,2.15,.06,0x4a8fd8,-20.955,1.075,45.34);box(.09,.06,1.1,0x2a5f9a,-20.955,2.17,45.8);box(.5,2.5,.1,0xd8cba5,-20.7,1.25,46.5);box(.5,2.5,.1,0xd8cba5,-20.7,1.25,45.1);
 {const aw=box(1.9,.05,2.5,0x2a2e33,-20.05,2.62,45.8);aw.rotation.z=-.14;[-1.15,1.15].forEach(d=>box(.04,2.5,.04,0x3a3f44,-19.15,1.27,45.8+d))}
 box(.9,2.6,.03,0xa9a592,-27.4,1.4,47.62);box(.6,.5,.03,0xa9a592,-24.6,.35,47.62);box(.5,.9,.03,0xa9a592,-23.8,2.9,47.62);box(.03,1.6,.8,0xa9a592,-20.985,1.4,47.0);box(.03,.8,.5,0xa9a592,-20.985,.5,44.8);
 /* drugie niebieskie drzwi z oknem – tylna ściana od strony sto, z takim samym daszkiem */
 {const DX=-23.2,Z=Z0b;
  box(1.0,2.15,.08,0x2f6fb5,DX,1.075,Z-.04);box(.9,.9,.09,0x2a8fd0,DX,.45,Z-.045);box(.06,2.15,.09,0x4a8fd8,DX-.46,1.075,Z-.045);box(1.1,.06,.09,0x2a5f9a,DX,2.17,Z-.045);
  box(.7,.8,.1,0xf2f2ee,DX,1.5,Z-.05);box(.56,.66,.11,0x20262b,DX,1.5,Z-.055);box(.04,.66,.12,0xf2f2ee,DX,1.5,Z-.06);
  box(.06,.2,.05,0xc9ced2,DX+.34,1.02,Z-.1);
  [-.7,.7].forEach(d=>box(.1,2.5,.5,0xd8cba5,DX+d,1.25,Z-.3));
  const aw=box(2.5,.05,1.9,0x2a2e33,DX,2.62,Z-.95);aw.rotation.x=-.14;[-1.15,1.15].forEach(d=>box(.04,2.5,.04,0x3a3f44,DX+d,1.27,Z-1.85))}
 BL.push([X0b-.1,X1b+.1,Z0b-.1,Z1b+.3])}
/* pas trawy z drewnianymi słupkami i znakiem zakazu przed budynkiem */
box(14.5,.06,4.2,0x6f8a3a,-26.5,.1,49.8);box(14.5,.05,1.4,0x7a5f40,-26.5,.1,52.6);box(2.4,.06,9.6,0x6f8a3a,-21.2,.1,53.2);{let sd=3;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<200;i++){const side=i%4===3,x=side?-22.3+rn()*2.1:-33.5+rn()*14.5,z=side?48.6+rn()*9:47.9+rn()*4.2,h=.3+rn()*.4,c=[0x5f7a2a,0x7a8a34,0x8a8a3c][i%3];for(let k=0;k<2;k++){const m=box(.06,h,.06,c,x+k*.05,.1+h/2,z+(k-.5)*.05);m.rotation.z=(rn()-.5)*.5}}}
[48.8,50.4,52.1,53.9,55.8,57.8].forEach(z=>{box(.2,1.8,.2,0x8a6238,-20.4,.9,z);box(.3,.22,.3,0x9aa0a4,-20.4,.11,z)});
/* siatka rozpięta między drewnianymi słupkami */
{const Z0s=47.6,Z1s=57.8,Ls=Z1s-Z0s,mt=TL(64,64,g=>{g.strokeStyle='rgba(150,158,165,.95)';g.lineWidth=3;g.strokeRect(0,0,64,64);g.lineWidth=1.5;g.beginPath();g.moveTo(32,0);g.lineTo(32,64);g.moveTo(0,32);g.lineTo(64,32);g.stroke()});
 mt.wrapS=mt.wrapT=THREE.RepeatWrapping;mt.repeat.set(Ls/.4,1.5/.4);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(Ls,1.5),new THREE.MeshBasicMaterial({map:mt,transparent:true,side:2,alphaTest:.3}));m.position.set(-20.4,.95,(Z0s+Z1s)/2);m.rotation.y=Math.PI/2;scene.add(m);
 [.2,1.7].forEach(y=>box(.04,.04,Ls,0x6b7075,-20.4,y,(Z0s+Z1s)/2));BL.push([-20.55,-20.25,Z0s,Z1s]);
 /* słupek przy początku budynku i krótki odcinek siatki do samego narożnika – bez przerwy */
 box(.2,1.8,.2,0x8a6238,-20.4,.9,Z0s);box(.3,.22,.3,0x9aa0a4,-20.4,.11,Z0s);
 const mt2=mt.clone();mt2.needsUpdate=true;mt2.repeat.set(.6/.4,1.5/.4);const m2=new THREE.Mesh(new THREE.PlaneGeometry(.6,1.5),new THREE.MeshBasicMaterial({map:mt2,transparent:true,side:2,alphaTest:.3}));m2.position.set(-20.7,.95,Z0s);scene.add(m2);
 [.2,1.7].forEach(y=>box(.6,.04,.04,0x6b7075,-20.7,y,Z0s));BL.push([-21,-20.4,Z0s-.12,Z0s+.12])}
pln(.5,.5,TL(128,128,g=>{g.fillStyle='#fff';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.fillStyle='#1f4fb5';g.beginPath();g.arc(64,64,52,0,7);g.fill();g.strokeStyle='#d6212a';g.lineWidth=12;g.beginPath();g.arc(64,64,52,0,7);g.stroke();g.beginPath();g.moveTo(28,28);g.lineTo(100,100);g.moveTo(100,28);g.lineTo(28,100);g.stroke()}),-20.4,1.3,57.92,0);

/* --- parking przy betonowym płocie firmy z autobusami: bez malowanych linii, dwa ciemne auta (Golf, Opel) zaparkowane
   TYŁEM do płotu (prostopadle, przodem na zachód). Miejsca jest ok. 3,6 m między płotem a pasem busa/TIR-a (x≈-8,6…-9,3),
   więc auta są krótsze (3,6 m) – przód może minimalnie wchodzić na skraj pasa. --- */
/* Korekta materiałów modeli aut GLB: zachowuje mapy/tekstury, ale rozjaśnia zbyt ciemne materiały. */
/* Dwa auta przy betonowym płocie – rzeczywiste modele GLB z folderu parking. */
function parkRepoModel(file,x,z,len){
 const rig=new THREE.Group();rig.position.set(x,.07,z);rig.rotation.y=Math.PI;scene.add(rig);
 (window.__DYN=window.__DYN||[]).push(rig);
 BL.push([x-len/2+.1,x+len/2-.1,z-.9,z+.9]);
 window.ghLoadGLBRaw('parking',file).then(g=>{
  if(!g||!g.scene)return;
  try{
   const root=g.scene;
   /* Delikatnie rozjaśniamy wyłącznie Audi; tekstury pozostają przypięte do materiałów. */
   if(file==='audi_a4_b8.glb')root.traverse(o=>{if(o.isMesh){const mats=Array.isArray(o.material)?o.material:[o.material];const meshName=(o.name||'').toLowerCase();const bodyMesh=/(body|paint|carbody|exterior|karoser|nadwoz|lakier)/.test(meshName);mats.forEach(m=>{if(!m||!m.color)return;const matName=(m.name||'').toLowerCase();const paintMat=/(paint|body|carpaint|exterior|lakier|nadwoz)/.test(matName);const opaque=!m.transparent&&(m.opacity===undefined||m.opacity>.92)&&!m.transmission;const metallic=(m.metalness||0)>.35;if(opaque&&(bodyMesh||paintMat||(metallic&&!/(glass|window|tire|tyre|rubber|wheel|chrome|grille|light|lamp)/.test(meshName+' '+matName)))){m.color.multiplyScalar(1.12);m.needsUpdate=true;}})}});
   root.updateMatrixWorld(true);
   const box=new THREE.Box3().setFromObject(root),sx=box.max.x-box.min.x,sz=box.max.z-box.min.z;
   const longZ=sz>sx,modelLen=Math.max(sx,sz),modelWidth=Math.min(sx,sz);
   const targetWidth=1.82,targetHeight=1.55;
   const kLen=len/Math.max(.1,modelLen),kWidth=targetWidth/Math.max(.1,modelWidth),kHeight=targetHeight/Math.max(.1,box.max.y-box.min.y);
   const inner=new THREE.Group();inner.position.set(-(box.max.x+box.min.x)/2,-box.min.y,-(box.max.z+box.min.z)/2);inner.add(root);
   const body=new THREE.Group();body.add(inner);/* Oś długości obu GLB ustawiona jak w Oplu: wzdłuż osi X, oba auta równolegle. */body.rotation.y=longZ?Math.PI/2:0;body.scale.set(longZ?kWidth:kLen,kHeight,longZ?kLen:kWidth);rig.add(body);
  }catch(e){console.warn('Parking GLB:',file,e)}
 }).catch(e=>console.warn('Parking GLB:',file,e));
}
/* Samochody ustawione ciasniej w jednym rzędzie przy Oplu Szymona.
   Zmniejszone przerwy miedzy autami, pozostawiony bezpieczny luz na obrys nadwozia. */
parkRepoModel('audi_a4_b8.glb',-6.2,52.1,4.55);
parkRepoModel('volvo_v60_polestar_2013.glb',-6.2,55.0,4.65);
/* --- 2 auta we wnęce między biurem a budynkiem sto (za siatkowym płotem, przodem na zachód; drzewa z tego miejsca usunięte) --- */
window.__mkCar=mkCar;/* te dwa auta przyjeżdżają teraz rano – patrz DOJAZDY */

/* --- „tu parkują klienci i inni ludzie”: wzdłuż płotu firmy z autobusami i pod płotem sąsiada --- */

/* (środek placu pusty – bez dodatkowych aut, jak na rendrze) */

/* --- inna firma z autobusami (na prawo od bramy): płyty betonowe, autobus wystaje nad płot --- */
fenceC(-4.0,37.2,-4.0,59,2.0);fenceC(-4.0,37.2,6.4,37.2,2.0);fenceC(6.4,37.2,6.4,59,2.0);fenceC(-4.0,59,6.4,59,2.0,(x,z)=>x>-1.5&&x<1.2);
BL.push([-4.15,-3.85,37.1,59.1],[-4.0,6.5,37.05,37.35],[6.25,6.55,37.1,59.1],[-4.0,-1.4,58.85,59.15],[1.2,6.5,58.85,59.15]);
box(.3,.2,.3,0x2a2f35,-1.4,.1,59);box(.3,.2,.3,0x2a2f35,1.2,.1,59);
function mkCoach(){const g=new THREE.Group(),b=(w,h,d,col,x,y,z)=>box(w,h,d,col,x,y,z,g);
 b(12,3.0,2.5,0x16181b,0,2.0,0);b(12,.16,2.5,0xf2f2f0,0,3.58,0);b(12,.5,2.55,0xf2f2f0,0,.75,0);
 b(.05,1.3,2.3,0x0d0f12,6.03,2.7,0);b(.06,.7,2.3,0xf2f2f0,6.03,1.5,0);b(1.8,.3,1.5,0xe4e6e6,-1,3.78,0);
 [-1,1].forEach(e=>{b(.12,.5,.1,0xf2f2f0,5.6,2.4,e*1.4);[-4,-3,3.8].forEach(d=>cyl(.52,.3,0x141414,d,.52,e*1.2,g,Math.PI/2))});
 const tx=TL(1024,256,g2=>{g2.fillStyle='#16181b';g2.fillRect(0,0,1024,256);g2.fillStyle='#f2f2f0';g2.fillRect(0,0,1024,8);
  g2.fillStyle='#232b33';g2.fillRect(0,8,1024,44);for(let i=1;i<9;i++){g2.fillStyle='#16181b';g2.fillRect(i*113,8,6,44)}
  g2.fillStyle='#f2f2f0';g2.beginPath();g2.moveTo(0,125);g2.quadraticCurveTo(250,95,520,115);g2.quadraticCurveTo(800,140,1024,70);g2.lineTo(1024,48);g2.lineTo(0,48);g2.fill();
  g2.fillStyle='#10a79d';g2.font='italic bold 62px Arial,sans-serif';g2.textAlign='left';g2.fillText('Polonus',300,108)});
 [[-1,Math.PI],[1,0]].forEach(([e,ry])=>{const m2=new THREE.Mesh(new THREE.PlaneGeometry(11.9,3.0),new THREE.MeshBasicMaterial({map:tx}));m2.position.set(0,2.0,e*1.27);m2.rotation.y=ry;g.add(m2)});
 return g}
{const g=mkCoach();g.position.set(-1.9,.07,47);g.rotation.y=-Math.PI/2;scene.add(g)}
{const g=mkCoach();g.position.set(3.6,.07,52);g.rotation.y=-Math.PI/2+.03;scene.add(g)}
box(2.4,2.5,2.2,0xd8d6cf,-2.7,1.25,40);

/* --- droga pod firmą z autobusami + dojazd z południa --- */
box(140,.04,12,0x9d9a90,0,.005,65);box(12,.04,44,0x9d9a90,4,.005,93);
for(let x=-66;x<66;x+=6)box(2.4,.01,.18,0xe8d34a,x,.05,65);
/* --- drzewa, slup, znaki 5 km/h, logo sto, tlo --- */
{const tr=(x,z,r,h)=>{cyl(.22,h,0x5a4330,x,h/2,z);const m=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),new THREE.MeshLambertMaterial({color:[0x5f9a3a,0x6aa83f,0x558f35][Math.abs(Math.round(x+z))%3]}));m.position.set(x,h+r*.6,z);m.scale.y=.85;scene.add(m)};
 [[-33,41,2.3]].forEach(([x,z,r])=>tr(x,z,r,2.6));
 /* plot siatkowy na granicy dzialki (za trawnikiem, od zachodu) */
 {const Z0f=36.4,Z1f=44,XF=-29.8,Lf=Z1f-Z0f,mt=TL(64,64,g=>{g.clearRect(0,0,64,64);g.strokeStyle='rgba(150,158,165,.95)';g.lineWidth=3;g.strokeRect(0,0,64,64);g.lineWidth=1.5;g.beginPath();g.moveTo(32,0);g.lineTo(32,64);g.moveTo(0,32);g.lineTo(64,32);g.stroke()});
  mt.wrapS=mt.wrapT=THREE.RepeatWrapping;mt.repeat.set(Lf/.4,1.8/.4);
  const pm=new THREE.Mesh(new THREE.PlaneGeometry(Lf,1.8),new THREE.MeshBasicMaterial({map:mt,transparent:true,side:2,alphaTest:.3}));pm.position.set(XF,1.05,(Z0f+Z1f)/2);pm.rotation.y=Math.PI/2;scene.add(pm);
  for(let z=Z0f;z<=Z1f+.01;z+=2.15)cyl(.05,2.0,0x6b7075,XF,1.0,z);
  box(.06,.06,Lf,0x6b7075,XF,1.95,(Z0f+Z1f)/2);BL.push([XF-.2,XF+.2,Z0f,Z1f])}
 cyl(.13,8.5,0x1b1b1b,-13.6,4.25,35.2);box(1.3,.08,.08,0x1b1b1b,-13.6,8.2,35.2);box(.9,.06,.06,0x1b1b1b,-13.6,7.7,35.2);
 const rg=(g,t)=>{g.fillStyle='#fff';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.strokeStyle='#d6212a';g.lineWidth=14;g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.fillStyle='#111';g.font='bold 78px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,64,68)};
 cyl(.04,2.2,0x555a60,-14.9,1.1,36.9);
 pln(.7,1.5,TL(512,1098,g=>{
  const W=512,H=1098;
  g.fillStyle='#f1f1ef';g.fillRect(0,0,W,H);
  /* znak ograniczenia prędkości 5 – zachowany, wyraźny i osobny */
  g.fillStyle='#fff';g.beginPath();g.arc(256,210,190,0,Math.PI*2);g.fill();
  g.strokeStyle='#d7192d';g.lineWidth=34;g.beginPath();g.arc(256,210,166,0,Math.PI*2);g.stroke();
  g.fillStyle='#080808';g.font='900 260px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('5',256,222);
  /* profesjonalna tablica ostrzegawcza – czerwony rant, białe obrzeże i żółte pole */
  g.beginPath();g.moveTo(256,435);g.lineTo(493,1038);g.quadraticCurveTo(500,1060,475,1060);g.lineTo(37,1060);g.quadraticCurveTo(12,1060,19,1038);g.closePath();
  g.fillStyle='#fff';g.fill();
  g.strokeStyle='#d7192d';g.lineWidth=30;g.lineJoin='round';g.stroke();
  g.beginPath();g.moveTo(256,474);g.lineTo(454,1017);g.lineTo(58,1017);g.closePath();g.fillStyle='#ffdf00';g.fill();
  /* czarny, czytelny piktogram wózka widłowego */
  g.save();g.translate(0,0);g.fillStyle='#090909';g.strokeStyle='#090909';g.lineJoin='round';g.lineCap='square';
  // maszt i widły
  g.fillRect(105,585,22,300);g.fillRect(139,600,13,250);
  g.fillRect(91,875,95,14);g.fillRect(91,875,14,48);
  // rama ochronna nad operatorem
  g.fillRect(165,560,16,215);g.fillRect(165,560,150,15);g.fillRect(300,560,15,170);
  // kabina i operator
  g.beginPath();g.moveTo(190,755);g.lineTo(190,665);g.lineTo(215,625);g.lineTo(270,625);g.lineTo(294,665);g.lineTo(294,755);g.closePath();g.fill();
  g.fillStyle='#ffdf00';g.fillRect(207,672,68,72);
  g.fillStyle='#090909';
  // korpus wózka
  g.beginPath();g.moveTo(150,775);g.lineTo(320,775);g.lineTo(350,815);g.lineTo(350,875);g.lineTo(145,875);g.closePath();g.fill();
  g.fillRect(145,845,230,30);
  // koła
  g.beginPath();g.arc(205,886,38,0,Math.PI*2);g.arc(322,886,38,0,Math.PI*2);g.fill();
  // przeciwwaga i widełki
  g.fillRect(345,825,40,50);g.fillRect(95,925,285,14);g.fillRect(95,925,14,34);
  g.restore();
  // podpis w czytelnym polu u dołu trójkąta
  g.fillStyle='#090909';g.textAlign='center';g.textBaseline='middle';
  g.font='900 48px Arial,sans-serif';g.fillText('UWAGA!',256,965);
  g.font='900 34px Arial,sans-serif';g.fillText('WÓZKI WIDŁOWE',256,1005);
 }),-14.9,1.85,36.95,0);
 cyl(.05,2.8,0x555a60,-4.8,1.4,37.6);
 pln(.85,.85,TL(128,128,g=>rg(g,'5')),-4.8,2.85,37.65,0);
 pln(.95,.6,TL(256,160,g=>{g.fillStyle='#f4f4f2';g.fillRect(0,0,256,160);g.strokeStyle='#111';g.lineWidth=6;g.strokeRect(3,3,250,154);g.fillStyle='#111';g.font='bold 34px Arial,sans-serif';g.textAlign='center';g.fillText('UWAGA !',128,60);g.font='bold 30px Arial,sans-serif';g.fillText('Wózki widłowe',128,112)}),-4.8,2.1,37.65,0);
 /* logo sto na dachu szarego budynku + tablica przy drodze */
 const stoT=(w,h)=>TL(900,Math.round(900*h/w),g=>{
  const H=Math.round(900*h/w);
  g.fillStyle='#fff';g.fillRect(0,0,900,H);
  g.fillStyle='#f2d000';g.fillRect(0,0,900,Math.min(24,H));
  g.fillStyle='#333';g.font='900 250px Arial,sans-serif';g.textAlign='left';g.textBaseline='middle';g.fillText('sto',55,H*.40);
  g.fillStyle='#f2d000';g.fillRect(500,H*.20,330,H*.38);
  g.fillStyle='#333';g.font='bold 62px Arial,sans-serif';g.fillText('BUDUJ ŚWIADOMIE',58,H*.78);
  g.fillStyle='#555';g.font='bold 38px Arial,sans-serif';g.fillText('ELEWACJE • WNĘTRZA • AKUSTYKA',58,H*.92);
 });
 pln(3.4,1.1,stoT(3.4,1.1),-26,6.25,33.58,0);cyl(.05,.7,0x555a60,-27.2,5.9,33.5);cyl(.05,.7,0x555a60,-24.8,5.9,33.5);
 pln(1.7,2.7,TL(512,810,g=>{
  const W=512,H=810;
  g.fillStyle='#fff';g.fillRect(0,0,W,H);
  g.fillStyle='#f2d000';g.fillRect(0,0,W,22);
  g.fillStyle='#333';g.font='900 145px Arial,sans-serif';g.textBaseline='middle';g.fillText('sto',28,112);
  g.fillStyle='#f2d000';g.fillRect(310,55,175,105);
  g.fillStyle='#333';g.font='bold 43px Arial,sans-serif';g.fillText('BUDUJ ŚWIADOMIE',26,215);
  g.fillStyle='#555';g.font='bold 34px Arial,sans-serif';
  const lines=['OCIEPLENIA I ELEWACJE','FARBY I TYNKI','WNĘTRZA I DEKORACJE','SYSTEMY AKUSTYCZNE','LAKIERY I LAZURY','OCHRONA BETONU'];
  lines.forEach((t,i)=>{
   const y=290+i*66;g.fillStyle=i%2?'#f1f1ed':'#fafafa';g.fillRect(18,y-39,476,52);
   g.fillStyle='#444';g.fillText(t,32,y);
  });
  g.fillStyle='#f2d000';g.fillRect(0,710,W,100);
  g.fillStyle='#333';g.font='bold 33px Arial,sans-serif';g.textAlign='center';g.fillText('ELEWACJE • WNĘTRZA • AKUSTYKA',256,750);
  g.font='bold 27px Arial,sans-serif';g.fillText('www.sto.pl',256,788);
 }),-23.6,2.55,34.6,0);
 cyl(.06,2.4,0x555a60,-24.3,1.2,34.55);cyl(.06,2.4,0x555a60,-22.9,1.2,34.55);
 /* tlo: maszt radiowy, bloki, wiatrak */
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>cyl(.13,22,0x8a8f94,-25+sx*.7,11,-38+sz*.7));
 for(let y=2;y<22;y+=2.5)box(1.6-y*.03,.09,1.6-y*.03,0xc9372c,-25,y,-38);
 box(8,18,8,0xd2c7aa,-18.5,9,-88);box(8,18,8,0xdcd2b4,-7,9,-88);box(8,26,8,0xe8ecf0,32,13,-88);
 cyl(.5,26,0xeeeeee,22,13,-78);[0,2.1,4.2].forEach(a=>{const bl=box(.25,9,.1,0xf4f4f4,22,26,-77.4);bl.geometry.translate(0,4.5,0);bl.rotation.z=a})}

}catch(e){try{console.warn('parking:',e)}catch(_){}}})();

/* ===== OPTYMALIZACJA: scalenie statycznej scenerii (tysiące osobnych brył → kilkanaście siatek) ===== */
function disposeObj(o){o.traverse(c=>{if(c.geometry)c.geometry.dispose();if(c.material){const ms=Array.isArray(c.material)?c.material:[c.material];ms.forEach(m=>{if(m.map)m.map.dispose();m.dispose()})}})}
function mergeStatic(){
 const dyn=new Set([...WK.map(w=>w.o),...FKS.map(f=>f.fk),bus,tir,lemar,hds,playerAvatar,cam,...(window.__DYN||[])]);
 scene.updateMatrixWorld(true);
 const list=[],walk=o=>{if(dyn.has(o)||!o.visible)return;
  if(o.isMesh&&!o.isInstancedMesh){const m=o.material;
   if(!Array.isArray(m)&&m.isMeshLambertMaterial&&!m.vertexColors&&!m.map&&!m.transparent&&m.opacity===1&&!(m.emissive&&m.emissive.getHex())&&o.geometry&&o.geometry.attributes.position&&o.geometry.attributes.normal)list.push(o)}
  o.children.forEach(walk)};
 walk(scene);
 const CELL=24,buckets=new Map(),v=new THREE.Vector3(),n=new THREE.Vector3(),nm=new THREE.Matrix3();
 list.forEach(o=>{
  const mw=o.matrixWorld,key=Math.floor(mw.elements[12]/CELL)+'|'+Math.floor(mw.elements[14]/CELL)+'|'+o.material.side;
  let b=buckets.get(key);if(!b){b={side:o.material.side,pos:[],nor:[],col:[],idx:[],n:0};buckets.set(key,b)}
  const g=o.geometry,pa=g.attributes.position,na=g.attributes.normal,c=o.material.color,flip=mw.determinant()<0;
  nm.getNormalMatrix(mw);
  for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(mw);n.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();
   b.pos.push(v.x,v.y,v.z);b.nor.push(n.x,n.y,n.z);b.col.push(c.r,c.g,c.b)}
  const ix=g.index;
  if(ix){for(let i=0;i<ix.count;i+=3){const a=ix.getX(i),bb=ix.getX(i+1),cc=ix.getX(i+2);flip?b.idx.push(b.n+a,b.n+cc,b.n+bb):b.idx.push(b.n+a,b.n+bb,b.n+cc)}}
  else{for(let i=0;i<pa.count;i+=3)flip?b.idx.push(b.n+i,b.n+i+2,b.n+i+1):b.idx.push(b.n+i,b.n+i+1,b.n+i+2)}
  b.n+=pa.count});
 const mats={};
 buckets.forEach(b=>{
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(b.pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.nor,3));g.setAttribute('color',new THREE.Float32BufferAttribute(b.col,3));
  g.setIndex(new THREE.BufferAttribute(b.n>65535?new Uint32Array(b.idx):new Uint16Array(b.idx),1));g.computeBoundingSphere();
  const mt=mats[b.side]||(mats[b.side]=new THREE.MeshLambertMaterial({vertexColors:true,side:b.side})),m=new THREE.Mesh(g,mt);
  m.matrixAutoUpdate=false;scene.add(m)});
 list.forEach(o=>{o.parent.remove(o);o.geometry.dispose();o.material.dispose()});
 try{window.__dbg&&console.log('mergeStatic: '+list.length+' brył → '+buckets.size+' siatek')}catch(e){}}
/* Beton i czarne płyty są wyłącznie oznaczeniami wizualnymi — bez podnoszenia obiektów. */
mergeStatic();
/* ===== SZYMON: po zamówieniu Sebusa leci do giętarki i wygina parapety, potem wraca na stanowisko ===== */
const SZ={ph:'idle',t:0,k:null,n:0,left:0,hold:0,rot:0};
function szStart(k,n){const w=WK[0];SZ.k=k;SZ.n=n;SZ.left=n;SZ.ph='go';SZ.t=0;SZ.carry=0;w.tx=(typeof SZ_BEND!=='undefined'?SZ_BEND[0]:20.2);w.tz=(typeof SZ_BEND!=='undefined'?SZ_BEND[1]:16.8);w.path=null;w.pathIndex=0;w.stuck=0;w.retryPath=0;w._szStall=0}
(window.__ANIM=window.__ANIM||[]).push(dt=>{
 if(SZ.ph==='idle'){szAuto(dt);return}
 const w=WK[0];if(w.o.userData.stun>0)return;
 SZ.t+=dt;
 if(SZ.ph==='go'){const arr=workerGo(w,dt,3.2);if(arr){SZ.ph='bend';SZ.t=0;SZ.hold=.4;w.o.rotation.y=0}}
 else if(SZ.ph==='bend'){
  w.o.position.y=WORKER_GROUND_OFFSET+(window.__ch?window.__ch(w.o.position.x,w.o.position.z):0);SZ.hold-=dt;
  if(SZ.hold<=0){
   if(SZ.left>0){SZ.left--;const f='f'+SZ.k.split('|')[1];if(S.stock[f]>0){S.stock[f]--;SZ.carry++;WPEND[SZ.k]=(WPEND[SZ.k]||0)+1;S.score+=5;S.bp=1;bendSnd()}SZ.hold=1.3}
   else{szOut(w);toast('Szymon zagiął parapety dla Sebusa – odbierz je z „Gotowe obróbki”.')}}}
 else if(SZ.ph==='out'){const arr=Math.hypot(w.tx-w.o.position.x,w.tz-w.o.position.z)<.9?true:workerGo(w,dt,3.2);
  if(arr){S.bin[SZ.k]=(S.bin[SZ.k]||0)+SZ.carry;WPEND[SZ.k]=Math.max(0,(WPEND[SZ.k]||0)-SZ.carry);S.score+=3*SZ.carry;SZ.carry=0;if(w.cb)w.cb.visible=false;tone(240,.1,'triangle',.1);szBack(w)}}
 else if(SZ.ph==='back'){const arr=workerGo(w,dt,3.2);
  if(arr){w.o.position.y=WORKER_GROUND_OFFSET;w.o.rotation.y=SZ.rot;SZ.ph='idle'}}
});
/* ===== SEBUS (SEBMAR): 2 × dziennie =====
   07:05 – zamawia obróbki dekarskie, wyjmuje z auta parapety, Szymon mu je podgina, ładuje, płaci w biurze i odjeżdża
   11:00 – Szymon pokazuje mu paletę z obróbkami, Sebuś zanosi je do auta i odjeżdża */
const SEB={ph:'idle',car:null,p:null,w:null,path:null,seg:0,t:0,bl:null,sp:null,szRot:0};
/* Sebmar parkuje równolegle do osi x (przodem na zachód), poza pasem busa/TIR-a */
const SEB_IN=[[50,63.5],[.5,64],[-4,63.5],[-7.8,62.2],[-9.3,58.5],[-9.3,34],[-9.3,29],[-10.0,26.6],[-11.4,26],[-12.7,26]];
const SEB_OUT=[[-12.7,26],[-10.6,26],[-9.3,29],[-9.3,34],[-9.3,58.5],[-7.8,62.2],[-4,63.5],[.5,64],[50,63.5]];
function mkSebCar(){
 const g=new THREE.Group(),pg=new THREE.Group();g.add(pg);const b=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,pg),C=0x2a4b8d,GL=0x2c3a46,BK=0x1b1d20;
 b(4.3,.62,1.8,C,0,.63,0);b(2.5,.5,1.62,C,-.2,1.19,0);b(2.5,.06,1.64,C,-.2,1.47,0);
 [-1,1].forEach(e=>{b(1.95,.34,.02,GL,-.25,1.2,e*.82);b(.08,.4,.03,BK,-.25,1.2,e*.83);
  b(.05,.14,.38,0xfff2b0,2.16,.82,e*.62);b(.05,.14,.3,0xc0271f,-2.16,.82,e*.66);
  [-1.35,1.35].forEach(d=>{cyl(.34,.22,0x141414,d,.34,e*.82,pg,Math.PI/2);cyl(.19,.24,0xc9ced2,d,.34,e*.82,pg,Math.PI/2)})});
 b(.04,.34,1.4,GL,1.0,1.2,0);b(.04,.34,1.4,GL,-1.5,1.2,0);
 b(.2,.3,1.8,BK,2.15,.45,0);b(.2,.3,1.8,BK,-2.15,.45,0);
 label('SEBMAR – dachy','#1f3b6b',.3,0,2.3,0,g);
 g.visible=false;scene.add(g);sebFord(g,pg);return g}
/* Sebmar jezdzi takim samym Fordem Transit Connect jak Marcin (model TRANSIT_RAW), ale z oklejeniem SebMar:
   boki: "blaty parapety", telefon, logo + zdjecie, dane firmy, www; tyl: logo + www. Do czasu wczytania modelu zostaje auto proceduralne. */
const SEBMAR_IMG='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';
function sebFord(g,pg){
 if(!window.TRANSIT_RAW){setTimeout(()=>sebFord(g,pg),500);return}
 try{const LEN=4.4,root=window.TRANSIT_RAW.clone(true),box3=new THREE.Box3().setFromObject(root),k=LEN/Math.max(box3.max.x-box3.min.x,box3.max.z-box3.min.z);
  const inner=new THREE.Group();inner.position.set(-(box3.max.x+box3.min.x)/2,-(box3.max.y+box3.min.y)/2,-(box3.max.z+box3.min.z)/2);inner.add(root);
  const car=new THREE.Group();car.add(inner);car.rotation.y=Math.PI/2;car.scale.setScalar(k);car.position.y=.16+k*(box3.max.y-box3.min.y)/2; /* lekko podniesione zawieszenie – koła nie wchodzą w posadzkę */
  /* tablice rejestracyjne */
  {const PLATE='ZS 7SEBM',cv=document.createElement('canvas');cv.width=1024;cv.height=224;const c=cv.getContext('2d');
   c.fillStyle='#fbfbf8';c.fillRect(0,0,1024,224);c.strokeStyle='#111';c.lineWidth=7;c.strokeRect(5,5,1014,214);
   c.fillStyle='#0b3f9e';c.fillRect(5,5,92,214);c.fillStyle='#fff';c.font='bold 44px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('PL',51,170);
   c.strokeStyle='#fc0';c.lineWidth=4;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.beginPath();c.arc(51+26*Math.cos(a),66+26*Math.sin(a),3,0,7);c.stroke()}
   c.fillStyle='#111';c.font='bold 170px "Arial Narrow",Arial,sans-serif';c.fillText(PLATE,562,120);
   const tex=new THREE.CanvasTexture(cv);
   const plate=(pz,py,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.58,.125),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.position.set(0,py,pz);m.rotation.y=ry;inner.add(m)};
   plate(2.32,.5,0);plate(-2.29,.5,Math.PI)}
  g.remove(pg);g.add(car);
  const img=new Image();
  img.onload=()=>{try{
   const aniso=t=>{try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}return t};
   /* zdjecie z miekko wygaszonymi krawedziami */
   const soft=(()=>{const W=img.width,H=img.height,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.drawImage(img,0,0);
    c.globalCompositeOperation='destination-in';const f=.12;
    let gr=c.createLinearGradient(0,0,W,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(f,'#000');gr.addColorStop(1-f,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(0,0,W,H);
    gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(f,'#000');gr.addColorStop(1-f,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(0,0,W,H);return cv})();
   const DARK='#2b2f33',BLUE='#2a9fd0';
   const phone=(c,x,y,fs)=>{c.strokeStyle=BLUE;c.lineWidth=fs*.07;c.beginPath();c.arc(x,y,fs*.42,0,7);c.stroke();c.fillStyle=BLUE;c.font=(fs*.55)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('✆',x,y+2);
    c.textAlign='left';c.font='600 '+fs+'px "Segoe UI",Arial,sans-serif';c.fillText('91 464 38 51',x+fs*.65,y+fs*.04)};
   /* bok: front=+1 -> przod auta po prawej stronie obrazka (jak na zdjeciu), -1 -> po lewej */
   const side=front=>{
    const W=2048,H=700,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
    /* Czysta, czytelna okleina – trzy wyraźne strefy, bez nakładania tekstu na zdjęcie. */
    c.fillStyle='#f8fbfd';c.fillRect(0,0,W,H);
    c.fillStyle='#249fce';c.fillRect(0,0,W,18);c.fillRect(0,H-18,W,18);
    c.fillStyle='#173e68';c.font='bold 150px "Segoe UI",Arial,sans-serif';c.textAlign='left';c.textBaseline='middle';
    c.fillText('SEB-MAR',90,190);
    c.fillStyle='#34495e';c.font='600 88px "Segoe UI",Arial,sans-serif';c.fillText('BLACHY • PARAPETY',94,310);
    const pw=360,ph=pw*img.height/img.width;c.drawImage(soft,img,820,70,pw,Math.min(ph,430));
    c.fillStyle='#249fce';c.font='bold 112px "Segoe UI",Arial,sans-serif';c.textAlign='right';c.fillText('91 464 38 51',1950,220);
    c.fillStyle='#34495e';c.font='italic 64px "Segoe UI",Arial,sans-serif';c.fillText('www.sebmar-parapety.pl',1950,345);
    c.fillStyle='#647786';c.font='44px "Segoe UI",Arial,sans-serif';c.fillText('Szczecin • obróbki dekarskie',1950,440);
    return aniso(new THREE.CanvasTexture(cv))
   };
   const rear=(()=>{const W=1024,H=560,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
    const lw=320,lh=lw*203/267;c.drawImage(img,0,9,267,203,(W-lw)/2,20,lw,lh);
    c.fillStyle=DARK;c.textAlign='center';c.textBaseline='middle';c.font='500 64px "Segoe UI",Arial,sans-serif';c.fillText('blaty • parapety',W/2,lh+70);
    phone(c,W/2-250,lh+165,70);
    c.fillStyle=DARK;c.font='italic 46px "Segoe UI",Arial,sans-serif';c.textAlign='center';c.fillText('www.sebmar-parapety.pl',W/2,lh+250);
    return aniso(new THREE.CanvasTexture(cv))})();
   const decal=(w,h,tex,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:false}));m.position.set(x,y,z);m.rotation.y=ry;inner.add(m)};
   /* x=+0.92: lewa krawedz obrazka to przod (+z); x=-0.92: lewa krawedz to tyl */
   decal(3.0,.92,side(-1),.92,1.02,-.8,Math.PI/2);
   decal(3.0,.92,side(1),-.92,1.02,-.8,-Math.PI/2);
   decal(1.3,.71,rear,0,.85,-2.29,Math.PI)}catch(e){console.error('Sebmar oklejenie:',e)}};
  img.src='data:image/webp;base64,'+SEBMAR_IMG}catch(e){console.error('Sebmar Ford:',e)}}
const sebClr=()=>{if(SEB.sp&&SEB.p){SEB.p.remove(SEB.sp);SEB.sp.material.map.dispose();SEB.sp.material.dispose()}SEB.sp=null};
function sebAhead(dist){const P_=SEB.path,c=SEB.car;let x=c.position.x,z=c.position.z,i=SEB.seg+1,rem=dist,fx=1,fz=0;
 while(i<P_.length){const dx=P_[i][0]-x,dz=P_[i][1]-z,d=Math.hypot(dx,dz);if(d>1e-4){fx=dx/d;fz=dz/d}if(rem<=d)return[x+fx*rem,z+fz*rem,fx,fz];rem-=d;x=P_[i][0];z=P_[i][1];i++}
 return[x,z,fx,fz]}
function sebMove(dt,sp){
 const P_=SEB.path,c=SEB.car;if(SEB.seg>=P_.length-1)return 1;
 const [tx,tz]=P_[SEB.seg+1],dx=tx-c.position.x,dz=tz-c.position.z,d=Math.hypot(dx,dz),s=Math.min(d,sp*dt);
 if(d>.001){
  /* Sebmar zatrzymuje się przed autem, TIR-em, busem, wózkiem i każdą postacią na drodze */
  if(TRAF.holdAlong('seb',[2.2,.95],[c.position.x,c.position.z,Math.cos(c.rotation.y),-Math.sin(c.rotation.y)],sebAhead,sp,dt))return 0;
  c.position.x+=dx/d*s;c.position.z+=dz/d*s;let df=Math.atan2(-dz,dx)+((SEB.rev&&SEB.seg===0)?Math.PI:0)-c.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));c.rotation.y+=df*Math.min(1,dt*6)}
 if(d-s<.02)SEB.seg++;
 return SEB.seg>=P_.length-1?1:0}
function sebPlan(path,rev){SEB.path=path;SEB.seg=0;SEB.rev=!!rev;const c=SEB.car;c.position.set(path[0][0],0,path[0][1]);c.rotation.y=Math.atan2(-(path[1][1]-path[0][1]),path[1][0]-path[0][0])+(rev?Math.PI:0)}
const SEB_PAL={x:12,z:21.4,sx:10.5,sz:21.4,g:null,items:[]};
const SEB_SZ=[22.4,16.1],SEB_AT_SZ=[21.2,16.2],SEB_BEND=[20.2,16.8],SEB_DESK=[-13.4,1.25];
function sebProp(o,kind){/* parapety płaskie / podgięte albo obróbki niesione przed sobą */
 setCarry(o,null);if(!kind)return;
 const p=new THREE.Group(),col=kind==='obr'?0x6b4036:0x9aa4ad,L=kind==='obr'?1.9:1.5;
 for(let i=0;i<(kind==='obr'?5:4);i++){
  const m=new THREE.Mesh(new THREE.BoxGeometry(L,.025,.22),M(i%2?col:0x7d8894));m.position.set(0,i*(kind==='flat'?.035:.07),0);p.add(m);
  if(kind!=='flat'){const lip=new THREE.Mesh(new THREE.BoxGeometry(L,.065,.02),M(col));lip.position.set(0,i*.07-.03,.11);p.add(lip)}}
 p.position.set(0,1.02+(o.userData.walkRig?.41:0),.5);o.add(p);o.userData.carry='seb-'+kind;o.userData.carryPose={l:[-1.15,.03],r:[-1.15,-.03]};o.userData.carryProp=p}
function sebPalShow(){
 if(SEB_PAL.g)return;
 const g=new THREE.Group();g.position.set(SEB_PAL.x,0,SEB_PAL.z);SEB_PAL.items=[];
 box(1.1,.14,2.1,0xc8a56c,0,.09,0,g);
 for(let i=0;i<6;i++)SEB_PAL.items.push(box(.24,.07,1.9,i%2?0x6b4036:0x7d8894,-.27+(i%3)*.27,.2+Math.floor(i/3)*.09,0,g));
 label('Obróbki – SEBMAR','#1f3b6b',.4,0,1.2,0,g);scene.add(g);SEB_PAL.g=g}
function sebPalHide(){if(SEB_PAL.g){scene.remove(SEB_PAL.g);disposeObj(SEB_PAL.g);SEB_PAL.g=null;SEB_PAL.items=[]}}
const sebFace=(a,x,z)=>{a.rotation.y=Math.atan2(x-a.position.x,z-a.position.z)};
const sebW=o=>({o,tx:o.position.x,tz:o.position.z,path:null,pathIndex:0,stuck:0,retryPath:0});
/* kroki scenariusza (generatory): każde yield = jedna klatka, zwraca dt */
function* sebWait(sec){for(let t=0;t<sec;)t+=yield}
function* sebGo(...legs){/* [postać, x, z, prędkość] – idą jednocześnie */
 const L=legs.map(([w,x,z,sp])=>{w.tx=x;w.tz=z;w.path=null;w.pathIndex=0;w.stuck=0;w.retryPath=0;return{w,x,z,sp,t:0,ok:false}});
 while(L.some(l=>!l.ok)){const dt=yield;
  L.forEach(l=>{if(l.ok||l.w.o.userData.stun>0)return;l.t+=dt;
   if(l.w.tx!==l.x||l.w.tz!==l.z){l.w.tx=l.x;l.w.tz=l.z;l.w.path=null;l.w.pathIndex=0}
   l.ok=workerGo(l.w,dt,l.sp);
   if(!l.ok&&l.t>60){if(wFree(l.x,l.z)){l.w.o.position.x=l.x;l.w.o.position.z=l.z}l.ok=true}
   if(l.ok)l.w.o.position.y=0})}}
function* sebSay(msg,sec){sebClr();SEB.sp=customerTalk(SEB.p,msg);yield* sebWait(sec||3.6);sebClr()}
function* szSay(msg,sec){const w=WK[0];w.forceMsg=msg;workerTalk(w);w.talkNext=25;yield* sebWait(sec||3.6)}
function sebClaimSz(){/* Szymon przerywa to, co robi, i zajmuje się klientem */
 const w=WK[0];
 if(SZ.carry>0){S.bin[SZ.k]=(S.bin[SZ.k]||0)+SZ.carry;WPEND[SZ.k]=Math.max(0,(WPEND[SZ.k]||0)-SZ.carry);SZ.carry=0}
 if(w.job&&w.job.type!=='fkIssue')endJob(w);
 SZ.say=0;if(w.cb)w.cb.visible=false;setCarry(w.o,null);SZ.ph='seb';SZ.t=0}
function* sebToCar(){const c=SEB.car.position;yield* sebGo([SEB.w,c.x+2.75,c.z,2.4]);sebFace(SEB.p,c.x,c.z)}
function* sebMorning(){
 const sz=WK[0],szw=sebW(sz.o);sebPalHide();
 yield* sebToCar();
 yield* sebSay('Wyjmuję parapety z auta…',2.2);sebProp(SEB.p,'flat');
 sebClaimSz();
 yield* sebGo([SEB.w,...SEB_AT_SZ,2.4],[szw,...SEB_SZ,3.2]);
 sebFace(SEB.p,sz.o.position.x,sz.o.position.z);sebFace(sz.o,SEB.p.position.x,SEB.p.position.z);
 yield* sebSay('Cześć Szymon! Chcę zamówić obróbki dekarskie.');
 yield* szSay('Cześć Sebuś! Zapisane, będą na 11:00.');
 toast('📝 Sebmar zamówił obróbki dekarskie – odbiór o 11:00');ping();
 yield* sebSay('A podegniesz mi te parapety?');
 yield* szSay('Pewnie, dawaj!',2.4);
 sebProp(SEB.p,null);sebProp(sz.o,'flat');
 yield* sebGo([szw,...SEB_BEND,2.6],[SEB.w,SEB_BEND[0]+.9,SEB_BEND[1]-1.7,2]);
 sz.o.rotation.y=0;sebProp(sz.o,null);sebFace(SEB.p,sz.o.position.x,sz.o.position.z);
 for(let i=0;i<5;i++){S.bp=1;bendSnd();for(let t=0;t<1.3;){t+=yield;sz.o.position.y=Math.abs(Math.sin(S.t*14))*.06}}
 sz.o.position.y=0;sebProp(sz.o,'bent');sebFace(sz.o,SEB.p.position.x,SEB.p.position.z);
 yield* szSay('Gotowe, parapety podgięte!',2.6);
 sebProp(sz.o,null);sebProp(SEB.p,'bent');szBack(sz);
 yield* sebSay('Dzięki! Ładuję do samochodu.',2);
 yield* sebToCar();sebProp(SEB.p,null);
 yield* sebSay('Teraz do biura zapłacić.',2.2);
 yield* sebGo([SEB.w,...SEB_DESK,2.6]);
 let clerk=S.npcs.find(n=>n.f==='Marcel'||n.f==='Monika'),tmp=null;
 if(!clerk){tmp=person(0x1a1a2a,'Marcel',0x222222,'#1a2a3a',1,{skin:0xe8b48a,pants:0x224488,shoes:0x151515,beard:true,mustache:true,beardColor:0x222222});tmp.position.set(SEATS[2].x,0,SEATS[2].z);tmp.rotation.y=SEATS[2].r;sitPose(tmp,true,'desk');SEB.tmp=tmp;S.nWZ=Math.max(S.nWZ,30)}
 const co=tmp||clerk.o;sebFace(SEB.p,co.position.x,co.position.z);
 yield* sebSay('Dzień dobry, przyszedłem zapłacić.');
 const rs=customerTalk(co,'Dziękuję, zapłacone. Zapraszamy o 11:00!');SEB.msp=rs;SEB.mo=co;
 S.score+=60;toast('💰 Sebmar zapłacił w biurze (+60 zł)');ping();
 yield* sebWait(3.4);co.remove(rs);rs.material.map.dispose();rs.material.dispose();SEB.msp=SEB.mo=null;
 yield* sebToCar();
 if(tmp){scene.remove(tmp);disposeObj(tmp);SEB.tmp=null}
 sebPalShow()}
function* sebPickup(){
 const sz=WK[0],szw=sebW(sz.o);sebPalShow();
 sebClaimSz();
 yield* sebGo([SEB.w,...SEB_AT_SZ,2.4],[szw,...SEB_SZ,3.2]);
 sebFace(SEB.p,sz.o.position.x,sz.o.position.z);sebFace(sz.o,SEB.p.position.x,SEB.p.position.z);
 yield* sebSay('Szymon, przyjechałem po swoje obróbki.');
 yield* szSay('Chodź, pokażę Ci, gdzie leżą.',2.8);
 yield* sebGo([szw,SEB_PAL.sx,SEB_PAL.sz-1,2.6],[SEB.w,SEB_PAL.sx,SEB_PAL.sz+.2,2.4]);
 sebFace(sz.o,SEB_PAL.x,SEB_PAL.z);sebFace(SEB.p,SEB_PAL.x,SEB_PAL.z);
 sz.o.userData.carry='point';sz.o.userData.carryPose={l:[0,-.16],r:[-1.45,.05]};
 yield* szSay('Tu na palecie – to wszystko Twoje.');
 setCarry(sz.o,null);szBack(sz);
 yield* sebSay('Super, biorę!',1.8);
 SEB_PAL.items.forEach(m=>m.visible=false);sebProp(SEB.p,'obr');
 yield* sebToCar();sebProp(SEB.p,null);sebPalHide();
 yield* sebSay('Załadowane. Na razie!',2.2)}
(window.__ANIM=window.__ANIM||[]).push(dt=>{
 if(SEB.ph==='idle'){
  if(S.seb===undefined||S.sebV!==3){S.sebV=3;S.seb=[{h:7+5/60,done:S.gh>9?1:0,pick:false},{h:11,done:S.gh>12?1:0,pick:true}]}
  const it=S.seb.find(x=>!x.done);
  if(it&&S.gh>=it.h&&!ARG.on&&!(window.__gateBlock&&window.__gateBlock())&&TRAF.start('seb',()=>TRAF.polyPoses(SEB_IN),[2.2,.95])){it.done=1;SEB.pick=!!it.pick;if(!SEB.car)SEB.car=mkSebCar();sebPlan(SEB_IN);SEB.car.visible=true;SEB.ph='drive';toast(SEB.pick?'🚗 Sebus (Sebmar) przyjechał odebrać obróbki.':'🚗 Sebus (Sebmar) przyjechał zamówić obróbki.');tone(420,.25,'square',.08);setTimeout(()=>tone(420,.2,'square',.08),320)}
  return}
 if(SEB.ph==='drive'){
  if(sebMove(dt,SEB.seg>=SEB_IN.length-3?3.5:7)){TRAF.release('seb');
   const c=SEB.car;SEB.pz=c.position.z-2.0;SEB.bl=[c.position.x-2.15,c.position.x+2.15,c.position.z-1.05,c.position.z+1.05];BL.push(SEB.bl);
   const pp=person(0xd2691e,'Sebus (Sebmar)',0x222222,'#6a4a1a');pp.position.set(c.position.x,0,SEB.pz);
   SEB.p=pp;SEB.w=sebW(pp);SEB.w.name='Sebus';SEB.gen=SEB.pick?sebPickup():sebMorning();SEB.gen.next();SEB.ph='visit';tone(300,.1,'triangle',.15)}
  return}
 if(SEB.ph==='visit'){
  if(SEB.gen&&!SEB.gen.next(dt).done)return;
  SEB.gen=null;
  if(TRAF.start('seb',()=>TRAF.polyPoses(SEB_OUT),[2.2,.95])){sebClr();scene.remove(SEB.p);disposeObj(SEB.p);SEB.p=null;SEB.w=null;
   const i=BL.indexOf(SEB.bl);if(i>=0)BL.splice(i,1);SEB.bl=null;
   sebPlan(SEB_OUT,true);SEB.ph='leave';tone(300,.1,'triangle',.15)}
  return}
 if(SEB.ph==='leave'){
  if(sebMove(dt,SEB.seg===0?4:7)){TRAF.release('seb');SEB.car.visible=false;SEB.ph='idle'}}
});
/* ===== ZAŁOGA: pracownicy wyginają blachy na giętarce i wynoszą je na paletę na zewnątrz, rozładowują TIR-a i wydają towar na Busa ===== */
const WPEND={},CARR={};
const binStand=()=>{const b=Z.find(q=>q.kind==='bin');return b?[b.x-1.6,b.z]:[21.1,22]};
function ensureCB(w){if(!w.cb){w.cb=box(.18,.07,.9,0xaab2b8,0,1.0,.42,w.o);w.cb.visible=false}}
function jgo(w,x,z){w.tx=x;w.tz=z;w.path=null;w.pathIndex=0;w.stuck=0;w.retryPath=0}
function jwalk(w,dt,sp,tol){const o=w.o;if(Math.hypot(w.tx-o.position.x,w.tz-o.position.z)<tol){o.position.y=0;return true}workerGo(w,dt,sp);return w.stuck>2.5}
function nearShelf(k,x,z){let b=null,bd=1e9;Z.forEach(q=>{if(q.kind==='shelf'&&q.k===k){const d=Math.hypot(q.x-x,q.z-z);if(d<bd){bd=d;b=q}}});return b||{x,z}}
function pickBendKey(){
 const need=[];S.orders.filter(o=>!o.pal).forEach(o=>o.lines.forEach(l=>{if(l.k.includes('|')&&l.n-l.d-(S.bin[l.k]||0)-(WPEND[l.k]||0)>0&&S.stock['f'+l.k.split('|')[1]]>0)need.push(l.k)}));
 if(need.length)return need[ri(0,need.length-1)];
 if(Object.values(S.bin).reduce((a,b)=>a+b,0)>=12)return null;
 const rals=['7016','8017','9005'].filter(r=>S.stock['f'+r]>=3);if(!rals.length)return null;
 return PR[ri(0,PR.length-1)]+'|'+rals[ri(0,rals.length-1)]+'|2'}
function pickNeed(){const c=[];S.orders.filter(o=>!o.pal).forEach(o=>o.lines.forEach(l=>{const rem=l.n-l.d-(CARR[l.k]||0);if(rem<=0)return;
 if(l.k.includes('|')){if((S.bin[l.k]||0)>0)c.push({k:l.k,src:'bin'})}else if(!HEAVY(l.k)&&(S.stock[l.k]||0)>0)c.push({k:l.k,src:'stock'})}));
 return c.length?c[ri(0,c.length-1)]:null}
function wkDeliver(k){let hit=false;for(const o of S.orders){if(o.pal)continue;for(const l of o.lines){if(l.k===k&&l.d<l.n){l.d++;hit=true;break}}if(hit)break}
 if(!hit)return false;S.score+=5;
 S.orders=S.orders.filter(o=>{if(o.lines.every(l=>l.d>=l.n)){S.score+=50;awardSkillPoints(2,'Ukończono zamówienie WZ');toast('WZ-'+o.id+' zrealizowane przez załogę! +50 zł');ping();return false}return true});return true}
const bendBusy=()=>WK.some(x=>x.job&&x.job.type==='bend')||SZ.ph==='go'||SZ.ph==='bend'||SZ.ph==='out'||SZ.ph==='pair';
function szOut(w){if(SZ.carry>0){SZ.ph='out';SZ.t=0;const [x,z]=binStand();w.tx=x;w.tz=z;w.path=null;w.pathIndex=0;w.stuck=0;w.retryPath=0;ensureCB(w);w.cb.visible=true}else szBack(w)}

function szBack(w){SZ.ph='back';SZ.t=0;w.o.position.y=WORKER_GROUND_OFFSET;w.tx=22.4;w.tz=16.1;w.path=null;w.pathIndex=0;w.stuck=0;w.retryPath=0;if(SZ.say){SZ.say=0;w.forceMsg='Parapety zagięte – Sebuś może odbierać!';workerTalk(w)}}
/* Szymon – zabezpieczenie przed utknięciem na trasie lub przy przeszkodzie. */
(window.__ANIM=window.__ANIM||[]).push(dt=>{
 const w=WK[0]; if(!w||!w.o||w.hid||w.entry||w.pair||w.o.userData.stun>0)return;
 const o=w.o, tx=Number(w.tx)||0, tz=Number(w.tz)||0;
 const d=Math.hypot(tx-o.position.x,tz-o.position.z);
 const moved=Math.hypot(o.position.x-(w._szLastX??o.position.x),o.position.z-(w._szLastZ??o.position.z));
 if(w._szTargetX!==tx||w._szTargetZ!==tz){w._szTargetX=tx;w._szTargetZ=tz;w._szStall=0;}
 if(moved>.035||d<.85)w._szStall=0;else w._szStall=(w._szStall||0)+dt;
 w._szLastX=o.position.x;w._szLastZ=o.position.z;
 if(w._szStall>1.5&&(w._szRepath||0)<=0){w.path=null;w.pathIndex=0;w.retryPath=0;w.stuck=0;w._szRepath=.45;}
 w._szRepath=Math.max(0,(w._szRepath||0)-dt);
 if(w._szStall>3.2){
  /* Gdy auto lub framuga blokuje podejscie, wybierz wolny punkt obok postaci,
     ale tylko taki, ktory przybliza go do celu. */
  let best=null,bestD=d;
  for(let r=.35;r<=1.5;r+=.15)for(let k=0;k<32;k++){
   const a=k*Math.PI/16,x=o.position.x+Math.cos(a)*r,z=o.position.z+Math.sin(a)*r;
   const nd=Math.hypot(tx-x,tz-z);
   if(nd<bestD-.12&&wFree(x,z)){best={x,z};bestD=nd;}
  }
  if(best){o.position.x=best.x;o.position.z=best.z;o.position.y=WORKER_GROUND_OFFSET+(window.__ch?window.__ch(best.x,best.z):0);}
  w.path=null;w.pathIndex=0;w.retryPath=0;w.stuck=0;w._szStall=0;
 }
});
function szAuto(dt){
 SZ.cd=(SZ.cd===undefined?rnd(20,40):SZ.cd)-dt;if(SZ.cd>0)return;
 if(SEB.ph==='walk'||SEB.ph==='ask'||SEB.ph==='reply'||ARG.on||mar.on||bendBusy()||WK[0].o.userData.stun>0||WK[0].hid||WK[0].entry||WK[0].job){SZ.cd=3;return}
 const k=pickBendKey();SZ.cd=rnd(35,70);if(!k)return;
 SZ.say=0;SZ.rot=WK[0].o.rotation.y;szStart(k,ri(2,4))}
function pickJob(w){
 {const fj=fkPickJob(w);if(fj)return fj}
 const c=[],n=w.name;
 if(n==='Szymon'){if(B.ph==='park'&&pickNeed()){const j={type:'issue',s:'go',t:0,item:null,carry:[],trips:ri(1,3),label:'Wydaje towar na Busa',need:null};return j}
  const q=[[11.25,22.2],[12,18.5],[20.9,22.6],[9.5,15]][ri(0,3)];jgo(w,q[0],q[1]);return{type:'walk',s:'go',t:0,hold:3,item:null,carry:[],label:'Sprawdza towar na placu'}}
 if(!bendBusy()&&['7016','8017','9005'].some(r=>S.stock['f'+r]>=2)&&pickBendKey())c.push(['bend',n==='Wojtek'?3:2]);
 if(tr.ph==='park'&&tr.mode==='unload'&&Object.keys(tr.items).some(k=>tr.items[k]>0&&!HEAVY(k))&&WK.filter(x=>x.job&&x.job.type==='unload').length<2)c.push(['unload',5]);
 if(B.ph==='park'&&WK.filter(x=>x.job&&x.job.type==='issue').length<1&&pickNeed())c.push(['issue',3]);
 if(!c.length)return null;
 let r=Math.random()*c.reduce((a,b)=>a+b[1],0),t=c[0][0];for(const q of c){if((r-=q[1])<=0){t=q[0];break}}
 const j={type:t,s:'go',t:0,item:null,carry:[]};
 if(t==='bend'){j.n=ri(2,4);j.label='Wygina blachy na giętarce';jgo(w,20.2,16.8)}
 else if(t==='unload'){j.trips=ri(2,4);j.label='Rozładowuje TIR-a';jgo(w,-3.0,-3.5)}
 else{j.trips=ri(1,3);j.label='Wydaje towar na Busa';j.need=pickNeed();const q=j.need.src==='bin'?{x:binStand()[0],z:binStand()[1],tol:1}:(()=>{const sh=nearShelf(j.need.k,w.o.position.x,w.o.position.z);return{x:sh.x,z:sh.z,tol:2.4}})();j.tol=q.tol;jgo(w,q.x,q.z)}
 return j}
function endJob(w){const j=w.job;
 if(j&&j.type==='fkIssue')fkAbort(w);
 if(j){(j.carry||[]).forEach(k=>{S.bin[k]=(S.bin[k]||0)+1;WPEND[k]=Math.max(0,(WPEND[k]||0)-1)});
  if(j.item){const it=j.item;if(it.carr)CARR[it.k]=Math.max(0,(CARR[it.k]||0)-1);if(it.src==='bin')S.bin[it.k]=(S.bin[it.k]||0)+1;else S.stock[it.k]=(S.stock[it.k]||0)+1}}
 w.job=null;if(w.cb)w.cb.visible=false;w.wait=.6;w.path=null;w.pathIndex=0;w.stuck=0;w.retryPath=0;if(w.name==='Szymon')szBack(w);else workerTarget(w)}
function jobTick(w,dt,mult){
 /* Wybrany pomocnik korzysta z tego samego systemu zadań co załoga: rozładunek TIR-a, wydawanie WZ na Busa i odkładanie obróbek. Gdy nie ma pracy, podąża za graczem. */
 if(w.helperMode){
  if(w.o.userData.stun>0)return true;
  if(w.job)return runJob(w,dt,mult);
  if(w.jobCd===undefined)w.jobCd=0;
  w.jobCd-=dt;
  if(w.jobCd<=0){const task=pickJob(w);w.jobCd=task?1.2:2.5;
   if(task){w.job=task;w.task=task.label;setCarry(w.o,null);w.palK=null;return runJob(w,dt,mult)}
  }
  if(P&&w.o){const dx=P.x-w.o.position.x,dz=P.z-w.o.position.z,d=Math.hypot(dx,dz);
   if(d>2.6){w.tx=P.x-(dx/d)*1.8;w.tz=P.z-(dz/d)*1.8;workerGo(w,dt,1.8)}
   else{w.o.position.y=0;w.o.rotation.y=Math.atan2(dx,dz)}
  }
  return false;
 }
 if(w.name==='Szymon'&&SEB.ph!=='idle'&&SEB.ph!=='leave'){if(w.job)endJob(w);return false}/* przy Sebusiu Szymon wraca na stanowisko */
 if(w.o.userData.stun>0)return true;
 const j=w.job;
 if(!j){
  if(w.jobCd===undefined)w.jobCd=w.name==='Szymon'?rnd(4,8):rnd(8,20);
  if(tr.ph==='park'&&tr.mode==='unload')w.jobCd=Math.min(w.jobCd,5);
  if(!mar.on&&(w.jobCd-=dt)<=0){const nj=pickJob(w);w.jobCd=w.name==='Szymon'?rnd(8,16):nj?(w.name==='Wojtek'?rnd(10,22):rnd(18,40)):rnd(5,10);
   if(nj){if(w.name==='Szymon')SZ.rot=w.o.rotation.y;w.job=nj;w.task=nj.label;setCarry(w.o,null);w.palK=null}}
  return false}
 return runJob(w,dt,mult)}
function runJob(w,dt,mult){
 if(w.job.type==='fkIssue')return fkRun(w,dt,mult);
 const j=w.job,o=w.o,sp=2.0*mult*(w.boost>0?1.5:1);j.t+=dt;
 if(j.t>160){endJob(w);return false}
 if(j.type==='bend'){
  if(j.s==='go'){if(jwalk(w,dt,sp,.8)){j.s='bend';j.hold=.5;o.rotation.y=0}}
  else if(j.s==='bend'){o.position.y=Math.abs(Math.sin(S.t*14))*.05;j.hold-=dt;
   if(j.hold<=0){
    if(j.n>0){const k=pickBendKey();if(k){S.stock['f'+k.split('|')[1]]--;j.carry.push(k);WPEND[k]=(WPEND[k]||0)+1;S.bp=1;bendSnd();j.n--;j.hold=1.5}else j.n=0}
    else if(!j.carry.length){endJob(w);return false}
    else{j.s='out';ensureCB(w);w.cb.visible=true;const [x,z]=binStand();jgo(w,x,z)}}}
  else if(j.s==='out'){if(jwalk(w,dt,sp,.9)){j.carry.forEach(k=>{S.bin[k]=(S.bin[k]||0)+1;WPEND[k]=Math.max(0,(WPEND[k]||0)-1);S.score+=3});j.carry=[];tone(240,.1,'triangle',.1);endJob(w);return false}}
  return true}
 if(j.type==='unload'){
  if(j.s==='go'){
   if(tr.ph!=='park'||tr.mode!=='unload'){endJob(w);return false}
   if(jwalk(w,dt,sp,1.3)){const ks=Object.keys(tr.items).filter(k=>tr.items[k]>0&&!HEAVY(k));
    if(!ks.length){endJob(w);return false}
    const k=ks[ri(0,ks.length-1)];tr.items[k]--;j.item={k,src:'tir'};ensureCB(w);w.cb.visible=true;
    const sh=nearShelf(k,o.position.x,o.position.z);jgo(w,sh.x,sh.z);j.s='drop'}}
  else if(j.s==='drop'){
   if(jwalk(w,dt,sp,2.4)){S.stock[j.item.k]=(S.stock[j.item.k]||0)+1;S.score+=2;j.item=null;w.cb.visible=false;j.trips--;tone(220,.08,'triangle',.08);
    if(j.trips>0&&tr.ph==='park'&&tr.mode==='unload'){j.s='go';jgo(w,-3.0,-3.5)}else{endJob(w);return false}}}
  return true}
 if(j.type==='issue'){
  if(j.s==='go'){
   if(B.ph!=='park'){endJob(w);return false}
   if(!j.need){j.need=pickNeed();if(!j.need){endJob(w);return false}
    if(j.need.src==='bin'){const [x,z]=binStand();jgo(w,x,z);j.tol=1}else{const sh=nearShelf(j.need.k,o.position.x,o.position.z);jgo(w,sh.x,sh.z);j.tol=2.4}}
   if(jwalk(w,dt,sp,j.tol)){const nd=j.need,have=nd.src==='bin'?(S.bin[nd.k]||0):(S.stock[nd.k]||0);
    if(have<1){endJob(w);return false}
    if(nd.src==='bin')S.bin[nd.k]--;else S.stock[nd.k]--;
    CARR[nd.k]=(CARR[nd.k]||0)+1;j.item={k:nd.k,src:nd.src,carr:1};j.need=null;ensureCB(w);w.cb.visible=true;
    const bz=Z.find(q=>q.kind==='bus');jgo(w,bz.x+2.2,bz.z);j.s='bus'}}
  else if(j.s==='bus'){
   if(B.ph!=='park'){endJob(w);return false}
   if(jwalk(w,dt,sp,1.5)){const it=j.item;CARR[it.k]=Math.max(0,(CARR[it.k]||0)-1);j.item=null;w.cb.visible=false;
    if(wkDeliver(it.k))tone(520,.08,'triangle',.1);else{if(it.src==='bin')S.bin[it.k]=(S.bin[it.k]||0)+1;else S.stock[it.k]=(S.stock[it.k]||0)+1}
    j.trips--;if(j.trips>0&&B.ph==='park'&&pickNeed()){j.s='go';j.need=null}else{endJob(w);return false}}}
  return true}
 if(j.type==='walk'){if(j.s==='go'){if(jwalk(w,dt,sp,1.6))j.s='look'}else if((j.hold-=dt)<=0){endJob(w);return false}return true}
 endJob(w);return false}

/* ===== WYDAWANIE OBRÓBEK WÓZKIEM WIDŁOWYM: Szymon, Grzegorz lub Czesław ===== */
const FK_ISSUERS={Szymon:2,'Czesław':3,Grzegorz:6};/* indeks kierowcy w makeDriver */
FKS.forEach((f,i)=>{const p=i===0?{x:18.3,z:1.15,h:0}:{x:20.7,z:1.15,h:0};f.x=p.x;f.z=p.z;f.h=p.h;f.fk.position.set(f.x,0,f.z);f.fk.rotation.y=f.h;f.hx=f.x;f.hz=f.z;f.hh=f.h;f.npc=null;f.npcD=-1});
const FK_RAL={'7016':0x383e42,'8017':0x45322e,'9005':0x1f2023};
function fkSkipFree(f,x,z){window.__FKSKIP=f;try{return wFree(x,z)}finally{window.__FKSKIP=null}}
function fkFreeList(){return FKS.filter(f=>!f.on&&!f.npc&&f.gas>8&&!Object.values(f.load).some(v=>v>0)&&Math.hypot(P.x-f.x,P.z-f.z)>3.5)}
function fkBinNeed(max){const out=[],tk={};
 S.orders.filter(o=>!o.pal).forEach(o=>o.lines.forEach(l=>{if(!l.k.includes('|'))return;let rem=l.n-l.d-(CARR[l.k]||0)-(tk[l.k]||0);
  while(rem>0&&out.length<max&&(S.bin[l.k]||0)-(tk[l.k]||0)>0){tk[l.k]=(tk[l.k]||0)+1;out.push(l.k);rem--}}));return out}
function fkPickJob(w){
 if(!(w.name in FK_ISSUERS)||B.ph!=='park'||mar.on)return null;
 if(WK.some(x=>x.job&&x.job.type==='fkIssue'))return null;
 if(!fkBinNeed(8).length)return null;
 const fl=fkFreeList();if(!fl.length)return null;
 const o=w.o.position;fl.sort((a,b)=>Math.hypot(a.x-o.x,a.z-o.z)-Math.hypot(b.x-o.x,b.z-o.z));
 const f=fl[0];f.npc=w;f.npcD=-1;/* rezerwacja: nikt inny go nie weźmie */
 const j={type:'fkIssue',s:'walk',t:0,item:null,carry:[],items:[],f,label:'Idzie do wózka widłowego'};
 const sx=f.x+Math.cos(f.h)*1.6,sz=f.z-Math.sin(f.h)*1.6;jgo(w,sx,sz);
 w.forceMsg=['Biorę wózek, wydam obróbki na busa.','Obróbki pojadą wózkiem, będzie szybciej.','Dawaj, wydaję obróbki!'][ri(0,2)];try{workerTalk(w)}catch(e){}
 return j}
function fkCargo(f,items){
 if(!f.obg){f.obg=new THREE.Group();f.fk.add(f.obg);box(1.12,.12,1.3,0x9b774c,0,.02,-2.34,f.obg);f.obg.lay=[];
  for(let i=0;i<8;i++){const m=box(1.0,.06,2.3,0xaab2b8,0,.12+i*.065,-2.34,f.obg);f.obg.lay.push(m)}f.obg.visible=false}
 f.obg.lay.forEach((m,i)=>{const k=items[i];m.visible=!!k;if(k)m.material=M(FK_RAL[k.split('|')[1]]||0xaab2b8)});
 f.obg.visible=items.length>0}
function fkTarget(f,cands){/* wybierz wolny punkt postoju (środek wózka i jego tył muszą być wolne) */
 const ok_=cands.filter(c=>{const fx=-Math.sin(c.h),fz=-Math.cos(c.h);return fkSkipFree(f,c.x,c.z)&&fkSkipFree(f,c.x-fx*1.4,c.z-fz*1.4)});
 const L=ok_.length?ok_:cands;L.sort((a,b)=>(a.pr||0)-(b.pr||0)||Math.hypot(a.x-f.x,a.z-f.z)-Math.hypot(b.x-f.x,b.z-f.z));return L[0]}
function fkBinSpot(f){const b=Z.find(q=>q.kind==='bin')||{x:GOX,z:GOZ},c=[];
 for(let i=0;i<8;i++){const a=i*Math.PI/4,dx=Math.cos(a),dz=Math.sin(a);c.push({x:b.x+dx*3.5,z:b.z+dz*3.5,h:Math.atan2(dx,dz)})}return fkTarget(f,c)}
function fkBusSpot(f){const ry=bus.rotation.y,fx=Math.sin(ry),fz=Math.cos(ry),sx=Math.cos(ry),sz=-Math.sin(ry),bx=bus.position.x,bz=bus.position.z,c=[];
 c.push({x:bx-fx*5.8,z:bz-fz*5.8,h:Math.atan2(-fx,-fz),pr:0});
 [1,-1].forEach(s=>c.push({x:bx+s*sx*4.5,z:bz+s*sz*4.5,h:Math.atan2(s*sx,s*sz),pr:1}));return fkTarget(f,c)}
function fkGo(j,t){j.tx=t.x;j.tz=t.z;j.fh=t.h;j.path=null;j.pi=0;j.wt=0}
function fkBlocked(f,nx,nz){const g={x:nx,z:nz,h:f.h,cargo:f.cargo};
 if(!FK.on&&fkRect(g,P.x,P.z,.45))return true;
 const c=Math.cos(f.h),s=Math.sin(f.h);for(const lx of [-.9,0,.9])for(const lz of [-3.1,-1.6,0,1.7]){const x=nx+lx*c+lz*s,z=nz-lx*s+lz*c;window.__fkFull=1;const h=FKS.some(o=>o!==f&&fkRect(o,x,z,.1));window.__fkFull=0;if(h)return true}
 try{if(vehHit(nx,nz,.9))return true}catch(e){}return false}
function fkDrive(f,j,dt,sp){
 if(!j.path){window.__FKSKIP=f;let p=[];try{p=wPath(f.x,f.z,j.tx,j.tz)||[]}finally{window.__FKSKIP=null}p=p.map(q=>({x:q.x,z:q.z}));p.push({x:j.tx,z:j.tz});j.path=p;j.pi=0}
 const q=j.path[j.pi];if(!q)return true;
 const dx=q.x-f.x,dz=q.z-f.z,d=Math.hypot(dx,dz),last=j.pi===j.path.length-1;
 if(d<(last?.3:.7)){j.pi++;return j.pi>=j.path.length}
 let dh=Math.atan2(-dx,-dz)-f.h;dh=Math.atan2(Math.sin(dh),Math.cos(dh));
 f.h+=Math.max(-2*dt,Math.min(2*dt,dh));
 const v=sp*Math.max(.2,Math.cos(dh))*Math.min(1,last?d/1.5+.3:1),nx=f.x-Math.sin(f.h)*v*dt,nz=f.z-Math.cos(f.h)*v*dt;
 if(fkBlocked(f,nx,nz)&&j.wt<7){j.wt+=dt;f.v=0;if(j.wt>2&&(j.hn=(j.hn||0)-dt)<=0){j.hn=2.5;tone(440,.15,'square',.05)}return false}
 if(j.wt>=7&&!FK.on&&fkRect({x:nx,z:nz,h:f.h,cargo:f.cargo},P.x,P.z,.45)){f.v=0;return false}/* gracza nigdy nie przejeżdża */
 j.wt=Math.max(0,j.wt-dt*.5);f.x=nx;f.z=nz;f.v=v;f.gas=Math.max(0,f.gas-(.02+v*.02)*dt);return false}
function fkTurn(f,h,dt){let dh=h-f.h;dh=Math.atan2(Math.sin(dh),Math.cos(dh));if(Math.abs(dh)<.03){f.h=h;return true}f.h+=Math.max(-1.6*dt,Math.min(1.6*dt,dh));return false}
function fkRelease(f,w){if(!f)return;f.npc=null;f.npcD=-1;f.v=0;if(f.obg){f.obg.visible=false;f.obg.position.y=0}
 if(w){w.onFk=0;const o=w.o.position;let px=f.x+Math.cos(f.h)*1.7,pz=f.z-Math.sin(f.h)*1.7;
  if(!wFree(px,pz)){px=f.x-Math.cos(f.h)*1.7;pz=f.z+Math.sin(f.h)*1.7}
  o.set(px,0,pz);w.o.rotation.y=f.h;w.path=null;w.pathIndex=0;w.stuck=0}}
function fkAbort(w){const j=w.job;if(!j||j.type!=='fkIssue')return;
 (j.items||[]).forEach(k=>{CARR[k]=Math.max(0,(CARR[k]||0)-1);S.bin[k]=(S.bin[k]||0)+1});j.items=[];
 if(j.f&&j.f.npc===w)fkRelease(j.f,w);else w.onFk=0}
function fkRun(w,dt,mult){
 const j=w.job,f=j.f,sp=3.2*mult*(w.boost>0?1.4:1)*fkSpd();j.t+=dt;
 if(f.on||(f.npc&&f.npc!==w)){endJob(w);return false}
 if(j.t>220&&j.s!=='home'&&j.s!=='park'){j.items.forEach(k=>{CARR[k]=Math.max(0,(CARR[k]||0)-1);S.bin[k]=(S.bin[k]||0)+1});j.items=[];fkCargo(f,[]);j.s='home';fkGo(j,{x:f.hx,z:f.hz,h:f.hh})}
 if(w.onFk){w.o.position.set(f.x,0,f.z);w.o.rotation.y=f.h}
 if(j.s==='walk'){
  if(jwalk(w,dt,2.0*mult,.8)){f.npc=w;f.npcD=FK_ISSUERS[w.name];w.onFk=1;setCarry(w.o,null);tone(300,.12,'triangle',.08);
   j.s='tobin';w.task=j.label='Jedzie wózkiem po gotowe obróbki';fkGo(j,fkBinSpot(f))}
  return true}
 if(j.s==='tobin'){if(B.ph!=='park'||!fkBinNeed(8).length){j.s='home';w.task=j.label='Odstawia wózek widłowy';fkGo(j,{x:f.hx,z:f.hz,h:f.hh});return true}
  if(fkDrive(f,j,dt,sp)){j.s='facebin'}return true}
 if(j.s==='facebin'){if(fkTurn(f,j.fh,dt)){j.s='load';j.hold=1.8;
   const it=fkBinNeed(8);it.forEach(k=>{S.bin[k]--;CARR[k]=(CARR[k]||0)+1});j.items=it;fkCargo(f,it);
   w.task=j.label='Ładuje obróbki na widły';if(it.length)toast(w.name+' wydaje '+it.length+' szt. obróbek wózkiem widłowym na busa.')}return true}
 if(j.s==='load'){j.hold-=dt;if(f.obg)f.obg.position.y=Math.min(.9,(1.8-j.hold)/1.8*.9);
  if(j.hold<=0){if(!j.items.length){j.s='home';fkGo(j,{x:f.hx,z:f.hz,h:f.hh});return true}
   j.s='tobus';w.task=j.label='Wiezie obróbki wózkiem na busa';fkGo(j,fkBusSpot(f))}return true}
 if(j.s==='tobus'){
  if(B.ph!=='park'){j.s='back';w.task=j.label='Odwozi obróbki z powrotem';fkGo(j,fkBinSpot(f));return true}
  if(fkDrive(f,j,dt,sp*.9))j.s='facebus';return true}
 if(j.s==='back'){if(fkDrive(f,j,dt,sp)&&fkTurn(f,j.fh,dt)){j.items.forEach(k=>{CARR[k]=Math.max(0,(CARR[k]||0)-1);S.bin[k]=(S.bin[k]||0)+1});j.items=[];fkCargo(f,[]);
   j.s='home';fkGo(j,{x:f.hx,z:f.hz,h:f.hh})}return true}
 if(j.s==='facebus'){if(B.ph!=='park'){j.s='back';fkGo(j,fkBinSpot(f));return true}
  if(fkTurn(f,j.fh,dt)){j.s='drop';j.hold=1.6;try{busLoad(f.x-Math.sin(f.h)*2.6,f.z-Math.cos(f.h)*2.6)}catch(e){}w.task=j.label='Ładuje obróbki na busa'}return true}
 if(j.s==='drop'){j.hold-=dt;if(f.obg)f.obg.position.y=Math.max(0,j.hold/1.6*.9);
  if(j.hold<=0){let n=0;j.items.forEach(k=>{CARR[k]=Math.max(0,(CARR[k]||0)-1);if(wkDeliver(k)){n++;S.score+=2}else S.bin[k]=(S.bin[k]||0)+1});j.items=[];fkCargo(f,[]);
   if(n)tone(520,.1,'triangle',.1);j.s='home';w.task=j.label='Odstawia wózek widłowy';fkGo(j,{x:f.hx,z:f.hz,h:f.hh})}return true}
 if(j.s==='home'){if(fkDrive(f,j,dt,sp))j.s='park';return true}
 if(j.s==='park'){if(fkTurn(f,f.hh,dt)){fkRelease(f,w);endJob(w);return false}return true}
 endJob(w);return false}
/* zabezpieczenie: koniec dnia, Sebuś u Szymona albo przerwane zadanie – pracownik wysiada, wózek zostaje wolny */
(window.__ANIM=window.__ANIM||[]).push(dt=>{FKS.forEach(f=>{const w=f.npc;if(!w)return;
 const live=w.job&&w.job.type==='fkIssue'&&w.job.f===f&&!S.dayEnd&&!(w.name==='Szymon'&&SZ.ph!=='idle');
 if(live)return;
 if(w.job&&w.job.type==='fkIssue'){fkAbort(w);w.job=null;w.wait=.6;if(w.name!=='Szymon')workerTarget(w)}else fkRelease(f,w.onFk?w:null)})});
/* wizualizacja: gotowe obróbki rosną warstwami na palecie na zewnątrz blacharni */
let binVis=null;
(window.__ANIM=window.__ANIM||[]).push(dt=>{
 const bz=Z.find(q=>q.kind==='bin');if(!bz)return;
 if(!binVis){binVis=new THREE.Group();binVis.position.set(bz.x,0,bz.z);scene.add(binVis);binVis.lay=[];const cs=[0x4a525a,0x6b4a3f,0x1f2023,0xaab2b8];for(let i=0;i<10;i++){const m=box(1.5,.07,.9,cs[i%4],0,.8+i*.075,0,binVis);m.visible=false;binVis.lay.push(m)}}
 const tot=Object.values(S.bin).reduce((a,b)=>a+b,0);binVis.lay.forEach((m,i)=>{m.visible=i<tot})});
/* HUD: nie przebudowuj DOM, gdy treść się nie zmieniła */
/* ===== PALETY NA RYNNY I RURY + NOSZENIE WE DWÓCH (Szymon + Wojtek) ===== */
(function(){try{
 const wk=WK[0],wj=WK[1],PAIR=window.__PAIR={on:0,ph:'idle',t:0,cd:rnd(25,45)};
 const rc=new THREE.Raycaster();rc.camera=cam;
 const vis=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};
 const isPerson=o=>{while(o){if(o.userData&&o.userData.walkRig)return true;o=o.parent}return false};
 /* czy w tym punkcie coś stoi (pudła, słupki, towar)? promień z góry w dół */
 const blocked=(x,z)=>{rc.set(new THREE.Vector3(x,2.6,z),new THREE.Vector3(0,-1,0));rc.far=2.6;
  return rc.intersectObjects(scene.children,true).some(h=>h.point.y>.22&&h.object.isMesh&&vis(h.object)&&!isPerson(h.object))};
 const hx=al=>al?.7:1.55,hz=al=>al?1.55:.7;
 /* nie stawiamy palet w środku hal (blacharnia 1: x12.4-19.9 z10.6-19.4, blacharnia 2: x11.6-20.3 z24.5-33.5) */
 const inHall=(x,z)=>(x>11.4&&x<20.6&&z>9.8&&z<20.2)||(x>10.8&&x<21.1&&z>23.7&&z<34.2)||(x>10.0&&x<12.9&&z>13.3&&z<23.5);
 const fits=(x,z,al,deep)=>{const pts=[];for(let a=-hx(al)*(al?0:1);a<=hx(al)*(al?0:1)+.01;a+=.4)for(let c=-hz(al)*(al?1:0);c<=hz(al)*(al?1:0)+.01;c+=.4)pts.push([a,c]);
  const A=al?1.55:1.55,Bw=.7;pts.length=0;
  for(let u=-A;u<=A+.01;u+=.4)for(let v=-Bw;v<=Bw+.01;v+=.35)pts.push(al?[v,u]:[u,v]);
  for(const q of pts){const px=x+q[0],pz=z+q[1];if(inHall(px,pz)||!wFree(px,pz))return false}
  if(deep){for(const q of [[0,0],[-A,-Bw],[-A,Bw],[A,-Bw],[A,Bw],[0,-Bw],[0,Bw]]){const px=x+(al?q[1]:q[0]),pz=z+(al?q[0]:q[1]);if(blocked(px,pz))return false}}
  return true};
 /* 1. Dwie palety przy magazynie – po prawej stronie budynku, z dala od Blacharni 2.
    Ustawienie stałe: obie na placu przy wschodniej ścianie magazynu, poza światłem bramy.
    Dłuższy bok palet biegnie wzdłuż osi X; pozostawiony jest odstęp między paletami. */
 /* Palety rynien i rur spustowych usunięte: bez modeli, etykiet i kolizji. */
 const PA=null,PB=null,PLA=null,PLB=null;
 window.palAdd=function(){};
 WORK_ROUTES.Wojtek=[];
 wj.taskIndex=-1;wj.palK=null;setCarry(wj.o,null);workerTarget(wj);
 /* 2. noszenie we dwoje: Wojtek prowadzi, Szymon idzie za nim śladem, tyczka trzymana z boku */
 const D0=1.9,ST={};let trail=[],D=D0;
 const freeNear=(x,z)=>{if(wFree(x,z))return{x,z};for(let r=.3;r<=1.6;r+=.3)for(let k=0;k<12;k++){const px=x+Math.cos(k*Math.PI/6)*r,pz=z+Math.sin(k*Math.PI/6)*r;if(wFree(px,pz))return{x:px,z:pz}}return null};
 const clearPair=()=>{setCarry(wj.o,null);setCarry(wk.o,null);wj.pair=false;wk.pair=false;wj.o.position.y=0;wk.o.position.y=0};
 const goods=()=>{const g=ST.goods;if(!g)return;S.bin[g.k]=(S.bin[g.k]||0)+g.n;WPEND[g.k]=Math.max(0,(WPEND[g.k]||0)-g.n);S.score+=3*g.n;tone(240,.1,'triangle',.1);ST.goods=null};
 const finish=ok=>{
  if(ok){if(ST.kind==='obrobki')goods();else{palAddN(ST.kind==='rury'?'rura':'rynna',3)}}
  else goods();
  clearPair();PAIR.on=0;PAIR.ph='idle';PAIR.cd=rnd(55,110);
  wj.wait=.5;wj.path=null;wj.pathIndex=0;workerTarget(wj);
  if(SZ.ph==='pair'){szBack(wk)}};
 const palAddN=(k,n)=>{for(let i=0;i<n;i++)window.palAdd(k)};
 const abort=()=>{const wasPair=SZ.ph==='pair';clearPair();goods();PAIR.on=0;PAIR.ph='idle';PAIR.cd=rnd(30,60);wj.wait=.5;wj.path=null;wj.pathIndex=0;workerTarget(wj);if(wasPair)szBack(wk)};
 const behind=(lead,len)=>{let rem=len,cx=lead.x,cz=lead.z;
  for(let i=trail.length-1;i>=0;i--){const q=trail[i],d=Math.hypot(q.x-cx,q.z-cz);if(d>=rem&&d>0)return{x:cx+(q.x-cx)*rem/d,z:cz+(q.z-cz)*rem/d};rem-=d;cx=q.x;cz=q.z}
  return{x:cx,z:cz}};
 const tryStart=()=>{
  if(S.over||S.dayEnd||SZ.ph!=='idle'||wj.job||wk.o.userData.stun>0||wj.o.userData.stun>0||SEB.ph!=='idle'||ARG.on||mar.on||wj.wait>0&&false)return false;
  const opts=[];
  if(PA&&PB){opts.push(['rynny',3],['rury',2])}
  if(!bendBusy()&&['7016','8017','9005'].some(r=>S.stock['f'+r]>=2)&&pickBendKey())opts.push(['obrobki',2]);
  if(!opts.length)return false;
  let r=Math.random()*opts.reduce((a,b)=>a+b[1],0),kind=opts[0][0];for(const q of opts){if((r-=q[1])<=0){kind=q[0];break}}
  let P,dest;
  if(kind==='rynny'){P={x:11.25,z:20.9};dest=PA.st}else if(kind==='rury'){P={x:11.25,z:22.2};dest=PB.st}else{P={x:20.2,z:16.8};const b=binStand();dest={x:b[0],z:b[1]}}
  P=freeNear(P.x,P.z);dest=dest&&freeNear(dest.x,dest.z);if(!P||!dest)return false;
  const path=wPath(P.x,P.z,dest.x,dest.z);if(!path.length)return false;
  let q=path.find(c=>Math.hypot(c.x-P.x,c.z-P.z)>.6)||path[path.length-1];
  let dx=q.x-P.x,dz=q.z-P.z;const dl=Math.hypot(dx,dz)||1;dx/=dl;dz/=dl;
  let Sp=null;for(let d=D0;d>=1.5&&!Sp;d-=.2){const c={x:P.x-dx*d,z:P.z-dz*d};if(wFree(c.x,c.z)){Sp=c;D=d}}
  if(!Sp)return false;
  Object.assign(ST,{kind,P,Sp,dest,path,dx,dz,goods:null});wj.palK=null;
  PAIR.on=1;PAIR.ph='go';PAIR.t=0;wk.pair=true;wj.pair=true;SZ.ph='pair';SZ.rot=wk.o.rotation.y;
  setCarry(wj.o,null);wj.o.position.y=0;
  Object.assign(wk,{tx:Sp.x,tz:Sp.z,path:null,pathIndex:0,stuck:0,retryPath:0});
  Object.assign(wj,{tx:P.x,tz:P.z,path:null,pathIndex:0,stuck:0,retryPath:0});
  wj.task=kind==='obrobki'?'Idzie z Szymonem po obróbki':'Idzie z Szymonem po długie elementy';wk.task='Idzie z Wojtkiem po ładunek';
  return true};
 (window.__ANIM=window.__ANIM||[]).push(dt=>{
  if(!PAIR.on){if(wk.hid||wk.entry||wk.job||wj.entry)return;if((PAIR.cd-=dt)<=0){PAIR.cd=4;tryStart()}return}
  if(SZ.ph!=='pair'||wj.job||wk.o.userData.stun>0||wj.o.userData.stun>0){abort();return}
  PAIR.t+=dt;
  if(PAIR.ph==='go'){
   const dW=Math.hypot(wj.tx-wj.o.position.x,wj.tz-wj.o.position.z),dS=Math.hypot(wk.tx-wk.o.position.x,wk.tz-wk.o.position.z);
   if(dW>.5)workerGo(wj,dt,1.6);else wj.o.position.y=0;
   if(dS>.5)workerGo(wk,dt,1.6);else wk.o.position.y=0;
   if((dW<=.5&&dS<=.5)||PAIR.t>35){
    if(PAIR.t>35&&(dW>3||dS>3)){abort();return}
    wj.o.position.set(ST.P.x,0,ST.P.z);wk.o.position.set(ST.Sp.x,0,ST.Sp.z);
    const ry=Math.atan2(ST.dx,ST.dz);wj.o.rotation.y=wk.o.rotation.y=ry;
    PAIR.ph='lift';PAIR.t=0;wj.forceMsg='Szymon, bierzemy razem – długie jest!';workerTalk(wj);
    if(ST.kind==='obrobki'){const k=pickBendKey();let n=ri(2,4);const f=k&&'f'+k.split('|')[1];if(!k||S.stock[f]<1){abort();return}n=Math.min(n,S.stock[f]);
     S.stock[f]-=n;WPEND[k]=(WPEND[k]||0)+n;S.bp=1;bendSnd();ST.goods={k,n}}}
   return}
  if(PAIR.ph==='lift'){
   wj.o.position.y=wk.o.position.y=Math.abs(Math.sin(PAIR.t*9))*.03;
   if(PAIR.t>1.3){
    setCarry(wj.o,ST.kind==='rynny'?'rynna2F':ST.kind==='rury'?'rura2F':'obrobki2F');setCarry(wk.o,'pairB');
    wj.o.position.y=wk.o.position.y=0;
    trail=[{x:ST.Sp.x,z:ST.Sp.z},{x:ST.P.x,z:ST.P.z}];
    Object.assign(wj,{tx:ST.dest.x,tz:ST.dest.z,path:ST.path.slice(),pathIndex:0,stuck:0,retryPath:0});
    wj.task=ST.kind==='obrobki'?'Razem z Szymonem niesie obróbki':ST.kind==='rynny'?'Razem z Szymonem niesie rynny na paletę':'Razem z Szymonem niesie rury na paletę';wk.task=wj.task;
    PAIR.ph='carry';PAIR.t=0}
   return}
  if(PAIR.ph==='carry'){
   const arr=workerGo(wj,dt,1.25);
   const L=trail[trail.length-1];if(Math.hypot(wj.o.position.x-L.x,wj.o.position.z-L.z)>.05){trail.push({x:wj.o.position.x,z:wj.o.position.z});if(trail.length>400)trail.splice(0,100)}
   const p=behind(wj.o.position,D);
   wk.o.position.x=p.x;wk.o.position.z=p.z;wk.o.position.y=wj.o.position.y;
   wk.o.rotation.y=Math.atan2(wj.o.position.x-p.x,wj.o.position.z-p.z);
   if(arr||Math.hypot(wj.tx-wj.o.position.x,wj.tz-wj.o.position.z)<.6){PAIR.ph='drop';PAIR.t=0}
   else if(PAIR.t>90)finish(true);
   return}
  if(PAIR.ph==='drop'){
   wj.o.position.y=wk.o.position.y=0;
   if(PAIR.t>.5&&!PAIR.said){PAIR.said=1;wk.forceMsg=ST.kind==='obrobki'?'Odkładamy na stanowisko!':'Raz, dwa – kładziemy na paletę!';workerTalk(wk)}
   if(PAIR.t>1.4){PAIR.said=0;tone(240,.1,'triangle',.1);finish(true)}
   return}
 });
}catch(e){try{console.error('pary/palety:',e)}catch(_){}}})();
/* ===== PALETY WZ: Wojtek+Szymon biorą paletę EURO ze stosu obok łat i układają swoje obróbki, Grzegorz kompletuje WZ i odwozi na Busa ===== */
(function(){try{
 const wk=WK[0],wj=WK[1],gz=WK[2];
 const pals=[],T={on:0},G={on:0};let nr=0,day=0,spots=null;
 const flash=k=>k.includes('|'),rem=(c,l)=>l.n-l.d-(c.on[l.k]||0);
 const flashQty=o=>o.lines.reduce((a,l)=>a+(flash(l.k)?l.n-l.d:0),0);
 const small=o=>{const n=flashQty(o);return n>0&&n<=3};/* mało obróbek = do 3 szt. */
 const near=(x,z)=>{if(wFree(x,z))return{x,z};for(let r=.3;r<=4;r+=.3)for(let i=0;i<16;i++){const px=x+Math.cos(i*Math.PI/8)*r,pz=z+Math.sin(i*Math.PI/8)*r;if(wFree(px,pz))return{x:px,z:pz}}return{x,z}};
 const findSpots=()=>{const out=[];for(let x=7.4;x<=10.2;x+=1.4)for(let z=23.4;z<=38&&out.length<6;z+=1.7){
   if([[0,0],[-.6,-.7],[.6,-.7],[-.6,.7],[.6,.7]].every(q=>wFree(x+q[0],z+q[1])))out.push({x,z})}
  return out.length?out:[near(8,26),near(8,29),near(8,32)]};
 const stack=()=>near(-1,30);
 const go=(w,p)=>{w.tx=p.x;w.tz=p.z;w.path=null;w.pathIndex=0;w.stuck=0;w.retryPath=0;w.wt=0};
 const at=(w,dt,tol)=>{const o=w.o;w.wt+=dt;if(Math.hypot(w.tx-o.position.x,w.tz-o.position.z)<tol){o.position.y=0;return true}workerGo(w,dt,2.2);return w.stuck>2.5||w.wt>45};
 const newPallet=()=>{const g=new THREE.Group();scene.add(g);[-.34,0,.34].forEach(d=>box(1.2,.1,.1,0x7d6038,0,.05,d,g));[-.5,-.25,0,.25,.5].forEach(d=>box(.16,.03,.8,0x9b7a4b,d,.12,0,g));return{g,n:0,clients:[],team:0}};
 const addClient=(p,o)=>{p.clients.push({o,on:{}});o.pal=p;o.t+=120};
 const place=p=>{if(!spots)spots=findSpots();const s=spots.find(q=>!pals.some(x=>x.spot===q));if(!s)return false;p.spot=s;p.nr=++nr;pals.push(p);return true};
 const tag=p=>{if(p.tag){p.g.remove(p.tag);disposeObj(p.tag)}p.tag=new THREE.Group();p.g.add(p.tag);label('Paleta '+p.nr+': '+p.clients.map(c=>c.o.klient).join(' + '),'#6a4f2a',.22,0,1.1+(p.nr%3)*.28,0,p.tag)};
 const lay=(p,k,n)=>{for(let i=0;i<n&&p.n<45;i++){const j=p.n++;
   if(flash(k))box(.3,.03,1.15,FK_RAL[k.split('|')[1]]||0xaab2b8,-.4+(j%3)*.38,.16+((j/3)|0)*.035,0,p.g);
   else box(.34,.16,.34,0x8a6a48,-.4+(j%3)*.4,.24+((j/6)|0)*.17,(j%6<3?-.2:.2),p.g)}};
 const give=(k,n)=>{if(n<1)return;if(flash(k))S.bin[k]=(S.bin[k]||0)+n;else S.stock[k]=(S.stock[k]||0)+n};
 const drop=p=>{const i=pals.indexOf(p);if(i>=0)pals.splice(i,1);scene.remove(p.g);disposeObj(p.g)};
 /* --- Wojtek + Szymon --- */
 const endTeam=taken=>{if(T.hold){give(T.hold.k,T.hold.n);T.hold=null}
  if(T.p){T.p.team=0;if(!pals.includes(T.p)){T.p.clients.forEach(c=>delete c.o.pal);drop(T.p)}}
  setCarry(wj.o,null);setCarry(wk.o,null);wj.pair=false;wk.pair=false;T.on=0;T.p=null;
  wj.wait=.5;wj.path=null;wj.pathIndex=0;workerTarget(wj);if(!taken&&SZ.ph==='pair')szBack(wk)};
 const teamFree=()=>!(wk.hid||wk.entry||wk.job||wj.hid||wj.entry||wj.job||wk.pair||wj.pair||SZ.ph!=='idle'||SEB.ph!=='idle'||ARG.on||wk.o.userData.stun>0||wj.o.userData.stun>0);
 const teamGo=(ph,p)=>{T.ph=ph;T.t=0;go(wj,p);go(wk,near(p.x-1.3,p.z))};
 const needFlash=()=>{const out=[];T.p.clients.forEach(c=>c.o.lines.forEach(l=>{if(flash(l.k)&&rem(c,l)>0)out.push({c,l})}));return out};
 const nextFlash=()=>{const q=needFlash().find(q=>(S.bin[q.l.k]||0)>0||S.stock['f'+q.l.k.split('|')[1]]>0);
  if(!q){endTeam();return}
  const k=q.l.k,ready=S.bin[k]||0;T.q=q;
  if(ready>0){const b=binStand();T.src='bin';teamGo('src',near(b[0],b[1]));wj.task='Z Szymonem bierze gotowe obróbki'}
  else{T.src='bend';teamGo('src',near(20.2,16.8));wj.task='Z Szymonem wygina obróbki na WZ'}wk.task=wj.task};
 const startTeam=()=>{if(!teamFree())return;
  const free=S.orders.filter(o=>!o.pal&&flashQty(o)>0);if(!free.length)return;
  const o=free[0];
  const shared=small(o)&&pals.find(p=>!p.leaving&&p.clients.length<3&&p.clients.every(c=>c.small));
  let p=shared;
  if(!p){p=newPallet();T.fresh=1}else T.fresh=0;
  const add=q=>{addClient(p,q);p.clients[p.clients.length-1].small=small(q)};
  add(o);if(small(o))free.slice(1).filter(small).forEach(q=>{if(p.clients.length<3)add(q)});
  p.team=1;T.p=p;T.on=1;wk.pair=true;wj.pair=true;SZ.ph='pair';SZ.rot=wk.o.rotation.y;setCarry(wj.o,null);setCarry(wk.o,null);wj.palK=null;
  if(T.fresh){teamGo('stack',stack());wj.task=wk.task='Idą po paletę EURO obok łat'}else{tag(p);nextFlash()}};
 const teamTick=dt=>{
  if(SZ.ph!=='pair'){endTeam(true);return}
  if(wj.job||wj.entry||wk.o.userData.stun>0||wj.o.userData.stun>0){endTeam();return}
  T.t+=dt;
  if(T.ph==='stack'){const a=at(wj,dt,.7),b=at(wk,dt,.9);if(a&&b){
     if(!place(T.p)){endTeam();return}tag(T.p);setCarry(wj.o,'pairB');setCarry(wk.o,'pairB');teamGo('carry',near(T.p.spot.x+1.2,T.p.spot.z));wj.task=wk.task='Niosą paletę EURO';
     wj.forceMsg='Szymon, bierzemy paletę!';workerTalk(wj)}
    return}
  if(T.ph==='carry'){const a=at(wj,dt,.7),b=at(wk,dt,.9),A=wj.o.position,B_=wk.o.position;
    T.p.g.position.set((A.x+B_.x)/2,.8,(A.z+B_.z)/2);T.p.g.rotation.y=Math.atan2(-(A.z-B_.z),A.x-B_.x);
    if(a&&b){T.p.g.position.set(T.p.spot.x,.12,T.p.spot.z);T.p.g.rotation.y=0;setCarry(wj.o,null);setCarry(wk.o,null);nextFlash()}
    return}
  if(T.ph==='src'){const a=at(wj,dt,1),b=at(wk,dt,1.2);if(a&&b){T.ph='make';T.t=0;if(T.src==='bend'){S.bp=1;bendSnd()}}return}
  if(T.ph==='make'){if(T.t<(T.src==='bend'?3:.8))return;
    const {c,l}=T.q,k=l.k,f='f'+k.split('|')[1];let n=Math.max(0,rem(c,l));
    if(T.src==='bin'){n=Math.min(n,S.bin[k]||0);S.bin[k]-=n}else{n=Math.min(n,S.stock[f]||0);S.stock[f]-=n;S.score+=3*n}
    if(!n){nextFlash();return}
    T.hold={k,n};setCarry(wj.o,'obrobki2F');setCarry(wk.o,'pairB');teamGo('back',near(T.p.spot.x+1.2,T.p.spot.z));wj.task=wk.task='Niosą obróbki na paletę '+T.p.nr;return}
  if(T.ph==='back'){const a=at(wj,dt,.8),b=at(wk,dt,1.1);if(a&&b){const {c,l}=T.q;c.on[l.k]=(c.on[l.k]||0)+T.hold.n;lay(T.p,l.k,T.hold.n);T.hold=null;setCarry(wj.o,null);setCarry(wk.o,null);tone(240,.1,'triangle',.1);
     wk.forceMsg='Obróbki ułożone – '+c.o.klient+'!';workerTalk(wk);nextFlash()}}};
 /* --- Grzegorz --- */
 const endG=()=>{if(G.hold){give(G.hold.k,G.hold.n);G.hold=null}
  if(G.p){G.p.leaving=0;if(!pals.includes(G.p)){G.p.clients.forEach(c=>delete c.o.pal);drop(G.p)}else if(G.ph==='bus'){G.p.g.position.set(G.p.spot.x,.12,G.p.spot.z)}}
  setCarry(gz.o,null);gz.pair=false;G.on=0;G.p=null;gz.wait=.5;gz.path=null;gz.pathIndex=0;if(!gz.entry)workerTarget(gz)};
 const startG=(ph,p,dest,task)=>{G.on=1;G.ph=ph;G.p=p;gz.pair=true;setCarry(gz.o,null);gz.palK=null;if(gz.cb)gz.cb.visible=false;go(gz,dest);gz.task=task};
 const pickG=()=>{if(gz.hid||gz.entry||gz.job||gz.pair||gz.o.userData.stun>0)return;
  for(const p of pals){if(p.team)continue;let missing=false;
   for(const c of p.clients)for(const l of c.o.lines){if(HEAVY(l.k)||rem(c,l)<1)continue;missing=true;
    const have=flash(l.k)?(S.bin[l.k]||0):(S.stock[l.k]||0);if(have<1)continue;
    const b=binStand(),q=flash(l.k)?{x:b[0],z:b[1]}:nearShelf(l.k,gz.o.position.x,gz.o.position.z);
    G.q={c,l};startG('get',p,near(q.x,q.z),'Kompletuje WZ na paletę '+p.nr+': '+nm(l.k));return}
   if(!missing&&B.ph==='park'){p.leaving=1;startG('hook',p,near(p.spot.x+1,p.spot.z),'Zabiera paletę '+p.nr+' na Busa');return}}
  const o=S.orders.find(o=>!o.pal&&!flashQty(o)&&o.lines.some(l=>!HEAVY(l.k)&&l.d<l.n));
  if(o){const p=newPallet();addClient(p,o);startG('stack',p,stack(),'Idzie po paletę EURO dla: '+o.klient)}};
 const gTick=dt=>{
  if(gz.entry||gz.job||(G.p&&!G.p.clients.length)){endG();return}
  if(gz.o.userData.stun>0)return;
  const p=G.p;
  if(G.ph==='stack'){if(at(gz,dt,.8)){if(!place(p)){endG();return}tag(p);setCarry(gz.o,'pairB');G.ph='carry';go(gz,near(p.spot.x+1,p.spot.z))}return}
  if(G.ph==='carry'){const a=at(gz,dt,.8),o=gz.o;p.g.position.set(o.position.x+Math.sin(o.rotation.y)*.8,.85,o.position.z+Math.cos(o.rotation.y)*.8);p.g.rotation.y=o.rotation.y;
    if(a){p.g.position.set(p.spot.x,.12,p.spot.z);p.g.rotation.y=0;endG()}return}
  if(G.ph==='get'){if(at(gz,dt,1.6)){const {c,l}=G.q,src=flash(l.k)?S.bin:S.stock,n=Math.max(0,Math.min(rem(c,l),src[l.k]||0));
     if(!n){endG();return}src[l.k]-=n;G.hold={k:l.k,n};setCarry(gz.o,flash(l.k)?'blacha':'towar');G.ph='put';go(gz,near(p.spot.x+1,p.spot.z))}return}
  if(G.ph==='put'){if(at(gz,dt,.9)){const {c,l}=G.q;if(p.clients.includes(c)){c.on[l.k]=(c.on[l.k]||0)+G.hold.n;lay(p,l.k,G.hold.n);G.hold=null;tone(220,.08,'triangle',.08)}endG()}return}
  if(G.ph==='hook'){if(at(gz,dt,1)){const bz=Z.find(q=>q.kind==='bus');setCarry(gz.o,'pairB');G.ph='bus';go(gz,near(bz.x+2.2,bz.z))}return}
  if(G.ph==='bus'){if(B.ph!=='park'){endG();return}
    const a=at(gz,dt,1.5),o=gz.o;p.g.position.set(o.position.x+Math.sin(o.rotation.y)*.8,.85,o.position.z+Math.cos(o.rotation.y)*.8);p.g.rotation.y=o.rotation.y;
    if(a){p.clients.forEach(c=>{c.o.lines.forEach(l=>{const have=c.on[l.k]||0,n=Math.min(have,l.n-l.d);l.d+=n;S.score+=5*n;give(l.k,have-n)});delete c.o.pal;
        if(c.o.lines.every(l=>l.d>=l.n)){S.orders.splice(S.orders.indexOf(c.o),1);S.score+=50;awardSkillPoints(2,'Ukończono zamówienie WZ');toast('WZ-'+c.o.id+' ('+c.o.klient+') na Busie! +50 zł')}else toast('WZ-'+c.o.id+': paleta na Busie, łaty/kontrłaty do dołożenia wózkiem.')});
      ping();p.clients=[];drop(p);G.p=null;endG()}}};
 (window.__ANIM=window.__ANIM||[]).push(dt=>{
  if(!gameStarted||S.dayEnd)return;
  if(day!==S.day){if(T.on)endTeam();if(G.on)endG();day=S.day;nr=0}
  /* WZ zniknął (załadowany ręcznie albo przeterminowany) – towar z palety wraca na stan */
  const all=pals.slice();[T.p,G.p].forEach(p=>{if(p&&!all.includes(p))all.push(p)});
  all.forEach(p=>{const gone=p.clients.filter(c=>!S.orders.includes(c.o));if(!gone.length)return;
   gone.forEach(c=>Object.keys(c.on).forEach(k=>give(k,c.on[k])));p.clients=p.clients.filter(c=>!gone.includes(c));
   if(p.clients.length){if(p.nr)tag(p)}else{if(T.p===p)endTeam();if(G.p===p)endG();if(pals.includes(p))drop(p)}});
  if(T.on)teamTick(dt);else startTeam();
  if(G.on)gTick(dt);else pickG()});
}catch(e){try{console.error('palety WZ:',e)}catch(_){}}})();
/* ===== ZNACZENIE BLACH PRZY STOLE OBOK GILOTYNY =====
   Co kilka minut Szymon (wschodni koniec stołu) i Wojtek (zachodni koniec) normalnie siadają na krzesłach
   obok gilotyny na ok. 2 minuty: kładą na stole blachę, jeden mierzy miarką, drugi znaczy ją długopisem,
   potem razem obracają blachę na drugą stronę i tak w kółko. Potem wstają i wracają do swoich zajęć.
   Ustawienia do zmiany: window.__MARK.DUR (czas siedzenia, s), CD_MIN / CD_MAX (przerwa między sesjami, s).
   Test z konsoli: window.__MARK.start() */
(function(){try{
 const wk=WK[0],wj=WK[1];
 if(!wk||!wj)return;
 const MK=window.__MARK={on:0,ph:'idle',t:0,cd:rnd(70,110),DUR:120,CD_MIN:170,CD_MAX:300,start(){if(!MK.on)MK.cd=0}};
 const TX=20.2,TZ=15.2,SHY=1.012,SW=2.3,SD=.75,SEAT_Y=-.1,ARM0=-1.25,MEAS=7.5,MARKT=11,FLIP=2.8;
 /* 0 = Szymon (krzesło przy wschodnim końcu stołu), 1 = Wojtek (przy zachodnim); sg = strona arkusza (+x / -x) */
 const SD_=[
  {w:wk,name:'Szymon',seat:{x:21.95,z:TZ},face:-Math.PI/2,stand:{x:21.9,z:16.05},sg:1,tape:'ar',pen:'al'},
  {w:wj,name:'Wojtek',seat:{x:18.45,z:TZ},face:Math.PI/2,stand:{x:18.5,z:16.05},sg:-1,tape:'al',pen:'ar'}];
 const lam=c=>new THREE.MeshLambertMaterial({color:c});
 const sm=t=>t*t*(3-2*t),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
 const lerpAng=(a,b,t)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return a+d*t};
 const say=(w,t)=>{try{w.forceMsg=t;workerTalk(w)}catch(e){}};
 const L_TAKE=[['Siadamy, trzeba oznaczyć blachy.','Dawaj, już siadam.'],['Szymon, znaczymy tę partię?','Znaczymy, kładź blachę.']];
 const L_MEAS=['Dwa metry dziesięć. Zapisuj.','Trzymaj koniec miarki.','Sto dwadzieścia pięć, tu będziemy ciąć.','Zmierzę jeszcze raz, na wszelki wypadek.','Na rąbek dwadzieścia milimetrów.'];
 const L_MARK=['Zapisuję: dwieście dziesięć.','Znaczę zagięcie.','Poprawię tę kreskę.','Linia jest, można ciąć.','Dobra, mam.'];
 const L_FLIP=['Obracamy na trzy!','Raz, dwa — obracamy.','Odwracamy, uważaj na krawędź.','Na drugą stronę.'];
 const L_END=['Gotowe, wracamy do roboty.','Oznaczone. Do roboty.'];
 /* blacha na stole (spód szary, wierzch kolorowy – widać, że się ją obraca) */
 const sheetMats=[0xb9bfc4,0xb9bfc4,0x4a525a,0xc9ced2,0xb9bfc4,0xb9bfc4].map(c=>{const m=lam(c);m.transparent=true;m.opacity=0;return m});
 const SHEET_COL=[0x4a525a,0x6b4a3f,0x2a2d31,0x8e3328];let sessionN=0;
 const sheetG=new THREE.Group();sheetG.position.set(TX,SHY,TZ);sheetG.visible=false;scene.add(sheetG);
 sheetG.add(new THREE.Mesh(new THREE.BoxGeometry(SW,.008,SD),sheetMats));
 const marksG=new THREE.Group();sheetG.add(marksG);
 const unitGeo=new THREE.BoxGeometry(1,1,1),matW=new THREE.MeshBasicMaterial({color:0xf4efc4}),matB=new THREE.MeshBasicMaterial({color:0x1b2a6b});
 const tapeBand=new THREE.Mesh(unitGeo,new THREE.MeshBasicMaterial({color:0xf2c230})),tapeHook=new THREE.Mesh(new THREE.BoxGeometry(.012,.022,.03),lam(0x888888));
 tapeBand.visible=tapeHook.visible=false;sheetG.add(tapeBand);sheetG.add(tapeHook);
 /* miarka i długopis w rękach */
 SD_.forEach(P=>{const rig=P.w.o.userData.walkRig;if(!rig)return;
  const pen=new THREE.Group();pen.add(new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,.15,8),lam(0x1b3a8a)));
  const tip=new THREE.Mesh(new THREE.CylinderGeometry(.002,.009,.025,8),lam(0xdddddd));tip.position.y=-.085;pen.add(tip);
  pen.rotation.x=Math.PI/4;pen.position.set(0,-.76,.07);pen.visible=false;rig[P.pen].add(pen);P.penO=pen;
  const tp=new THREE.Group();tp.add(new THREE.Mesh(new THREE.BoxGeometry(.075,.05,.075),lam(0xf2c230)));
  const cap=new THREE.Mesh(new THREE.BoxGeometry(.077,.012,.077),lam(0x222222));cap.position.y=.02;tp.add(cap);
  tp.position.set(0,-.77,.05);tp.visible=false;rig[P.tape].add(tp);P.tapeO=tp});
 if(!wk.o.userData.walkRig||!wj.o.userData.walkRig)return;

 let wr=1,cycle=0,sp='',spT=0,work=0,flips=0,markStep=0,flipSnd=0,said=0,takeL=L_TAKE[0];
 const free=(x,z)=>{if(wFree(x,z))return{x,z};for(let r=.3;r<=1.5;r+=.3)for(let k=0;k<12;k++){const px=x+Math.cos(k*Math.PI/6)*r,pz=z+Math.sin(k*Math.PI/6)*r;if(wFree(px,pz))return{x:px,z:pz}}return null};
 const fixLegs=o=>{const u=o.userData;if(u._mkLegs||!u.sitLegs)return;u._mkLegs=1;
  /* krótsze podudzia: stopy na podłodze blacharni (podłoga .155 m, siedzisko .6 m) */
  u.sitLegs.forEach(g=>{const sh=g.children[1],ft=g.children[2];if(sh){sh.scale.y=.643;sh.position.y=-.2}if(ft)ft.position.y=-.39})};
 const setOpacity=a=>sheetMats.forEach(m=>{m.opacity=a;m.transparent=a<1});
 const clearMarks=()=>{while(marksG.children.length)marksG.remove(marksG.children[0])};
 const addMark=type=>{
  const P=SD_[wr],face=(flips%2)?-1:1,y=face*.0055,m=new THREE.Mesh(unitGeo,face>0?matW:matB);
  if(marksG.children.length>70)marksG.remove(marksG.children[0]);
  if(type==='line'){m.scale.set(.006,.002,.6);m.position.set(P.sg*(.75+Math.random()*.2),y,0)}
  else{m.scale.set(.012+Math.random()*.02,.002,.007);m.position.set(P.sg*(.75+Math.random()*.2)-P.sg*(.05+markStep*.04),y,face*-.2+(Math.random()-.5)*.03)}
  marksG.add(m)};

 function start(){
  if(S.over||S.dayEnd)return false;
  if(SZ.ph!=='idle'||wk.pair||wj.pair||wj.job)return false;
  const PR=window.__PAIR;if(PR&&PR.on)return false;
  if(ARG.on||mar.on||SEB.ph!=='idle')return false;
  if(wk.o.userData.stun>0||wj.o.userData.stun>0)return false;
  if(tr.ph==='park'&&tr.mode==='unload')return false;
  if(typeof S.gh==='number'&&S.gh>14.6)return false;/* sesja ~2 min (≈1,3 h gry) ma się zmieścić przed 16:00 */
  const g0=free(SD_[0].stand.x,SD_[0].stand.z),g1=free(SD_[1].stand.x,SD_[1].stand.z);if(!g0||!g1)return false;
  SD_[0].go=g0;SD_[1].go=g1;
  MK.on=1;MK.ph='walk';MK.t=0;wk.pair=true;wj.pair=true;SZ.ph='pair';SZ.rot=wk.o.rotation.y;
  setCarry(wj.o,null);setCarry(wk.o,null);wj.palK=null;if(wj.cb)wj.cb.visible=false;wj.o.position.y=0;wk.o.position.y=0;
  SD_.forEach(P=>{Object.assign(P.w,{tx:P.go.x,tz:P.go.z,path:null,pathIndex:0,stuck:0,retryPath:0});P.w.task='Idzie znaczyć blachy przy stole'});
  wr=1;cycle=0;sp='';work=0;flips=0;markStep=0;
  return true}

 function finish(normal,taken){
  try{
   SD_.forEach(P=>{const o=P.w.o,u=o.userData;
    if(u.sitting){sitPose(o,false);o.position.set(P.stand.x,0,P.stand.z)}
    if(u.walkRig){u.walkRig.al.rotation.z=-.16;u.walkRig.ar.rotation.z=.16}
    P.penO.visible=P.tapeO.visible=false});
   sheetG.visible=false;setOpacity(0);clearMarks();tapeBand.visible=tapeHook.visible=false;sheetG.rotation.x=0;sheetG.position.y=SHY;
   const wasPair=SZ.ph==='pair';
   wk.pair=false;wj.pair=false;MK.on=0;MK.ph='idle';MK.t=0;sp='';
   MK.cd=normal?rnd(MK.CD_MIN,MK.CD_MAX):rnd(60,120);
   wj.wait=.5;wj.path=null;wj.pathIndex=0;wj.task='Wraca do pracy';workerTarget(wj);
   if(wasPair&&!taken)szBack(wk)
  }catch(e){try{console.error('znaczenie blach:',e)}catch(_){}MK.on=0;wk.pair=false;wj.pair=false}}

 function sheetPose(){
  let y=SHY,rx=flips*Math.PI;
  if(sp==='flip'){const p=cl(spT/FLIP,0,1);y+=.16*Math.sin(Math.PI*p);rx+=Math.PI*sm(cl((p-.2)/.6,0,1))}
  sheetG.position.y=y;sheetG.rotation.x=rx}
 function tapeUpdate(){
  if(MK.ph!=='work'||sp!=='measure'){tapeBand.visible=tapeHook.visible=false;return}
  const u=spT/MEAS,Lt=2.2*sm(cl(u/.3,0,1))*(1-sm(cl((u-.72)/.28,0,1)));
  const m=1-wr,sg=SD_[m].sg,face=(flips%2)?-1:1,y=face*.0058,z=face*.27;
  tapeBand.visible=tapeHook.visible=Lt>.02;
  tapeBand.scale.set(Math.max(.001,Lt),.003,.016);tapeBand.position.set(sg*(1.12-Lt/2),y,z);tapeHook.position.set(sg*(1.12-Lt),y+.008,z)}
 function arms(dt){
  const lift=(MK.ph==='work'&&sp==='flip')?Math.sin(Math.PI*cl(spT/FLIP,0,1)):0,f=Math.min(1,dt*10);
  SD_.forEach((P,i)=>{const rig=P.w.o.userData.walkRig;if(!rig)return;
   const L=ARM0-.25*lift;let xl=L,xr=L,zl=-.16,zr=.16;
   if(MK.ph==='work'&&sp==='mark'&&i===wr){const s=Math.sin(MK.t*9),c=Math.sin(MK.t*5.3+1);
    if(P.pen==='ar'){xr=L+.045*s;zr=.16+.05*c}else{xl=L+.045*s;zl=-.16+.05*c}}
   rig.al.rotation.x+=(xl-rig.al.rotation.x)*f;rig.ar.rotation.x+=(xr-rig.ar.rotation.x)*f;
   rig.al.rotation.z+=(zl-rig.al.rotation.z)*f;rig.ar.rotation.z+=(zr-rig.ar.rotation.z)*f})}
 function props(){
  SD_.forEach((P,i)=>{const w=MK.ph==='work';
   P.penO.visible=w&&(sp==='measure'||sp==='mark')&&i===wr;
   P.tapeO.visible=w&&sp==='measure'&&i===1-wr})}
 function nextSub(){
  if(sp==='measure'){sp='mark';spT=0;markStep=0;say(SD_[wr].w,pick(L_MARK))}
  else if(sp==='mark'){sp='flip';spT=0;flipSnd=0;say(SD_[Math.random()<.5?0:1].w,pick(L_FLIP))}
  else{flips++;cycle++;wr=cycle%2===0?1:0;
   if(work>=MK.DUR){MK.ph='put';MK.t=0;sp='';say(SD_[Math.random()<.5?0:1].w,pick(L_END))}
   else{sp='measure';spT=0;say(SD_[1-wr].w,pick(L_MEAS))}}}

 (window.__ANIM=window.__ANIM||[]).push(dt=>{
  if(!MK.on){if(wk.hid||wk.entry||wk.job||wj.entry)return;if((MK.cd-=dt)<=0){MK.cd=4;start()}return}
  try{
   if(S.over){finish(false);return}
   if(SZ.ph!=='pair'){finish(false,true);return}/* Szymona przejął ktoś inny (np. zamówienie Sebusa) */
   if(mar.on||SEB.ph!=='idle'||wk.o.userData.stun>0||wj.o.userData.stun>0){finish(false);return}
   MK.t+=dt;
   if(MK.ph==='walk'){
    let n=0;SD_.forEach(P=>{const o=P.w.o,d=Math.hypot(P.go.x-o.position.x,P.go.z-o.position.z);if(d>.45)workerGo(P.w,dt,1.15);else{o.position.y=0;n++}});
    if(n===2){MK.ph='sit';MK.t=0;SD_.forEach(P=>{const o=P.w.o;P.from={x:o.position.x,z:o.position.z,r:o.rotation.y}})}
    else if(MK.t>35)finish(false);
    return}
   if(MK.ph==='sit'){
    const p=cl(MK.t/.9,0,1);
    SD_.forEach(P=>{const o=P.w.o,u=o.userData;
     if(p<.5){const q=sm(p/.5);o.position.x=P.from.x+(P.seat.x-P.from.x)*q;o.position.z=P.from.z+(P.seat.z-P.from.z)*q;o.position.y=0;o.rotation.y=lerpAng(P.from.r,P.face,q)}
     else{if(!u.sitting){o.position.x=P.seat.x;o.position.z=P.seat.z;o.rotation.y=P.face;sitPose(o,true,'desk');fixLegs(o)}
      o.position.y=.155+(SEAT_Y-.155)*sm((p-.5)/.5)}});
    if(p>=1){MK.ph='take';MK.t=0;sheetG.visible=true;setOpacity(0);sheetMats[2].color.setHex(SHEET_COL[sessionN++%SHEET_COL.length]);
     flips=0;sheetG.rotation.x=0;clearMarks();takeL=pick(L_TAKE);say(SD_[1].w,takeL[0]);said=0}
    return}
   if(MK.ph==='take'){
    SD_.forEach(P=>{P.w.o.position.y=SEAT_Y});
    setOpacity(sm(cl((MK.t-.4)/.9,0,1)));arms(dt);
    if(MK.t>.8&&!said){said=1;say(SD_[0].w,takeL[1])}
    if(MK.t>1.6){setOpacity(1);MK.ph='work';MK.t=0;work=0;sp='measure';spT=0;wr=1;cycle=0;say(SD_[1-wr].w,pick(L_MEAS))}
    return}
   if(MK.ph==='work'){
    work+=dt;spT+=dt;
    SD_.forEach(P=>{P.w.o.position.y=SEAT_Y});
    if(sp==='mark'){const marks=[.1,.28,.42,.56,.7,.84];while(markStep<marks.length&&spT/MARKT>=marks[markStep]){addMark(markStep===0?'line':'text');markStep++}}
    if(sp==='flip'&&!flipSnd&&spT/FLIP>.45){flipSnd=1;try{tone(170,.28,'sawtooth',.035,90)}catch(e){}}
    const dur=sp==='measure'?MEAS:sp==='mark'?MARKT:FLIP;
    if(spT>=dur)nextSub();
    props();tapeUpdate();sheetPose();arms(dt);
    return}
   if(MK.ph==='put'){
    SD_.forEach(P=>{P.w.o.position.y=SEAT_Y;P.penO.visible=P.tapeO.visible=false});
    tapeBand.visible=tapeHook.visible=false;sheetPose();setOpacity(1-sm(cl(MK.t/.9,0,1)));arms(dt);
    if(MK.t>1.1){sheetG.visible=false;setOpacity(0);clearMarks();flips=0;sheetG.rotation.x=0;sheetG.position.y=SHY;
     MK.ph='stand';MK.t=0;SD_.forEach(P=>{const o=P.w.o;P.from={x:o.position.x,z:o.position.z,r:o.rotation.y};P.up=0})}
    return}
   if(MK.ph==='stand'){
    const p=cl(MK.t/.9,0,1);
    SD_.forEach(P=>{const o=P.w.o,u=o.userData;
     if(p<.5){o.position.y=SEAT_Y+(.155-SEAT_Y)*sm(p/.5)}
     else{if(u.sitting){sitPose(o,false);o.position.y=0;
       o.rotation.y=Math.atan2(P.stand.x-o.position.x,P.stand.z-o.position.z)}
      const q=sm((p-.5)/.5);o.position.x=P.from.x+(P.stand.x-P.from.x)*q;o.position.z=P.from.z+(P.stand.z-P.from.z)*q;o.position.y=0}});
    if(p>=1)finish(true);
    return}
  }catch(e){try{console.error('znaczenie blach:',e)}catch(_){}finish(false)}
 });
}catch(e){try{console.error('znaczenie blach (init):',e)}catch(_){}}})();
/* ===== wysokość podłogi pod stopami + blacha niesiona w rękach (zamiast kartonu na biodrze) ===== */
(function(){try{
 window.__fh=()=>0;
 window.__fkh=()=>0;
 const all=()=>[...S.npcs.map(n=>n.o),...WK.map(w=>w.o),mar.o,SEB.p];
 (window.__ANIM=window.__ANIM||[]).push(dt=>{
  WK.forEach(w=>{if(w.pair)return;const o=w.o,u=o.userData;if(!u.walkRig||!w.cb)return;
   w.cb.material.visible=false;
   if(w.cb.visible){if(u.carry!=='blacha'){setCarry(o,'blacha');u.cbCarry=1}}
   else if(u.cbCarry){u.cbCarry=0;if(u.carry==='blacha')setCarry(o,null)}});
  /* rynny i rury tylko na zewnątrz: w hali pracownik nie niesie ich wcale */
  WK.forEach(w=>{const u=w.o.userData,x=w.o.position.x,z=w.o.position.z;if((u.carry==='rynna'||u.carry==='rura')&&((x>13.4&&x<19.9&&z>10.6&&z<19.4)||(x>11.6&&x<20.3&&z>24.5&&z<33.5))){setCarry(w.o,null);w.palK=null}});
  all().forEach(o=>{
   if(!o||!o.userData.walkRig||o.userData.sitting)return;
   // Punkt bazowy modeli person() znajduje się ok. 30 cm poniżej podeszew.
   // Ustawiamy wysokość bezpośrednio, aby nie kumulować błędu podczas animacji.
   const floor=window.__fh(o.position.x,o.position.z)+window.__ch(o.position.x,o.position.z);
   o.position.y=.30+floor;
   o.userData._ly=o.position.y;
   o.userData._fo=floor;
  });
 });
}catch(e){try{console.error(e)}catch(_){}}})();

['h1','h2'].forEach(id=>{const e=$(id),d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');let last='';Object.defineProperty(e,'innerHTML',{get(){return d.get.call(e)},set(v){if(v!==last){last=v;d.set.call(e,v)}}})});
let mapT=0;applySettings();
/* ===== LAGI: drobne elementy dalej niż 28 m od kamery nie są rysowane ===== */
let __mmT=0,__mmV=false;function menuHiddenC(){const n=performance.now();if(n-__mmT>120){__mmT=n;const e=document.getElementById('mainMenu');__mmV=!e||getComputedStyle(e).display==='none'}return __mmV}
let cullList=[],cullN=0;const cullV=new THREE.Vector3(),cullS=new THREE.Vector3();
function cullSmall(){if(cullN++%80===0){cullList=[];scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh)return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();cullS.setFromMatrixScale(o.matrixWorld);if(g.boundingSphere.radius*Math.max(cullS.x,cullS.y,cullS.z)<.45)cullList.push(o)})}
for(const o of cullList){cullV.setFromMatrixPosition(o.matrixWorld);o.layers.set(cullV.distanceToSquared(cam.position)>784?1:0)}}
setInterval(()=>{if(gameStarted&&!document.hidden)cullSmall()},250);
(function loop(){requestAnimationFrame(loop);const dt=Math.min(clk.getDelta(),.05);if(gameStarted&&!S.over&&!S.dayEnd&&menuHiddenC())update(dt);
if((hc-=dt)<=0){hc=.3;hud()}
if(window.__SET.shadow&&(S.t-(window.__shT||0))>3){window.__shT=S.t;scene.traverse(o=>{if(o.isMesh&&!o.userData.shDone){o.castShadow=true;o.receiveShadow=true;o.userData.shDone=1}})}
/* wardrobe proximity */if(window.__WARDROBE_POS||window.__WARDROBE_OBJ){var _wd=window.__WARDROBE_POS||(window.__WARDROBE_OBJ&&window.__WARDROBE_OBJ.pos)||{x:0,z:0};if(Math.hypot(P.x-_wd.x,P.z-_wd.z)<1.5){if(keys.KeyE){keys.KeyE=0;var _wu=document.getElementById('wardrobeUI');if(_wu)_wu.style.display=_wu.style.display==='none'?'block':'none';}}}
const z=near();let h='';if(z&&!bendOpen){h=z.kind=='shelf'?(HEAVY(z.k)&&!FK.on?`${nm(z.k)} (stan ${S.stock[z.k]}) – tylko wózkiem widłowym [F]`:`[E] Weź: ${nm(z.k)} (stan ${S.stock[z.k]}) · [Q] Odłóż`):z.kind=='radio'?(RADIO.on?'[E] Następny utwór / wyłącz wieżę (gra: '+TRACKS[RADIO.tr].name+')':'[E] Włącz wieżę'):z.kind=='heater'?(window.__HEATER.on?'Promiennik gazowy · [E] WYŁĄCZ · gaz '+Math.round(window.__HEATER.gas)+'%':'Promiennik gazowy · [E] WŁĄCZ · gaz '+Math.round(window.__HEATER.gas)+'%'):z.kind=='guil'?'Gilotyna · [E] Utnij blachę':z.kind=='gas'?(FK.on?'Zsiądź z wózka [F], żeby wziąć butlę gazową':(S.cyl?'Niesiesz pełną butlę – zanieś ją do wózka [E]':'[E] Weź pełną butlę gazową (za darmo)')):z.kind=='bend'?'[E] Uruchom zaginarkę':z.kind=='bin'?'[E] Zabierz gotowe obróbki':z.kind=='bus'?'[E] Załaduj towar na Busa':z.kind=='pj'?(PJ.on?'Paleciak: W/S pchanie, A/D skręt · [J] zejdź':'[J] Weź paleciak – przewóz towarów (max '+pjCap()+')'):(tr.mode=='load'?`[E] Załaduj na ${vname()} (zostało ${left()})`:`[E] Zdejmij paletę z ${tr.veh=='hds'?'HDS-a':tr.veh=='lemar'?'TIR-a Lemar':'TIR-a'} (zostało ${left()})`)}
{const gp=nearPile();if(gp&&!bendOpen&&pileWins(z,gp))h=(h?h+' · ':'')+'[E] Podnieś z ziemi: '+nm(gp.k)+' ('+gp.n+' szt.)'+(HEAVY(gp.k)&&!FK.on?' – tylko wózkiem [F]':'');if(!bendOpen&&(bagN()>0||(FK.on&&fkN()>0))&&(!z||z.kind!='shelf'))h=(h?h+' · ':'')+'[Q] Odłóż na ziemię'}if(S.cyl&&!FK.on&&nearFK())h+=(h?' · ':'')+'[E] Wymień butlę w wózku';if(!h&&window.__WARDROBE_POS&&Math.hypot(P.x-window.__WARDROBE_POS.x,P.z-window.__WARDROBE_POS.z)<1.5)h='[E] Szatnia – zmień strój';if(!h&&window.__blach1DoorHint)h=window.__blach1DoorHint(P);if(!h&&window.__officeDoorHint)h=window.__officeDoorHint(P);if(!h&&window.__piecHint)h=window.__piecHint(P);if(FK.on)h+=(h?' · ':'')+'[F] Zsiądź z wózka';else if(nearFK())h+=(h?' · ':'')+'[E] Wsiądź na wózek widłowy 2 t (udźwig 40 szt.)';if(h!=hl){hl=h;$('hint').textContent=h;$('hint').style.display=h?'block':'none'}
if(gameStarted){if((mapT-=dt)<=0){const _m0=performance.now();mapT=bigOpen?.034:.1;drawMaps();if(window.__PROF)window.__PROF.map+=performance.now()-_m0}const _r0=performance.now();R.render(scene,cam);if(window.__PROF){window.__PROF.r+=performance.now()-_r0;window.__PROF.f++}}})();

/* ===== BRAMA WJAZDOWA + PORANNY PRZYJAZD AUT (Ford / Peugeot) + MONIKA, CZESŁAW, GRZEGORZ OD 8:00 ===== */
(function(){try{
const GX0=-14.2,GX1=-7,GZ=36,CX=(GX0+GX1)/2;      /* otwór bramy w płocie */
const LANE=-9.1;                                    /* pas dojazdowy do bramy (jak droga busa/TIR-a) */
const WAIT_OPEN=3.4;let ARRIVE_DELAY=30;       /* ~16 s czekania + ok. 4 s dojazdu = auta pod bramą po ok. 20 s */
                                 /* ile sekund auta czekają po otwarciu bramy */
const WORK_H=8;                                     /* od której godziny pojawiają się Monika, Czesław i Grzegorz */
const R3=4;                                         /* promień skrętu przy parkowaniu */
const B=window.__BR={gate:0,gateTarget:0,keys:false,state:'init',t:0,cars:{},first:null,second:null,busy:true,t2:0,lastGh:0,started:false,loadT:0};
window.__gateClosed=true;
window.__gateBlock=function(){return !!(window.__gateClosed||B.busy||(WK[0]&&WK[0].entry))};

/* ---------- BRAMA (dwa skrzydła, otwierane do środka) ---------- */
const frameMat=new THREE.MeshLambertMaterial({color:0x2b3037}),barMat=new THREE.MeshLambertMaterial({color:0x3d444c}),lockMat=new THREE.MeshLambertMaterial({color:0xe8b923});
function mkLeaf(side,hx){
 const g=new THREE.Group(),w=(GX1-GX0)/2-.21,h=2.25,y0=.2,X=u=>side*u;
 const add=(sx,sy,sz,x,y,z,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m||frameMat);b.position.set(x,y,z);g.add(b);return b};
 add(w,.1,.08,X(w/2),y0+.05,0);add(w,.1,.08,X(w/2),y0+h-.05,0);add(w,.08,.08,X(w/2),y0+h/2,0);
 add(.08,h,.08,X(.04),y0+h/2,0);add(.08,h,.08,X(w-.04),y0+h/2,0);
 for(let i=1;i<14;i++)add(.03,h-.2,.03,X(w*i/14),y0+h/2,0,barMat);
 const dl=Math.hypot(w,h-.2),d=add(dl,.05,.05,X(w/2),y0+h/2,0);d.rotation.z=side*Math.atan2(h-.2,w);
 if(side<0){add(.14,.2,.07,X(w-.1),y0+1.05,.06,lockMat);add(.03,.5,.03,X(w-.1),y0+1.3,.06,lockMat)}
 g.position.set(hx,0,GZ);scene.add(g);return g}
const gL=mkLeaf(1,GX0+.18),gR=mkLeaf(-1,GX1-.18);
const OPEN_ANG=1.75,ease=u=>u*u*(3-2*u);
/* tabliczka nad kłódką: stan bramy */
const gateTex=[['🔒 BRAMA ZAMKNIĘTA','#b3261e'],['🔓 BRAMA OTWARTA','#1e7a34']].map(([t,col])=>{const c=document.createElement('canvas');c.width=512;c.height=112;const g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,512,112);g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(4,4,504,104);g.fillStyle='#fff';g.font='bold 42px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(t,256,58);return new THREE.CanvasTexture(c)});
const gateSign=new THREE.Sprite(new THREE.SpriteMaterial({map:gateTex[0]}));gateSign.scale.set(2.6,.57,1);gateSign.position.set((GX0+GX1)/2,2.85,GZ);scene.add(gateSign);

/* ---------- AUTA: owinięcie istniejących modeli w ruchomą "ramę" ---------- */
const SPOTS={peugeot:{z:8.3,len:4.4,name:'Peugeot',drv:'Marcel'},ford:{z:14.3,len:4.8,name:'Ford Transit',drv:'Marcin'}};/* drv = kto kieruje autem */
const whoDrv=c=>(c.drv?c.drv+' ('+c.name+')':c.name);
function adopt(){
 if(B.cars.peugeot&&B.cars.ford&&!B.cars.peugeot.stand&&!B.cars.ford.stand)return;
 scene.children.slice().forEach(o=>{
  if(!o.isGroup||o.userData.__rigged)return;
  const p=o.position;if(Math.abs(p.x+14.1)>.06)return;
  const key=Math.abs(p.z-8.3)<.06?'peugeot':Math.abs(p.z-14.3)<.06?'ford':null;
  if(!key)return;
  const ex=B.cars[key];
  if(ex&&!ex.stand)return;
  if(ex&&ex.stand){/* prawdziwy model dotarl: podmien zamiennik */
   ex.rig.remove(ex.stand);ex.stand.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)m.material.dispose()});ex.stand=null;
   o.userData.__rigged=1;const y1=o.position.y;o.position.set(0,y1,0);ex.rig.add(o);return}
  const sp=SPOTS[key],rig=new THREE.Group(),y0=p.y;
  rig.userData.__rigged=1;rig.position.set(-14.1,0,sp.z);scene.add(rig);
  o.userData.__rigged=1;o.position.set(0,y0,0);rig.add(o);
  rig.visible=B.state==='done'||B.state==='parkedAtLoad';
  B.cars[key]={key,rig,len:sp.len,zs:sp.z,name:sp.name,drv:sp.drv,segs:null,si:0,d:0,v:0,pause:0,driving:false,arrived:false,parked:false,label:null};
 })}
function mkStand(key){
  const sp=SPOTS[key],rig=new THREE.Group(),g=new THREE.Group(),van=key==='ford';
  const add=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m)};
  const col=van?0xf2f3f4:0x9aa0a6;
  add(sp.len,van?1.35:.8,1.8,col,0,van?1.0:.7,0);
  add(sp.len*(van?.35:.5),van?.7:.6,1.7,0x2c3a46,van?sp.len*.28:-.1,van?1.9:1.3,0);
  [[-1.4,-.85],[-1.4,.85],[1.4,-.85],[1.4,.85]].forEach(w=>add(.7,.7,.25,0x151515,w[0]*sp.len/4.2,.36,w[1]));
  g.position.y=.14;rig.add(g);rig.userData.__rigged=1;rig.position.set(-14.1,0,sp.z);rig.visible=false;scene.add(rig);
  B.cars[key]={key,rig,len:sp.len,zs:sp.z,name:sp.name,drv:sp.drv,segs:null,si:0,d:0,v:0,pause:0,driving:false,arrived:false,parked:false,label:null,stand:g}}
setInterval(function(){if(document.hidden)return;try{adopt()}catch(e){}},100);
/* Marcin za kierownica Forda: siedzaca postac w kabinie (lewa strona, przod auta = +x ramy); znika, gdy auto stanie na parkingu i kierowca wysiada.
   Gdyby siedzial za daleko / za wysoko, zmien DRV_POS = [x (przod+), y (wysokosc), z (lewo-, prawo+)]. */
const DRV_POS=[.28,-.20,-.42];
function mkSeatedDriver(){
 const o=person(0x8a5a2b,'',0x2c1c10,'#222',1,{skin:0xe8b48a,pants:0x33302c,shoes:0x1a1510});
 scene.remove(o);for(let i=o.children.length-1;i>=0;i--){const c=o.children[i];if(c.isSprite)o.remove(c)}
 sitPose(o,true,'desk');/* istniejaca poza siedzaca (nogi zgiete, rece do przodu) */
 (o.userData.sitLegs||[]).forEach(g=>{g.children[1].visible=g.children[2].visible=false});/* łydki i buty nie wystają spod auta */
 o.rotation.y=Math.PI/2;o.scale.setScalar(.70);o.position.set(DRV_POS[0],DRV_POS[1],DRV_POS[2]);return o}
setInterval(function drvPoll(){if(document.hidden)return;try{
 const c=B.cars.ford;if(!c||!c.rig)return;
 if(!c.drvObj){c.drvObj=mkSeatedDriver();c.rig.add(c.drvObj)}
 c.drvObj.visible=!c.parked}catch(e){}},120);

/* ---------- ścieżki jazdy ---------- */
const th=(hx,hz)=>Math.atan2(-hz,hx);            /* kąt ramy: lokalny +x = kierunek jazdy przodem */
function pLine(x0,z0,x1,z1,tOv){const hx=x1-x0,hz=z1-z0,t=tOv===undefined?th(hx,hz):tOv,N=Math.max(1,Math.ceil(Math.hypot(hx,hz)/.5)),a=[];for(let i=0;i<=N;i++)a.push([x0+hx*i/N,z0+hz*i/N,t]);return a}
function pArc(cx,cz,R,p0,p1,rev){const N=Math.max(4,Math.ceil(Math.abs(p1-p0)*R/.4)),sg=p1>p0?1:-1,a=[];for(let i=0;i<=N;i++){const p=p0+(p1-p0)*i/N,vx=-Math.sin(p)*sg,vz=Math.cos(p)*sg;a.push([cx+R*Math.cos(p),cz+R*Math.sin(p),rev?th(-vx,-vz):th(vx,vz)])}return a}
function mkSeg(pts,v,opt){const c=[0];for(let i=1;i<pts.length;i++)c.push(c[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return Object.assign({pts,c,L:c[c.length-1],v},opt||{})}
function segAt(sg,d){const c=sg.c;let i=1;while(i<c.length-1&&c[i]<d)i++;const a=sg.pts[i-1],b=sg.pts[i],L=(c[i]-c[i-1])||1,t=Math.max(0,Math.min(1,(d-c[i-1])/L));let dt=b[2]-a[2];dt=Math.atan2(Math.sin(dt),Math.cos(dt));return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+dt*t]}
function place(car,q){car.rig.position.set(q[0],0,q[1]);car.rig.rotation.y=q[2]}
function startSegs(car,segs,v0){car.segs=segs;car.si=0;car.d=0;car.v=v0||0;car.pause=0;car.driving=true;place(car,segAt(segs[0],0))}
function drive(car,dt){
 if(!car.driving)return true;
 if(car.pause>0){car.pause-=dt;return false}
 const sg=car.segs[car.si];if(!sg){car.driving=false;return true}
 const rem=Math.max(0,sg.L-car.d),vt=Math.min(sg.v,sg.ease?Math.sqrt(2*3.2*rem)+.2:sg.v);
 car.v+=Math.max(-5*dt,Math.min(3*dt,vt-car.v));
 {/* auto czeka, gdy na drodze stoi inne auto, TIR, wózek lub człowiek */
  const tid=tidOf(car);
  if(tid&&TRAF.holdAlong(tid,cdims(car),[car.rig.position.x,car.rig.position.z,Math.cos(car.rig.rotation.y),-Math.sin(car.rig.rotation.y)],dist=>carAhead(car,dist),Math.max(car.v,1.5),dt)){car.v=0;return false}}
 car.d+=car.v*dt;
 if(car.d>=sg.L-.01){car.d=sg.L;place(car,segAt(sg,sg.L));car.si++;car.d=0;if(sg.wait){car.pause=sg.wait;car.v=0}
  if(car.si>=car.segs.length){car.driving=false;return true}}
 else place(car,segAt(sg,car.d));
 return false}

/* ścieżka dojazdu spod bramy (z kolejki) na stałe miejsce parkingowe: do przodu, skręt w prawo, cofanie tyłem na miejsce */
function entrySegs(car,zc){const zA=car.zs+R3;
 return[mkSeg(pLine(LANE,zc,LANE,zA),5.2),
  mkSeg(pArc(LANE+R3,zA,R3,Math.PI,1.5*Math.PI,false),3,{ease:true,wait:.9}),
  mkSeg(pLine(LANE+R3,car.zs,-14.1,car.zs,0),2.4,{ease:true})]}
const FRONT_Z=37.3;                                  /* przód pierwszego auta zatrzymuje się tuż za bramą */
function queueZ(k){const c1=B.cars[B.first];if(k===B.first||!c1)return FRONT_Z+B.cars[k].len/2;return FRONT_Z+c1.len+1.6+B.cars[k].len/2}
const approachSegs=zc=>[mkSeg(pLine(LANE,67,LANE,zc),8,{ease:true})];
function launchApproach(car,zc){car.rig.visible=true;startSegs(car,approachSegs(zc),7);car.targetZ=zc}
/* ---------- kontrola kolizji aut ---------- */
const tidOf=car=>car.tid||(car.key?'mc_'+car.key:null);
const cdims=car=>[car.hl||(car.len?car.len/2+.08:2.1),car.hw||(car.key==='ford'?.98:.92)];
function segPoses(segs){const a=[];segs.forEach(sg=>{for(let d=0;d<=sg.L+.001;d+=.7){const q=segAt(sg,Math.min(d,sg.L));a.push([q[0],q[1],Math.cos(q[2]),-Math.sin(q[2])])}});return a}
function carAhead(car,dist){let si=car.si,d=car.d+dist;while(si<car.segs.length-1&&d>car.segs[si].L){d-=car.segs[si].L;si++}const sg=car.segs[si],q=segAt(sg,Math.max(0,Math.min(sg.L,d)));return[q[0],q[1],Math.cos(q[2]),-Math.sin(q[2])]}
function setLabel(car,txt){clearLabel(car);car.label=label(txt,'#1f3b6b',.5,0,2.7,0,car.rig)}
function clearLabel(car){if(car.label){try{car.rig.remove(car.label);car.label.material.map.dispose()}catch(e){}car.label=null}}
function parkNow(car){clearLabel(car);car.driving=false;car.parked=true;car.rig.visible=true;car.rig.position.set(-14.1,0,car.zs);car.rig.rotation.y=0}
function hideCar(car){clearLabel(car);car.driving=false;car.parked=false;car.arrived=false;car.started=0;car.rig.visible=false;car.rig.position.set(-14.1,0,car.zs);car.rig.rotation.y=0}

/* ---------- sekwencja poranka ---------- */
function setGate(open,instant){B.gateTarget=open?1:0;if(instant)B.gate=B.gateTarget}
function newMorning(teleport){
 if(WOJ){WOJ.entry='wait';if(WOJ.job){try{endJob(WOJ)}catch(e){WOJ.job=null}}}
 if(SZY){SZY.entry='arrive';SZY.arrT=0;SZY.started=0;SZ.ph='idle';szcAway();SZY.o.position.set(SZY_PARK[0],0,SZY_PARK[1]);SZY.o.rotation.y=Math.PI}
 ARRIVE_DELAY=20+Math.random()*15;/* czas rzeczywisty = czas gry (1x): auto pod bramą o 6:59 albo 7:00 (20–35 s rzeczywistych) *//* realne sekundy: 24-30 s + ladowanie <=6 s + dojazd ok. 4 s = auto pod brama najpozniej po ok. 40 s */
  B.keys=false;B.t=0;B.busy=true;setGate(false,true);
 const ks=Object.keys(B.cars);ks.forEach(k=>hideCar(B.cars[k]));
 B.first=ks.length?ks[Math.random()<.5?0:ks.length-1]:null;
 B.second=ks.find(k=>k!==B.first)||null;
 P.x=-23.6;P.z=40.2;yaw=-1.25;pitch=0;/* start: parking obok sto, na zewnatrz firmy */
 B.state=B.first?'arrive1':'done';
 if(!B.first){setGate(true,true);B.busy=false}}
function restoreOpen(){
 if(WOJ){WOJ.entry=null}
 if(SZY){szcPark();SZY.entry=null;SZY.o.position.set(SZY.x,0,SZY.z);SZY.o.rotation.y=0}
 setGate(true,true);Object.keys(B.cars).forEach(k=>parkNow(B.cars[k]));B.state='done';B.busy=false}

window.__brama=function(P){
 if(S.over||S.dayEnd)return false;
 const st=B.state;if(st==='done'||st==='init'||st==='parkedAtLoad')return false;
 const c1=B.cars[B.first],dg=Math.hypot(P.x-CX,P.z-GZ);
 const nearCar=c1&&c1.arrived&&Math.hypot(P.x-(LANE-.5),P.z-FRONT_Z)<4.4;
 if(st==='wait1'&&!B.keys&&nearCar){
  B.keys=true;clearLabel(c1);toast('🔑 '+(c1.drv?'Kierowca '+whoDrv(c1):'Kierowca ('+c1.name+')')+' podał Ci klucze do kłódki. Idź do bramy i otwórz ją [E].');return true}
 if(st==='wait1'&&B.keys&&dg<4.8){
  setGate(true);B.state='opening';B.t=0;toast('🚪 Brama otwarta! Samochody wjadą za '+WAIT_OPEN+' s.');return true}
 if((st==='arrive1'||st==='app1'||st==='wait1')&&!B.keys&&dg<4.8){
  toast(c1&&c1.arrived?'Brama zamknięta na kłódkę. Podejdź do auta i weź klucze od kierowcy [E].':'Brama zamknięta. Czekamy na kierowcę z kluczami...');return true}
 return false};
window.__bramaHint=function(P){
 const st=B.state;if(st!=='wait1'||S.dayEnd)return '';
 const c1=B.cars[B.first],dg=Math.hypot(P.x-CX,P.z-GZ);
 if(!B.keys&&c1&&c1.arrived&&Math.hypot(P.x-(LANE-.5),P.z-FRONT_Z)<4.4)return '[E] Weź klucze od kierowcy: '+whoDrv(c1);
 if(B.keys&&dg<4.8)return '[E] Otwórz bramę kluczem';
 return ''};
{const _ph=window.__piecHint;window.__piecHint=function(P){return window.__bramaHint(P)||(_ph?_ph(P):'')}}
{const _ph2=window.__piecHint;window.__piecHint=function(P){return (window.__gebelsDoorHint&&window.__gebelsDoorHint(P))||(_ph2?_ph2(P):'')}}

function tick(dt){
 if(!gameStarted||S.gh===undefined)return;
 /* animacja skrzydeł bramy */
 if(B.gate!==B.gateTarget){const k=dt/2.6;B.gate=B.gateTarget>B.gate?Math.min(B.gateTarget,B.gate+k):Math.max(B.gateTarget,B.gate-k)}
 gL.rotation.y=ease(B.gate)*OPEN_ANG;gR.rotation.y=-ease(B.gate)*OPEN_ANG;
 window.__gateClosed=B.gate<.6;
 gateSign.material.map=gateTex[window.__gateClosed?0:1];
 /* start gry / nowy dzień */
 if(!B.started){
  if(!B.placed&&S.gh<=7.5){B.placed=1;P.x=-23.6;P.z=40.2;yaw=-1.25;pitch=0}/* od pierwszej klatki gry: start na parkingu obok sto, za bramą */
  B.loadT+=dt;const have=Object.keys(B.cars).length;
  if(have<2&&B.loadT<10)return;
   if(have<2){Object.keys(SPOTS).forEach(k=>{if(!B.cars[k])mkStand(k)})}/* brak modelu: prosty zamiennik, sekwencja z kluczami i tak ma sie odbyc */                         /* czekamy aż załadują się modele aut */
  B.started=true;B.lastGh=S.gh;
  if(S.gh>7.5)restoreOpen();else newMorning(S.day<=1)}
 else if(S.gh<B.lastGh-1){newMorning(false)}
 B.lastGh=S.gh;
 const c1=B.cars[B.first],c2=B.cars[B.second];
 switch(B.state){
  case 'arrive1':B.t+=dt;if(B.t>ARRIVE_DELAY&&TRAF.start(tidOf(c1),()=>segPoses(approachSegs(queueZ(B.first))),cdims(c1))){launchApproach(c1,queueZ(B.first));B.state='app1'}break;
  case 'app1':if(drive(c1,dt)){TRAF.release(tidOf(c1));c1.arrived=true;setLabel(c1,'🔑 '+whoDrv(c1)+' – kierowca [E] klucze');B.state='wait1';B.t=0;B.t2=0}break;
  case 'wait1':case 'opening':
   B.t+=dt;
   if(B.state==='opening'&&B.t>=WAIT_OPEN){const es1=entrySegs(c1,queueZ(B.first));if(TRAF.start(tidOf(c1),()=>segPoses(es1),cdims(c1))){startSegs(c1,es1,0);B.state='in1'}}
   break;
  case 'in1':if(drive(c1,dt)){TRAF.release(tidOf(c1));parkNow(c1);if(c2){B.t=0;B.state='gap2'}else{B.state='done';B.busy=false}}break;
  case 'gap2':B.t+=dt;if(B.t>4){const z2=FRONT_Z+c2.len/2,es2=[mkSeg(pLine(LANE,67,LANE,z2),7)].concat(entrySegs(c2,z2));
    if(TRAF.start(tidOf(c2),()=>segPoses(es2),cdims(c2))){c2.rig.visible=true;c2.arrived=false;startSegs(c2,es2,7);B.state='in2'}}break;
  case 'in2':if(drive(c2,dt)){TRAF.release(tidOf(c2));parkNow(c2);B.state='done';B.busy=false}break;
 }}
(window.__ANIM=window.__ANIM||[]).push(tick);

/* ---------- Monika, Czesław, Grzegorz – dopiero od 8:00 ---------- */
WK.forEach(w=>{w.late=true});
const WOJ=WK.find(w=>w.name==='Wojtek'),SZY=WK.find(w=>w.name==='Szymon');
const need8=w=>w.name==='Czesław'||w.name==='Grzegorz';
const gateOpened=()=>B.state==='opening'||B.state==='in1'||B.state==='in2'||B.state==='done';
(function vis(){requestAnimationFrame(vis);try{
 const op=gateOpened(),h8=!(S.gh>=WORK_H);
 WK.forEach(w=>{const scheduleHide=w===WOJ?!B.started:w===SZY?(!B.started||(SZY.entry==='arrive'&&!SZY.started)):need8(w)?(w.entry==='away'||w.entry==='car'):!op;const hide=scheduleHide||!!w.l4Absent;w.hid=hide;const hv=hide||!!w.onFk;if(w.o&&w.o.visible===hv)w.o.visible=!hv});
 S.npcs.forEach(n=>{if(n.f==='Monika'&&n.o){const hide=!op||h8;if(n.o.visible===hide)n.o.visible=!hide}})
}catch(e){}})();
/* Wojtek czeka z Tobą przed bramą; po otwarciu idzie do GEBELS (wiata), chwilę tam jest i dopiero potem na swoje stanowisko */
/* trasa do Gebelsa: dookoła wiaty od wschodu, drzwiami wejściowymi (z=-14.2), korytarzem i drzwiami wewnętrznymi (x=-14.05) – bez przechodzenia przez ściany */
const WOJ_PATH=[[-11.6,38.5,0],[-9.0,33,0],[-9.0,-6.5,0],[-7.2,-8.0,0],[-7.2,-14.5,0],[-12.5,-14.5,0],[-14.05,-14.45,0],[-14.05,-12.2,0],[-12.9,-12.2,4]];
function wojtekTick(dt){
 if(!WOJ||!B.started)return;
 const o=WOJ.o;
 if(WOJ.entry==='wait'){o.position.set(-13.4,0,41);o.rotation.y=Math.PI;
  if(gateOpened()&&(B.state!=='opening'||B.t>=3))WOJ.entry=WOJ_PATH.map(p=>p.slice());
  return}
 if(Array.isArray(WOJ.entry)){
  const q=WOJ.entry[0];if(!q){WOJ.entry=null;return}
  if(q.pause>0){q.pause-=dt;if(q.pause<=0)q.done=1;return}
  const dx=q[0]-o.position.x,dz=q[1]-o.position.z,d=Math.hypot(dx,dz);
  if(d<.2){if(q[2]>0&&!q.done&&q.pause===undefined){q.pause=q[2];return}
   WOJ.entry.shift();
   if(!WOJ.entry.length){WOJ.entry=null;WOJ.path=null;WOJ.pathIndex=0;WOJ.wait=0;try{workerTarget(WOJ)}catch(e){}}}
  else{const st=Math.min(d,1.8*dt);TRAF.walk(o,dx/d*st,dz/d*st,dt);o.rotation.y=Math.atan2(dx,dz);o.position.y=0}}}
(window.__ANIM=window.__ANIM||[]).push(wojtekTick);

/* Szymon: dojezdza na parking pod firma (na zewnatrz), podchodzi pod brame i czeka; po otwarciu idzie do GEBELS, a potem na blacharnie */
const SZY_PARK=[-6.8,50.25],SZY_WAIT=[-12.4,40.2];
/* Opel Szymona: kolizja ma obejmować wyłącznie obrys auta.
   Poprzedni prostokąt z dodatkowym marginesem blokował przejście od strony pasażera. */
const SZC={x:-6.2,z:48.7,car:{rig:new THREE.Group(),tid:'szc',hl:1.9,hw:.95},bl:[-8.05,-4.35,47.92,49.48],on:false};
{const c=window.__mkCar(0x8f1d1d,3.6);c.position.y=.07;SZC.car.rig.add(c);SZC.car.rig.visible=false;scene.add(SZC.car.rig)}
/* Opel Szymona (kombi): model wbudowany w plik (odchudzony z opel.glb: bez linii krawedzi i ukrytych elementow, wspolrzedne int16 + gzip + base64,
   ok. 87 tys. trojkatow, 28 materialow). Dzieki temu nie trzeba nic pobierac z GitHuba. Do czasu zbudowania modelu (ulamek sekundy)
   zostaje prosty model proceduralny. Biale 'Matte__FFFFFFFF' = lakier nadwozia -> czarny.
   Orientacja: przod modelu w +z -> przod auta w +x. Gdyby auto jechalo tylem do przodu, zmien OPEL_FLIP na true. */
const OPEL_DATA=window.__OPEL_DATA;
(function(){const OPEL_FLIP=false,LEN=4.4;
 const fail=m=>{console.error('Opel:',m);try{toast('Opel: '+m)}catch(e){}};
 if(typeof DecompressionStream==='undefined'){fail('przegladarka nie obsluguje DecompressionStream');return}
 (async()=>{
  const D=OPEL_DATA,bin=Uint8Array.from(atob(D.b64),c=>c.charCodeAt(0));
  const q=new Int16Array(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const lo=D.lo,hi=D.hi,sp=[hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]],inner=new THREE.Group();let off=0;
  D.mats.forEach(m=>{
   const n=m.cnt*3,P=new Float32Array(n);for(let i=0;i<n;i++){const a=i%3;P[i]=(q[off+i]+32768)/65535*sp[a]+lo[a]}off+=n;
   const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.computeVertexNormals();
   const paint=/FFFFFFFF/i.test(m.n),tr=m.tr||m.o<.99,glass=tr&&/glass|szyb|skl/i.test(m.n);
   const lm=new THREE.MeshLambertMaterial({color:paint?0x14151a:glass?0x0a0c10:new THREE.Color(m.c[0],m.c[1],m.c[2]),transparent:tr,opacity:glass?Math.max(.55,m.o):(tr?m.o:1),side:THREE.DoubleSide,depthWrite:!tr});
   {const _om=new THREE.Mesh(G,lm);inner.add(window.DE_REFLEX?window.DE_REFLEX.opel(_om,m.n,paint,glass,lm):_om)}});
  const alongZ=sp[2]>sp[0],k=LEN/Math.max(sp[0],sp[2]);
  inner.position.set(-(hi[0]+lo[0])/2,-lo[1],-(hi[2]+lo[2])/2);
  const car=new THREE.Group();car.add(inner);car.scale.setScalar(k);
  car.rotation.y=(alongZ?Math.PI/2:0)+(OPEL_FLIP?Math.PI:0);car.position.y=.07;
  const wrap=new THREE.Group();wrap.add(car);
  /* tablice rejestracyjne ZS 061SR (uklad rig: przod auta w +x); miejsce szukane promieniem na zderzaku/klapie */
  try{const PLATE='ZS 061SR',cv=document.createElement('canvas');cv.width=1024;cv.height=224;const g=cv.getContext('2d');
   g.fillStyle='#fbfbf8';g.fillRect(0,0,1024,224);g.strokeStyle='#111';g.lineWidth=7;g.strokeRect(5,5,1014,214);
   g.fillStyle='#0b3f9e';g.fillRect(5,5,92,214);g.fillStyle='#fff';g.font='bold 44px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('PL',51,170);
   g.strokeStyle='#fc0';g.lineWidth=4;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.beginPath();g.arc(51+26*Math.cos(a),66+26*Math.sin(a),3,0,7);g.stroke()}
   g.fillStyle='#111';let fs=190;g.font='bold '+fs+'px "Arial Narrow",Arial,sans-serif';const tw=g.measureText(PLATE).width;if(tw>880){fs=Math.floor(fs*880/tw);g.font='bold '+fs+'px "Arial Narrow",Arial,sans-serif'}
   g.fillText(PLATE,562,120);
   const tex=new THREE.CanvasTexture(cv);try{tex.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}
   wrap.updateMatrixWorld(true);
   const bb=new THREE.Box3().setFromObject(car),rc=new THREE.Raycaster(),fr=OPEL_FLIP?-1:1,zc=(bb.min.z+bb.max.z)/2;
   const put=(side,h)=>{const y=bb.min.y+h;rc.set(new THREE.Vector3(side>0?bb.max.x+1:bb.min.x-1,y,zc),new THREE.Vector3(-side,0,0));
    const hit=rc.intersectObject(car,true)[0],x=hit?hit.point.x+side*.012:(side>0?bb.max.x:bb.min.x)+side*.01;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(.52,.114),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
    m.position.set(x,y,zc);m.rotation.y=side>0?Math.PI/2:-Math.PI/2;wrap.add(m)};
   put(fr,.45);put(-fr,.65)}catch(e){console.error('Opel tablice:',e)}
  const rig=SZC.car.rig;while(rig.children.length)rig.remove(rig.children[0]);rig.add(wrap)
 })().catch(e=>fail(e.message||e))
})();
function szcPark(){SZC.on=true;SZC.car.driving=false;SZC.car.rig.visible=true;SZC.car.rig.position.set(SZC.x,0,SZC.z);SZC.car.rig.rotation.y=Math.PI;if(BL.indexOf(SZC.bl)<0)BL.push(SZC.bl)}
function szcAway(){SZC.on=false;SZC.go=false;SZC.car.driving=false;SZC.car.rig.visible=false;const i=BL.indexOf(SZC.bl);if(i>=0)BL.splice(i,1)}
const SZY_PATH=[[-11.6,38.5,0],[-9.0,33,0],[-9.0,10,0],[-10.15,-14.5,0],[-11.3,-14.5,0],[-13.8,-12.4,5],[-11.3,-14.5,0],[-10.15,-14.5,0],[-9.0,10,0]];
function szymonTick(dt){
 if(!SZY||!B.started)return;
 const o=SZY.o;
 if(SZY.entry==='arrive'){
  SZY.arrT=(SZY.arrT||0)+dt;
  if(!SZC.on){/* dojazd autem: prosto z drogi, potem tyłem pod płot */
   if(SZY.arrT<2)return;/* Szymon jest pod bramą od ok. 6:58 */
   const R=2.5;if(!SZC.go){
    /* auto Szymona jedzie dopiero, gdy droga jest wolna – Peugeot i Ford ruszają po jego zaparkowaniu */
    const szs=[mkSeg(pLine(LANE,66,LANE,SZC.z-R),7,{ease:true,wait:.6}),mkSeg(pArc(LANE+R,SZC.z-R,R,Math.PI,Math.PI/2,true),2,{ease:true}),mkSeg(pLine(LANE+R,SZC.z,SZC.x,SZC.z,Math.PI),1.5,{ease:true})];
    if(!TRAF.start('szc',()=>segPoses(szs),[1.9,.95]))return;
    SZC.go=true;startSegs(SZC.car,szs,6);SZC.car.rig.visible=true}
   if(drive(SZC.car,dt)){TRAF.release('szc');szcPark()}return}
  if(!SZY.started){SZY.started=1;SZY.step=0;o.position.set(SZY_PARK[0],0,SZY_PARK[1])}
  const T=SZY.step?SZY_WAIT:[-8.8,50.25],dx=T[0]-o.position.x,dz=T[1]-o.position.z,d=Math.hypot(dx,dz);
  if(d<.2){if(SZY.step)SZY.entry='wait';else SZY.step=1;return}
  const st=Math.min(d,1.7*dt);TRAF.walk(o,dx/d*st,dz/d*st,dt);o.rotation.y=Math.atan2(dx,dz);o.position.y=0;return}
 if(SZY.entry==='wait'){
  o.position.set(SZY_WAIT[0],0,SZY_WAIT[1]);o.rotation.y=Math.PI;
  if(gateOpened()){SZY.entry=SZY_PATH.map(p=>p.slice())}
  return}
 if(Array.isArray(SZY.entry)){
  const q=SZY.entry[0];if(!q){SZY.entry=null;return}
  if(q.pause>0){q.pause-=dt;if(q.pause<=0)q.done=1;return}
  const dx=q[0]-o.position.x,dz=q[1]-o.position.z,d=Math.hypot(dx,dz);
  if(d<.2){if(q[2]>0&&!q.done&&q.pause===undefined){q.pause=q[2];return}
   SZY.entry.shift();
   if(!SZY.entry.length){SZY.entry=null;SZY.started=0;SZ.rot=0;SZ.say=0;SZ.carry=0;szBack(SZY)}}
  else{const st=Math.min(d,1.8*dt);TRAF.walk(o,dx/d*st,dz/d*st,dt);o.rotation.y=Math.atan2(dx,dz);o.position.y=0}}}
(window.__ANIM=window.__ANIM||[]).push(szymonTick);

/* ===== DOJAZDY: Grzegorz 7:00, Czesław 9:00 – auto, biuro, blacharnia ===== */
const XL=-13,PX=-27.35,OFFICE=[[-9,33],[-9,1.25],[-10.2,1.25],[-12.4,1.25,7],[-10.2,1.25],[-9,1.25],[-9,10]];
const COM=[
 {n:'Grzegorz',h:7,col:0xc7cacd,z:38.6,walk:[[-26.4,40.1],[-23,40.1]]},
 {n:'Czesław',h:9,col:0x46586a,z:41.6,walk:[[-26.4,43],[-24.6,43],[-23,40.4]]}];
COM.forEach(c=>{c.w=WK.find(w=>w.name===c.n);c.w.entry='away';
 const rig=new THREE.Group(),car=window.__mkCar(c.col,3.9);car.position.y=.07;rig.add(car);rig.visible=false;scene.add(rig);(window.__DYN=window.__DYN||[]).push(rig);
 c.car={rig,tid:'com_'+c.n,hl:2.05,hw:.95};c.bl=[PX-2.05,PX+2.05,c.z-1,c.z+1];c.st='init'});
/* Grzegorz dojeżdża teraz Suzuki SX4 Sportback; zachowujemy dotychczasowy rig, trasę i kolizje. */
(function(){
 const c=COM.find(v=>v.n==='Grzegorz');if(!c||!window.ghLoadGLBRaw)return;
 window.ghLoadGLBRaw('gauto','suzuki_sx4_sportback.glb').then(g=>{
  if(!g||!g.scene)return;
  try{
   const root=g.scene;root.updateMatrixWorld(true);
   const box=new THREE.Box3().setFromObject(root),sx=box.max.x-box.min.x,sz=box.max.z-box.min.z;
   const longZ=sz>sx,k=4.45/Math.max(sx,sz);
   const inner=new THREE.Group();inner.position.set(-(box.max.x+box.min.x)/2,-box.min.y,-(box.max.z+box.min.z)/2);inner.add(root);
   const body=new THREE.Group();body.add(inner);body.rotation.y=longZ?0:-Math.PI/2;body.scale.setScalar(k);body.position.y=.07;
   while(c.car.rig.children.length)c.car.rig.remove(c.car.rig.children[0]);
   c.car.rig.add(body);
  }catch(e){console.warn('Suzuki Grzegorza:',e)}
 }).catch(e=>console.warn('Suzuki Grzegorza:',e));
})();
function comPark(c){c.car.driving=false;c.car.rig.visible=true;c.car.rig.position.set(PX,0,c.z);c.car.rig.rotation.y=Math.PI;if(BL.indexOf(c.bl)<0)BL.push(c.bl)}
function comAway(c){c.st='away';c.car.driving=false;c.car.rig.visible=false;const i=BL.indexOf(c.bl);if(i>=0)BL.splice(i,1);c.w.entry='away';c.w.path=null}
function comWork(c){const w=c.w;c.st='work';w.entry=null;w.path=null;w.pathIndex=0;w.stuck=0;w.retryPath=0;w.taskIndex=-1;workerTarget(w)}
let comGh=null;
function comTick(dt){
 if(!gameStarted||S.gh===undefined)return;
 if(comGh===null){COM.forEach(c=>{if(S.gh>c.h+.3){comPark(c);c.w.entry=null;c.st='work'}else comAway(c)})}
 else if(S.gh<comGh-1)COM.forEach(comAway);
 comGh=S.gh;
 COM.forEach(c=>{const w=c.w,o=w.o;
  if(c.st==='away'){if(S.gh>=c.h){const R=4,cgs=[mkSeg(pLine(XL,66,XL,c.z+R),7,{ease:true}),mkSeg(pArc(XL-R,c.z+R,R,0,-Math.PI/2,false),3),mkSeg(pLine(XL-R,c.z,PX,c.z,Math.PI),3,{ease:true})];
    if(TRAF.start(c.car.tid,()=>segPoses(cgs),[2.05,.95])){c.st='drive';w.entry='car';startSegs(c.car,cgs,6);c.car.rig.visible=true}}}
  else if(c.st==='drive'){if(drive(c.car,dt)){TRAF.release(c.car.tid);comPark(c);c.st='walk';w.entry=c.walk.concat([[-11.6,38.5,0,'gate']],OFFICE).map(p=>p.slice());o.position.set(c.walk[0][0],0,c.walk[0][1]);toast('🚗 '+c.n+' przyjechał do pracy.')}}
  else if(c.st==='walk'){const q=w.entry[0];if(!q){comWork(c);return}
   if(o.userData.stun>0)return;
   const dx=q[0]-o.position.x,dz=q[1]-o.position.z,d=Math.hypot(dx,dz);
   if(d<.2){if(q[3]==='gate'&&window.__gateClosed)return;if(q[2]>0){q[2]-=dt;return}w.entry.shift()}
   else{const st=Math.min(d,1.8*dt);TRAF.walk(o,dx/d*st,dz/d*st,dt);o.rotation.y=Math.atan2(dx,dz);o.position.y=0}}
 })}
(window.__ANIM=window.__ANIM||[]).push(comTick);
/* lista aut porannych dla modułu TRAF (obrysy do kontroli kolizji) */
window.__morningCars=function(){const a=[];
 Object.keys(B.cars).forEach(k=>{const c=B.cars[k];if(c&&c.rig&&c.rig.visible){const d=cdims(c);a.push({id:'mc_'+k,rig:c.rig,hl:d[0],hw:d[1],mv:!!c.driving})}});
 if(SZC.car.rig.visible)a.push({id:'szc',rig:SZC.car.rig,hl:SZC.car.hl,hw:SZC.car.hw,mv:!!SZC.car.driving});
 COM.forEach(c=>{if(c.car.rig.visible)a.push({id:c.car.tid,rig:c.car.rig,hl:c.car.hl,hw:c.car.hw,mv:!!c.car.driving})});
 return a};

}catch(e){console.error('Brama/auta:',e)}})();

/* ===== ROZWOJ POSTACI: PROFIL AKTUALNIE GRANEJ POSTACI ===== */
const SKILL_DEFS=[
 ['intelligence','🧠 Inteligencja'],
 ['strength','💪 Siła'],
 ['abilities','🛠️ Umiejętności'],
 ['engagement','🔥 Zaangażowanie']
];
function activeSkillProfile(){
 S.skillProfiles=S.skillProfiles||{};
 const id=String(playerChar||0);
 if(!S.skillProfiles[id]){
  S.skillProfiles[id]={
   points:(S.skillPoints||0),
   missions:(S.skillMissions||0),
   skills:Object.assign({intelligence:0,strength:0,abilities:0,engagement:0},S.skills||{})
  };
  // Stare wspólne punkty przenosimy tylko do aktualnie wybranej postaci.
  S.skillPoints=0;S.skillMissions=0;
  S.skills={intelligence:0,strength:0,abilities:0,engagement:0};
 }
 const profile=S.skillProfiles[id];
 if(!profile.startingBonusGranted){profile.points=(profile.points||0)+5;profile.startingBonusGranted=true;}
 return profile;
}
window.awardSkillPoints=function(n,reason){
 if(!Number.isFinite(n)||n<=0)return;
 const profile=activeSkillProfile();
 profile.points=(profile.points||0)+n;
 if(reason==='Ukończono zamówienie WZ'||reason==='Zrealizowano dostawę')profile.missions=(profile.missions||0)+1;
 if(window.renderCharacterSkills)renderCharacterSkills();
 if(typeof toast==='function')toast('⭐ '+CHARS[playerChar].n+': +'+n+' pkt rozwoju · '+(reason||'Nagroda'));
};
window.addCharacterSkill=function(key){
 const profile=activeSkillProfile();
 if(!SKILL_DEFS.some(x=>x[0]===key))return;
 const value=profile.skills[key]||0;
 if(value>=20)return toast('Ta cecha osiągnęła już maksymalny poziom 20.');
 if((profile.points||0)<1)return toast('Brak punktów. Zdobywaj je za misje, czas gry i jazdę sztaplarką.');
 profile.skills[key]=value+1;profile.points--;
 renderCharacterSkills();
 toast('Dodano 1 punkt dla '+CHARS[playerChar].n+': '+SKILL_DEFS.find(x=>x[0]===key)[1].replace(/^\S+\s*/, '')+' ('+(value+1)+'/20)');
};
window.renderCharacterSkills=function(){
 const root=document.getElementById('characterSkills');if(!root)return;
 const profile=activeSkillProfile(),points=profile.points||0;
 const realSecs=Math.max(0,Math.floor(S.t||0));
 const realTime=Math.floor(realSecs/60)+' min '+(realSecs%60)+' s';
 const gameTime=(typeof S.gh==='number'?fmtH(S.gh)+' · Dzień '+(S.day||1):'Jeszcze nie rozpoczęto');
 const forkliftTime=Math.floor((S.skillForkTotal||0)/60)+' min';
 const total=SKILL_DEFS.reduce((n,[k])=>n+(profile.skills[k]||0),0);
 const branches={
  intelligence:{sub:'TAKTYKA I PLANOWANIE',desc:'Szybsze podejmowanie decyzji, lepsza organizacja pracy i obsługa dokumentów.',tiers:['Podstawy organizacji','Analityczne myślenie','Mistrz planowania']},
  strength:{sub:'SIŁA I WYTRZYMAŁOŚĆ',desc:'Rozwój sprawności fizycznej podczas przenoszenia i pracy na placu.',tiers:['Kondycja','Silny chwyt','Tytan placu']},
  abilities:{sub:'FACH I TECHNIKA',desc:'Precyzja obsługi sprzętu, narzędzi oraz wykonywania obróbek.',tiers:['Pewna ręka','Fachowiec','Mistrz rzemiosła']},
  engagement:{sub:'ZAANGAŻOWANIE',desc:'Motywacja, tempo pracy i skuteczność realizacji zamówień.',tiers:['Dobry start','Zgrana ekipa','Lider zespołu']}
 };
 const nodes=SKILL_DEFS.map(([key,label],i)=>{
  const v=Math.max(0,Math.min(20,profile.skills[key]||0)),b=branches[key];
  const tier=v>=15?2:v>=7?1:0;
  return '<article class="acSkillNode '+(v>=20?'mastered':'')+'">'+
   '<div class="acNodeTop"><span class="acNodeIcon">'+(['🧠','💪','🛠️','🔥'][i])+'</span><span class="acNodeRank">GAŁĄŹ 0'+(i+1)+'</span></div>'+
   '<div class="acNodeName">'+label.replace(/^\S+\s*/,'')+'</div><div class="acNodeSub">'+b.sub+'</div>'+
   '<p class="acNodeDesc">'+b.desc+'</p>'+
   '<div class="acTierLine">'+b.tiers.map((t,j)=>'<span class="'+(tier>=j?'unlocked':'')+'">'+(tier>=j?'◆':'◇')+' '+t+'</span>').join('')+'</div>'+
   '<div class="acProgressHead"><span>POZIOM CECHY</span><b>'+v+' / 20</b></div><div class="acProgress"><i style="width:'+(v/20*100)+'%"></i></div>'+
   '<button type="button" class="acUpgrade" data-skill="'+key+'" '+(points<1||v>=20?'disabled':'')+'>'+(v>=20?'✓ MAKSYMALNY POZIOM':'＋ ULEPSZ CECHĘ')+'</button></article>';
 }).join('');
 root.innerHTML='<div class="acSkillScreen">'+
  '<div class="acSkillHero"><div class="acHeroSigil">'+(CHARS[playerChar]?.e||'👷')+'</div><div class="acHeroInfo"><div class="acEyebrow">DACHEKSPERT · KARTA ROZWOJU</div><h2>'+String(CHARS[playerChar]&&CHARS[playerChar].n||'Tomek').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))+'</h2><p>Ścieżka rozwoju pracownika · aktualnie sterowana postać</p><div class="acHeroStats"><span>★ '+total+' rozwiniętych poziomów</span><span>◷ '+realTime+'</span><span>⚒ '+forkliftTime+' na sztaplarce</span><span>📜 '+(profile.missions||0)+' misji</span></div></div><div class="acPoints"><small>PUNKTY ROZWOJU</small><strong>'+points+'</strong><span>DO WYDANIA</span></div></div>'+
  '<div class="acTreeHeading"><div><div class="acEyebrow">WYBIERZ SWOJĄ ŚCIEŻKĘ</div><h3>Drzewko umiejętności</h3></div><span class="acGameClock">🕒 '+gameTime+'</span></div>'+
  '<div class="acTreeSpine"><span>ROZWÓJ POSTACI</span></div><div class="acSkillGrid">'+nodes+'</div>'+
  '<div class="acSkillFooter"><b>Jak zdobywać punkty?</b><span>+2 za ukończone zamówienie WZ lub dostawę</span><span>+1 za każde 2 godziny czasu gry</span><span>+1 za każdą minutę jazdy sztaplarką</span><small>Każda cecha ma 20 poziomów. Punkty wydajesz osobno na aktualnie sterowaną postać.</small></div></div>';
 root.querySelectorAll('button[data-skill]').forEach(btn=>btn.addEventListener('click',()=>addCharacterSkill(btn.dataset.skill)));
};

