(()=>{
 const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let activeId=null;
 const list=()=>Array.isArray(window.S?.orders)?window.S.orders:[];
 const signed=()=>{if(!Array.isArray(S.signedWz))S.signedWz=[];return S.signedWz};
 const pending=()=>{if(!Array.isArray(S.pendingWzSign))S.pendingWzSign=[];return S.pendingWzSign};
 function addReady(o){if(!o||pending().some(x=>String(x.id)===String(o.id))||signed().some(x=>String(x.id)===String(o.id)))return;pending().push({...JSON.parse(JSON.stringify(o)),readyForSignature:true});}
 function render(){
  const root=$('wzPaperworkBody'); if(!root)return;
  const o=pending().find(x=>String(x.id)===String(activeId))||list().find(x=>String(x.id)===String(activeId));
  if(!o){const p=pending();const s=signed();root.innerHTML='<div class="wz-empty"><h3>📄 Dokumenty WZ</h3><p>Brak dokumentu do podpisania. Wybierz aktywną WZ w kolejce lub wróć, gdy klient złoży zamówienie.</p></div>'+(s.length?'<h3>Podpisane WZ do przekazania</h3>'+s.map(x=>'<div class="wz-line"><b>WZ-'+esc(x.id)+'</b><span>'+esc(x.klient||x.from)+'</span><small>Podpis: '+esc(x.signature||'Klient')+'</small></div>').join(''):'');return;}
  const isPending=pending().some(x=>String(x.id)===String(o.id));
  const all=(o.lines||[]).every(l=>(Number(l.d)||0)>=(Number(l.n)||0));
  const lines=(o.lines||[]).map((l,i)=>{const done=Math.min(Number(l.d)||0,Number(l.n)||0),qty=Number(l.n)||0;const name=(window.SN&&SN[l.k])||(window.N&&N[l.k])||l.k;const checked=o.checkedLines?.[i]===true;return '<label class="wz-line"><input type="checkbox" data-wzline="'+i+'" '+(checked?'checked':'')+' '+(done<qty?'disabled':'')+'><span><b>'+esc(name)+'</b><br><small>Wydano: '+done+' / '+qty+' szt.</small></span><small>'+(done>=qty?'Gotowe do odbioru':'Oczekiwanie na wydanie')+'</small></label>';}).join('');
  root.innerHTML='<div class="wz-meta"><div><b>Numer dokumentu</b><br>WZ-'+esc(o.id)+'</div><div><b>Klient</b><br>'+esc(o.klient||o.from||'Klient')+'</div><div><b>Przygotował</b><br>'+esc(o.from||'Magazyn')+'</div><div><b>Status</b><br>'+(isPending?'Oczekuje na podpis klienta':all?'Towar wydany':'W trakcie kompletowania')+'</div></div><h3>Potwierdzenie odbioru towaru</h3><p>Zaznacz pozycje, które klient potwierdza jako odebrane. Pozycje można zaznaczyć dopiero po wydaniu całej ilości.</p><div class="wz-lines">'+lines+'</div><label><b>Podpis klienta (imię i nazwisko)</b><input id="wzSignature" type="text" placeholder="Wpisz imię i nazwisko klienta" value="'+esc(o.signature||'')+'" '+(isPending?'':'')+'></label>'+(isPending?'<p class="wz-signed">Dokument oczekuje na podpis.</p>':'')+'<div class="wz-actions"><button id="wzSignBtn" type="button" '+(!all?'disabled':'')+'>✍️ Złóż podpis klienta</button><button id="wzHandBtn" type="button" class="secondary" '+(!o.signed?'disabled':'')+'>📁 Przekaż '+esc(o.from==='Monika'?'Monice':'Marcelowi')+'</button></div>';
  root.querySelectorAll('[data-wzline]').forEach(ch=>ch.addEventListener('change',()=>{o.checkedLines=o.checkedLines||[];o.checkedLines[Number(ch.dataset.wzline)]=ch.checked;}));
  const sign=$('wzSignBtn');if(sign)sign.onclick=()=>{const name=$('wzSignature').value.trim();if(!all)return alert('Najpierw wydaj cały towar z dokumentu.');if(!(o.lines||[]).every((l,i)=>o.checkedLines?.[i]))return alert('Zaznacz wszystkie pozycje potwierdzone przez klienta.');if(name.length<3)return alert('Wpisz imię i nazwisko klienta.');o.signature=name;o.signed=true;o.signedAt=new Date().toLocaleString('pl-PL');if(!isPending)addReady(o);render();};
  const hand=$('wzHandBtn');if(hand)hand.onclick=()=>{if(!o.signed)return;const item={...o,handedOver:true,handedTo:o.from==='Monika'?'Monika':'Marcel',handedAt:new Date().toLocaleString('pl-PL')};signed().push(item);const ix=pending().findIndex(x=>String(x.id)===String(o.id));if(ix>=0)pending().splice(ix,1);const ix2=list().findIndex(x=>String(x.id)===String(o.id));if(ix2>=0)list().splice(ix2,1);activeId=null;
   if(Array.isArray(S.kl)&&S.kl.length>0&&typeof window.__originalMkOrder==='function'){window.__originalMkOrder(o.from||'Marcel');}
   if(window.refreshInventoryWorkspaces)window.refreshInventoryWorkspaces();render();if(typeof window.toast==='function')toast('Podpisane WZ-'+o.id+' przekazano '+item.handedTo+'.');};
 }
 window.openWzClipboard=function(id){const all=[...pending(),...list()];const o=id?all.find(x=>String(x.id)===String(id)):all[0]||list()[0];activeId=o?o.id:null;render();$('wzPaperwork').style.display='flex';if(document.exitPointerLock)document.exitPointerLock();};
 window.closeWzClipboard=()=>{$('wzPaperwork').style.display='none';};
 $('wzPaperClose').onclick=window.closeWzClipboard;
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('wzPaperwork').style.display==='flex'){e.preventDefault();window.closeWzClipboard();}},{capture:true});
 // Wybór dokumentu WZ na pasku narzędzi otwiera jego formularz.
 const quick=$('quickInventory');if(quick)quick.addEventListener('click',e=>{const b=e.target.closest('.qslot[data-tool="wz"]');if(b){e.preventDefault();e.stopPropagation();if(window.selectQuickTool)window.selectQuickTool('wz');window.openWzClipboard();}},true);
 // E przy wybranym dokumencie otwiera formularz zamiast wykonywać zwykłą interakcję.
 document.addEventListener('keydown',e=>{if((e.code==='KeyE'||e.key.toLowerCase()==='e')&&window.__getSelectedQuickTool?.()==='wz'){e.preventDefault();e.stopImmediatePropagation();window.openWzClipboard();}},{capture:true});
 const oldSelect=window.selectQuickTool;if(oldSelect&&!oldSelect.__wzWrap){window.selectQuickTool=function(id){oldSelect(id);window.__selectedQuickTool=id||'';};window.selectQuickTool.__wzWrap=true;}
 window.__getSelectedQuickTool=()=>window.__selectedQuickTool||'';
 // Gdy standardowy załadunek kończy WZ, przechowaj dokument do podpisu zamiast go zgubić.
 const wrapCompletion=fn=>{if(typeof fn!=='function')return fn;return function(){const before=list().map(o=>JSON.parse(JSON.stringify(o)));const out=fn.apply(this,arguments);const after=new Set(list().map(o=>String(o.id)));before.forEach(o=>{if(!after.has(String(o.id))&&(o.lines||[]).every(l=>(Number(l.d)||0)>=(Number(l.n)||0)))addReady(o);});return out;};};
 if(typeof window.deliver==='function'&&!window.deliver.__wzWrap){window.deliver=wrapCompletion(window.deliver);window.deliver.__wzWrap=true;}
 if(typeof window.wkDeliver==='function'&&!window.wkDeliver.__wzWrap){window.wkDeliver=wrapCompletion(window.wkDeliver);window.wkDeliver.__wzWrap=true;}
 // Przechowaj oryginalną funkcję tworzenia WZ, by po przekazaniu kopii móc utworzyć następną tylko przy kliencie.
 if(typeof window.mkOrder==='function'&&!window.__originalMkOrder)window.__originalMkOrder=window.mkOrder;
 // Dokumenty oczekujące i podpisane są widoczne również w zakładce Misje specjalne.
 if(typeof window.renderCustomerOrders==='function'&&!window.renderCustomerOrders.__wzDocs){
  const baseRender=window.renderCustomerOrders;
  window.renderCustomerOrders=function(){baseRender();const slot=$('inventoryTasksSlot');if(!slot)return;
   const p=pending(),s=signed();
   let html='<section class="wzMissionIntro"><h2>📄 OBIEG DOKUMENTÓW WZ</h2>';
   html+='<h3>Oczekujące na podpis / przekazanie</h3>'+(p.length?p.map(o=>'<article class="wzMissionCard"><b>WZ-'+esc(o.id)+' · '+esc(o.klient||o.from)+'</b><p>Podpis: '+(o.signed?'<b>'+esc(o.signature)+'</b>':'oczekuje na klienta')+'</p><button type="button" data-open-wz="'+esc(o.id)+'">Otwórz dokument</button></article>').join(''):'<p>Brak dokumentów oczekujących.</p>');
   html+='<h3>Podpisane WZ oddane pracownikowi</h3>'+(s.length?s.slice().reverse().map(o=>'<article class="wzMissionCard"><b>✓ WZ-'+esc(o.id)+'</b> · '+esc(o.klient||o.from)+'<p>Podpisał: '+esc(o.signature||'Klient')+' · przekazano: '+esc(o.handedTo||'pracownik')+'</p></article>').join(''):'<p>Brak podpisanych dokumentów.</p>')+'</section>';
   slot.insertAdjacentHTML('beforeend',html);slot.querySelectorAll('[data-open-wz]').forEach(b=>b.onclick=()=>window.openWzClipboard(b.dataset.openWz));
  };window.renderCustomerOrders.__wzDocs=true;
 }
})();
