(function(){try{
 var near=function(a,b){return Math.abs(a-b)<.04};
 var PLAT=window.__PLAT=[];
 var tag=function(b,top){b.top=top;if(PLAT.indexOf(b)<0)PLAT.push(b)};
 /* łaty / kontrłaty na paletach (wraz z klonami obok) */
 BL.slice().forEach(function(b){
  if(((near(b[0],1.5)&&near(b[1],4.1))||(near(b[0],-1.1)&&near(b[1],1.5)))){
   if(near(b[2],17.3)||near(b[2],20.65))tag(b,1.71);else if(near(b[2],24.55))tag(b,2.08)}
  /* stosy płyt OSB przy wejściu do hali */
  if(near(b[0],13.25)&&near(b[1],14.65)&&near(b[2],1.15)&&near(b[3],3.75))tag(b,1.36);
  /* stosy pustych palet EURO – wspólny obrys zastępują pojedyncze stosy o własnej wysokości */
  if(near(b[0],1.5)&&near(b[1],3.9)&&near(b[2],13.5)&&near(b[3],17.1)){
   var i=BL.indexOf(b);if(i>=0)BL.splice(i,1);
   var NS=[[8,10,9],[10,8,9],[9,10,8]];
   [1.5,2.3,3.1].forEach(function(x0,xi){[13.5,14.7,15.9].forEach(function(z0,zi){var r=[x0,x0+.8,z0,z0+1.2];BL.push(r);tag(r,.13+NS[xi][zi]*.144)})})}
 });
 window.__platH=function(x,z,jy){var best=0;for(var i=0;i<PLAT.length;i++){var b=PLAT[i];
  if(x>b[0]&&x<b[1]&&z>b[2]&&z<b[3]&&b.top<=jy+.35&&b.top>best)best=b.top}return best};
}catch(e){try{console.error('platformy',e)}catch(_){}}})();
