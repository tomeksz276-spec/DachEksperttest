(function(){
 const $=id=>document.getElementById(id);
 const panel=$('inventoryPanel'),stockSlot=$('inventoryStockSlot'),taskSlot=$('inventoryTasksSlot');
 if(!panel||!stockSlot||!taskSlot)return;
 // Aktualny panel stanów magazynowych (h2) jest częścią plecaka, nie osobnym HUD-em.
 const stock=$('h2'); if(stock&&stock.parentNode!==stockSlot)stockSlot.appendChild(stock);
 // Lista aktywnych dokumentów WZ i odbiorów klientów jest bezpośrednio w zakładce Zadania.
 const wzHud=$('h1'); if(wzHud&&wzHud.parentNode!==taskSlot)taskSlot.appendChild(wzHud);
 if(wzHud){wzHud.style.cssText='position:relative!important;left:auto!important;top:auto!important;width:100%!important;max-height:none!important;overflow:visible!important;visibility:visible!important;display:block!important;box-sizing:border-box!important;background:transparent!important;padding:0!important;margin:0!important';}
 const oldShow=window.showInventoryView;
 if(typeof oldShow==='function')window.showInventoryView=function(view){oldShow(view);if(view==='character'){if(typeof renderCharacterSkills==='function')renderCharacterSkills();}if(view==='tasks'){const gp=$('gameTasksPanel');if(gp)gp.style.display='none';if(wzHud)wzHud.style.display='block';}if(view==='inventory'){if(stock)stock.style.display='block';}};
 // Domyślną postacią pozostaje Tomek; ta zakładka służy wyłącznie rozwojowi.
})();
