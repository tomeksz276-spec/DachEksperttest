(function(){try{
 /* gracz nie przechodzi przez klientów/gości (siedzący przy biurku pomijani) */
 window.__npcBlock=function(ox,oz,nx,nz){
  var R=.58,L=(typeof S!=='undefined'&&S.npcs)?S.npcs:[];
  for(var i=0;i<L.length;i++){var n=L[i],o=n&&n.o;
   if(!o||!o.parent||o.visible===false||n.seat!==undefined||(o.userData&&o.userData.sitting))continue;
   var dn=Math.hypot(nx-o.position.x,nz-o.position.z);
   if(dn<R&&dn<Math.hypot(ox-o.position.x,oz-o.position.z)-1e-6)return true}
  return false};
 /* zabezpieczenie: gracz zaklinowany w obrysie przy drzwiach Blacharni 1 jest wypychany na wolne miejsce */
 var stuck=0;
 (window.__ANIM=window.__ANIM||[]).push(function(dt){try{
  if(typeof P==='undefined'||typeof ok!=='function'||(typeof FK!=='undefined'&&FK.on)||(typeof PJ!=='undefined'&&PJ.on))return;
  var inZone=P.x>20.2&&P.x<24.6&&P.z>18.3&&P.z<22;
  var free=function(x,z){return ok(x,z)&&ok(x+.3,z)&&ok(x-.3,z)&&ok(x,z+.3)&&ok(x,z-.3)};
  if(!inZone||free(P.x,P.z)||ok(P.x,P.z)){stuck=0;return}
  stuck+=dt;if(stuck<.4)return;
  for(var r=.15;r<=2.4;r+=.15)for(var k=0;k<24;k++){var a=k*Math.PI/12,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;
   if(free(x,z)){P.x=x;P.z=z;stuck=0;return}}
 }catch(e){}});
}catch(e){try{console.error('npc-collision',e)}catch(_){}}})();
