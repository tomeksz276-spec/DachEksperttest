/* ===== ODBICIA NA POJAZDACH v1 =====
   Mapa otoczenia (niebo HDR z gry, a gdy go brak – proceduralne niebo) + dopracowane materiały lakieru, szyb, chromu i lamp.
   Odbicia dodają tylko światło odbite (diffuse IBL wyłączone), więc jasność aut się nie zmienia.
   Jasność odbić podąża za porą dnia (hemi.intensity), a w ustawieniach jest przełącznik „Odbicia na pojazdach”. */
(function(){
 'use strict';
 var T=window.THREE;if(!T||!T.PMREMGenerator)return;
 var tracked=[],seen=new WeakSet(),pend=[],env=null,envHDR=false,hdrTex=null,pmrem=null;
 var KIND={
  paint:{env:1.5,rough:.2},
  glass:{env:3.2,rough:.04},
  chrome:{env:2.4,rough:.1,metal:.95,lift:true},
  lens:{env:1.6,rough:.12}
 };
 function rend(){try{return R}catch(e){return null}}
 function enabled(){try{var s=window.__SET||{};return s.reflex!==0&&s.quality!==0}catch(e){return true}}
 function kindOf(n){
  n=(n||'').toLowerCase();
  if(/mirror|mirro|zerkal|chrome|(^|[^a-z])alu([^a-z]|$)|(^|[^a-z])rim|felg/.test(n))return'chrome';
  if(/glass|window|windshield|szyb|skl|plastic_clear/.test(n))return'glass';
  if(/light|lamp|bulb|lens|signal|plastic_(red|orange)|taillight/.test(n))return'lens';
  if(/car_?paint|primary|body|bonnet|bump_|rescue_main|side_bar|^front$|metalpainted|coat_/.test(n))return'paint';
  return null}
 /* proceduralne niebo – zapas, gdy HDR się nie wczyta */
 function procEnv(r){
  var sc=new T.Scene();
  sc.add(new T.Mesh(new T.SphereGeometry(50,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
   vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec3 vP;void main(){float h=vP.y;vec3 top=vec3(.26,.47,.84),hor=vec3(.86,.92,.98),gnd=vec3(.30,.29,.28);'+
    'vec3 c=h>0.?mix(hor,top,pow(h,.55)):mix(hor*.7,gnd,smoothstep(0.,-.35,h));'+
    'c+=vec3(1.,.9,.7)*pow(max(dot(vP,normalize(vec3(-.5,.6,-.6))),0.),300.)*30.;gl_FragColor=vec4(c,1.);}'})));
  var p=new T.PMREMGenerator(r);var rt=p.fromScene(sc,0,.1,100);p.dispose();return rt.texture}
 function setEnv(tex,hdr){
  env=tex;envHDR=!!hdr;
  tracked.forEach(function(m){m.envMap=env;m.needsUpdate=true});
  pend.splice(0).forEach(function(a){attach(a[0],a[1])})}
 function attach(m,k){
  var c=KIND[k];
  if(!env){pend.push([m,k]);return}
  m.envMap=env;m.userData.__rxEnv=c.env;m.userData.__rxK=k;m.needsUpdate=true;
  if(tracked.indexOf(m)<0)tracked.push(m)}
 function apply(m,k){
  if(!m||!m.isMeshStandardMaterial||seen.has(m))return;
  var c=KIND[k];if(!c)return;seen.add(m);
  if(c.rough!=null)m.roughness=Math.min(m.roughness==null?1:m.roughness,c.rough);
  if(c.metal!=null)m.metalness=Math.max(m.metalness||0,c.metal);
  if(c.lift&&!m.map&&m.color&&(m.color.r+m.color.g+m.color.b)/3<.35)m.color.setRGB(.8,.83,.86);
  var alphaGlass=(k==='glass'&&m.transparent);
  var prev=m.onBeforeCompile;
  m.onBeforeCompile=function(sh,r){
   if(prev)prev.call(this,sh,r);
   /* bez światła rozproszonego z mapy otoczenia: tylko odbicia (jasność aut jak dotąd) */
   sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_maps>',T.ShaderChunk.lights_fragment_maps.replace('iblIrradiance +=','iblIrradiance += 0.0*'));
   /* przezroczysta szyba: odbicie podnosi krycie (jak Fresnel), dzięki temu widać je także na jasnej szybie */
   if(alphaGlass)sh.fragmentShader=sh.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',
    'gl_FragColor = vec4( outgoingLight, clamp( diffuseColor.a + dot( reflectedLight.indirectSpecular, vec3( 0.6 ) ), 0.0, 1.0 ) );')};
  m.customProgramCacheKey=function(){return'rx1'+k+(alphaGlass?'a':'')};
  attach(m,k)}
 function matsOf(o){return o.isMesh&&o.material?(Array.isArray(o.material)?o.material:[o.material]):[]}
 /* czy wczytany model GLB to pojazd: szyby + (lakier lub chrom) */
 function processScene(root){
  var has={};root.traverse(function(o){matsOf(o).forEach(function(m){var k=kindOf(m.name);if(k)has[k]=1})});
  if(!(has.glass&&(has.paint||has.chrome)))return;
  root.traverse(function(o){matsOf(o).forEach(function(m){var k=kindOf(m.name);if(k)apply(m,k)})})}
 /* każdy wczytany GLB przechodzi przez filtr pojazdów */
 var oc=T.MeshStandardMaterial.prototype.copy;
 T.MeshStandardMaterial.prototype.copy=function(src){oc.call(this,src);
  if(src.userData&&src.userData.__rxK){this.onBeforeCompile=src.onBeforeCompile;this.customProgramCacheKey=src.customProgramCacheKey;seen.add(this);if(tracked.indexOf(this)<0)tracked.push(this)}return this};
 var GL=T.GLTFLoader;
 if(GL&&GL.prototype.parse){var op=GL.prototype.parse;
  GL.prototype.parse=function(data,path,onLoad,onError){
   return op.call(this,data,path,function(g){try{processScene(g.scene)}catch(e){console.warn('reflex:',e)}onLoad(g)},onError)}}
 /* niebo HDR gry (pogoda) – używamy tej samej tekstury do odbić */
 var RL=T.RGBELoader;
 if(RL&&RL.prototype.load){var ol=RL.prototype.load;
  RL.prototype.load=function(url,onLoad,onProg,onErr){
   return ol.call(this,url,function(tex,d){try{hdrTex=tex;fromHDR()}catch(e){console.warn('reflex HDR:',e)}if(onLoad)onLoad(tex,d)},onProg,onErr)}}
 function fromHDR(){
  var r=rend();if(!r||!hdrTex)return;
  hdrTex.mapping=T.EquirectangularReflectionMapping;
  if(!pmrem)pmrem=new T.PMREMGenerator(r);
  var rt=pmrem.fromEquirectangular(hdrTex);hdrTex=null;setEnv(rt.texture,true)}
 /* mesze scalone kolorami (Peugeot, Opel) – materiały bez nazw, rodzaj podany z kodu auta */
 function std(mesh,k,opt){
  var c=KIND[k],o=opt||{};
  var m=new T.MeshStandardMaterial({color:o.color!=null?o.color:0xffffff,vertexColors:!!o.vc,roughness:c.rough,metalness:c.metal!=null?(o.metal!=null?o.metal:c.metal):(o.metal||0),
   side:T.DoubleSide,transparent:!!o.transparent,opacity:o.opacity!=null?o.opacity:1,depthWrite:o.depthWrite!==false});
  mesh.material=m;apply(m,k);return mesh}

 /* wygładzenie normalnych siatki bez indeksów (model Opla miał normalne płaskie → odbicie w kwadratach); ostre krawędzie (>~44°) zostają */
 function smooth(g,cosT){
  var P=g.attributes.position.array,n=P.length/9,N=new Float32Array(P.length),FN=new Float32Array(n*3);
  g.computeBoundingBox();var bb=g.boundingBox,eps=Math.max(bb.max.x-bb.min.x,bb.max.y-bb.min.y,bb.max.z-bb.min.z)/30000||1e-6;
  var map=new Map(),key=function(i){return Math.round(P[i*3]/eps)+','+Math.round(P[i*3+1]/eps)+','+Math.round(P[i*3+2]/eps)};
  for(var t=0;t<n;t++){
   var o=t*9,ax=P[o+3]-P[o],ay=P[o+4]-P[o+1],az=P[o+5]-P[o+2],bx=P[o+6]-P[o],by=P[o+7]-P[o+1],bz=P[o+8]-P[o+2];
   var x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;FN[t*3]=x;FN[t*3+1]=y;FN[t*3+2]=z;
   for(var v=0;v<3;v++){var k=key(t*3+v),l=map.get(k);if(!l){l=[];map.set(k,l)}l.push(t)}}
  for(var t2=0;t2<n;t2++){
   var fx=FN[t2*3],fy=FN[t2*3+1],fz=FN[t2*3+2],fl=Math.hypot(fx,fy,fz)||1;fx/=fl;fy/=fl;fz/=fl;
   for(var v2=0;v2<3;v2++){var L=map.get(key(t2*3+v2)),sx=0,sy=0,sz=0;
    for(var j=0;j<L.length;j++){var u=L[j],ux=FN[u*3],uy=FN[u*3+1],uz=FN[u*3+2],ul=Math.hypot(ux,uy,uz)||1;
     if((ux*fx+uy*fy+uz*fz)/ul>=cosT){sx+=ux;sy+=uy;sz+=uz}}   /* ważone polem trójkąta */
    var sl=Math.hypot(sx,sy,sz)||1,q=(t2*3+v2)*3;N[q]=sx/sl;N[q+1]=sy/sl;N[q+2]=sz/sl}}
  g.setAttribute('normal',new T.BufferAttribute(N,3))}
 window.DE_REFLEX={
  vc:function(mesh,hex){var K={0x6c737a:'paint',0x0a0b0d:'glass',0xaab2b8:'chrome',0x9aa3aa:'chrome',0xdfe8ee:'lens',0xa8231c:'lens'}[hex];
   if(!K)return mesh;return std(mesh,K,{vc:1,metal:K==='chrome'?.8:0})},
  opel:function(mesh,name,paint,glass,lm){var k=paint?'paint':glass?'glass':/vehiclelights/i.test(name)?'lens':null;if(!k)return mesh;
   smooth(mesh.geometry,.72);
   return std(mesh,k,{color:lm.color.getHex(),transparent:lm.transparent,opacity:lm.opacity,depthWrite:lm.depthWrite})},
  apply:apply,kindOf:kindOf,count:function(){return tracked.length},env:function(){return env}};
 /* start: gdy renderer już istnieje – proceduralne niebo, potem (jeśli dojdzie) HDR */
 var tries=0,t0=setInterval(function(){
  var r=rend();if(!r&&++tries<200)return;clearInterval(t0);if(!r)return;
  try{if(!env)setEnv(procEnv(r),false);if(hdrTex)fromHDR()}catch(e){console.warn('reflex env:',e)}},100);
 /* jasność odbić: pora dnia / jasność sceny + ustawienie użytkownika */
 var cur=-1;
 setInterval(function(){
  var f=0;try{var q=Math.max(0,Math.min(3,Number((window.__SET||{}).reflectionQuality??2)));f=enabled()?Math.max(0,Math.min(1.1,hemi.intensity/1.0))*[0,.35,.7,1][q]:0}catch(e){f=enabled()?1:0}
  if(Math.abs(f-cur)<.004)return;cur=f;
  for(var i=0;i<tracked.length;i++){var m=tracked[i];m.envMapIntensity=m.userData.__rxEnv*f}},250);
 window.setReflex=function(v){try{window.__SET.reflex=v?1:0;saveSet()}catch(e){}cur=-1;
  var cb=document.getElementById('setReflex');if(cb)cb.checked=!!v};
 document.addEventListener('DOMContentLoaded',function(){var cb=document.getElementById('setReflex');if(cb)cb.checked=enabled()});
 setTimeout(function(){var cb=document.getElementById('setReflex');if(cb)cb.checked=enabled()},1500);
})();
