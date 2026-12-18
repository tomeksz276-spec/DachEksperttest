(function(){
const T={0:[70,70,75,80],1:[60,80,80,85],2:[65,75,90,70],3:[55,50,95,95],4:[75,75,65,70],5:[85,65,75,70],6:[60,55,90,95],7:[80,70,65,80]};
const L=['Siła (załadunek / rozładunek)','Szybkość pracy','Precyzja montażu','Znajomość asortymentu'];
function info(){const c=CHARS[playerChar];if(!c)return;const h='<h3>Wybrany pracownik</h3><h1>'+c.n+'</h1><p>'+(c.sub||'')+'</p>'+L.map((l,i)=>{const v=(T[playerChar]||T[0])[i];return '<div class="nm-stat">'+l+' — '+v+'/100<i><b style="width:'+v+'%"></b></i></div>'}).join('');const X=[...T[playerChar]||T[0]],top=L[X.indexOf(Math.max(...X))];const H=h+'<h4>Cechy specjalne</h4><p class="nm-tag">⚡ Atut: '+top+'</p>';document.querySelectorAll('.nm-info').forEach(e=>e.innerHTML=H)}
function save(){let t='Brak zapisu. Rozpocznij nową grę.';try{const d=JSON.parse(localStorage.getItem('dachekspert_save_v1'));if(d){const pc=(d.player&&Number.isInteger(d.player.playerChar))?d.player.playerChar:d.playerChar;const c=CHARS[pc];t=(c?'Zapisana postać: '+c.n+'. ':'Masz zapisaną grę. ')+'Kliknij „Kontynuuj”.'}}catch(e){}document.getElementById('nmSave').textContent=t}
const o=new MutationObserver(()=>{info();save()});
['driverChoices','driverMenu','customMenu','mainMenu'].forEach(id=>o.observe(document.getElementById(id),{subtree:id==='driverChoices',attributes:true}));info();save();
})();
