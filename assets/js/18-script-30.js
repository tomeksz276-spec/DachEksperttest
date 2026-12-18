(function(){
const $=id=>document.getElementById(id);
const GLB_URL='https://raw.githubusercontent.com/tomeksz276-spec/DachEksperttest/main/specjalne/volkswagen_lt_ambulance.glb';
const gy=(x,z)=>{try{return window.__ch?window.__ch(x,z):0}catch(e){return 0}};
const rnd=(a,b)=>a+Math.random()*(b-a);
const SPM_DONE=(function(){try{return JSON.parse(localStorage.getItem('spmDone')||'{}')}catch(e){return{}}})();
const saveDone=()=>{try{localStorage.setItem('spmDone',JSON.stringify(SPM_DONE))}catch(e){}};
let active=null;
const tracker={show(t,l){$('spmTracker').style.display='block';$('spmTTitle').textContent=t;$('spmTLine').textContent=l},line(l){$('spmTLine').textContent=l},hide(){$('spmTracker').style.display='none'}};
let lastSay='';const say=(t)=>{lastSay=t;try{toast(t)}catch(e){}};
const tn=(f,d,ty,v,s)=>{try{tone(f,d,ty||'sine',v||.1,s)}catch(e){}};

/* ---------- ikony 3D (emoji jako sprite) ---------- */
function emojiSprite(ch,sc){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.font='96px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,64,70);
 const t=new THREE.CanvasTexture(c);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));s.scale.set(sc,sc,1);s.renderOrder=999;return s}
function makeItem(ch,x,z,beam,sc){const g=new THREE.Group();g.position.set(x,gy(x,z),z);const sp=emojiSprite(ch,sc||.9);sp.position.y=.9;g.add(sp);g.userData.sp=sp;
 if(beam){const b=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,7,12,1,true),new THREE.MeshBasicMaterial({color:0xffd34d,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide}));b.position.y=3.5;g.add(b);
  const r=new THREE.Mesh(new THREE.RingGeometry(.35,.55,24),new THREE.MeshBasicMaterial({color:0xffd34d,transparent:true,opacity:.8,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.y=.04;g.add(r)}
 scene.add(g);return g}
function disposeGroup(g){if(!g)return;scene.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){const m=o.material;if(m.map&&!m.userData.keep)m.map.dispose();m.dispose()}})}
function pickSpot(taken,minD){const ox=P.z<34?P.x:-9,oz=P.z<34?P.z:28;let fb=null;
 for(let n=0;n<140;n++){const x=-20+Math.random()*46,z=-14+Math.random()*44;
  if(!wFree(x,z)||Math.hypot(x-P.x,z-P.z)<(minD||6)||taken.some(t=>Math.hypot(t.x-x,t.z-z)<4))continue;
  if(!fb)fb={x,z};
  let ok=false;try{ok=wPath(ox,oz,x,z).length>0}catch(e){}if(ok)return{x,z}}return fb}

/* ---------- pomocnicy ---------- */
function worker(name){return WK.find(w=>w.name===name&&w.o&&w.o.visible&&!w.pair)||WK.find(w=>w.o&&w.o.visible&&!w.pair)}
function stepAlong(o,st,tx,tz,speed,dt){
 st.t=(st.t||0)-dt;
 if(!st.path||st.t<=0||Math.hypot((st.gx||0)-tx,(st.gz||0)-tz)>1.2){st.t=.9;st.gx=tx;st.gz=tz;let p=[];try{p=wPath(o.position.x,o.position.z,tx,tz)||[]}catch(e){}st.path=p;st.i=0}
 let px=tx,pz=tz;
 if(st.path.length){while(st.i<st.path.length-1&&Math.hypot(st.path[st.i].x-o.position.x,st.path[st.i].z-o.position.z)<.3)st.i++;px=st.path[st.i].x;pz=st.path[st.i].z}
 const dx=px-o.position.x,dz=pz-o.position.z,d=Math.hypot(dx,dz);if(d<.01)return;const s=Math.min(d,speed*dt);
 o.position.x+=dx/d*s;o.position.z+=dz/d*s;o.position.y=gy(o.position.x,o.position.z);o.rotation.y=Math.atan2(dx,dz)}

/* ---------- bezpieczne wyszukiwanie trasy (A* po siatce wFree, bez przechodzenia przez ściany) ---------- */
const _fc=new Map();
let PATH_STATIC=0,PATH_R=.3;
function sOk(x,z){try{return typeof ok==='function'?!!ok(x,z):wFree(x,z)}catch(e){return true}}
function sFree(x,z,R){if(!sOk(x,z))return false;for(let n=0;n<12;n++){const q=n*Math.PI/6;if(!sOk(x+Math.cos(q)*R,z+Math.sin(q)*R))return false}return true}
const pf=(x,z)=>PATH_STATIC?sFree(x,z,PATH_R):wFree(x,z);
function freeC(i,j){const k=i*100003+j;let v=_fc.get(k);if(v===undefined){v=pf(i*WGRID,j*WGRID);_fc.set(k,v)}return v}
function longPath(sx,sz,tx,tz){
 _fc.clear();const W=WGRID,ci=v=>Math.round(v/W);const si=ci(sx),sj=ci(sz);let gi=ci(tx),gj=ci(tz);
 if(!freeC(gi,gj)){let f=false;for(let r=1;r<=10&&!f;r++)for(let a=-r;a<=r&&!f;a++)for(let b=-r;b<=r&&!f;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;if(freeC(gi+a,gj+b)){gi+=a;gj+=b;f=true}}if(!f)return[]}
 const K=(i,j)=>i*100003+j,H=[];
 const push=n=>{let i=H.length;H.push(n);while(i>0){const q=(i-1)>>1;if(H[q][0]<=n[0])break;H[i]=H[q];i=q}H[i]=n};
 const pop=()=>{const t=H[0],l=H.pop();if(H.length){let i=0;for(;;){let a=i*2+1,b=a+1;if(a>=H.length)break;let c=b<H.length&&H[b][0]<H[a][0]?b:a;if(H[c][0]>=l[0])break;H[i]=H[c];i=c}H[i]=l}return t};
 const g=new Map([[K(si,sj),0]]),came=new Map(),closed=new Set();push([0,si,sj]);let n=0,found=false;
 const D=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 while(H.length&&n++<90000){const [,ci_,cj]=pop(),ck=K(ci_,cj);if(closed.has(ck))continue;closed.add(ck);if(ci_===gi&&cj===gj){found=true;break}
  for(const [dx,dz] of D){const ni=ci_+dx,nj=cj+dz,nk=K(ni,nj);if(closed.has(nk)||!freeC(ni,nj))continue;if(dx&&dz&&(!freeC(ci_+dx,cj)||!freeC(ci_,cj+dz)))continue;
   const ng=g.get(ck)+(dx&&dz?1.414:1);if(ng<(g.get(nk)??1e9)){g.set(nk,ng);came.set(nk,[ci_,cj]);push([ng+Math.hypot(gi-ni,gj-nj),ni,nj])}}}
 if(!found)return[];
 const raw=[];let c=[gi,gj];while(c&&!(c[0]===si&&c[1]===sj)){raw.push({x:c[0]*W,z:c[1]*W});c=came.get(K(c[0],c[1]))}raw.reverse();
 const out=[];let from={x:sx,z:sz},idx=0;
 while(idx<raw.length){let best=idx;for(let j=idx;j<raw.length;j++){const p=raw[j],d=Math.hypot(p.x-from.x,p.z-from.z),st=Math.max(1,Math.ceil(d/.12));let clear=true;for(let k=1;k<=st;k++){const t=k/st;if(!pf(from.x+(p.x-from.x)*t,from.z+(p.z-from.z)*t)){clear=false;break}}if(clear)best=j;else break}
  out.push(raw[best]);from=raw[best];idx=best+1}
 return out}
/* idzie po trasie; zwraca true po dojściu. Nigdy nie wchodzi w pole zablokowane. */
function follow(o,st,tx,tz,speed,dt,retarget){
 st.t=(st.t||0)-dt;
 if(!st.path||(retarget&&Math.hypot((st.gx||0)-tx,(st.gz||0)-tz)>2&&st.t<=0)||(st.stale&&st.t<=0)){
  st.t=1.2;st.stale=0;st.gx=tx;st.gz=tz;st.path=longPath(o.position.x,o.position.z,tx,tz);st.i=0;st.fails=st.path.length?0:(st.fails||0)+1}
 if(!st.path.length)return false;
 const p=st.path[Math.min(st.i,st.path.length-1)],dx=p.x-o.position.x,dz=p.z-o.position.z,d=Math.hypot(dx,dz);
 if(d<.22){if(st.i<st.path.length-1){st.i++;return false}return true}
 const s=Math.min(d,speed*dt),nx=o.position.x+dx/d*s,nz=o.position.z+dz/d*s;
 if(wFree(nx,nz)||!wFree(o.position.x,o.position.z)){o.position.x=nx;o.position.z=nz;o.position.y=gy(nx,nz);o.rotation.y=Math.atan2(dx,dz)}else st.stale=1;
 return false}

/* ---------- misje poszukiwawcze (silnik wspólny) ---------- */
const FUN_PKG=['gumowa kaczka z wąsami','strój dinozaura w rozmiarze XXL','10 kg ołowianych kaczek na obróbki','pudełko pustych pudełek','zestaw „Zrób to sam: dach”… bez dachu','kolekcja magnesów z Choroszczy','jedna skarpetka. Tylko jedna.'];
function huntMission(cfg){return{id:cfg.id,icon:cfg.icon,title:cfg.title,desc:cfg.desc,start(){
 const taken=[],items=[];let left=cfg.count,t=cfg.time||0,phase='find',deliver=null,beamG=null,cat=null;
 for(let i=0;i<cfg.count;i++){const s=pickSpot(taken);if(!s){say('Nie udało się rozmieścić przedmiotów. Spróbuj ponownie.');return false}taken.push(s);const it=makeItem(cfg.emoji,s.x,s.z,!cfg.hot,cfg.size);it.userData.x=s.x;it.userData.z=s.z;it.userData.vx=0;items.push(it)}
 const M={cleanup(){items.forEach(disposeGroup);disposeGroup(beamG)},update(dt){
  const T=performance.now()/1000;
  if(cfg.time){t-=dt;if(t<=0){say('⏰ Czas minął! '+(cfg.failMsg||'Misja nieudana.'));return'end'}}
  if(phase==='find'){
   items.forEach((g,i)=>{if(!g)return;const sp=g.userData.sp;sp.position.y=.9+Math.sin(T*3+i)*.12;
    if(cfg.moving){const ud=g.userData,dx=g.position.x-P.x,dz=g.position.z-P.z,d=Math.hypot(dx,dz);
     if(d<6){const nx=g.position.x+dx/d*2.5*dt,nz=g.position.z+dz/d*2.5*dt;if(wFree(nx,nz)){g.position.x=nx;g.position.z=nz}else{const ax=g.position.x-dz/d*2.5*dt,az=g.position.z+dx/d*2.5*dt;if(wFree(ax,az)){g.position.x=ax;g.position.z=az}}}
     else{ud.vt=(ud.vt||0)-dt;if(ud.vt<=0){ud.vt=rnd(1,2.5);ud.va=rnd(0,6.28)}const nx=g.position.x+Math.cos(ud.va)*1.2*dt,nz=g.position.z+Math.sin(ud.va)*1.2*dt;if(wFree(nx,nz)){g.position.x=nx;g.position.z=nz}}
     g.position.y=gy(g.position.x,g.position.z)}
    if(Math.hypot(g.position.x-P.x,g.position.z-P.z)<1.25){disposeGroup(g);items[i]=null;left--;tn(660,.12,'triangle',.18);tn(990,.14,'triangle',.15);say(cfg.pickMsg?cfg.pickMsg[cfg.count-left-1]||cfg.pickMsg[0]:'Znaleziono: '+cfg.name+'!')}});
   if(left<=0){
    if(cfg.deliverTo){phase='deliver';deliver=worker(cfg.deliverTo);if(!deliver){return'win'}beamG=new THREE.Group();const r=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,6,12,1,true),new THREE.MeshBasicMaterial({color:0x55ddff,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));r.position.y=3;beamG.add(r);scene.add(beamG);say('Mam wszystko! Zanieś do: '+deliver.name)}
    else return'win'}
   const left0=items.filter(Boolean);let nearest=1e9;left0.forEach(g=>{nearest=Math.min(nearest,Math.hypot(g.position.x-P.x,g.position.z-P.z))});
   let hint='';if(cfg.hot&&left0.length){hint=nearest<4?' 🔥 GORĄCO!':nearest<9?' 🌡️ ciepło':nearest<18?' ❄️ zimno':' 🧊 lodowato'}
   tracker.line((cfg.name)+': '+(cfg.count-left)+'/'+cfg.count+hint+(cfg.time?'  ⏱ '+Math.ceil(t)+' s':'')+(cfg.moving?'  (ucieka!)':''))}
  else if(phase==='deliver'){
   const d=deliver;if(!d||!d.o.visible)return'win';beamG.position.set(d.o.position.x,d.o.position.y,d.o.position.z);
   tracker.line('Zanieś '+cfg.name+' do: '+d.name+'  ('+Math.round(Math.hypot(d.o.position.x-P.x,d.o.position.z-P.z))+' m)'+(cfg.time?'  ⏱ '+Math.ceil(t)+' s':''));
   if(Math.hypot(d.o.position.x-P.x,d.o.position.z-P.z)<2.2){try{gift(d.name,cfg.reply||'Dzięki!',60)}catch(e){}return'win'}}
 }};
 M.title=cfg.title;M.reward=cfg.reward;M.winMsg=cfg.winMsg;tracker.show(cfg.icon+' '+cfg.title,cfg.hint||cfg.desc);return M}}}
const HUNTS=[
 huntMission({id:'klucz',icon:'🔑',title:'Zaginione kluczyki do wózka',desc:'Szymon zgubił kluczyki. Szukaj metodą ciepło–zimno!',hint:'Szukaj kluczyków – ciepło/zimno',emoji:'🔑',name:'Kluczyki',count:1,hot:true,reward:40,winMsg:'🔑 Kluczyki znalezione… w kieszeni własnej kurtki. Klasyk!',pickMsg:['Kluczyki! Leżały pod paletą od zeszłego tygodnia.']}),
 huntMission({id:'skarpetki',icon:'🧦',title:'Skarpetki Wojtka',desc:'Wojtek rozrzucił po placu 5 skarpetek. Zbierz je zanim ktoś poczuje.',emoji:'🧦',name:'Skarpetki',count:5,reward:50,deliverTo:'Wojtek',reply:'Moje skarpetki! A ja się dziwiłem, czemu mi zimno w stopy.',winMsg:'🧦 Skarpetki oddane. Wojtek obiecał, że to były czyste. Chyba.'}),
 huntMission({id:'kawa',icon:'☕',title:'Kawa dla ekipy',desc:'Zbierz 4 kubki z kawą i zanieś Czesławowi, zanim wystygną.',emoji:'☕',name:'Kubki kawy',count:4,time:150,reward:60,deliverTo:'Czesław',reply:'Kawa! Ratujesz mi poniedziałek.',failMsg:'Kawa wystygła. Czesław patrzy na Ciebie z wyrzutem.',winMsg:'☕ Kawa dowieziona na czas. Morale +100!'}),
 huntMission({id:'pizza',icon:'🍕',title:'Zniknęła pizza Czesława',desc:'Ktoś ukradł pizzę z pieczarkami. Odnajdź winowajcę (i pizzę).',hint:'Szukaj pizzy – ciepło/zimno',emoji:'🍕',name:'Pizza',count:1,hot:true,reward:45,deliverTo:'Czesław',reply:'Pizza! Brakuje dwóch kawałków… ciekawe kto.',winMsg:'🍕 Pizza odzyskana. Brakuje dwóch kawałków – śledztwo trwa.'}),
 huntMission({id:'kot',icon:'🐈',title:'Magazynowy kot na wolności',desc:'Kot uciekł z puszką tuńczyka. Złap go w 90 sekund!',emoji:'🐈',name:'Kot',count:1,moving:true,time:90,reward:70,size:1.1,failMsg:'Kot wygrał. Siedzi na regale i patrzy z góry.',winMsg:'🐈 Kot złapany! Obrażony, ale złapany.',pickMsg:['Mam kota! Drapie, ale mam!']}),
 huntMission({id:'kaski',icon:'⛑️',title:'Brakujące kaski BHP',desc:'Inspekcja idzie! Znajdź 3 kaski i oddaj Grzegorzowi.',emoji:'⛑️',name:'Kaski',count:3,reward:55,deliverTo:'Grzegorz',reply:'Kaski są! Inspekcja nic nie zauważy.',winMsg:'⛑️ BHP uratowane. Inspektor odjechał zadowolony.'}),
 huntMission({id:'papier',icon:'🧻',title:'Kryzys papierowy',desc:'W toalecie zabrakło papieru. Znajdź 6 rolek w 2 minuty!',emoji:'🧻',name:'Rolki papieru',count:6,time:120,reward:60,failMsg:'Za późno. Nie pytaj.',winMsg:'🧻 Kryzys zażegnany. Załoga dziękuje.'}),
 huntMission({id:'paczka',icon:'📦',title:'Tajemnicza paczka',desc:'Kurier zostawił paczkę bez nadawcy. Znajdź ją i zobacz, co w środku.',emoji:'📦',name:'Paczka',count:1,reward:50,size:1.1,pickMsg:null,winMsg:null,_pkg:true}),
 huntMission({id:'piwo',icon:'🍺',title:'Piwo zero procent',desc:'Zbierz 3 bezalkoholowe i zanieś Szymonowi. Tylko zero!',emoji:'🍺',name:'Piwa 0%',count:3,reward:55,deliverTo:'Szymon',reply:'Zero procent, a humor na sto!',winMsg:'🍺 Szymon szczęśliwy. Giętarka pracuje szybciej.'}),
 huntMission({id:'sruby',icon:'🔩',title:'Rozsypane śruby',desc:'Paleta z wkrętami się rozsypała. Zbierz 10 sztuk w 150 sekund.',emoji:'🔩',name:'Śruby',count:10,time:150,reward:80,size:.7,failMsg:'Śrub zostało za dużo. Ktoś na nie nadepnie.',winMsg:'🔩 Śruby zebrane. Magazyn lśni.'}),
 huntMission({id:'kaczka',icon:'🦆',title:'Gumowa kaczuszka szefa',desc:'Szef Marcin zgubił ulubioną kaczuszkę do debugowania. Odnajdź ją!',hint:'Szukaj kaczuszki – ciepło/zimno',emoji:'🦆',name:'Kaczuszka',count:1,hot:true,reward:65,deliverTo:'Grzegorz',reply:'Kwa! Szef będzie zachwycony.',winMsg:'🦆 Kaczuszka wróciła do szefa. Kod znów się kompiluje.'})
];

/* ---------- MISJA 1: Choroszcz ---------- */
let AMB_CACHE=null;
function paintSide(w,h,flip){
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 const RED='#d6212a',BLUE='#1556a8';
 g.fillStyle=RED;g.fillRect(0,0,w,Math.round(h*.10));
 g.fillStyle=BLUE;g.fillRect(0,Math.round(h*.17),w,Math.round(h*.35));
 g.fillStyle=RED;g.fillRect(0,Math.round(h*.56),w,Math.round(h*.25));
 const fit=(txt,maxW,fs,font)=>{let f=fs;g.font='900 '+f+'px '+font;while(g.measureText(txt).width>maxW&&f>10){f-=2;g.font='900 '+f+'px '+font}return f};
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';
 const F='Impact,"Arial Black","Arial Narrow",sans-serif';
 fit('SZPITAL PSYCHIATRYCZNY',w*.94,h*.30,F);g.fillText('SZPITAL PSYCHIATRYCZNY',w/2,h*.345);
 fit('CHOROSZCZ',w*.8,h*.23,F);g.fillText('CHOROSZCZ',w/2,h*.685);
 /* gwiazda życia */
 g.save();g.translate(w*.07,h*.345);g.fillStyle='#fff';g.strokeStyle='#fff';g.lineWidth=h*.035;for(let i=0;i<3;i++){g.save();g.rotate(i*Math.PI/3);g.fillRect(-h*.012,-h*.12,h*.024,h*.24);g.restore()}g.restore();
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;t.userData={keep:0};return t}
function skinAmbulance(root){
 const yellow=new THREE.Color(0xf4e10a);
 root.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(!m)return;
  if(m.name==='special_cars_rescue_main'){m.map=null;m.color=yellow;m.needsUpdate=true}
  if(m.name==='special_cars_logo'){o.visible=false}
  if(m.name==='special_cars_signal_lights'){root.userData.sirens=root.userData.sirens||[];root.userData.sirens.push(m);m.emissive=new THREE.Color(0x0033ff);m.emissiveIntensity=0}});
 const mk=(w,h,tex,x,y,z,ry,rx)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));p.position.set(x,y,z);if(ry)p.rotation.y=ry;if(rx)p.rotation.x=rx;root.add(p);return p};
 const side=paintSide(1300,680);
 mk(3.25,1.7,side,.93,1.2,-.62,Math.PI/2);
 mk(3.25,1.7,side,-.93,1.2,-.62,-Math.PI/2);
 /* tył */
 {const c=document.createElement('canvas');c.width=680;c.height=520;const g=c.getContext('2d');g.fillStyle='#d6212a';g.fillRect(0,0,680,90);g.fillStyle='#1556a8';g.fillRect(0,130,680,200);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
  const F='Impact,"Arial Black","Arial Narrow",sans-serif';let f=120;g.font='900 '+f+'px '+F;while(g.measureText('PSYCHIATRYCZNY').width>640)f-=2,g.font='900 '+f+'px '+F;
  g.fillText('SZPITAL',340,175);g.fillText('PSYCHIATRYCZNY',340,285);g.fillStyle='#d6212a';g.fillRect(0,350,680,110);g.fillStyle='#fff';g.font='900 90px '+F;g.fillText('CHOROSZCZ',340,405);
  mk(1.7,1.3,new THREE.CanvasTexture(c),0,1.35,-2.365,Math.PI)}
 /* przód nad szybą + dach */
 {const c=document.createElement('canvas');c.width=1000;c.height=170;const g=c.getContext('2d');g.fillStyle='#d6212a';g.fillRect(0,0,1000,170);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='900 110px Impact,"Arial Black",sans-serif';g.scale(-1,1);g.fillText('SZPITAL PSYCHIATRYCZNY',-500,88);
  mk(1.55,.22,new THREE.CanvasTexture(c),0,2.0,2.2,0).visible=false;
  const c2=document.createElement('canvas');c2.width=1000;c2.height=300;const g2=c2.getContext('2d');g2.fillStyle='#d6212a';g2.fillRect(0,0,1000,300);g2.fillStyle='#fff';g2.textAlign='center';g2.textBaseline='middle';g2.font='900 120px Impact,"Arial Black",sans-serif';g2.fillText('SZPITAL',500,80);g2.fillText('PSYCHIATRYCZNY',500,215);
  const roof=mk(1.7,1.8,new THREE.CanvasTexture(c2),0,2.05,-.7,0,-Math.PI/2);roof.rotation.z=Math.PI/2;
  /* napis na masce, czytelny od przodu */
  const c3=document.createElement('canvas');c3.width=1000;c3.height=200;const g3=c3.getContext('2d');g3.fillStyle='#d6212a';g3.fillRect(0,0,1000,200);g3.fillStyle='#fff';g3.textAlign='center';g3.textBaseline='middle';g3.font='900 90px Impact,"Arial Black",sans-serif';g3.fillText('SZPITAL PSYCHIATRYCZNY',500,105);
  root.userData.front=c3}
 return root}
function loadAmbulance(cb){
 if(AMB_CACHE){cb(fixClone(AMB_CACHE.clone(true)));return}
 fetch(GLB_URL).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',g=>{
  const root=new THREE.Group();root.add(g.scene);skinAmbulance(root);AMB_CACHE=root;cb(fixClone(root.clone(true)))},e=>{console.error(e);cb(null)})).catch(e=>{console.error(e);cb(null)})}
function fixClone(r){const si=[];r.traverse(o=>{if(o.isMesh&&o.material&&o.material.name==='special_cars_signal_lights')si.push(o.material)});r.userData={h:0,sirens:si};return r}

const AMB_D=[2.7,1.1];
const AMB_IN=[[4,111],[4,72],[3.2,67],[.5,64.3],[-4,63.5],[-7.8,62.2],[-9.8,58.5],[-9.8,40],[-9.8,32],[-8.4,27.5]];
function polyLen(p){let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L}
function polyAt(p,s){for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(s<=d||i===p.length-1){const k=Math.min(1,s/d);return{x:p[i-1][0]+(p[i][0]-p[i-1][0])*k,z:p[i-1][1]+(p[i][1]-p[i-1][1])*k,h:Math.atan2(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])}}s-=d}return null}
const angLerp=(a,b,k)=>{let d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*k};

function makeCoat(){/* kaftan bezpieczeństwa: biały płaszcz z długimi rękawami skrzyżowanymi na piersi, pasami i sprzączkami */
 const g=new THREE.Group();
 const cloth=new THREE.MeshLambertMaterial({color:0xeeeadf,side:THREE.DoubleSide}),shade=new THREE.MeshLambertMaterial({color:0xcdc7b8}),strap=new THREE.MeshLambertMaterial({color:0x3a3e45}),metal=new THREE.MeshLambertMaterial({color:0xd9b44a});
 const add=(geo,m,x,y,z,rx,ry,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;g.add(o);return o};
 const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
 add(new THREE.CylinderGeometry(.26,.29,.84,22,1,true),cloth,0,1.02,0);              /* tułów */
 add(new THREE.CylinderGeometry(.29,.315,.2,22,1,true),cloth,0,.58,0);               /* dół */
 add(new THREE.CylinderGeometry(.14,.18,.12,18,1,true),shade,0,1.47,0);              /* kołnierz */
 /* rękawy skrzyżowane z przodu */
 add(new THREE.CylinderGeometry(.088,.088,.76,14),cloth,0,1.2,.31,0,0,Math.PI/2+.13);
 add(new THREE.CylinderGeometry(.088,.088,.76,14),cloth,0,1.04,.345,0,0,Math.PI/2-.13);
 [-1,1].forEach(s=>{add(new THREE.CylinderGeometry(.092,.092,.07,14),shade,s*.37,1.2+(s*-.05),.31,0,0,Math.PI/2+.13);add(new THREE.CylinderGeometry(.092,.092,.07,14),shade,s*.37,1.04+(s*.05),.345,0,0,Math.PI/2-.13)});
 /* pasy dookoła tułowia */
 add(new THREE.CylinderGeometry(.305,.305,.055,22,1,true),strap,0,1.3,0);
 add(new THREE.CylinderGeometry(.298,.298,.055,22,1,true),strap,0,.82,0);
 add(bx(.07,.075,.03),metal,0,.82,.305);add(bx(.07,.075,.03),metal,0,1.3,.275);
 /* pasy rękawów prowadzone na plecy + zwisające końce */
 add(bx(.62,.05,.03),strap,0,1.1,-.285);add(bx(.05,.4,.03),strap,-.12,.78,-.3);add(bx(.05,.4,.03),strap,.12,.78,-.3);add(bx(.07,.07,.03),metal,0,1.1,-.3);
 return g}

function choroszcz(){
 const sz=WK[0];
 if(!sz||!sz.o||!sz.o.visible||sz.pair||sz.entry||sz.hid){say('Szymona nie ma teraz w pracy. Spróbuj później.');return false}
 /* Misja ma pierwszeństwo: Szymon natychmiast przerywa gięcie i inne zadania. */
 if(sz.job){const j=sz.job;if(j.carry)j.carry.forEach(k=>{S.bin[k]=(S.bin[k]||0)+1;WPEND[k]=Math.max(0,(WPEND[k]||0)-1)});if(j.item){const it=j.item;if(it.carr)CARR[it.k]=Math.max(0,(CARR[it.k]||0)-1);if(it.src==='bin')S.bin[it.k]=(S.bin[it.k]||0)+1;else S.stock[it.k]=(S.stock[it.k]||0)+1}sz.job=null}
 if(typeof SZ!=='undefined'){if(SZ.carry>0&&SZ.k){S.bin[SZ.k]=(S.bin[SZ.k]||0)+SZ.carry;WPEND[SZ.k]=Math.max(0,(WPEND[SZ.k]||0)-SZ.carry);SZ.carry=0}SZ.ph='idle';SZ.left=0}
 sz.path=null;sz.pathIndex=0;sz.wait=0;sz.pair=true;sz.forceMsg='Panowie, co się dzieje?!';workerTalk(sz);
 tracker.show('🚑 Choroszcz','Szymon przerywa pracę – sanitariusze jadą po niego');
 const M={ph:'load',t:0,amb:null,npcs:[],coat:null,home:{x:sz.o.position.x,z:sz.o.position.z},gateOpen:false,st:[{},{},{}],dead:false,siren:0};
 const B=window.__BR;
 M.openGate=function(){if(B){M.prevGate=B.gateTarget;B.gateTarget=1;M.gateOpen=true}};
 M.restoreGate=function(){if(B&&M.gateOpen){B.gateTarget=M.prevGate||0;M.gateOpen=false}};
 M.cleanup=function(){
  M.dead=true;window.__noDoorRects=0;if(M.doorD){M.doorD.open=false;M.doorD=null}M.restoreGate();if(M.vreg){unregVeh(M.vreg);M.vreg=null}trafRelease('amb');PATH_STATIC=0;
  if(M.coat&&sz.o){try{sz.o.remove(M.coat)}catch(e){}M.coat=null} if(sz&&!sz.hid){sz.pair=false;sz.o.visible=true;}
  if(window.__GUARD)window.__GUARD=window.__GUARD.filter(g=>M.npcs.indexOf(g)<0);
  if(M.amb)disposeGroup(M.amb);M.npcs.forEach(n=>disposeGroup(n));
  if(sz.pair&&!M.returnTimer){ /* przerwano po porwaniu – Szymon i tak wróci */ }
 };
 loadAmbulance(root=>{
  if(M.dead)return;
  if(!root){say('Nie udało się pobrać modelu karetki z GitHuba (specjalne/volkswagen_lt_ambulance.glb).');abortMission();return}
  M.amb=root;root.scale.setScalar(1);scene.add(root);M.len=polyLen(AMB_IN);M.s=0;M.ph='drive';M.started=0;M.vreg=regVeh('amb',()=>M.amb&&M.started?{o:M.amb,hl:AMB_D[0],hw:AMB_D[1],mv:['drive','turn','leave'].includes(M.ph)}:null);
  const p=polyAt(AMB_IN,0);root.position.set(p.x,gy(p.x,p.z),p.z);root.rotation.y=p.h;root.userData.h=p.h;
  M.openGate();tracker.show('🚑 Choroszcz','Karetka ze szpitala psychiatrycznego jedzie…')});
 const person_=(c,lab)=>{const n=person(c,lab,0x2a2a2a,'#1a6a3a',1,{v2:1,skin:0xe6b58e,pants:0xeeeeee,shoes:0x333333,beard:false,mustache:false});return n};
 M.update=function(dt){
  if(M.dead)return;M.t+=dt;
  /* Szymon bywa w zamkniętej blacharni: na czas pościgu i eskorty drzwi są otwarte i nie blokują planowania trasy */
  {const need=['run','coat','escort'].includes(M.ph);window.__noDoorRects=need?1:0;
   if(need&&!M.doorD){try{const dd=(window.__DOORS||[]).find(d=>d.name==='Drzwi blacharni 1');if(dd){dd.open=true;M.doorD=dd}}catch(e){}}
   else if(!need&&M.doorD){M.doorD.open=false;M.doorD=null}}
  /* Szymon protestuje kolejno podczas zakładania kaftana i eskorty. */
  if(M.dialogue&&['coat','escort'].includes(M.ph)&&M.dialogueIndex<M.dialogue.length){
   M.dialogueClock=(M.dialogueClock||0)+dt;
   if(M.dialogueClock>=3.7){
    M.dialogueClock=0;
    try{sz.forceMsg=M.dialogue[M.dialogueIndex++];workerTalk(sz)}catch(e){}
   }
  }
  const amb=M.amb;
  if(amb){/* koguty */
   M.siren+=dt;const on=Math.floor(M.siren*4)%2;(amb.userData.sirens||[]).forEach(m=>{m.emissiveIntensity=on?1.6:.1;m.emissive.setHex(on?0x0033ff:0x0011aa)});
   if(['drive','turn','leave'].includes(M.ph)&&Math.floor(M.siren*1.6)!==M.lastSiren){M.lastSiren=Math.floor(M.siren*1.6);tn(M.lastSiren%2?700:520,.5,'sawtooth',.05)}}
  if(M.gateOpen&&B)B.gateTarget=1;
  if(['turn','leave','away'].includes(M.ph)||M.ph==='load2'&&M.t>.8){sz.o.visible=false;sz.pair=true}
  if(M.ph==='drive'){
   if(!M.started){if(!trafStart('amb',AMB_IN,AMB_D)){tracker.line('🚑 Karetka czeka, aż droga będzie wolna…');return}M.started=1;tracker.line('🚑 Karetka ze szpitala psychiatrycznego jedzie…')}
   const left=M.len-M.s;let v=Math.max(2.2,Math.min(9,left*.9+1.5));if(trafHold('amb',AMB_D,amb,AMB_IN,M.s,M.len,v,dt))v=0;M.s=Math.min(M.len,M.s+v*dt);
   const p=polyAt(AMB_IN,M.s);amb.userData.h=angLerp(amb.userData.h,p.h,Math.min(1,dt*5));amb.position.set(p.x,gy(p.x,p.z),p.z);amb.rotation.y=amb.userData.h;
   if(M.s>=M.len-.05){trafRelease('amb');M.ph='park';M.t=0;M.park={x:p.x,z:p.z,h:amb.userData.h};tn(300,.3,'square',.08);
    const hx=Math.sin(M.park.h),hz=Math.cos(M.park.h);
    M.npcs=[person_(0xf1f1f1,'Sanitariusz Henryk'),person_(0xf1f1f1,'Sanitariusz Zdzisław')];
    M.npcs.forEach((n,i)=>{const side=i?-1:1;n.position.set(M.park.x-hz*1.3*side*-1-hx*2.4,gy(M.park.x,M.park.z),M.park.z+hx*1.3*side-hz*2.4);scene.add(n);(window.__GUARD=window.__GUARD||[]).push(n)});
    M.npcs.forEach((n,i)=>{const rx=-hx*2.9,rz=-hz*2.9;n.position.set(M.park.x+rx+(i?-1:1)*hz*.6,gy(M.park.x,M.park.z),M.park.z+rz-(i?-1:1)*hx*.6)});
    say('🚑 Karetka stanęła na placu. Wysiadają dwaj sanitariusze…')}}
  else if(M.ph==='park'){if(M.t>1.2){M.ph='run';M.t=0;tracker.line('🏃 Sanitariusze biegną po Szymona!');say('🏃 „Gdzie jest Szymon?! Mamy do niego sprawę!”')}}
  else if(M.ph==='run'){
   if(M.t>20&&!M.tpDone){M.tpDone=1;M.npcs.forEach((n,i)=>{n.position.set(sz.o.position.x+(i?-.9:.9),gy(sz.o.position.x,sz.o.position.z),sz.o.position.z+1.1)})}/* awaryjnie: jeśli po 20 s nie dobiegli, są przy Szymonie */
   let near=0;M.npcs.forEach((n,i)=>{const ox=(i?-.7:.7);const tx=sz.o.position.x+ox,tz=sz.o.position.z+.8;
    const arrived=follow(n,M.st[i],tx,tz,5.2,dt,true);
    /* Gdy A* nie znajduje ścieżki, sanitariusz obchodzi przeszkodę krótkimi krokami. */
    if(!arrived&&M.st[i].fails>0){
     const dx=tx-n.position.x,dz=tz-n.position.z,d=Math.hypot(dx,dz)||1;
     const candidates=[[dx/d,dz/d],[ -dz/d,dx/d],[dz/d,-dx/d]];
     for(const v of candidates){const nx=n.position.x+v[0]*2.2*dt,nz=n.position.z+v[1]*2.2*dt;if(wFree(nx,nz)){n.position.x=nx;n.position.z=nz;n.position.y=gy(nx,nz);n.rotation.y=Math.atan2(v[0],v[1]);break}}
    }
    walkAnim(n,false);
    if(Math.hypot(n.position.x-sz.o.position.x,n.position.z-sz.o.position.z)<1.8)near++});
   if(near===2){M.ph='coat';M.t=0;sz.pair=true;sz.wait=0;
    M.coat=makeCoat();M.coat.scale.setScalar(.01);sz.o.add(M.coat);
    M.npcs.forEach((n,i)=>{n.rotation.y=Math.atan2(sz.o.position.x-n.position.x,sz.o.position.z-n.position.z)});
    sz.o.rotation.y=Math.atan2(M.npcs[0].position.x-sz.o.position.x,M.npcs[0].position.z-sz.o.position.z);
    M.dialogue=['Panowie, ja jestem zdrowy!','Pogoń naprawdę kiedyś wygra!','Nie zabierajcie mnie!','Ratunku! Pomocy!'];
    M.dialogueIndex=1;M.dialogueClock=0;
    try{sz.forceMsg=M.dialogue[0];workerTalk(sz)}catch(e){}
    tn(440,.2,'triangle',.1);say('😳 Sanitariusze zatrzymują Szymona i zakładają mu kaftan bezpieczeństwa…');tracker.line('Sanitariusze zakładają Szymonowi kaftan…')}
   else if(M.t>120){abortMission();return}}
  else if(M.ph==='coat'){
   const k=Math.min(1,M.t/2.2);M.coat.scale.setScalar(.01+k*.99);crossArms(sz.o);
   M.npcs.forEach((n,i)=>{n.rotation.y=angLerp(n.rotation.y,Math.atan2(sz.o.position.x-n.position.x,sz.o.position.z-n.position.z),Math.min(1,dt*5));walkAnim(n,false)});
   if(M.t>2.8){
    M.ph='escort';M.t=0;M.esc={path:null,i:0,blk:0,tries:0};
    /* Cel przy bocznych drzwiach karetki, nie za tylną bramą/za autem. */
    const hx=Math.sin(M.park.h),hz=Math.cos(M.park.h),sideX=Math.cos(M.park.h),sideZ=-Math.sin(M.park.h);
    M.door={x:M.park.x+sideX*(AMB_D[1]+.65)-hx*.25,z:M.park.z+sideZ*(AMB_D[1]+.65)-hz*.25};
    try{sz.forceMsg='Ja nie jestem chory! Po co mi ten kaftan?!';workerTalk(sz)}catch(e){}
    tracker.line('Szymon idzie z sanitariuszami do bocznych drzwi karetki…');
    say('🚑 Sanitariusze eskortują Szymona do drzwi karetki.')}
  }
  else if(M.ph==='escort'){
   /* Szymon idzie SAM po jednej, z góry policzonej trasie (omija blacharnie ze sporym zapasem od ścian);
      sanitariusze idą tuż obok niego i nigdy go nie prowadzą ani nie cofają. */
   const o=sz.o,E=M.esc;crossArms(o);
   const arrive=()=>{M.ph='load2';M.t=0};
   if(Math.hypot(M.door.x-o.position.x,M.door.z-o.position.z)<.8){arrive();return}
   if(!E.path){
    let path=[];PATH_STATIC=1;
    try{for(const R of [.95,.7,.5,.3]){PATH_R=R;path=longPath(o.position.x,o.position.z,M.door.x,M.door.z);if(path.length)break}}catch(e){console.error(e)}
    PATH_STATIC=0;E.tries++;
    if(!path.length){if(E.tries>=3){o.position.set(M.door.x,gy(M.door.x,M.door.z),M.door.z);arrive()}return}
    E.path=path;E.i=0}
   let p=E.path[Math.min(E.i,E.path.length-1)],dx=p.x-o.position.x,dz=p.z-o.position.z,d=Math.hypot(dx,dz);
   while(d<.2&&E.i<E.path.length-1){E.i++;p=E.path[E.i];dx=p.x-o.position.x;dz=p.z-o.position.z;d=Math.hypot(dx,dz)}
   if(d<.2&&E.i>=E.path.length-1){arrive();return}
   const s=Math.min(d,1.9*dt),nx=o.position.x+dx/d*s,nz=o.position.z+dz/d*s;
   /* chwilowa przeszkoda (wózek, auto): poczekaj chwilę, potem idź dalej */
   if(wFree(nx,nz)){E.blk=0}else E.blk+=dt;
   if(E.blk<1.2||wFree(nx,nz)){o.position.x=nx;o.position.z=nz;o.position.y=gy(nx,nz);o.rotation.y=angLerp(o.rotation.y,Math.atan2(dx,dz),Math.min(1,dt*8))}
   else if(E.blk>=1.2){E.path=null;E.i=0;E.blk=0;E.tries++;const vx=dx/(d||1),vz=dz/(d||1);for(const v of [[-vz,vx],[vz,-vx]]){const ax=o.position.x+v[0]*.9,az=o.position.z+v[1]*.9;if(wFree(ax,az)){o.position.x=ax;o.position.z=az;o.position.y=gy(ax,az);break}}}
   const hd=o.rotation.y,fx=Math.sin(hd),fz=Math.cos(hd),rx=fz,rz=-fx;
   M.npcs.forEach((n,i)=>{const side=i?-1:1;let best=null;
    for(const off of [.85,.6,.35]){const tx=o.position.x+rx*side*off,tz=o.position.z+rz*side*off;if(sOk(tx,tz)&&sOk(tx+rx*side*.25,tz+rz*side*.25)){best={x:tx,z:tz};break}}
    if(!best)best={x:o.position.x-fx*(.9+i*.55),z:o.position.z-fz*(.9+i*.55)};
    const k=Math.min(1,dt*6);n.position.x+=(best.x-n.position.x)*k;n.position.z+=(best.z-n.position.z)*k;n.position.y=gy(n.position.x,n.position.z);
    n.rotation.y=angLerp(n.rotation.y,hd,Math.min(1,dt*8));walkAnim(n,false)});
   if(M.t>150){o.position.set(M.rear.x,gy(M.rear.x,M.rear.z),M.rear.z);arrive()}}
  else if(M.ph==='load2'){
   crossArms(sz.o);
   /* Krótka animacja wejścia do środka od strony bocznych drzwi. */
   const k=Math.min(1,M.t/1.35);sz.o.position.y=gy(sz.o.position.x,sz.o.position.z)-.12*k;
   if(M.t>1.45){sz.o.visible=false;sz.hid=true;M.npcs.forEach(n=>n.visible=false);if(M.coat){sz.o.remove(M.coat);M.coat=null}M.ph='turn';M.t=0;M.turnFrom=amb.userData.h;tn(200,.25,'square',.12);say('🚪 Szymon wsiadł do karetki. Drzwi się zamykają…');tracker.line('Karetka odjeżdża w nieznane…')}}
  else if(M.ph==='turn'){
   const k=Math.min(1,M.t/2);amb.userData.h=M.turnFrom+Math.PI*(k*k*(3-2*k));amb.rotation.y=amb.userData.h;
   if(k>=1){M.ph='leave';M.s=0;M.outStarted=0;M.out=AMB_IN.slice().reverse();M.out[0]=[M.park.x,M.park.z];M.outLen=polyLen(M.out)}}
  else if(M.ph==='leave'){
   if(!M.outStarted){if(!trafStart('amb',M.out,AMB_D)){tracker.line('🚑 Karetka czeka na wolną drogę…');return}M.outStarted=1;tracker.line('Karetka odjeżdża…')}
   let v=Math.min(10,2+M.s*1.4);if(trafHold('amb',AMB_D,amb,M.out,M.s,M.outLen,v,dt))v=0;M.s=Math.min(M.outLen,M.s+v*dt);const p=polyAt(M.out,M.s);amb.userData.h=angLerp(amb.userData.h,p.h,Math.min(1,dt*5));amb.position.set(p.x,gy(p.x,p.z),p.z);amb.rotation.y=amb.userData.h;
   if(M.s>=M.outLen-.05){
    trafRelease('amb');if(M.vreg){unregVeh(M.vreg);M.vreg=null}disposeGroup(amb);M.amb=null;M.npcs.forEach(n=>disposeGroup(n));M.npcs=[];M.restoreGate();
    /* Szymon wraca dopiero po 3 minutach, normalnie */
    M.ph='away';M.t=0;tracker.show('🚑 Choroszcz','Szymon na obserwacji… wróci za 3:00');say('Szymon został w Choroszczy. Wróci za 3 minuty.')}}
  else if(M.ph==='away'){
   const rem=Math.max(0,180-M.t);tracker.line('Szymon na obserwacji… wróci za '+Math.floor(rem/60)+':'+String(Math.ceil(rem%60)).padStart(2,'0').replace('60','59'));
   if(M.t>=180){restoreSzymon(M);S.score+=60;say('🏥 Szymon wrócił z Choroszczy – lekarze orzekli: „zdrowy, tylko za dużo giętarki”.  +60 pkt');return'done'}}
 };
 return M}
function crossArms(o){const r=o&&o.userData&&o.userData.walkRig;if(!r)return;r.al.rotation.x=-1.15;r.ar.rotation.x=-1.15;r.al.rotation.z=.85;r.ar.rotation.z=-.85}
function restoreSzymon(M){const sz=WK[0];sz.hid=false;try{if(typeof SZ!=='undefined'){SZ.ph='idle';SZ.cd=8}}catch(e){}sz.o.visible=true;sz.o.position.set(M.home.x,gy(M.home.x,M.home.z),M.home.z);sz.path=null;sz.pathIndex=0;sz.wait=0;sz.pair=false;
 if(sz.o.userData&&sz.o.userData.coat)sz.o.remove(sz.o.userData.coat);try{sz.forceMsg='Wróciłem! Nie pytajcie.';workerTalk(sz)}catch(e){}}

/* ====== POMOCNICZE: pojazdy misji współpracują z systemem ruchu (TRAF) – karetka i wóz strażacki nie wjeżdżają w auta klientów ====== */
const VEH_EXTRA=[];
(function(){const prev=window.__morningCars;window.__morningCars=function(){const a=prev?prev():[];for(let i=0;i<VEH_EXTRA.length;i++){try{const r=VEH_EXTRA[i].get();if(r)a.push(r)}catch(e){}}return a}})();
function regVeh(id,fn){const r={id:id,get:()=>{const v=fn();return v?{id:id,rig:{position:v.o.position,rotation:{y:(v.o.userData.h||0)-Math.PI/2}},hl:v.hl,hw:v.hw,mv:!!v.mv}:null}};VEH_EXTRA.push(r);return r}
function unregVeh(r){const i=VEH_EXTRA.indexOf(r);if(i>=0)VEH_EXTRA.splice(i,1)}
const TRF=()=>window.__TRAF||null;
function trafStart(id,poly,dims){const T=TRF();if(!T)return true;try{return T.start(id,()=>T.polyPoses(poly),dims)}catch(e){return true}}
function trafRelease(id){const T=TRF();if(T)try{T.release(id)}catch(e){}}
function trafHold(id,dims,o,poly,s,len,spd,dt){const T=TRF();if(!T)return false;try{const h=o.userData.h||0;return T.holdAlong(id,dims,[o.position.x,o.position.z,Math.sin(h),Math.cos(h)],d=>{const p=polyAt(poly,Math.min(len,s+d))||{x:o.position.x,z:o.position.z,h:h};return[p.x,p.z,Math.sin(p.h),Math.cos(p.h)]},spd,dt)}catch(e){return false}}
/* sprawdzanie wolnego miejsca dla pojazdu */
function footOk(x,z,h,hl,hw){const c=Math.cos(h),s=Math.sin(h);for(const lz of [-hl,-hl/2,0,hl/2,hl])for(const lx of [-hw,0,hw]){if(!wFree(x+lx*c+lz*s,z-lx*s+lz*c))return false}return true}
function ringOk(x,z,R){for(let k=0;k<12;k++){const a=k*Math.PI/6;if(!wFree(x+Math.cos(a)*R,z+Math.sin(a)*R))return false}return true}
function routeOk(poly,hw){for(let i=1;i<poly.length;i++){const a=poly[i-1],b=poly[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/.7)),dx=(b[0]-a[0])/(L||1),dz=(b[1]-a[1])/(L||1);for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n;if(z>35)continue;for(const o of [0,-hw,hw]){if(!wFree(x-dz*o,z+dx*o))return false}}}return true}
function freeNear(x,z,maxR){if(wFree(x,z))return{x:x,z:z};for(let r=.3;r<=(maxR||3);r+=.3)for(let k=0;k<16;k++){const a=k*Math.PI/8,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;if(wFree(px,pz))return{x:px,z:pz}}return null}
/* animacja kroku dla postaci spoza listy WK (strażacy, sanitariusze) */
function walkAnim(o,spray){const r=o.userData&&o.userData.walkRig;if(!r)return;const dx=o.position.x-(r.x||0),dz=o.position.z-(r.z||0),dist=Math.hypot(dx,dz);r.x=o.position.x;r.z=o.position.z;
  r.al.rotation.z+=(-.16-r.al.rotation.z)*.3;r.ar.rotation.z+=(.16-r.ar.rotation.z)*.3;
  if(spray){r.al.rotation.x+=(-1.35-r.al.rotation.x)*.3;r.ar.rotation.x+=(-1.35-r.ar.rotation.x)*.3;r.ll.rotation.x*=.85;r.lr.rotation.x*=.85;return}
  if(dist>.002){r.ph=(r.ph||0)+dist*2.6;const a=Math.sin(r.ph)*.5;r.ll.rotation.x=a;r.lr.rotation.x=-a;r.al.rotation.x=-a*.75;r.ar.rotation.x=a*.75}
  else{r.ll.rotation.x*=.85;r.lr.rotation.x*=.85;r.al.rotation.x*=.85;r.ar.rotation.x*=.85}}

/* ====== MISJA: PIECYK GRZEGORZA ====== */
const FIRE_URL='https://raw.githubusercontent.com/tomeksz276-spec/DachEksperttest/main/specjalne/firetruck.glb';
const FIRE_FLIP=0;      /* jeśli wóz jedzie tyłem – zmień na Math.PI */
const FIRE_LEN=7.4;     /* docelowa długość wozu w metrach */
let FIRE_CACHE=null,FIRE_Q=null,FIRE_META={hgt:3.2,len:FIRE_LEN};
const lam=c=>new THREE.MeshLambertMaterial({color:c});
function bxm(w,h,d,c,x,y,z,par){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lam(c));m.position.set(x,y,z);par.add(m);return m}
function glowSprite(col){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,1,32,32,31);const C='#'+('000000'+col.toString(16)).slice(-6);gr.addColorStop(0,'#fff');gr.addColorStop(.3,C);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));s.scale.set(1.3,1.3,1);s.renderOrder=30;return s}
function procFiretruck(){
  const g=new THREE.Group(),RED=0xc4161c;
  bxm(2.4,.5,7.2,0x24262a,0,.65,0,g);bxm(2.5,1.55,4.3,RED,0,1.75,-1.2,g);bxm(2.5,1.7,2.3,RED,0,1.6,2.45,g);
  bxm(2.3,.55,.05,0x7fb3d9,0,2.05,3.62,g);bxm(2.52,.12,6.8,0xf2f2f2,0,1.55,0,g);
  bxm(.5,.18,6.4,0xb8bcc2,.7,2.75,-1,g);bxm(.5,.18,6.4,0xb8bcc2,-.7,2.75,-1,g);
  for(let i=0;i<10;i++)bxm(1.4,.06,.08,0xb8bcc2,0,2.8,-3.9+i*.6,g);
  bxm(1.4,.14,.3,0x1b4fd1,0,3.0,2.2,g);
  [[-1.1,2.3],[1.1,2.3],[-1.1,-1.7],[1.1,-1.7],[-1.1,-2.6],[1.1,-2.6]].forEach(a=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.35,16),lam(0x15161a));w.rotation.z=Math.PI/2;w.position.set(a[0],.55,a[1]);g.add(w)});
  const wrap=new THREE.Group();wrap.add(g);FIRE_META={hgt:3.2,len:7.4};return wrap}
function normFire(scene3){
  const wrap=new THREE.Group(),inner=new THREE.Group();inner.add(scene3);wrap.add(inner);
  let b=new THREE.Box3().setFromObject(scene3),sz=b.getSize(new THREE.Vector3());
  inner.rotation.y=(sz.x>sz.z*1.15?Math.PI/2:0)+FIRE_FLIP;wrap.updateMatrixWorld(true);
  b=new THREE.Box3().setFromObject(wrap);sz=b.getSize(new THREE.Vector3());
  const k=FIRE_LEN/(Math.max(sz.x,sz.z)||1);inner.scale.setScalar(k);wrap.updateMatrixWorld(true);
  b=new THREE.Box3().setFromObject(wrap);const c=b.getCenter(new THREE.Vector3());sz=b.getSize(new THREE.Vector3());
  inner.position.set(-c.x,-b.min.y,-c.z);FIRE_META={hgt:sz.y,len:Math.max(sz.x,sz.z)};return wrap}
function cloneFire(){
  const r=FIRE_CACHE.clone(true),si=[];
  r.traverse(o=>{if(o.isMesh){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m&&/signal|siren|beacon|strobe|emerg|gyro|flash|light_?bar/i.test(m.name||''))si.push(m)})}});
  r.userData={h:0,sirens:si,hgt:FIRE_META.hgt,len:FIRE_META.len};
  const glow=[];[[-.7,0x2d6bff],[.7,0xff2d2d]].forEach(a=>{const s=glowSprite(a[1]);s.position.set(a[0],FIRE_META.hgt+.2,FIRE_META.len*.16);r.add(s);glow.push(s)});r.userData.glow=glow;return r}
function loadFiretruck(cb){
  if(FIRE_CACHE){cb(cloneFire());return}
  if(FIRE_Q){FIRE_Q.push(cb);return}
  FIRE_Q=[cb];
  const done=root=>{FIRE_CACHE=root;const q=FIRE_Q;FIRE_Q=null;q.forEach(f=>{try{f(cloneFire())}catch(e){console.error(e)}})};
  fetch(FIRE_URL).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.arrayBuffer()})
   .then(buf=>new THREE.GLTFLoader().parse(buf,'',g=>{try{done(normFire(g.scene))}catch(e){console.error(e);done(procFiretruck())}},e=>{console.error(e);done(procFiretruck())}))
   .catch(e=>{console.warn('firetruck.glb – używam wozu zastępczego:',e);done(procFiretruck())})}
function flashFire(r,T){const on=Math.floor(T*4)%2;(r.userData.sirens||[]).forEach(m=>{if(m.emissive){m.emissive.setHex(on?0xff1a10:0x1030ff);m.emissiveIntensity=1.5}});const g=r.userData.glow||[];if(g[0])g[0].visible=!!on;if(g[1])g[1].visible=!on}

/* efekty: ogień, dym, para, woda */
function mkFx(){
  const tex=(a,b,c)=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d'),gr=g.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,a);gr.addColorStop(.4,b);gr.addColorStop(1,c);g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(cv)};
  const T={fl:tex('rgba(255,252,210,1)','rgba(255,150,40,.85)','rgba(255,60,0,0)'),sm:tex('rgba(46,46,50,.95)','rgba(64,64,68,.6)','rgba(80,80,84,0)'),st:tex('rgba(245,248,252,.9)','rgba(225,232,242,.55)','rgba(225,232,242,0)'),wa:tex('rgba(255,255,255,1)','rgba(150,200,255,.9)','rgba(110,170,255,0)')};
  const group=new THREE.Group();scene.add(group);
  const pool=(n,t,add)=>{const a=[];for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,opacity:0}));s.visible=false;s.renderOrder=20;group.add(s);a.push({s:s,t:-1,life:1,vx:0,vy:0,vz:0,sc:1})}return a};
  return{T:T,group:group,fl:pool(90,T.fl,1),sm:pool(55,T.sm,0),st:pool(40,T.st,0),wa:pool(150,T.wa,0),acc:0,accS:0}}
function fxSpawn(pool,x,y,z,vx,vy,vz,life,sc){const p=pool.find(q=>q.t<0);if(!p)return null;p.t=0;p.life=life;p.vx=vx;p.vy=vy;p.vz=vz;p.sc=sc;p.s.position.set(x,y,z);p.s.visible=true;return p}
function fxDispose(fx){if(!fx)return;scene.remove(fx.group);[fx.fl,fx.sm,fx.st,fx.wa].forEach(a=>a.forEach(p=>p.s.material.dispose()));Object.values(fx.T).forEach(t=>t.dispose())}
function fxStep(fx,dt,I,steam){
  const PI=window.__PIEC,ox=PI.x,oy=PI.y,oz=PI.z,R=Math.random;
  if(I>.02){fx.acc+=dt*I*65;while(fx.acc>1){fx.acc--;const r=R();
    if(r<.45)fxSpawn(fx.fl,ox+.5,oy+.75+R()*.25,oz+(R()-.5)*.35,1.2+R()*1.4*I,.8+R()*1.6*I,(R()-.5)*.8,.45+R()*.45,.5+.7*I);
    else if(r<.8)fxSpawn(fx.fl,ox+(R()-.5)*.5,oy+1.15,oz+(R()-.5)*.5,(R()-.5)*.6,1.6+R()*2.6*I,(R()-.5)*.6,.55+R()*.55,.55+.9*I);
    else fxSpawn(fx.fl,ox-.06+(R()-.5)*.1,oy+2.5,oz+(R()-.5)*.1,.15,1.8+R()*2.2*I,(R()-.5)*.3,.5+R()*.5,.45+.6*I)}}
  if(I>.25||steam>0){fx.accS+=dt*(steam>0?22:12*I);while(fx.accS>1){fx.accS--;const pool=steam>0?fx.st:fx.sm,fromDoor=R()<.4;
    if(fromDoor)fxSpawn(pool,ox+.55,oy+.9,oz+(R()-.5)*.3,.7,1.3,(R()-.5)*.4,2.6+R(),.6);
    else fxSpawn(pool,ox-.06,oy+2.55,oz,.5,1.6+R()*.8,(R()-.5)*.5,3+R()*1.4,.7)}}
  fx.fl.forEach(p=>{if(p.t<0)return;p.t+=dt;const k=p.t/p.life;if(k>=1){p.t=-1;p.s.visible=false;return}p.s.position.x+=p.vx*dt;p.s.position.y+=p.vy*dt;p.s.position.z+=p.vz*dt;p.vy*=.985;
    const sc=p.sc*(1+k*.6)*(1-.35*k);p.s.scale.set(sc,sc,1);p.s.material.opacity=(1-k)*.95;p.s.material.color.setRGB(1,1-.6*k,.55*(1-k))});
  [fx.sm,fx.st].forEach(pool=>pool.forEach(p=>{if(p.t<0)return;p.t+=dt;const k=p.t/p.life;if(k>=1){p.t=-1;p.s.visible=false;return}p.s.position.x+=(p.vx+.35)*dt;p.s.position.y+=p.vy*dt;p.s.position.z+=p.vz*dt;
    const sc=p.sc*(1+k*5);p.s.scale.set(sc,sc,1);p.s.material.opacity=.5*(1-k)*Math.min(1,p.t*2)}));
  fx.wa.forEach(p=>{if(p.t<0)return;p.t+=dt;p.vy-=9.8*dt;const s=p.s.position;s.x+=p.vx*dt;s.y+=p.vy*dt;s.z+=p.vz*dt;
    if(s.y<.08||p.t>p.life){p.t=-1;p.s.visible=false;return}p.s.scale.set(p.sc,p.sc,1);p.s.material.opacity=.85})}

/* ślad po pożarze (zostaje na ziemi po misji) */
let SCORCH=null;
function showScorch(){const PI=window.__PIEC;if(!PI)return;if(!SCORCH){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(10,8,6,.9)');gr.addColorStop(.6,'rgba(18,14,10,.65)');gr.addColorStop(1,'rgba(20,16,12,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
  SCORCH=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));SCORCH.rotation.x=-Math.PI/2;scene.add(SCORCH)}
  SCORCH.position.set(PI.x+.2,PI.y+.02,PI.z);SCORCH.visible=true}

function firePlan(){
  const base=[[4,111],[4,72],[3.2,67],[.5,64.3],[-4,63.5],[-7.8,62.2],[-9.8,58.5],[-9.8,40],[-9.8,34.5]];
  const spots=[[11.0,30.2],[7.5,30.0],[-.5,31.0],[-5.5,31.0]];
  for(const s of spots){const px=s[0],pz=s[1],tail=[[-8.6,32.2],[-6.8,30.8],[px,pz]];
    if(routeOk(tail,1.5)&&footOk(px,pz,Math.PI/2,3.7,1.4)&&ringOk(px,pz,3.7))return base.concat(tail)}
  return base.concat([[-9.8,30.5]])}

function piecykStart(){
  const gz=WK.find(w=>w.name==='Grzegorz'),PI=window.__PIEC;
  if(!PI||typeof PI.setLit!=='function'){say('Nie znaleziono pieca na drewno.');return false}
  if(!gz||!gz.o){say('Grzegorza nie ma w grze.');return false}
  if(gz.entry||gz.hid){say('Grzegorza jeszcze nie ma w hali – przyjeżdża do pracy o 7:00. Spróbuj za chwilę.');return false}
  if(PI.lit){say('Piec już się pali. Zgaś go (E) i spróbuj ponownie.');return false}
  const BR=window.__BR;
  const M={ph:'prep',t:0,I:0,tb:0,gz:gz,PI:PI,fx:mkFx(),bub:[],items:[],thr:0,landed:0,fm:[],trail:[],st:{g:{}},steam:0,sirenN:0,sirenT:0,crk:0,gateOpen:false,dead:false,
    ft:null,truck:null,truckRoot:null,started:0,s:0,reward:90,title:'Piecyk Grzegorza',winMsg:'🔥 Pożar ugaszony! Piecyk Grzegorza dostał tytuł „najdroższego ogrzewania w firmie”.'};
  loadFiretruck(r=>{if(!M.dead&&!M.truckRoot)M.truckRoot=r});
  const go=ph=>{M.ph=ph;M.t=0};
  const bubble=(o,msg,dur)=>{try{const spr=customerTalk(o,msg);M.bub.push({o:o,spr:spr,t:dur||3.8})}catch(e){}};
  const saidG=(msg,dur)=>{try{if(gz.o)bubble(gz.o,msg,dur)}catch(e){}};
  const openGate=()=>{if(BR){if(!M.gateOpen)M.prevGate=BR.gateTarget;BR.gateTarget=1;M.gateOpen=true}};
  const restoreGate=()=>{if(BR&&M.gateOpen){BR.gateTarget=M.prevGate||0;M.gateOpen=false}};
  const releaseGrzegorz=()=>{if(gz.pair&&M.owned){M.owned=false;gz.pair=false;gz.wait=0;gz.path=null;gz.pathIndex=0;gz.stuck=0;gz.retryPath=0;try{workerTarget(gz)}catch(e){}}};
  const faceTo=(o,x,z)=>{o.rotation.y=Math.atan2(x-o.position.x,z-o.position.z)};
  const stove=()=>({x:PI.x+.45,y:PI.y+.8,z:PI.z});
  const mkLog=kind=>{const g=new THREE.Group();
    if(kind==='log'){const m=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.55,10),lam(0x7a5230));m.rotation.z=Math.PI/2;g.add(m)}
    else if(kind==='board'){g.add(new THREE.Mesh(new THREE.BoxGeometry(.8,.04,.18),lam(0xc9a56a)))}
    else if(kind==='boot'){const a=new THREE.Mesh(new THREE.BoxGeometry(.3,.14,.12),lam(0x2a2018)),b=new THREE.Mesh(new THREE.BoxGeometry(.12,.26,.12),lam(0x2a2018));b.position.set(-.1,.1,0);g.add(a,b)}
    else{g.add(new THREE.Mesh(new THREE.BoxGeometry(.9,.12,.6),lam(0x9c7a50)));const l=new THREE.Mesh(new THREE.BoxGeometry(.9,.03,.1),lam(0x6e5238));l.position.y=.07;g.add(l)}
    scene.add(g);return g};
  /* ---- wóz strażacki ---- */
  const dimsF=()=>[(M.truck?M.truck.userData.len:FIRE_LEN)/2+.2,1.45];
  const truckStep=dt=>{
    if(!M.ft)return;
    if(M.truck)flashFire(M.truck,performance.now()/1000);
    if(['drive','turn','leave'].includes(M.ft)){M.sirenT+=dt;const n=Math.floor(M.sirenT*2.2);if(n!==M.sirenN){M.sirenN=n;tn(n%2?880:620,.42,'sawtooth',.05)}}
    const tk=M.truck;
    if(M.ft==='wait'){
      if(!M.truckRoot){M.fw=(M.fw||0)+dt;if(M.fw<6)return;try{if(!FIRE_CACHE)FIRE_CACHE=procFiretruck();M.truckRoot=cloneFire()}catch(e){console.error(e);return}}
      M.route=firePlan();M.rlen=polyLen(M.route);M.truck=M.truckRoot;scene.add(M.truck);
      const p=polyAt(M.route,0);M.truck.position.set(p.x,gy(p.x,p.z),p.z);M.truck.rotation.y=p.h;M.truck.userData.h=p.h;M.s=0;M.started=0;
      M.vreg=regVeh('fire',()=>M.truck&&M.started?{o:M.truck,hl:dimsF()[0],hw:1.45,mv:['drive','turn','leave'].includes(M.ft)}:null);
      M.ft='drive';openGate();tracker.line('🚒 Straż pożarna jedzie… (998)');say('🚒 Wóz strażacki wyjechał do pożaru!');return}
    if(M.ft==='drive'){
      if(!M.started){if(!trafStart('fire',M.route,dimsF()))return;M.started=1}
      const left=M.rlen-M.s;let v=Math.max(2.4,Math.min(10,left*.9+1.6));if(trafHold('fire',dimsF(),tk,M.route,M.s,M.rlen,v,dt))v=0;M.s=Math.min(M.rlen,M.s+v*dt);
      const p=polyAt(M.route,M.s);tk.userData.h=angLerp(tk.userData.h,p.h,Math.min(1,dt*4));tk.position.set(p.x,gy(p.x,p.z),p.z);tk.rotation.y=tk.userData.h;
      if(M.s>=M.rlen-.05){M.ft='parked';trafRelease('fire');M.park={x:p.x,z:p.z,h:tk.userData.h};tn(300,.3,'square',.08);spawnFiremen()}return}
    if(M.ft==='turn'){
      const k=Math.min(1,M.tt/2.4);M.tt+=dt;tk.userData.h=M.turnFrom+Math.PI*(k*k*(3-2*k));tk.rotation.y=tk.userData.h;
      if(k>=1){M.out=M.route.slice().reverse();M.out[0]=[M.park.x,M.park.z];M.outLen=polyLen(M.out);M.s=0;M.outStarted=0;M.ft='leave'}return}
    if(M.ft==='leave'){
      if(!M.outStarted){if(!trafStart('fire',M.out,dimsF()))return;M.outStarted=1}
      let v=Math.min(11,2+M.s*1.4);if(trafHold('fire',dimsF(),tk,M.out,M.s,M.outLen,v,dt))v=0;M.s=Math.min(M.outLen,M.s+v*dt);
      const p=polyAt(M.out,M.s);tk.userData.h=angLerp(tk.userData.h,p.h,Math.min(1,dt*4));tk.position.set(p.x,gy(p.x,p.z),p.z);tk.rotation.y=tk.userData.h;
      if(M.s>=M.outLen-.05){trafRelease('fire');disposeGroup(M.truck);M.truck=null;M.ft='gone';restoreGate()}return}};
  /* miejsca strażaków w korytarzu między blacharniami (od strony pieca), nie w środku hali */
  const FM_SPOTS=[[22.3,23.2],[22.7,21.9],[22.0,20.9]];
  const spawnFiremen=()=>{
    const h=M.park.h,fx=Math.sin(h),fz=Math.cos(h),rx=Math.cos(h),rz=-Math.sin(h);
    for(let i=0;i<3;i++){
      const o=person(0xc1272d,'Strażak '+(i+1),0x222222,'#c1272d',1,{v2:1,skin:[0xe0b08a,0xd9a07a,0xc98d68][i],pants:0x1b1d22,shoes:0x111111,beard:i===1,mustache:i===1,beardColor:0x3a2a1a,hat:true,hatColor:0xf2c200,jacket:true,jacketColor:0xc1272d,jacketTrim:0xf2c200,reflect:true,gloveColor:0x111111,thick:i===2});
      const sx=M.park.x+rx*2.0+fx*(.9-i*1.0),sz=M.park.z+rz*2.0+fz*(.9-i*1.0),q=freeNear(sx,sz,2)||{x:sx,z:sz};
      o.position.set(q.x,gy(q.x,q.z),q.z);faceTo(o,PI.x,PI.z);scene.add(o);(window.__GUARD=window.__GUARD||[]).push(o);
      const sp=FM_SPOTS[i],t=freeNear(sp[0],sp[1],1.6)||freeNear(PI.x-1.6,PI.z+1.3,2.5)||{x:PI.x-1.6,z:PI.z+1.3};
      M.fm.push({o:o,st:{},tx:t.x,tz:t.z,spray:false,hidden:false,acc:0})}
    M.hoseStart={x:M.park.x+rx*1.5-fx*1.0,z:M.park.z+rz*1.5-fz*1.0};M.trail=[];M.hoseT=0;
    tracker.line('🧯 Strażacy biegną do pieca!');
    bubble(M.fm[0].o,'Dzień dobry! Czy to prawda, że paliliście tu papę i dlatego powstał pożar?',6);
    setTimeout(()=>{if(!M.dead&&M.fm[1])bubble(M.fm[1].o,'Gdzie dokładnie się pali? Proszę pokazać piecyk.',4)},2400);
    go('fight')};
  const hoseUpdate=dt=>{
    if(!M.fm.length||!M.hoseStart)return;M.hoseT-=dt;
    const lead=M.fm[0];if(!lead||lead.hidden)return;
    const lt=M.trail[M.trail.length-1];if(!lt||Math.hypot(lt.x-lead.o.position.x,lt.z-lead.o.position.z)>.5)M.trail.push({x:lead.o.position.x,z:lead.o.position.z});
    if(M.hoseT>0)return;M.hoseT=.15;
    const pts=[M.hoseStart].concat(M.trail,[{x:lead.o.position.x,z:lead.o.position.z}]).map(p=>new THREE.Vector3(p.x,gy(p.x,p.z)+.13,p.z));
    if(pts.length<2)return;
    try{const geo=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,false,'catmullrom',.2),Math.min(260,pts.length*4),.06,6,false);
      if(!M.hose){M.hose=new THREE.Mesh(geo,lam(0xd8a010));scene.add(M.hose)}else{M.hose.geometry.dispose();M.hose.geometry=geo}}catch(e){}};
  const removeHose=()=>{if(M.hose){scene.remove(M.hose);M.hose.geometry.dispose();M.hose.material.dispose();M.hose=null}};
  const extinguish=()=>{PI.setLit(false);PI.forceDoor=false;PI.boost=1;M.I=0;M.steam=3;showScorch();tn(180,.5,'sawtooth',.08,60);say('🧯 Pożar ugaszony!');
    if(M.fm[0])bubble(M.fm[0].o,'Pożar opanowany!',3.2);setTimeout(()=>{if(!M.dead&&M.fm[2])bubble(M.fm[2].o,'Panie Grzegorz, do pieca wrzuca się drewno, nie palety.',4.5)},1400);
    tracker.line('✅ Pożar ugaszony');go('after')};

  M.cleanup=function(){
    M.dead=true;restoreGate();try{PI.setLit(false);PI.forceDoor=false;PI.boost=1;PI.light.distance=6.5}catch(e){}
    if(M.car)disposeGroup(M.car);
    if(gz.o&&!M.returnTimer){gz.o.visible=true;gz.hid=false;}
    releaseGrzegorz();removeHose();fxDispose(M.fx);
    M.bub.forEach(b=>{try{b.o.remove(b.spr);b.spr.material.map.dispose();b.spr.material.dispose()}catch(e){}});
    M.items.forEach(i=>disposeGroup(i.m));
    if(window.__GUARD)window.__GUARD=window.__GUARD.filter(g=>!M.fm.some(f=>f.o===g));
    M.fm.forEach(f=>disposeGroup(f.o));
    if(M.truck)disposeGroup(M.truck);if(M.vreg)unregVeh(M.vreg);trafRelease('fire')};

  M.update=function(dt){
    if(M.dead)return;M.t+=dt;const T=performance.now()/1000;
    /* dymki */
    for(let i=M.bub.length-1;i>=0;i--){const b=M.bub[i];b.t-=dt;if(b.t<=0){try{b.o.remove(b.spr);b.spr.material.map.dispose();b.spr.material.dispose()}catch(e){}M.bub.splice(i,1)}}
    if(M.gateOpen&&BR)BR.gateTarget=1;
    /* lecące polana */
    for(let i=M.items.length-1;i>=0;i--){const it=M.items[i];it.t+=dt;const k=Math.min(1,it.t/it.T);
      it.m.position.set(it.a.x+(it.b.x-it.a.x)*k,it.a.y+(it.b.y-it.a.y)*k+Math.sin(k*Math.PI)*.7,it.a.z+(it.b.z-it.a.z)*k);it.m.rotation.x+=dt*9;it.m.rotation.z+=dt*6;
      if(k>=1){disposeGroup(it.m);M.items.splice(i,1);M.landed++;tn(160,.12,'triangle',.1);if(M.landed===1){PI.setLit(true);tn(140,.3,'sawtooth',.09)}}}
    /* ogień i dym */
    if(M.steam>0)M.steam-=dt;
    if(M.I>0||M.steam>0){PI.boost=1+4*M.I;try{PI.light.distance=6.5+7*M.I}catch(e){}}
    fxStep(M.fx,dt,M.I,M.steam);
    if(M.I>.1){M.crk-=dt;if(M.crk<=0){M.crk=.1+Math.random()*.25;tn(150+Math.random()*520,.04,'square',.025)}}
    truckStep(dt);
    /* Grzegorz – animacja nie jest potrzebna (globalny animator kroków obsługuje WK) */
    const gx=gz.o.position.x,gzz=gz.o.position.z;
    if(M.ph==='prep'){
      if(gz.job||gz.onFk||gz.pair||gz.entry){
        if(M.t>60){if(gz.onFk||gz.pair||gz.entry){say('Grzegorz jest teraz zajęty – spróbuj ponownie za chwilę.');return'end'}try{gz.job=null}catch(e){}try{setCarry(gz.o,null)}catch(e){}}
        else{tracker.line('Czekamy, aż Grzegorz skończy bieżące zadanie…');return}}
      gz.pair=true;M.owned=true;gz.wait=0;gz.path=null;gz.pathIndex=0;try{setCarry(gz.o,null)}catch(e){}
      M.stand=freeNear(PI.x+1.15,PI.z,1.6)||{x:PI.x+1.15,z:PI.z};M.st.g={};go('walk');tracker.line('Grzegorz idzie do pieca…');return}
    if(M.ph==='walk'){
      const arr=follow(gz.o,M.st.g,M.stand.x,M.stand.z,2.1,dt,true);
      if(M.st.g.fails>=3||M.t>45){gz.o.position.set(M.stand.x,gy(M.stand.x,M.stand.z),M.stand.z)}
      if(arr||Math.hypot(M.stand.x-gx,M.stand.z-gzz)<.3){faceTo(gz.o,PI.x,PI.z);PI.forceDoor=true;go('wood');tracker.line('Grzegorz dorzuca do pieca…');saidG('Zimno dziś… dorzucę do pieca!',3.2)}return}
    if(M.ph==='wood'){
      faceTo(gz.o,PI.x,PI.z);
      const plan=[[.9,'log'],[1.7,'board'],[2.5,'boot'],[3.3,'pallet']];
      if(M.thr<plan.length&&M.t>=plan[M.thr][0]){const kind=plan[M.thr][1],g=mkLog(kind),s=stove(),hy=gy(gx,gzz);
        M.items.push({m:g,t:0,T:.55,a:{x:gx-Math.sin(gz.o.rotation.y)*-.2,y:hy+1.15,z:gzz-Math.cos(gz.o.rotation.y)*-.2},b:{x:s.x,y:s.y,z:s.z}});M.thr++;tn(300,.08,'triangle',.07);
        if(M.thr===4)saidG('Palety są suche – pójdą jak papier!',3.4)}
      if(M.thr>=plan.length&&M.items.length===0&&M.t>4.2){M.tb=0;go('blaze');tracker.line('🔥 Piec huczy…')}return}
    if(M.ph==='blaze'){
      M.tb+=dt;M.I=Math.min(1,M.tb/7);
      if(M.I>.3&&!M.panic){
        M.panic=1;saidG('POŻAR! RATUNKU! DZWONCIE NA STRAŻ POŻARNĄ!',5);
        tn(900,.4,'square',.07);
        tracker.show('🔥 Piecyk Grzegorza','Grzegorz ucieka za bramę i odjeżdża samochodem!');
        M.flee=freeNear(-9.8,40,3)||{x:-9.8,z:40};M.st.g={};
        M.carPath=firePlan().slice().reverse();M.carLen=polyLen(M.carPath);M.carS=0;
        M.car=null;M.carDone=false;M.gOriginal={x:gz.o.position.x,z:gz.o.position.z};
      }
      /* Grzegorz biegnie do samochodu, korzystając z nawigacji omijającej przeszkody. */
      if(M.panic&&!M.carDone){
        if(!M.car){
          const arr=follow(gz.o,M.st.g,M.flee.x,M.flee.z,4.2,dt,true);
          if(arr||M.st.g.fails>=3||Math.hypot(M.flee.x-gz.o.position.x,M.flee.z-gz.o.position.z)<.65){
            gz.o.position.set(M.flee.x,gy(M.flee.x,M.flee.z),M.flee.z);
            faceTo(gz.o,M.flee.x+1,M.flee.z);
            M.car=new THREE.Group();
            bxm(1.75,.48,3.35,0x263746,0,.62,0,M.car);
            bxm(1.62,.62,1.55,0x263746,0,1.13,-.25,M.car);
            bxm(1.48,.42,1.05,0x8db6ce,0,1.2,.92,M.car);
            for(const wx of [-.88,.88])for(const wz of [-1.05,1.05]){
              const wh=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.16,12),lam(0x17191c));
              wh.rotation.z=Math.PI/2;wh.position.set(wx,.35,wz);M.car.add(wh);
            }
            M.car.position.set(M.flee.x,gy(M.flee.x,M.flee.z),M.flee.z);
            M.car.rotation.y=polyAt(M.carPath,0).h;scene.add(M.car);
            gz.o.visible=false;M.carStarted=1;
            tracker.line('🚗 Grzegorz wsiadł do samochodu i ucieka!');
          }
        }else{
          M.carS=Math.min(M.carLen,M.carS+Math.max(3,8-M.carS*.025)*dt);
          const cp=polyAt(M.carPath,M.carS);
          M.car.position.set(cp.x,gy(cp.x,cp.z),cp.z);M.car.rotation.y=cp.h;
          if(M.carS>=M.carLen-.05){
            disposeGroup(M.car);M.car=null;M.carDone=true;
            releaseGrzegorz();
            /* Powrót Grzegorza po dwóch minutach rzeczywistego czasu. */
            M.returnTimer=setTimeout(()=>{
              if(!gz.o)return;
              const back=freeNear(M.gOriginal.x,M.gOriginal.z,2)||M.gOriginal;
              gz.o.position.set(back.x,gy(back.x,back.z),back.z);
              gz.o.visible=true;gz.hid=false;gz.entry=false;
              try{workerTarget(gz)}catch(e){}
              say('Grzegorz wrócił do hurtowni po dwóch minutach.');
            },120000);
            tracker.line('🚗 Grzegorz odjechał. Wróci za 2 minuty.');
          }
        }
      }
      if(M.I>.6&&!M.ft){M.ft='wait';tracker.line('📞 Dzwonią pod 998… straż w drodze');say('📞 „Halo, straż? Piecyk Grzegorza się pali!”')}
      if(M.panic&&M.tb>9&&!M.said2){M.said2=1;saidG('To nie ja… to piec sam się rozpalił!',3.6)}
      return}
    if(M.ph==='fight'){
      let spr=0;
      M.fm.forEach((f,i)=>{
        const o=f.o,d=Math.hypot(PI.x-o.position.x,PI.z-o.position.z);
        if(!f.spray){const arr=follow(o,f.st,f.tx,f.tz,4.6,dt,true);if(f.st.fails>=3||M.t>40)o.position.set(f.tx,gy(f.tx,f.tz),f.tz);
          if(arr||f.st.fails>=3||M.t>40||Math.hypot(f.tx-o.position.x,f.tz-o.position.z)<.9){f.spray=true}}
        if(f.spray){faceTo(o,PI.x,PI.z);spr++;walkAnim(o,true);
          f.acc+=dt*42;while(f.acc>1){f.acc--;const sx=o.position.x+Math.sin(o.rotation.y)*.5,sy=gy(o.position.x,o.position.z)+1.1,sz=o.position.z+Math.cos(o.rotation.y)*.5,
            tx=PI.x+(Math.random()-.5)*.3,ty=PI.y+.6+Math.random()*1.0,tz=PI.z+(Math.random()-.5)*.3,dd=Math.hypot(tx-sx,tz-sz),Tt=Math.max(.3,dd/10);
            fxSpawn(M.fx.wa,sx,sy,sz,(tx-sx)/Tt,((ty-sy)+4.9*Tt*Tt)/Tt,(tz-sz)/Tt,Tt+.25,.2)}}
        else walkAnim(o,false)});
      if(M.fm[0]&&!M.fm[0].hidden)hoseUpdate(dt);
      if(spr>0){M.I=Math.max(0,M.I-dt*.06*spr);tracker.line('🧯 Strażacy gaszą piec… '+Math.round(M.I*100)+'%');if(Math.random()<dt*6)tn(260+Math.random()*120,.05,'sawtooth',.02)}
      if(M.I<=.03||M.t>90){extinguish()}
      return}
    if(M.ph==='after'){
      M.fm.forEach(f=>{faceTo(f.o,PI.x,PI.z);walkAnim(f.o,false)});
      if(M.t>.3&&!M.rel){M.rel=1;releaseGrzegorz();saidG('Ja tylko chciałem ogrzać kanapkę…',3.8)}
      if(M.t>4.2){removeHose();M.st2=1;M.fm.forEach(f=>{f.st={}});go('return');tracker.line('Strażacy zwijają sprzęt…')}return}
    if(M.ph==='return'){
      const tk=M.park;let n=0;
      M.fm.forEach(f=>{if(f.hidden){n++;return}
        const rx=Math.cos(tk.h),rz=-Math.sin(tk.h),bx=tk.x+rx*2.0,bz=tk.z+rz*2.0,arr=follow(f.o,f.st,bx,bz,4.4,dt,true);walkAnim(f.o,false);
        if(arr||f.st.fails>=3||M.t>30){f.o.visible=false;f.hidden=true;n++}});
      if(n>=M.fm.length&&M.ft==='parked'&&M.truck){M.ft='turn';M.tt=0;M.turnFrom=M.truck.userData.h;go('leave');tracker.line('🚒 Wóz odjeżdża…');tn(200,.25,'square',.12)}return}
    if(M.ph==='leave'){
      if(M.ft==='gone')return'win'}
  };
  tracker.show('🔥 Piecyk Grzegorza','Grzegorz szykuje się do rozpalenia pieca…');
  return M}


/* ---------- lista misji i sterowanie ---------- */
const MISSIONS=[{id:'choroszcz',icon:'🚑',title:'Choroszcz – szpital psychiatryczny',desc:'Karetka przyjeżdża po Szymona. Dwaj sanitariusze zakładają mu kaftan bezpieczeństwa, a Szymon sam idzie z nimi do karetki. Wróci po 3 minutach.',start:choroszcz},{id:'piecyk',icon:'🔥',title:'Piecyk Grzegorza',desc:'Grzegorz dorzuca do pieca między blacharniami… wszystko, co ma pod ręką. Piec staje w ogniu, przyjeżdża straż pożarna i trzech strażaków gasi pożar.',start:piecykStart},...HUNTS];
function openPanel(){try{if(!AMB_CACHE&&!window.__ambWarm){window.__ambWarm=1;loadAmbulance(function(){})}}catch(e){}buildList();$('spmPanel').style.display='block';try{document.exitPointerLock()}catch(e){}}
function closePanel(){$('spmPanel').style.display='none';setTimeout(()=>{try{window.focus();R.domElement.focus()}catch(e){}},0)}
function tryAbort(){
 if(!active)return;
 if(active.def&&active.def.id==='choroszcz'){/* przerwanie w dowolnej fazie: karetka znika, Szymon wraca do pracy */
  const M=active;try{if(WK[0].pair||WK[0].hid)restoreSzymon(M)}catch(e){console.error(e)}endMission();say('Misja przerwana – Szymon wrócił do pracy.');buildList();return}
 endMission();say('Misja przerwana.');buildList()}
document.addEventListener('keydown',e=>{if(e.code==='KeyK'&&active&&!/INPUT|TEXTAREA|SELECT/.test((e.target&&e.target.tagName)||''))tryAbort()});
function buildList(note){const L=$('spmList');L.innerHTML='';
 if(note){const nd=document.createElement('div');nd.className='spmCard';nd.style.borderColor='#ff9aa7';nd.innerHTML='<div class="ic">⚠️</div><div class="tx"><b>'+note+'</b></div>';L.appendChild(nd)}
 if(active){const bn=document.createElement('div');bn.className='spmCard';bn.style.borderColor='#ffd34d';bn.innerHTML='<div class="ic">'+(active.def?active.def.icon:'🎯')+'</div><div class="tx"><b>Aktywna misja: '+(active.def?active.def.title:'')+'</b><small>Możesz ją przerwać i wybrać inną.</small></div>';
  const ab=document.createElement('button');ab.type='button';ab.textContent='✖ Przerwij';ab.style.background='linear-gradient(#b63e50,#641c28)';ab.style.borderColor='#ff9aa7';ab.style.color='#fff';ab.onclick=tryAbort;bn.appendChild(ab);L.appendChild(bn)}
MISSIONS.forEach(m=>{const d=document.createElement('div');d.className='spmCard'+(SPM_DONE[m.id]?' done':'');
 d.innerHTML='<div class="ic">'+m.icon+'</div><div class="tx"><b>'+m.title+(SPM_DONE[m.id]?' ✓':'')+'</b><small>'+m.desc+'</small></div>';
 const b=document.createElement('button');b.type='button';b.textContent=(active&&active.def===m)?'W toku':'Start';b.disabled=!!active;b.style.opacity=active?.5:1;b.onclick=()=>startMission(m);d.appendChild(b);L.appendChild(d)})}
function startMission(def){
 if(active){say('Najpierw zakończ aktywną misję.');return}
 lastSay='';const inst=def.start();if(!inst){buildList(lastSay||'Nie można teraz rozpocząć tej misji. Spróbuj za chwilę.');return}
 if(def.id==='paczka'){inst.winMsg='📦 W paczce: '+FUN_PKG[Math.floor(Math.random()*FUN_PKG.length)]+'. Nikt nie wie, kto to zamówił.'}
 inst.def=def;active=inst;$('specialMissionsBtn').classList.add('on');closePanel();say('🎯 Misja rozpoczęta: '+def.title)}
function endMission(){if(active&&active.cleanup)active.cleanup();active=null;tracker.hide();$('specialMissionsBtn').classList.remove('on')}
function abortMission(){
 if(active&&active.ph==='away'){return} /* po porwaniu Szymon wróci niezależnie */
 if(active&&active.def&&active.def.id==='choroszcz'&&active.ph!=='load'&&active.ph!=='drive'&&active.ph!=='park'&&active.ph!=='run'){/* trwa porwanie – dokończ w tle */}
 endMission()}
$('spmAbort').onclick=tryAbort;
$('specialMissionsBtn').onclick=()=>{$('spmPanel').style.display==='block'?closePanel():openPanel()};
$('spmCloseBtn').onclick=closePanel;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('spmPanel').style.display==='block')closePanel()});

(window.__ANIM=window.__ANIM||[]).push(function(dt){
 if(!active)return;
 let r;try{r=active.update(dt)}catch(err){console.error('Misja:',err);r='end'}
 if(r==='win'){S.score+=active.reward||0;say((active.winMsg||'Misja wykonana!')+'  +'+(active.reward||0)+' pkt');SPM_DONE[active.def.id]=1;saveDone();tn(523,.15,'triangle',.15);tn(784,.25,'triangle',.15);endMission()}
 else if(r==='done'){SPM_DONE[active.def.id]=1;saveDone();endMission()}
 else if(r==='end')endMission()});

/* przycisk zawsze pod ostatnią ikoną kolumny (pogoda) */
setInterval(()=>{if(document.hidden)return;const btn=$('specialMissionsBtn');if(!btn||!document.body.classList.contains('started'))return;
 const ids=['shopBtn','inventoryIcon','viewBtn','helpCallBtn','talkNearbyBtn','weatherHudBtn'];let bottom=0,left=null;
 ids.forEach(id=>{const e=$(id);if(!e)return;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return;const r=e.getBoundingClientRect();if(r.width<10)return;if(r.bottom>bottom){bottom=r.bottom;left=r.left}});
 if(left!==null){const L_=left+'px',T_=(bottom+6)+'px';if(btn.style.left!==L_)btn.style.left=L_;if(btn.style.top!==T_)btn.style.top=T_}},900);
window.SPM={_path:longPath,start:id=>startMission(MISSIONS.find(m=>m.id===id)),state:()=>active};
})();
