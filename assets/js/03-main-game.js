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
/* Grzegorz: Suzuki SX4 Sportback, zachowujemy proporcje GLB i ustawiamy koła na poziomie placu. */
(function(){
 const c=COM.find(v=>v.n==='Grzegorz');if(!c||!window.ghLoadGLBRaw)return;
 window.ghLoadGLBRaw('gauto','suzuki_sx4_sportback.glb').then(g=>{
  if(!g||!g.scene)return;
  try{
   const root=g.scene;
   root.updateMatrixWorld(true);
   const sourceBox=new THREE.Box3().setFromObject(root);
   const sourceSize=sourceBox.getSize(new THREE.Vector3());
   const sourceCenter=sourceBox.getCenter(new THREE.Vector3());
   const longZ=sourceSize.z>=sourceSize.x;
   const inner=new THREE.Group();
   inner.position.set(-sourceCenter.x,-sourceBox.min.y,-sourceCenter.z);
   inner.add(root);
   const body=new THREE.Group();
   body.add(inner);
   if(!longZ)body.rotation.y=-Math.PI/2;
   body.scale.setScalar(4.45/Math.max(.001,sourceSize.x,sourceSize.z));
   body.position.y=.035;
   body.userData.noDispose=1;
   while(c.car.rig.children.length){
    const old=c.car.rig.children[0];
    c.car.rig.remove(old);
   }
   c.car.rig.add(body);
   c.car.hl=2.225;
   c.car.hw=1.0;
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

