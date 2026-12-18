/* F9 – pomiar wydajności: pokazuje, co zjada czas (FPS, render, minimapa, najwolniejsze funkcje gry) */
(function(){var box=null,iv=null;
function on(){window.__PROF={a:{},r:0,f:0,map:0};box=document.createElement('pre');box.style.cssText='position:fixed;left:6px;bottom:6px;z-index:2147483000;margin:0;padding:6px 8px;background:rgba(0,0,0,.8);color:#9f9;font:11px/1.25 monospace;max-width:96vw;pointer-events:none;white-space:pre-wrap';document.body.appendChild(box);
 iv=setInterval(function(){var Q=window.__PROF;if(!Q)return;var rows=Object.keys(Q.a).map(function(k){return[k,Q.a[k].t,Q.a[k].m]}).sort(function(a,b){return b[1]-a[1]}).slice(0,7);
  var inf=R.info,ft=Q.f||1,tot=rows.reduce(function(a,r){return a+r[1]},0);
  var txt='FPS '+Q.f+' | render '+(Q.r/ft).toFixed(1)+' ms/kl | minimapa '+(Q.map/ft).toFixed(1)+' ms/kl\nwywołań rysowania '+inf.render.calls+' | trójkąty '+inf.render.triangles+' | tekstury '+inf.memory.textures+' | geometrie '+inf.memory.geometries+'\nobiekty sceny '+scene.children.length+' | animacje '+(window.__ANIM||[]).length+' | mixery '+(window.__NPC_MIXERS?window.__NPC_MIXERS.size:0)+'\nNAJWOLNIEJSZE (ms/kl, max ms):';
  rows.forEach(function(r){txt+='\n '+(r[1]/ft).toFixed(2)+'  max '+r[2].toFixed(1)+'  '+r[0]});
  if(!Q.tt||Date.now()-Q.tt>4000){Q.tt=Date.now();var L=[];function tri(o){if(!o.visible)return 0;var n=0;if(o.isMesh&&o.geometry){var g=o.geometry,c=g.index?g.index.count:(g.attributes.position?g.attributes.position.count:0);n=c/3*(o.isInstancedMesh?o.count:1)}for(var i=0;i<o.children.length;i++)n+=tri(o.children[i]);return n}
   scene.children.forEach(function(o){var t=tri(o);if(t>3000)L.push([t,(o.name||o.type)+' @'+o.position.x.toFixed(0)+','+o.position.z.toFixed(0)+' dzieci:'+o.children.length])});L.sort(function(a,b){return b[0]-a[0]});Q.top=L.slice(0,8)}
  txt+='\nNAJCIĘŻSZE OBIEKTY (trójkąty):';(Q.top||[]).forEach(function(r){txt+='\n '+Math.round(r[0]/1000)+'k  '+r[1]});
  box.textContent=txt;Q.a={};Q.r=0;Q.f=0;Q.map=0},1000)}
function off(){clearInterval(iv);window.__PROF=null;if(box)box.remove();box=null}
addEventListener('keydown',function(e){if(e.code==='F9'){e.preventDefault();window.__PROF?off():on()}},true)})();
