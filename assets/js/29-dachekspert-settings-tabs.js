(function(){
 const panel=document.getElementById('setMenu'); if(!panel||panel.dataset.redesigned==='1')return; panel.dataset.redesigned='1';
 const groups=[...panel.querySelectorAll('.setGroup')];
 const classify=g=>{const t=(g.textContent||'').toLowerCase();if(t.includes('grafika'))return 'Grafika';if(t.includes('sterowanie'))return 'Sterowanie';return 'Gra';};
 groups.forEach(g=>g.dataset.settingsPage=classify(g));
 const tabs=[...panel.querySelectorAll('[data-settings-tab]')];
 function activate(name){tabs.forEach(b=>{const on=b.dataset.settingsTab===name;b.classList.toggle('active',on);b.setAttribute('aria-selected',on?'true':'false')});groups.forEach(g=>g.hidden=g.dataset.settingsPage!==name);const sound=panel.querySelector('[data-settings-page="Dźwięk"]');if(sound)sound.hidden=name!=='Dźwięk';}
 tabs.forEach(b=>b.addEventListener('click',()=>activate(b.dataset.settingsTab)));
 activate('Gra');
 const oldOpen=window.openSetMenu;window.openSetMenu=function(){if(oldOpen)oldOpen();else panel.style.display='block';activate('Gra');};
 // The settings panel is hidden on load and is opened only by the explicit menu button.
 panel.style.display='none';
})();
