(function(){
 const panel=document.getElementById('weatherPanel');
 if(!panel||!window.THREE||typeof scene==='undefined')return;
 let mode='clear',particles=null,positions=null,velocities=[];
 let puddlesOn=false,snowGroundOn=false,iceGroundOn=false,puddleAmount=65,snowAmount=75,snowIntensity=65,rainIntensity=65;
 let snowOnCars=false,iceOnCars=false,snowOnBuildings=false,iceOnBuildings=false,snowOnRoofParts=false;
 let windIntensity=30,fogIntensity=20,wetCarsOn=false,thunderOn=false;
 const count=1400,geo=new THREE.BufferGeometry();
 positions=new Float32Array(count*3);
 for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*70;positions[i*3+1]=Math.random()*28;positions[i*3+2]=(Math.random()-.5)*70;velocities.push(.5+Math.random()*1.5);}
 geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
 const mat=new THREE.PointsMaterial({color:0xf7fcff,size:.24,transparent:true,opacity:.96,depthWrite:false,sizeAttenuation:true});
 particles=new THREE.Points(geo,mat);particles.visible=false;scene.add(particles);
 const originalBg=scene.background?scene.background.clone():new THREE.Color(0x6fabe8);
 // Realistyczne niebo Poly Haven Kloofendal 48d pobierane z folderu pogoda w repozytorium GitHub.
 let realisticDaySky=null;
 (function loadRealisticDaySky(){
  if(!THREE.RGBELoader){console.warn('RGBELoader nie został załadowany — pozostaje domyślne niebo.');return;}
  const hdrUrl='https://raw.githubusercontent.com/tomeksz276-spec/DachEksperttest/main/pogoda/kloofendal_48d_partly_cloudy_puresky_4k.hdr';
  try{
   const loader=new THREE.RGBELoader();
   loader.setDataType(THREE.UnsignedByteType);
   loader.load(hdrUrl,function(texture){
    texture.mapping=THREE.EquirectangularReflectionMapping;
    texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearFilter;
    texture.generateMipmaps=false;texture.needsUpdate=true;
    realisticDaySky=texture;
    if(timeOfDay==='day')scene.background=realisticDaySky;
    console.info('Realistyczne niebo HDR załadowane z GitHub.');
   },undefined,function(err){console.warn('Nie udało się pobrać HDR z GitHub:',err);});
  }catch(err){console.warn('Błąd uruchamiania HDR:',err);}
 })();
 const originalFog=scene.fog?{color:scene.fog.color.clone(),near:scene.fog.near,far:scene.fog.far}:null;
 let sunOn=false,fogOn=false;/* słońce domyślnie wyłączone – włącza się w menu opcji (pogoda) */
 const sunGroup=new THREE.Group();
 const sunDisk=new THREE.Mesh(new THREE.SphereGeometry(2.15,24,16),new THREE.MeshBasicMaterial({color:0xffe18a}));sunGroup.add(sunDisk);
 const sunGlow=new THREE.Mesh(new THREE.SphereGeometry(3.0,24,16),new THREE.MeshBasicMaterial({color:0xffd66b,transparent:true,opacity:.16,depthWrite:false}));sunGroup.add(sunGlow);
 sunGroup.position.set(-34,29,-38);sunGroup.visible=true;scene.add(sunGroup);
 const sunLight=new THREE.DirectionalLight(0xffedc2,.32);sunLight.position.set(-25,30,-25);scene.add(sunLight);
 // Oświetlenie pory dnia oraz lampy przy wejściach.
 let timeOfDay='day',brightness=100,flashlightOn=false;
 const baseHemi=hemi.intensity,baseDayLight=dl.intensity;
 const entranceLights=new THREE.Group();scene.add(entranceLights);
 function addEntranceLamp(x,y,z,range){
  const lamp=new THREE.PointLight(0xffc978,0,range,2);lamp.position.set(x,y,z);entranceLights.add(lamp);
  const glow=new THREE.Mesh(new THREE.SphereGeometry(.13,12,8),new THREE.MeshBasicMaterial({color:0xffd58a}));glow.position.copy(lamp.position);glow.visible=false;entranceLights.add(glow);lamp.userData.glow=glow;return lamp;
 }
 // Ciepłe światło przy drzwiach biura oraz przy wjeździe do magazynu.
 const officeLamp=addEntranceLamp(-5.45,2.55,.4,13);
 const warehouseLamp=addEntranceLamp(14.2,3.8,5.8,20);
 const flashlight=new THREE.SpotLight(0xfff1cf,0,42,Math.PI/7,.38,1.35);
 flashlight.position.set(0,0,0);flashlight.target.position.set(0,0,-1);cam.add(flashlight);cam.add(flashlight.target);
 const flashlightBtn=document.getElementById('flashlightBtn');
 function updateLighting(){
  const night=timeOfDay==='night',evening=timeOfDay==='evening';
  const factor=brightness/100;
  hemi.intensity=(night?.025:evening?.30:baseHemi)*factor;
  dl.intensity=(night?.015:evening?.20:baseDayLight)*factor;
  sunLight.visible=!night&&sunOn;sunGroup.visible=!night&&sunOn;
  if(night){scene.background=new THREE.Color(0x010309);}
  else if(evening){scene.background=new THREE.Color(mode==='rain'?0x39485d:0x8c6680);}
  else if(realisticDaySky){scene.background=realisticDaySky;}
  else{scene.background=new THREE.Color(mode==='rain'?0x536b83:0x6fabe8);}
  scene.traverse(o=>{if(o.isMesh&&o.material&&!o.userData.__nightOriginal){const ms=Array.isArray(o.material)?o.material:[o.material];o.userData.__nightOriginal=ms.map(m=>m&&m.color?m.color.clone():null);}});
  entranceLights.children.forEach(o=>{if(o.isPointLight){o.intensity=night?2.8:evening?1.0:0;o.userData.glow.visible=night||evening;}});
  flashlight.intensity=flashlightOn&&night?5.5:0;
  if(flashlightBtn){flashlightBtn.style.display=night&&document.body.classList.contains('started')?'block':'none';flashlightBtn.classList.toggle('on',flashlightOn);flashlightBtn.textContent=flashlightOn?'🔦 LATARKA WŁ.':'🔦 LATARKA';}
  panel.querySelectorAll('[data-time]').forEach(b=>b.classList.toggle('active',b.dataset.time===timeOfDay));
  const br=document.getElementById('weatherBrightness');if(br)br.value=brightness;const out=document.getElementById('weatherBrightnessOut');if(out)out.textContent=brightness+'%';
 }
 function toggleFlashlight(){if(timeOfDay!=='night')return;flashlightOn=!flashlightOn;updateLighting();}
 flashlightBtn.addEventListener('click',toggleFlashlight);
 window.addEventListener('keydown',e=>{if(e.code!=='KeyO'||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;const t=e.target;if(t&&['INPUT','TEXTAREA','SELECT'].includes(t.tagName))return;if(timeOfDay!=='night')return;e.preventDefault();e.stopImmediatePropagation();toggleFlashlight();},true);
 panel.querySelectorAll('[data-time]').forEach(b=>b.addEventListener('click',()=>{timeOfDay=b.dataset.time;flashlightOn=false;updateLighting();}));
 document.getElementById('weatherBrightness').addEventListener('input',e=>{brightness=+e.target.value;updateLighting();});
 function updateAtmosphere(){
  sunGroup.visible=sunOn&&timeOfDay!=='night';sunLight.visible=sunOn&&timeOfDay!=='night';updateLighting();
  if(fogOn){
   if(!scene.fog)scene.fog=new THREE.Fog(0xb8c5cf,8,Math.max(24,150-fogIntensity*1.12));
   scene.fog.color.setHex(mode==='snow'?0xcbd6df:mode==='rain'?0x718493:0xb8c5cf);
   scene.fog.near=8;scene.fog.far=Math.max(24,150-fogIntensity*1.12);
  }else if(scene.fog&&originalFog){
   scene.fog.color.copy(originalFog.color);scene.fog.near=originalFog.near;scene.fog.far=originalFog.far;
  }else if(!originalFog){scene.fog=null;}
 }

 // Otwarty plac: współrzędne nawierzchni kostki z głównej sceny.
 // Otwór w obszarze śniegu odpowiada wnętrzu hali magazynowej.
 const yardSnowShape=new THREE.Shape();
 yardSnowShape.moveTo(-17.2,20);
 yardSnowShape.lineTo(25.0,20);
 yardSnowShape.lineTo(25.0,-36);
 yardSnowShape.lineTo(-17.2,-36);
 yardSnowShape.lineTo(-17.2,20);
 // Parking obok magazynu jest osobną figurą. ShapeGeometry nie wypełnia
 // niezależnych obrysów dodanych przez kolejne moveTo() jako jednej powierzchni.
 const hallHole=new THREE.Path();
 hallHole.moveTo(13.2,15.9);
 hallHole.lineTo(13.2,-3.9);
 hallHole.lineTo(23.8,-3.9);
 hallHole.lineTo(23.8,15.9);
 hallHole.lineTo(13.2,15.9);
 yardSnowShape.holes.push(hallHole);
 const snowGeo=new THREE.ShapeGeometry(yardSnowShape);
 const snowMat=new THREE.MeshLambertMaterial({color:0xf4f8ff,transparent:true,opacity:.75,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,side:THREE.DoubleSide});
 const snowCover=new THREE.Mesh(snowGeo,snowMat);
 snowCover.rotation.x=-Math.PI/2;snowCover.position.set(0,.19,0);snowCover.visible=false;snowCover.renderOrder=5;scene.add(snowCover);
 // Śnieg na parkingu startowym obok STO.
 // Parking jest prostokątną nawierzchnią od x=-29.5 do -4.2 i z=36.7 do 61.
 // Używamy PlaneGeometry ustawionej środkiem na parkingu, bez triangulacji ShapeGeometry.
 const parkingSnowGeo=new THREE.PlaneGeometry(25.3,24.3,1,1);
 const parkingSnowMat=snowMat.clone();
 const parkingSnowCover=new THREE.Mesh(parkingSnowGeo,parkingSnowMat);
 parkingSnowCover.rotation.x=-Math.PI/2;
 parkingSnowCover.position.set(-16.85,.19,48.85);
 parkingSnowCover.visible=false;
 parkingSnowCover.renderOrder=5;
 scene.add(parkingSnowCover);
 // Opcjonalna, fotorealistyczna nawierzchnia śnieżna z Poly Haven.
 // Tekstura jest osobnym przełącznikiem w menu pogody (Y), bez ingerencji
 // w geometrię ani kolizje placu.
 let snowTextureOn=false;
 const snowTextureMat=new THREE.MeshStandardMaterial({
  color:0xffffff,roughness:1,metalness:0,
  transparent:false,side:THREE.DoubleSide,
  polygonOffset:true,polygonOffsetFactor:-3
 });
 const snowTextureParkingMat=snowTextureMat.clone();
 // Lokalna tekstura śniegu na asfalcie: działa od razu, także offline.
 // Zawiera nieregularne płaty śniegu, szare ziarno asfaltu i delikatne koleiny.
 (function installLocalSnowTexture(){
  const c=document.createElement('canvas');c.width=1024;c.height=1024;
  const g=c.getContext('2d');
  let sd=27491;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  g.fillStyle='#aeb5b9';g.fillRect(0,0,1024,1024);
  for(let i=0;i<18000;i++){
   const x=rnd()*1024,y=rnd()*1024,r=.4+rnd()*2.2,v=Math.floor(105+rnd()*85);
   g.fillStyle=`rgba(${v},${v+3},${v+5},${.12+rnd()*.24})`;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
  }
  // Rozproszone, miękkie płaty śniegu o różnych rozmiarach.
  for(let i=0;i<240;i++){
   const x=rnd()*1024,y=rnd()*1024,rx=8+rnd()*65,ry=5+rnd()*42;
   g.fillStyle=`rgba(239,245,249,${.35+rnd()*.48})`;g.beginPath();g.ellipse(x,y,rx,ry,rnd()*Math.PI,0,Math.PI*2);g.fill();
  }
  // Delikatne, nieregularne ślady przejazdu.
  for(let k=0;k<5;k++){
   g.strokeStyle='rgba(92,105,113,.20)';g.lineWidth=7+rnd()*9;g.beginPath();
   const x=80+k*205;g.moveTo(x,0);g.bezierCurveTo(x-35,260,x+45,680,x-10,1024);g.stroke();
  }
  const localTex=new THREE.CanvasTexture(c);localTex.wrapS=localTex.wrapT=THREE.RepeatWrapping;
  localTex.repeat.set(7,9);if(THREE.SRGBColorSpace)localTex.colorSpace=THREE.SRGBColorSpace;
  snowTextureMat.map=localTex;snowTextureParkingMat.map=localTex;
  snowTextureMat.needsUpdate=true;snowTextureParkingMat.needsUpdate=true;
 })();
 const snowTextureCover=new THREE.Mesh(snowGeo,snowTextureMat);
 snowTextureCover.rotation.x=-Math.PI/2;
 snowTextureCover.position.set(0,.198,0);
 snowTextureCover.visible=false;snowTextureCover.renderOrder=7;scene.add(snowTextureCover);
 const snowTextureParkingCover=new THREE.Mesh(parkingSnowGeo,snowTextureParkingMat);
 snowTextureParkingCover.rotation.x=-Math.PI/2;
 snowTextureParkingCover.position.set(-16.85,.198,48.85);
 snowTextureParkingCover.visible=false;snowTextureParkingCover.renderOrder=7;scene.add(snowTextureParkingCover);
 (function loadPolyHavenSnowTexture(){
  const loader=new THREE.TextureLoader();
  const base='https://dl.polyhaven.org/file/ph-assets/Textures/jpg/4k/asphalt_snow/';
  function loadMap(file,done){
   loader.load(base+file,tex=>{
    tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
    tex.repeat.set(7,9);
    tex.anisotropy=Math.min(R.capabilities.getMaxAnisotropy(),(window.__SET&&window.__SET.quality>=2)?8:4);
    tex.needsUpdate=true;done(tex);
   },undefined,err=>console.warn('Nie udało się załadować tekstury śniegu Poly Haven:',file,err));
  }
  loadMap('asphalt_snow_diff_4k.jpg',tex=>{
   if(THREE.SRGBColorSpace)tex.colorSpace=THREE.SRGBColorSpace;
   snowTextureMat.map=tex;snowTextureMat.needsUpdate=true;
   snowTextureParkingMat.map=tex;snowTextureParkingMat.needsUpdate=true;
  });
  loadMap('asphalt_snow_nor_gl_4k.jpg',tex=>{
   snowTextureMat.normalMap=tex;snowTextureMat.normalScale.set(.65,.65);
   snowTextureParkingMat.normalMap=tex;snowTextureParkingMat.normalScale.set(.65,.65);
   snowTextureMat.needsUpdate=true;snowTextureParkingMat.needsUpdate=true;
  });
  loadMap('asphalt_snow_rough_4k.jpg',tex=>{
   snowTextureMat.roughnessMap=tex;snowTextureParkingMat.roughnessMap=tex;
   snowTextureMat.needsUpdate=true;snowTextureParkingMat.needsUpdate=true;
  });
 })();
 // Lód wykorzystuje te same granice otwartego placu i parkingu co warstwa śniegu.
 const iceMat=new THREE.MeshPhongMaterial({color:0x9bdff5,transparent:true,opacity:.38,shininess:110,specular:0xffffff,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,side:THREE.DoubleSide});
 const iceCover=new THREE.Mesh(snowGeo,iceMat);
 iceCover.rotation.x=-Math.PI/2;iceCover.position.set(0,.205,0);iceCover.visible=false;iceCover.renderOrder=6;scene.add(iceCover);
 const iceParkingCover=new THREE.Mesh(parkingSnowGeo,iceMat.clone());
 iceParkingCover.rotation.x=-Math.PI/2;iceParkingCover.position.set(-16.85,.205,48.85);iceParkingCover.visible=false;iceParkingCover.renderOrder=6;scene.add(iceParkingCover);

 // Kałuże to płaskie, lekko połyskujące plamy na powierzchni kostki.
 const puddleGroup=new THREE.Group();puddleGroup.visible=false;scene.add(puddleGroup);
 const puddleMat=new THREE.MeshPhongMaterial({color:0x355d72,transparent:true,opacity:.62,shininess:95,specular:0x9bcde8,depthWrite:false});
 const puddleEdgeMat=new THREE.MeshBasicMaterial({color:0x9ac7d8,transparent:true,opacity:.20,depthWrite:false});
 let seed=8147;const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
 for(let i=0;i<46;i++){
  let x,z,tries=0;
  // Kałuże rozkładamy na głównym placu oraz na osobnym parkingu.
  const onParking=(i%3===0);
  do{
   if(onParking){x=-28.8+rand()*23.4;z=37.0+rand()*23.8;}
   else{x=-16.2+rand()*39.8;z=-18.7+rand()*53.5;}
   tries++;
  }while(tries<40&&!onParking&&x>13.0&&x<24.0&&z>-16.2&&z<4.2);
  const g=new THREE.CircleGeometry(1,24);
  const p=new THREE.Mesh(g,puddleMat);p.rotation.x=-Math.PI/2;p.position.set(x,.154+(i%3)*.0004,z);
  const sx=.55+rand()*1.35,sz=.28+rand()*.65;p.scale.set(sx,sz,1);p.userData.baseScale=sx;p.userData.index=i;puddleGroup.add(p);
  const edge=new THREE.Mesh(new THREE.RingGeometry(.88,1,24),puddleEdgeMat);edge.rotation.x=-Math.PI/2;edge.position.set(x,.155+(i%3)*.0004,z);edge.scale.set(sx,sz,1);puddleGroup.add(edge);
 }
 function applySurface(){
  snowCover.visible=snowGroundOn&&!snowTextureOn;
  parkingSnowCover.visible=snowGroundOn&&!snowTextureOn;
  snowTextureCover.visible=snowGroundOn&&snowTextureOn;
  snowTextureParkingCover.visible=snowGroundOn&&snowTextureOn;
  snowMat.opacity=.22+(.68*(snowAmount/100));
  parkingSnowMat.opacity=snowMat.opacity;
  iceCover.visible=iceGroundOn;iceParkingCover.visible=iceGroundOn;
  iceMat.opacity=.16+(.38*(snowAmount/100));iceParkingCover.material.opacity=iceMat.opacity;
  if(typeof weatherCarSurfaces!=='undefined')weatherCarSurfaces.forEach(o=>{o.wet.visible=wetCarsOn;o.snow.visible=snowOnCars;o.ice.visible=iceOnCars;o.snow.material.opacity=.35+.55*(snowAmount/100);o.ice.material.opacity=.15+.42*(snowAmount/100);});
  const roofFx=window.__roofWeatherSurface;
  if(roofFx){roofFx.snow.visible=snowOnBuildings;roofFx.ice.visible=iceOnBuildings;roofFx.snow.material.opacity=.3+.55*(snowAmount/100);roofFx.ice.material.opacity=.15+.42*(snowAmount/100);}
  const partsSnow=window.__roofPartsSnow;if(partsSnow){partsSnow.visible=snowOnRoofParts;partsSnow.children.forEach(o=>{if(o.material)o.material.opacity=.35+.6*(snowAmount/100);});}
  if(window.__yardWoodSnow){window.__yardWoodSnow.visible=snowOnRoofParts;window.__yardWoodSnow.children.forEach(o=>{if(o.material)o.material.opacity=.62+.34*(snowAmount/100);});}
  updateAtmosphere();
  puddleGroup.visible=!!puddlesOn;
  puddleGroup.children.forEach((o,i)=>{o.visible=puddlesOn&&(Math.floor(i/2)<Math.round(46*puddleAmount/100));});
 }
 // Śnieg na górnych powierzchniach drewnianych palet, desek i łat.
 const yardWoodSnow=new THREE.Group();yardWoodSnow.visible=false;scene.add(yardWoodSnow);
 const yardSnowMat=new THREE.MeshPhongMaterial({color:0xf4f8ff,transparent:true,opacity:.92,shininess:16,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3});
 scene.updateMatrixWorld(true);
 scene.traverse(obj=>{
  if(!obj.isMesh||obj.userData.__snowCapAdded||!(obj.geometry instanceof THREE.BoxGeometry))return;
  const mats=Array.isArray(obj.material)?obj.material:[obj.material];
  const wood=mats.some(m=>m&&m.color&&m.color.r>.22&&m.color.r<.78&&m.color.g>.12&&m.color.g<.62&&m.color.b<.42&&m.color.r>m.color.g*1.04);
  if(!wood)return;
  const g=obj.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,w=b.max.x-b.min.x,d=b.max.z-b.min.z,h=b.max.y-b.min.y;
  if(w<.12||d<.045||w>8||d>8||h>.8)return;
  const cap=new THREE.Mesh(new THREE.BoxGeometry(Math.max(.04,w-.015),.018,Math.max(.035,d-.015)),yardSnowMat.clone());
  const topCenter=new THREE.Vector3((b.min.x+b.max.x)/2,b.max.y+.012,(b.min.z+b.max.z)/2);obj.localToWorld(topCenter);
  cap.position.copy(topCenter);obj.getWorldQuaternion(cap.quaternion);obj.getWorldScale(cap.scale);cap.renderOrder=13;yardWoodSnow.add(cap);obj.userData.__snowCapAdded=true;
 });
 window.__yardWoodSnow=yardWoodSnow;
 function setWeather(next,quiet){
  mode=next;
  particles.visible=next!=='clear';
  if(next==='clear'){
   if(scene.background)scene.background.copy(originalBg);
   if(originalFog){scene.fog.color.copy(originalFog.color);scene.fog.near=originalFog.near;scene.fog.far=originalFog.far;}
  }else{
   const rain=next==='rain';
   mat.color.setHex(rain?0x9fc8e8:0xffffff);
   mat.size=(rain?.10:.28)*(rain?(.35+rainIntensity/100):(.35+snowIntensity/100));mat.opacity=(rain?.72:.98)*(rain?(.25+rainIntensity/133):(.25+snowIntensity/133));
   scene.background=new THREE.Color(rain?0x536b83:0x9bb8d1);
   if(scene.fog&&!fogOn){scene.fog.color.setHex(rain?0x64798b:0xc2d0dc);scene.fog.near=35;scene.fog.far=105;}
  }
  updateAtmosphere();
  if(!quiet&&typeof toast==='function')toast(next==='clear'?'Pogoda ustawiona: bez opadów.':next==='rain'?'Rozpoczął się deszcz.':'Zaczął padać śnieg.');
 }
 function syncControls(){
  panel.querySelectorAll('[data-weather]').forEach(b=>b.classList.toggle('active',b.dataset.weather===mode));
  document.getElementById('weatherPuddles').checked=puddlesOn;
  document.getElementById('weatherSun').checked=sunOn;document.getElementById('weatherFog').checked=fogOn;
  document.getElementById('weatherSnowGround').checked=snowGroundOn;
  document.getElementById('weatherSnowTexture').checked=snowTextureOn;
  document.getElementById('weatherIceGround').checked=iceGroundOn;
  document.getElementById('weatherWetCars').checked=wetCarsOn;document.getElementById('weatherThunder').checked=thunderOn;
  document.getElementById('weatherWindIntensity').value=windIntensity;document.getElementById('weatherWindIntensityOut').textContent=windIntensity+'%';document.getElementById('weatherFogIntensity').value=fogIntensity;document.getElementById('weatherFogIntensityOut').textContent=fogIntensity+'%';
  document.getElementById('weatherSnowCars').checked=snowOnCars;document.getElementById('weatherIceCars').checked=iceOnCars;document.getElementById('weatherSnowBuildings').checked=snowOnBuildings;document.getElementById('weatherIceBuildings').checked=iceOnBuildings;document.getElementById('weatherSnowRoofParts').checked=snowOnRoofParts;
  document.getElementById('weatherSnowIntensity').value=snowIntensity;document.getElementById('weatherSnowIntensityOut').textContent=snowIntensity+'%';
  document.getElementById('weatherRainIntensity').value=rainIntensity;document.getElementById('weatherRainIntensityOut').textContent=rainIntensity+'%';
  document.getElementById('weatherSnowAmount').value=snowAmount;
  document.getElementById('weatherSnowAmountOut').textContent=snowAmount+'%';
  document.getElementById('weatherPuddleAmount').value=puddleAmount;
  document.getElementById('weatherPuddleAmountOut').textContent=puddleAmount+'%';
 }
 function open(){syncControls();panel.style.display='block';if(document.exitPointerLock)document.exitPointerLock();}
 function close(){panel.style.display='none';}
 panel.querySelectorAll('[data-weather]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.weather;setWeather(mode,true);if(mode==='snow'){snowGroundOn=true;snowTextureOn=true;}else{snowGroundOn=false;snowTextureOn=false;}applySurface();syncControls();}));
 document.getElementById('weatherPuddles').addEventListener('change',e=>{puddlesOn=e.target.checked;});
 document.getElementById('weatherSun').addEventListener('change',e=>{sunOn=e.target.checked;updateAtmosphere();});
 document.getElementById('weatherFog').addEventListener('change',e=>{fogOn=e.target.checked;updateAtmosphere();});
 document.getElementById('weatherSnowGround').addEventListener('change',e=>{snowGroundOn=e.target.checked;if(snowGroundOn)snowTextureOn=true;applySurface();syncControls();});
 document.getElementById('weatherSnowTexture').addEventListener('change',e=>{snowTextureOn=e.target.checked;if(snowTextureOn)snowGroundOn=true;applySurface();syncControls();});
 document.getElementById('weatherIceGround').addEventListener('change',e=>{iceGroundOn=e.target.checked;});
 document.getElementById('weatherSnowCars').addEventListener('change',e=>{snowOnCars=e.target.checked;});
 document.getElementById('weatherIceCars').addEventListener('change',e=>{iceOnCars=e.target.checked;});
 document.getElementById('weatherWetCars').addEventListener('change',e=>{wetCarsOn=e.target.checked;weatherCarSurfaces.forEach(o=>{o.wet.visible=wetCarsOn;});});
 document.getElementById('weatherThunder').addEventListener('change',e=>{thunderOn=e.target.checked;});
 document.getElementById('weatherWindIntensity').addEventListener('input',e=>{windIntensity=+e.target.value;document.getElementById('weatherWindIntensityOut').textContent=windIntensity+'%';});
 document.getElementById('weatherFogIntensity').addEventListener('input',e=>{fogIntensity=+e.target.value;document.getElementById('weatherFogIntensityOut').textContent=fogIntensity+'%';if(fogOn)updateAtmosphere();});
 document.getElementById('weatherSnowBuildings').addEventListener('change',e=>{snowOnBuildings=e.target.checked;});document.getElementById('weatherIceBuildings').addEventListener('change',e=>{iceOnBuildings=e.target.checked;});document.getElementById('weatherSnowRoofParts').addEventListener('change',e=>{snowOnRoofParts=e.target.checked;});
 document.getElementById('weatherSnowIntensity').addEventListener('input',e=>{snowIntensity=+e.target.value;document.getElementById('weatherSnowIntensityOut').textContent=snowIntensity+'%';if(mode==='snow')setWeather('snow',true);});
 document.getElementById('weatherRainIntensity').addEventListener('input',e=>{rainIntensity=+e.target.value;document.getElementById('weatherRainIntensityOut').textContent=rainIntensity+'%';if(mode==='rain')setWeather('rain',true);});
 document.getElementById('weatherSnowAmount').addEventListener('input',e=>{snowAmount=+e.target.value;document.getElementById('weatherSnowAmountOut').textContent=snowAmount+'%';});
 document.getElementById('weatherPuddleAmount').addEventListener('input',e=>{puddleAmount=+e.target.value;document.getElementById('weatherPuddleAmountOut').textContent=puddleAmount+'%';});
 document.getElementById('weatherPresetWet').addEventListener('click',()=>{mode='rain';puddlesOn=true;snowGroundOn=false;iceGroundOn=false;syncControls();});
 document.getElementById('weatherPresetWinter').addEventListener('click',()=>{mode='snow';puddlesOn=false;snowGroundOn=true;snowTextureOn=true;iceGroundOn=false;snowOnRoofParts=true;snowOnCars=true;snowOnBuildings=true;setWeather('snow',true);applySurface();syncControls();});
 document.getElementById('weatherPresetReset').addEventListener('click',()=>{
  mode='clear';puddlesOn=false;snowGroundOn=false;iceGroundOn=false;
  snowOnCars=false;iceOnCars=false;snowOnBuildings=false;iceOnBuildings=false;snowOnRoofParts=false;
  wetCarsOn=false;thunderOn=false;windIntensity=0;fogIntensity=20;sunOn=false;fogOn=false;
  setWeather('clear',true);applySurface();
  if(typeof weatherCarSurfaces!=='undefined')weatherCarSurfaces.forEach(o=>{o.wet.visible=false;o.snow.visible=false;o.ice.visible=false;});
  const roofFx=window.__roofWeatherSurface;if(roofFx){roofFx.snow.visible=false;roofFx.ice.visible=false;}
  puddleGroup.visible=false;puddleGroup.children.forEach(o=>o.visible=false);
  syncControls();
  close();if(typeof toast==='function')toast('Wszystkie efekty pogodowe wyłączone.');
 });
 document.getElementById('weatherApply').addEventListener('click',()=>{setWeather(mode);applySurface();close();});
 document.getElementById('weatherClose').addEventListener('click',close);
 document.getElementById('weatherTopClose').addEventListener('click',close);
 window.addEventListener('keydown',e=>{
  if(!(e.code==='KeyY'||String(e.key||'').toLowerCase()==='y')||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
  const tag=(e.target&&e.target.tagName||'').toLowerCase();
  if(['input','textarea','select'].includes(tag)||e.target?.isContentEditable)return;
  // Skrót działa wyłącznie w uruchomionej grze i ma pierwszeństwo
  // przed pozostałymi skrótami/przechwytywaniem klawiszy.
  if(!document.body.classList.contains('started'))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(panel.style.display==='block')close();else open();
 },true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.style.display==='block')close();},true);
 (window.__ANIM=window.__ANIM||[]).push(function(dt){
  if(mode==='clear'||!particles.visible)return;
  const px=(typeof P!=='undefined'?P.x:0),pz=(typeof P!=='undefined'?P.z:0);
  particles.position.set(px,0,pz);const _tt=performance.now()*.001;
  for(let i=0;i<count;i++){
   let k=i*3;
   positions[k+1]-=(mode==='rain'?velocities[i]*15*(.2+rainIntensity/55):velocities[i]*2.2*(.2+snowIntensity/55))*dt;
   positions[k]+=mode==='snow'?Math.sin(_tt+i)*dt*.35:0;
   if(positions[k+1]<0){
    positions[k]=(Math.random()-.5)*70;
    positions[k+1]=mode==='rain'?22+Math.random()*8:18+Math.random()*12;
    positions[k+2]=(Math.random()-.5)*70;
   }
  }
  geo.attributes.position.needsUpdate=true;
 });
 window.setGameWeather=(next)=>{setWeather(next);applySurface();};
 window.getGameWeather=()=>mode;
 window.setWeatherSurface=(opts={})=>{
  if('puddles' in opts)puddlesOn=!!opts.puddles;
  if('snow' in opts)snowGroundOn=!!opts.snow;
  if('ice' in opts)iceGroundOn=!!opts.ice;
  if('snowCars' in opts)snowOnCars=!!opts.snowCars;
  if('iceCars' in opts)iceOnCars=!!opts.iceCars;
  if('snowIntensity' in opts)snowIntensity=Math.max(0,Math.min(100,+opts.snowIntensity||0));
  if('rainIntensity' in opts)rainIntensity=Math.max(0,Math.min(100,+opts.rainIntensity||0));
  if('snowAmount' in opts)snowAmount=Math.max(20,Math.min(100,+opts.snowAmount||75));
  if('puddleAmount' in opts)puddleAmount=Math.max(20,Math.min(100,+opts.puddleAmount||65));
  applySurface();
 };
 setWeather('clear',true);applySurface();syncControls();panel.style.display='none';
updateLighting();
 })();
