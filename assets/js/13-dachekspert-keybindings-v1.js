(()=>{
 const defaults={forward:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',use:'KeyE',drop:'KeyQ',fork:'KeyF',pallet:'KeyJ',jump:'Space',punch:'KeyG',view:'KeyV',stock:'KeyT',inventory:'KeyH',map:'KeyM',shop:'KeyP',sit:'KeyR',run:'ShiftLeft'};
 const labels={forward:'Ruch – przód',back:'Ruch – tył',left:'Ruch – lewo',right:'Ruch – prawo',use:'Podnieś / użyj',drop:'Odłóż',fork:'Wózek widłowy',pallet:'Paleciak',jump:'Skok',punch:'Pięść',view:'Widok postaci',stock:'Stan magazynu',inventory:'Ekwipunek',map:'Duża mapa',shop:'Sklep',sit:'Usiądź / wstań',run:'Bieg'};
 const keyNames={Space:'Spacja',ShiftLeft:'Lewy Shift',ShiftRight:'Prawy Shift',ArrowUp:'Strzałka ↑',ArrowDown:'Strzałka ↓',ArrowLeft:'Strzałka ←',ArrowRight:'Strzałka →',Escape:'Esc',Tab:'Tab',Enter:'Enter'};
 const storeKey='dachekspert_keybinds_v1';let binds={...defaults};
 try{const saved=JSON.parse(localStorage.getItem(storeKey)||'{}');Object.keys(defaults).forEach(k=>{if(saved[k])binds[k]=saved[k]})}catch(e){}
 const codeName=c=>keyNames[c]||(c&&c.startsWith('Key')?c.slice(3):c&&c.startsWith('Digit')?c.slice(5):c||'—');
 const save=()=>{try{localStorage.setItem(storeKey,JSON.stringify(binds))}catch(e){}};
 window.__keyMatch=(e,action)=>!!e&&e.code===binds[action];
 window.__keyDown=action=>!!(window.keys&&window.keys[binds[action]]);
 function render(){const root=document.getElementById('keybindRows');if(!root)return;root.innerHTML=Object.keys(defaults).map(k=>`<div style="display:flex;align-items:center;justify-content:space-between;gap:5px;padding:6px 7px;background:#172b3d;border:1px solid #49647b;border-radius:7px;color:#fff;font-size:12px"><span>${labels[k]}</span><button type="button" data-bind="${k}" style="min-width:76px;padding:6px 8px;border:1px solid #91b9d8;border-radius:6px;background:#294b68;color:white;font-weight:800">${codeName(binds[k])}</button></div>`).join('');root.querySelectorAll('[data-bind]').forEach(b=>b.addEventListener('click',()=>capture(b.dataset.bind,b)));}
 let waiting=null;
 function capture(action,button){if(waiting)return;waiting={action,button};button.textContent='Naciśnij…';const st=document.getElementById('keybindStatus');if(st)st.textContent='Naciśnij klawisz, który ma wykonywać tę akcję.';}
 document.addEventListener('keydown',e=>{if(!waiting)return;e.preventDefault();e.stopImmediatePropagation();if(['Escape','Tab'].includes(e.code)){const st=document.getElementById('keybindStatus');if(st)st.textContent='Tego klawisza nie można przypisać.';waiting.button.textContent=codeName(binds[waiting.action]);waiting=null;return;}const conflict=Object.keys(binds).find(k=>k!==waiting.action&&binds[k]===e.code);if(conflict){const st=document.getElementById('keybindStatus');if(st)st.textContent='Ten klawisz jest już przypisany do: '+labels[conflict]+'.';waiting.button.textContent=codeName(binds[waiting.action]);waiting=null;return;}binds[waiting.action]=e.code;save();waiting=null;render();const st=document.getElementById('keybindStatus');if(st)st.textContent='Zapisano. Ustawienia są zapamiętywane.';
 },true);
 const def=document.getElementById('keybindDefaults');if(def)def.addEventListener('click',()=>{binds={...defaults};save();render();const st=document.getElementById('keybindStatus');if(st)st.textContent='Przywrócono domyślne klawisze.'});
 render();
})();
