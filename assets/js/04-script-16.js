(function(){
 const key='dach_phone_icons';
 window.setPhoneControls=function(on){
   window.__PHONE_CONTROLS=!!on;
   document.body.classList.toggle('phone-controls-on',!!on);
   const ctl=document.getElementById('ctl');if(ctl)ctl.style.display=on?'block':'none';
   try{localStorage.setItem('dach_phone_controls',on?'1':'0')}catch(e){}
   const c=document.getElementById('setPhoneControls');if(c)c.checked=!!on;
 };
 let controls=true;try{const v=localStorage.getItem('dach_phone_controls');if(v!==null)controls=v==='1'}catch(e){}if(window.__SET&&window.__SET.platform==='phone')controls=true;if(window.__SET&&window.__SET.platform==='pc')controls=false;
 window.__PHONE_CONTROLS=controls;
 window.setPhoneControls(controls);
 window.setPhoneIcons=function(on){
   document.body.classList.toggle('phone-icons-off',!on);
   try{localStorage.setItem(key,on?'1':'0')}catch(e){}
   const c=document.getElementById('setPhoneIcons');if(c)c.checked=!!on;
 };
 let on=true;try{const v=localStorage.getItem(key);if(v!==null)on=v==='1'}catch(e){}if(window.__SET&&window.__SET.platform==='phone'&&localStorage.getItem(key)===null)on=true;
 window.setPhoneIcons(on);
})();
