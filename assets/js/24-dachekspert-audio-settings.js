(()=>{
 'use strict';
 const defaults={master:80,fx:80,music:60,voice:80,mute:false};
 let prefs={...defaults};
 try{const saved=JSON.parse(localStorage.getItem('dachekspert_audio_v1')||'null');if(saved&&typeof saved==='object')prefs={...prefs,...saved};}catch(e){}
 window.DE_AUDIO_PREFS=prefs;
 const ids={master:'audioMaster',fx:'audioFx',music:'audioMusic',voice:'audioVoice'};
 function apply(){
  window.DE_AUDIO_PREFS=prefs;
  for(const [key,id] of Object.entries(ids)){const el=document.getElementById(id),v=document.getElementById(id+'Val');if(el)el.value=prefs[key];if(v)v.textContent=prefs[key]+'%';}
  const mute=document.getElementById('audioMute');if(mute)mute.checked=!!prefs.mute;
  try{localStorage.setItem('dachekspert_audio_v1',JSON.stringify(prefs));}catch(e){}
 }
 for(const [key,id] of Object.entries(ids)){const el=document.getElementById(id);if(el)el.addEventListener('input',()=>{prefs[key]=Number(el.value);apply();});}
 document.getElementById('audioMute')?.addEventListener('change',e=>{prefs.mute=e.target.checked;apply();});
 document.getElementById('audioDefaults')?.addEventListener('click',()=>{prefs={...defaults};apply();});
 document.getElementById('audioTest')?.addEventListener('click',()=>{try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=new C(),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=660;g.gain.value=prefs.mute?0:(prefs.master/100)*(prefs.fx/100)*.12;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.22);o.onended=()=>c.close();}catch(e){}});
 // Apply volume preferences to the existing game sound functions without changing game startup.
 const originalTone=window.tone;
 if(typeof originalTone==='function'&&!originalTone.__deAudioWrapped){
  const wrapped=function(f,d,ty,v,f2){const factor=prefs.mute?0:(prefs.master/100)*(prefs.fx/100);return originalTone.call(this,f,d,ty,(v||.15)*factor,f2);};
  wrapped.__deAudioWrapped=true;window.tone=wrapped;
 }
 const originalSpeak=window.speak;
 if(typeof originalSpeak==='function'&&!originalSpeak.__deAudioWrapped){
  const wrappedSpeak=function(t){if(prefs.mute||prefs.master===0||prefs.voice===0)return;return originalSpeak.call(this,t);};
  wrappedSpeak.__deAudioWrapped=true;window.speak=wrappedSpeak;
 }
 apply();
})();
