(()=>{
 'use strict';
 const MAX_LEVEL=10;
 const rewards={
  2:{cash:500,points:0,label:'Premia 500 zł'},
  3:{cash:0,points:2,label:'+2 punkty rozwoju'},
  4:{cash:750,points:0,label:'Premia 750 zł'},
  5:{cash:0,points:3,label:'+3 punkty rozwoju'},
  6:{cash:1000,points:0,label:'Premia 1000 zł'},
  7:{cash:0,points:4,label:'+4 punkty rozwoju'},
  8:{cash:1500,points:0,label:'Premia 1500 zł'},
  9:{cash:0,points:5,label:'+5 punktów rozwoju'},
  10:{cash:2500,points:10,label:'Premia 2500 zł i +10 punktów rozwoju'}
 };
 const neededFor=lv=>300+(lv-1)*150;
 const makeHud=()=>{
   if(document.getElementById('playerXpHud'))return document.getElementById('playerXpHud');
   const el=document.createElement('div');el.id='playerXpHud';
   el.innerHTML='<div class="xpTop"><span class="xpStar">★</span><span class="xpLevel" id="playerXpLevel">Poziom 1</span></div><div class="xpBottom"><span class="xpMark">XP:</span><span class="xpTrack"><i class="xpFill" id="playerXpFill"></i></span><span class="xpNumbers" id="playerXpNumbers">0 / 300 XP</span></div><div class="xpMeta"><span id="playerXpRank">🏅 Ranga: —</span><span id="playerXpCash">💰 Dniówka: 0 zł</span></div>';
   const miniPanel=document.getElementById('miniPanel');if(miniPanel)miniPanel.appendChild(el);else document.body.appendChild(el);return el;
 };
 let level=1,xp=0,required=neededFor(level),lastScore=null;
 function paint(){
   makeHud();
   const maxed=level>=MAX_LEVEL,pct=maxed?100:Math.max(0,Math.min(100,xp/required*100));
   document.getElementById('playerXpLevel').textContent='Poziom '+level+(maxed?' · MAX':'');
   const score=Number(S&&S.score)||0;
   const rank=typeof rankOf==='function'?rankOf(score):null;
   document.getElementById('playerXpRank').textContent='🏅 Ranga: '+(rank?rank[0]:'—');
   document.getElementById('playerXpCash').textContent='💰 Dniówka: '+score+' zł';
   document.getElementById('playerXpFill').style.width=pct+'%';
   document.getElementById('playerXpNumbers').textContent=maxed?'MAKSYMALNY POZIOM':xp+' / '+required+' XP';
 }
 function grantReward(newLevel){
   const r=rewards[newLevel];if(!r)return;
   if(r.cash>0&&typeof S==='object')S.score=(Number(S.score)||0)+r.cash;
   if(r.points>0&&typeof window.awardSkillPoints==='function')window.awardSkillPoints(r.points,'Awans na poziom '+newLevel);
   if(typeof window.toast==='function')window.toast('⭐ Poziom '+newLevel+'! Nagroda: '+r.label);
 }
 const originalHud=window.hud;
 if(typeof originalHud==='function'){
   window.hud=function(){
     originalHud.apply(this,arguments);
     try{
       const score=Number(S.score)||0;
       if(lastScore===null)lastScore=score;
       const gained=Math.max(0,score-lastScore);lastScore=score;
       if(gained>0&&level<MAX_LEVEL){
         xp+=gained;
         while(xp>=required&&level<MAX_LEVEL){
           xp-=required;level++;required=neededFor(level);
           grantReward(level);
           // Premie pieniężne nie generują dodatkowego XP.
           lastScore=Number(S.score)||lastScore;
         }
         if(level>=MAX_LEVEL)xp=0;
       }
       paint();
     }catch(err){console.warn('XP HUD:',err);}
   };
 }
 paint();
})();
