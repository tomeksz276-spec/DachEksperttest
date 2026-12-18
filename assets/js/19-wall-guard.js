/* ===== Naprawa kolizji: ściany Blacharni 1 i 2, drzwi Blacharni 1, ochrona przed przechodzeniem przez ściany ===== */
(function(){'use strict';try{
 if(typeof BL==='undefined'||typeof WK==='undefined'||typeof scene==='undefined')return;
 var ANIM=(window.__ANIM=window.__ANIM||[]);
 /* ruchome skrzydło niebieskich drzwi Blacharni 1 (zawias w grupie z window.__DYN, z=19.4) */
 var piv=(window.__DYN||[]).find(function(o){return o&&o.isGroup&&Math.abs(o.position.z-19.4)<.02&&o.position.x>17&&o.position.x<23});
 var walls=[];
 function addW(a,b,c,d){var r=[a,b,c,d];walls.push(r);BL.push(r.slice())}
 /* Blacharnia 1 (po przesunięciu o +3.8): komplet ścian – wejście tylko w otworze drzwi 21.65–23.05 */
 var dx1=piv?piv.position.x-17.95:3.8;
 if(Math.abs(dx1-3.8)<.06){
  addW(17.05,17.35,10.45,19.55);addW(23.55,23.85,10.45,19.55);addW(17.05,23.85,10.45,10.75);
  addW(17.05,21.65,19.25,19.55);addW(23.05,23.85,19.25,19.55)}
 /* Blacharnia 2 (po przesunięciu o +3.4): ściany z otworem w ścianie zachodniej (z 26.7–29.3) i drzwiami z przodu (21.79–22.91) */
 addW(14.85,15.15,24.35,26.7);addW(14.85,15.15,29.3,33.65);addW(23.55,23.85,24.35,33.65);addW(14.85,23.85,33.35,33.65);
 addW(14.85,21.62,24.35,24.65);addW(23.02,23.85,24.35,24.65);
 /* drzwi Blacharni 1: otwarte skrzydło (wychodzi na zewnątrz) jest przeszkodą; zamknięte – blokuje tylko ruch przez próg */
 var swing=[0,0,0,0];
 var closedR=[0,0,0,0];
 if(piv){ANIM.push(function(){
  var a=piv.rotation.y,px=piv.position.x,pz=piv.position.z,L=1.2;
  closedR[0]=px-.1;closedR[1]=px+1.3;closedR[2]=pz-.12;closedR[3]=pz+.12;
  if(a<-1.5){var ex=px+L*Math.cos(a),ez=pz-L*Math.sin(a);
   swing[0]=Math.min(px,ex)-.08;swing[1]=Math.max(px,ex)+.08;swing[2]=Math.min(pz,ez)-.08;swing[3]=Math.max(pz,ez)+.08}
  else{swing[0]=swing[1]=swing[2]=swing[3]=0}})}
 /* test przecięcia odcinka (ruch w jednej klatce) z prostokątem */
 function segHit(ax,az,bx,bz,r){var t0=0,t1=1,dx=bx-ax,dz=bz-az,i,p,d,lo,hi,u,v,t;
  for(i=0;i<2;i++){p=i?az:ax;d=i?dz:dx;lo=i?r[2]:r[0];hi=i?r[3]:r[1];
   if(Math.abs(d)<1e-9){if(p<lo||p>hi)return false}
   else{u=(lo-p)/d;v=(hi-p)/d;if(u>v){t=u;u=v;v=t}if(u>t0)t0=u;if(v<t1)t1=v;if(t0>t1)return false}}
  return true}
 function inR(x,z,r){return x>r[0]&&x<r[1]&&z>r[2]&&z<r[3]}
 function rects(){var a=walls;if(piv&&piv.rotation.y>-.3)a=a.concat([closedR]);if(swing[1]>swing[0])a=a.concat([swing]);return a}
 /* Udostępnij prostokąty przeszkód planerowi A* – pracownicy zaplanują obejście drzwi. */
 var _drT=0,_drV=null;window.__workerDoorRects=function(){var n=performance.now();if(_drV&&n-_drT<40)return _drV;_drT=n;_drV=rects();return _drV};
 /* drzwi Blacharni 2 otwierają się same, gdy zbliża się pracownik lub klient, i zamykają po odejściu */
 (function(){var auto=0,idle=0;ANIM.push(function(dt){try{if(!window.__door2Info)return;var d=window.__door2Info(),near=false,busy=false,list=[];
  S.npcs.forEach(function(n){if(n.o&&n.o.parent)list.push(n.o)});WK.forEach(function(w){if(w.o&&w.o.visible&&!w.hid)list.push(w.o)});
  for(var i=0;i<list.length;i++){var r=Math.hypot(list[i].position.x-d.x,list[i].position.z-d.z);if(r<2.0)near=true;if(r<2.6)busy=true}
  if(near&&!d.open){window.__door2Auto(true);auto=1;idle=0}
  else if(d.open&&auto){if(!busy){idle+=dt;if(idle>2.5){window.__door2Auto(false);auto=0;idle=0}}else idle=0}
  else if(!d.open)auto=0}catch(e){}})})();
 /* straż: żadna postać pracownika / misji nie przejdzie przez ścianę, nawet gdy ruch idzie „po skrypcie” */
 function guard(o){
  if(!o||!o.parent||o.visible===false)return;
  var u=o.userData||(o.userData={}),x=o.position.x,z=o.position.z,p=u.__gp;
  if(p){var d=Math.hypot(x-p.x,z-p.z);
   if(d>1e-6&&d<1.2){var R=rects();for(var i=0;i<R.length;i++){var r=R[i];
    if(segHit(p.x,p.z,x,z,r)&&!inR(p.x,p.z,r)){o.position.x=p.x;o.position.z=p.z;x=p.x;z=p.z;break}}}}
  u.__gp={x:x,z:z}}
 ANIM.push(function(){
  for(var i=0;i<WK.length;i++){var w=WK[i];if(w&&w.o&&!w.hid)guard(w.o)}
  var G=window.__GUARD;if(G)for(var j=0;j<G.length;j++)guard(G[j])});
}catch(e){try{console.error('wall-guard',e)}catch(_){}}})();
