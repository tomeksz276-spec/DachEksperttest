(function(){
 const $=id=>document.getElementById(id); let target=null,phase='topics';
 const chats={
  'Monika':[
   ['Jak mija dzień?','Spokojnie, dopóki ktoś nie pyta piąty raz o ten sam dokument.','To ja już pytam szósty, żeby było równo.','Bardzo śmieszne. Kawę też sobie sam zrób.'],
   ['Czy jest coś do załatwienia w biurze?','Jest kilka papierów do ogarnięcia i jedno zamówienie do sprawdzenia.','Dawaj, lubię papierologię… przynajmniej do pierwszej kartki.','To zacznij od tej pierwszej, bohaterze.'],
   ['Masz chwilę na kawę?','Mam, ale tylko jeśli nie będziesz opowiadał, jak działa magazyn.','Obiecuję mówić tylko o pogodzie i kawie.','To już brzmi jak najlepsze spotkanie dzisiaj.'],
   ['Gdzie leży [nazwa towaru]?','Sprawdź regał B, alejkę drugą. Jeśli tam nie ma, zajrzyj do zapasu przy bramie.','A jeśli dalej nie znajdę?','To wróć, sprawdzimy razem w systemie.'],
   ['O której będzie dostawa?','Planowana dostawa jest po południu. Godzinę potwierdzę, gdy kierowca zadzwoni.','Czyli mam pilnować telefonu?','Tak, i nie pytaj co pięć minut, bo telefon się speszy.'],
   ['Czy przyszło już zamówienie?','Zaraz sprawdzę dokumenty i status dostawy.','To ja w międzyczasie przygotuję miejsce.','Świetnie, wreszcie ktoś uprzedza bałagan.'],
   ['Gdzie znajdę dokument WZ?','Dokumenty do wydania są w biurze, w segregatorze przy komputerze.','Ten niebieski?','Tak. Tylko odłóż go potem na miejsce.'],
   ['Czy mogę dostać listę braków?','Jasne, przygotuję aktualną listę po sprawdzeniu stanów.','Dzięki, będę wiedział czego szukać.','I nie wpisuj na listę kawy. Tego braku nie da się uzupełnić.']
  ],
  'Marcel':[
   ['Co słychać na placu?','Wszystko pod kontrolą. No, prawie wszystko.','Czyli standardowo: kontrolowany chaos?','Dokładnie. I niech tak zostanie.'],
   ['Potrzebujesz pomocy?','Na razie daję radę, ale dodatkowa para rąk zawsze się przyda.','Zawołaj, zanim palety zaczną same chodzić.','Jak zaczną, to pierwszą wysyłam po kawę.'],
   ['Kiedy będzie dostawa?','Sprawdzę awizację. Nie chcę rzucać godziną, której kierowca nie potwierdził.','Czyli czekamy na telefon?','Tak. Kierowcy mają własny zegar i własną definicję „zaraz”.'],
   ['Masz dokumenty do podpisu?','Mam. Leżą przygotowane w biurze, tylko nie zgub długopisu.','Długopis zawsze wraca.','Ostatni wrócił po trzech dniach i z inną końcówką.'],
   ['Co z zamówieniem klienta?','Jest w trakcie przygotowania. Sprawdzę, czy wszystko się zgadza.','Daj znać, jak będzie gotowe.','Dam znać. Nie musisz stać nade mną jak kontrola jakości.']
  ],
  'Szymon':[
   ['Co tam, Szymon?','A nic, patrzę, czy Tomek znowu rozmawia z regałami.','One przynajmniej słuchają, kiedy do nich mówię.','I pewnie lepiej odpowiadają niż ja.'],
   ['Pomożesz mi z robotą?','Jasne, tylko powiedz, czy mam pracować, czy wyglądać, że pracuję.','Na początek spróbuj tej pierwszej opcji.','Dobra, ale za nadgodziny chcę medal.'],
   ['Pogoń czy Widzew?','Wiadomo, że mam rację. Nie będę nawet mówił, w której sprawie.','Czyli argumenty zostały dziś w szatni?','Nie, po prostu oszczędzam ci porażki.'],
   ['Tomek, znowu liczysz palety?','Ktoś musi, bo ty liczysz tylko ile zostało do przerwy.','To też ważna logistyka.','Najważniejsze, żebyś nie pomylił przerwy z końcem zmiany.'],
   ['Co tak długo na magazynie?','Towar sam się nie znajdzie.','Może trzeba mu wysłać pinezkę?','Tobie też by się przydała, żebyś trafił do roboty.'],
   ['Masz chwilę?','Zależy, czy to pytanie czy kolejna twoja teoria o Widzewie.','To bardzo poważna analiza sportowa.','W takim razie wrócę, jak będzie ekspert od żartów.']
  ],
  'Czesław':[
   ['Jak idzie robota?','Powoli, ale porządnie. Pośpiech dobry jest przy łapaniu autobusu.','A przy łapaniu palety?','Też, ale lepiej jej nie upuszczać.'],
   ['Masz jakąś radę dla magazyniera?','Odkładaj rzeczy na miejsce. Wtedy nie trzeba ich szukać.','Brzmi podejrzanie rozsądnie.','Bo to stara, sprawdzona metoda.'],
   ['Kiedy będzie podwyżka?','Najpierw pokaż, że potrafisz znaleźć wszystkie palety.','A jak znajdę?','Wtedy znajdziemy kolejny powód, żebyś jeszcze chwilę poczekał.'],
   ['Kto zjadł ostatniego pączka?','Nie wiem, ale śledztwo prowadzi do człowieka z cukrem pudrem na koszuli.','To poszlaki, nie dowody!','Właśnie tak mówi każdy podejrzany.'],
   ['Czesław, gdzie jest najlepsze miejsce na odpoczynek?','Tam, gdzie nikt nie zastawia przejścia i nie stawia palety na środku.','Czyli marzenie magazyniera.','I żeby kawa była blisko.']
  ],
  'Grzegorz':[
   ['Co dziś na tapecie?','Najpierw robota, potem kawa, a potem zastanowimy się, czemu kawa się skończyła.','Czyli plan jest dopracowany.','Od lat działa bez aktualizacji.'],
   ['Widziałeś gdzieś wolną paletę?','Widziałem. Ale ona też widziała mnie i uciekła za regał.','To chyba trzeba ją zgłosić jako zaginioną.','Zaginiona paleta. Ostatnio widziana w pracy.'],
   ['Kiedy dostawa wjedzie na plac?','Jak tylko potwierdzą godzinę, dam znać. Na razie nie mam pewnej informacji.','Czyli mam wypatrywać ciężarówki?','Tak, ale nie każdej. Śmieciarka też ma cztery koła.'],
   ['Czy będzie podwyżka?','Słyszałem, że temat jest na tapecie.','To może chociaż tapetę dostaniemy?','Jak będziesz tak żartował, to dostaniesz wałek do malowania.'],
   ['Kto dziś robi kawę?','Ten, kto pierwszy powie, że zrobi.','To ja tylko zapytam, czy kawa sama się zrobi.','Próbowałem. Nie działa.']
  ],
  'Wojtek':[
   ['Masz dziś dobry humor?','Mam. Jeszcze nikt nie powiedział, że coś jest na wczoraj.','Nie chcę psuć tej chwili, ale…','Nie kończ. Niech ten dzień będzie piękny.'],
   ['Co robisz po pracy?','Odpoczywam po odpoczywaniu od myślenia o pracy.','To brzmi jak pełny etat.','I to bez płatnych nadgodzin.'],
   ['Kto przestawił mój kubek?','Może kubek sam szukał lepszego widoku.','To był mój ulubiony kubek!','W takim razie trzeba mu dać własną kartę wejścia.'],
   ['Widziałeś, gdzie jest Tomek?','Ostatnio widziałem go przy magazynie. Chyba prowadził negocjacje z regałem.','I kto wygrał?','Regał. Tomek nadal szuka jednej paczki.']
  ],
  'Marcin':[
   ['Kiedy będzie podwyżka?','Najpierw musimy sprawdzić budżet i terminy.','Czyli mam sprawdzić jeszcze raz za tydzień?','Możesz, ale odpowiedź może mieć podobny termin ważności.'],
   ['Czy dostawa już wyjechała?','Sprawdzę potwierdzenie od przewoźnika i dam ci znać.','To czekam na wiadomość.','Dobrze. Tym razem nie wysyłaj gołębia, mamy telefon.'],
   ['Gdzie znajdę dokumenty do zamówienia?','W biurze, w segregatorze z bieżącymi dostawami.','A jeśli ich tam nie będzie?','Wtedy zaczniemy oficjalne poszukiwania.'],
   ['Czy mogę zamienić dziś obowiązki?','Powiedz, co dokładnie chcesz zamienić, sprawdzimy czy da się to zorganizować.','Chciałem zamienić poniedziałek na sobotę.','Tego kalendarz jeszcze nie obsługuje.']
  ]
 };
 function findNearAll(){
  // P i WK są globalnymi wiązaniami skryptu (let/const), nie właściwościami window.
  if(typeof P==='undefined'||!P||!Number.isFinite(P.x)||!Number.isFinite(P.z))return [];
  let arr=[];const add=(name,o)=>{if(name&&o&&o.position&&Number.isFinite(o.position.x)&&Number.isFinite(o.position.z)&&!arr.some(a=>a.o===o))arr.push({name,o})};
  try{if(typeof S!=='undefined'&&S&&Array.isArray(S.npcs))S.npcs.forEach(n=>{if(n&&n.o)add(n.f||n.name||n.n,n.o)});}catch(e){}
  try{if(typeof WK!=='undefined'&&Array.isArray(WK))WK.forEach(w=>add(w.name,w.o));}catch(e){}
  try{if(typeof mar!=='undefined'&&mar&&mar.o)add('Marcin',mar.o);}catch(e){}
  try{if(typeof SZY!=='undefined'&&SZY&&SZY.o)add('Szymon',SZY.o);}catch(e){}
  return arr.map(a=>({...a,d:Math.hypot(P.x-a.o.position.x,P.z-a.o.position.z)})).filter(a=>a.d<6.2).sort((a,b)=>a.d-b.d);
 }
 window.openStaffTalk=function(){let near=findNearAll();let box=$('staffTalkChoices');box.innerHTML='';target=null;if(!near.length){$('staffTalkTitle').textContent='💬 Rozmowa';$('staffTalkLine').textContent='Podejdź bliżej pracownika, z którym chcesz porozmawiać.';$('staffTalkPanel').style.display='block';return;}if(near.length>1){$('staffTalkTitle').textContent='💬 Kto stoi obok Ciebie?';$('staffTalkLine').textContent='Wybierz osobę, z którą chcesz porozmawiać:';near.forEach(a=>{let b=document.createElement('button');b.textContent='👤 '+a.name;b.onclick=()=>{target=a;showTopics()};box.appendChild(b)});$('staffTalkPanel').style.display='block';return;}target=near[0];showTopics();function showTopics(){const data=chats[target.name]||[['Jak leci?','Spokojnie, robota idzie do przodu.','To dobrze, oby tak dalej.','No i oby kawa się nie skończyła.']];$('staffTalkTitle').textContent='💬 Rozmowa z '+target.name;$('staffTalkLine').textContent=target.name+': „Masz chwilę? O czym pogadamy?”';box.innerHTML='';data.forEach(d=>{let b=document.createElement('button');b.textContent='❓ '+d[0];b.onclick=()=>{$('staffTalkLine').textContent=target.name+': „'+d[1]+'”';box.innerHTML='';let r=document.createElement('button');r.textContent='🙂 '+d[2];r.onclick=()=>{$('staffTalkLine').textContent='Ty: „'+d[2]+'”\n\n'+target.name+': „'+d[3]+'”';box.innerHTML='';let again=document.createElement('button');again.textContent='💬 Inny temat';again.onclick=()=>showTopics();box.appendChild(again)};box.appendChild(r)};box.appendChild(b)});$('staffTalkPanel').style.display='block'}};
 window.closeStaffTalk=function(){$('staffTalkPanel').style.display='none'};
 (window.__ANIM=window.__ANIM||[]).push(function(){let near=findNearAll();
   /* ROZMOWA zawsze tuż pod przyciskiem POMÓŻ (telefon i komputer) */
   if(!near.length&&$('staffTalkPanel').style.display==='block')closeStaffTalk();});
})();
