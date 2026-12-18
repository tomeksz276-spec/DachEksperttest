(()=>{
 const $=id=>document.getElementById(id);
 const mini=$('mini');
 if(mini&&!$('miniPanel')){const panel=document.createElement('div');panel.id='miniPanel';panel.innerHTML='<div class="miniTitle">MINIMAPA <button type="button" id="miniZoomBtn" title="Powiększ minimapę" aria-label="Powiększ minimapę">⤢</button><span class="miniKey">M</span></div><div id="miniDay">📅 Dzień 1</div>';mini.parentNode.insertBefore(panel,mini);panel.appendChild(mini);mini.width=440;mini.height=296;const clock=$('clk');if(clock)panel.appendChild(clock);const zoom=$('miniZoomBtn');if(zoom)zoom.addEventListener('click',()=>panel.classList.toggle('mini-expanded'));}
 if(!$('quickInventory')){const q=document.createElement('div');q.id='quickInventory';q.innerHTML='<button type="button" class="qslot" data-tool="tape" title="Taśma (1)"><small>1</small>🩹<em>x1</em></button><button type="button" class="qslot" data-tool="pen" title="Długopis (2)"><small>2</small>🖊️<em>x1</em></button><button type="button" class="qslot" data-tool="wz" title="Dokument WZ (3)"><small>3</small>📄<em>x1</em></button><button type="button" class="qslot" data-tool="measure" title="Miarka (4)"><small>4</small>📏<em>x1</em></button><button type="button" class="qslot" data-tool="empty" title="Pusta ręka (X)"><small>5</small>✕</button>';document.body.appendChild(q);q.addEventListener('pointerdown',e=>{const b=e.target.closest('.qslot');if(b&&window.selectQuickTool){e.preventDefault();window.selectQuickTool(b.dataset.tool==='empty'?'':b.dataset.tool)}});}
 // Przepływ menu: ustawienia nie otwierają się automatycznie.
 // Nowa gra -> wybór postaci -> personalizacja -> rozpoczęcie gry.
 window.beginNewGameFlow=function(){
   if(document.exitPointerLock)document.exitPointerLock();
   $('mainMenu').style.display='none';
   $('setMenu').style.display='none';
   $('customMenu').style.display='none';
   $('driverMenu').style.display='block';
   if(window.setPlayerChar)window.setPlayerChar(playerChar??5);
 };
 window.openCustomizeMenu=function(){
   $('driverMenu').style.display='none';
   $('customMenu').style.display='block';
   if($('customName'))$('customName').textContent='Dopasuj wygląd i strój roboczy.';
 };
 window.backToCharacterSelect=function(){
   $('customMenu').style.display='none';
   $('driverMenu').style.display='block';
 };
 // Ustawienia pokazują się wyłącznie po kliknięciu przycisku „Ustawienia”.
 window.openSetMenu=function(){
   $('setMenu').style.display='block';
   if(document.exitPointerLock)document.exitPointerLock();
 };
 window.closeSetMenu=function(){$('setMenu').style.display='none';};
 const oldFinish=window.finishNewGame;
 window.finishNewGame=function(){
   if(oldFinish)oldFinish();
   $('setMenu').style.display='none';
   $('miniPanel').style.display='block';
 };
 window.openDriverMenu=function(){window.beginNewGameFlow();};
 const oldLoad=window.loadGameMenu;
 if(oldLoad)window.loadGameMenu=function(){oldLoad();};
})();
