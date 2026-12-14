const contactForm=document.querySelector('.contact-form');
if(contactForm){
  const params=new URLSearchParams(location.search);
  const variants=new Map([
    ['outside-building',['Wizualizacje zewnętrzne','Wizualizacja budynku','wizualizacji zewnętrznej budynku']],
    ['outside-estate',['Wizualizacje zewnętrzne','Wizualizacja całego osiedla','wizualizacji zewnętrznej całego osiedla']],
    ['outside-package',['Wizualizacje zewnętrzne','Pakiet wizualizacji zewnętrznych dla dewelopera','pakietu wizualizacji zewnętrznych dla dewelopera']],
    ['inside-render',['Wizualizacje wnętrz','Wizualizacja wnętrza','wizualizacji wnętrza']],
    ['inside-design',['Wizualizacje wnętrz','Kompletny projekt wnętrza','kompletnego projektu wnętrza']],
    ['inside-package',['Wizualizacje wnętrz','Pakiet wizualizacji wnętrz dla dewelopera','pakietu wizualizacji wnętrz dla dewelopera']],
    ['plan-single',['Rzuty 3D mieszkań','Rzut 3D mieszkania','rzutu 3D mieszkania']],
    ['plan-package',['Rzuty 3D mieszkań','Pakiet rzutów 3D dla dewelopera','pakietu rzutów 3D dla dewelopera']],
    ['tour-home',['Spacery wirtualne 360°','Spacer 360° po mieszkaniu','spaceru wirtualnego 360° po mieszkaniu']],
    ['tour-estate',['Spacery wirtualne 360°','Spacer 360° po osiedlu','spaceru wirtualnego 360° po całym osiedlu']],
    ['film-estate',['Animacja architektoniczna','Film prezentujący osiedle','filmu prezentującego osiedle']],
    ['film-home',['Animacja architektoniczna','Film prezentujący mieszkanie','filmu prezentującego mieszkanie']],
    ['film-ai',['Wideo AI','Film AI z historią','filmu promocyjnego AI z autorską historią']],
    ['card-template',['Karty mieszkań','Projekt szablonu karty mieszkania','projektu szablonu karty mieszkania']],
    ['cards',['Karty mieszkań','Karty mieszkań','przygotowania kart mieszkań']],
    ['cards-package',['Karty mieszkań','Rzut 3D + karta mieszkania','pakietu „Rzut 3D + karta mieszkania”']],
    ['marketing-start',['Pełny marketing projektu','Pakiet Start','pakietu marketingowego Start']],
    ['marketing-plus',['Pełny marketing projektu','Pakiet Plus','pakietu marketingowego Plus']],
    ['extras',['Usługi dodatkowe','Wycena usług dodatkowych','usług dodatkowych']],
    ['marketing-premium',['Pełny marketing projektu','Pakiet Premium','pakietu marketingowego Premium']]
  ]);
  const projectTitles=new Map([
  [
    "cieplo-w-malej-skali",
    "Ciepło w małej skali"
  ],
  [
    "cieply-refleks",
    "Ciepły refleks"
  ],
  [
    "dolina-siedmiu-mlynow",
    "Dolina Siedmiu Młynów"
  ],
  [
    "dom-w-jasnej-ramie",
    "Dom w jasnej ramie"
  ],
  [
    "dworzec-w-tomaszowie-mazowieckim",
    "Dworzec w Tomaszowie Mazowieckim"
  ],
  [
    "historyczny-pawilon-drewniany",
    "Historyczny pawilon drewniany"
  ],
  [
    "kamien-i-zielen",
    "Kamień i zieleń"
  ],
  [
    "kuchnia-w-cieplych-tonach",
    "Kuchnia w ciepłych tonach"
  ],
  [
    "lazienka-w-ruchu",
    "Łazienka w ruchu"
  ],
  [
    "linia-satynowa",
    "Linia satynowa"
  ],
  [
    "nowy-horyzont",
    "Nowy Horyzont"
  ],
  [
    "od-dzialki-do-osiedla",
    "Od działki do osiedla"
  ],
  [
    "otwarta-strefa-dzienna",
    "Otwarta strefa dzienna"
  ],
  [
    "spokojny-gabinet",
    "Spokojny gabinet"
  ],
  [
    "sypialnia-w-poltonach",
    "Sypialnia w półtonach"
  ],
  [
    "sypialnia-z-miekkim-swiatlem",
    "Sypialnia z miękkim światłem"
  ],
  [
    "szalwia-i-swiatlo",
    "Szałwia i światło"
  ],
  [
    "szkola-z-boiskiem-na-dachu",
    "Szkoła z boiskiem na dachu"
  ],
  [
    "wieczor-z-widokiem",
    "Wieczór z widokiem"
  ],
  [
    "wiskitki",
    "Wiskitki"
  ],
  [
    "zielony-rytm",
    "Zielony Rytm"
  ]
]);
  const project=projectTitles.get(params.get('projekt'));
  const key=params.get('oferta');
  const offer=variants.get(key);
  const service=contactForm.elements.namedItem('service');
  const message=contactForm.elements.namedItem('message');
  let variantSubject='';
  if(offer){
    const [category,title,request]=offer;
    const quantity=Number(params.get('liczba'));
    const quantityValid=Number.isInteger(quantity)&&quantity>=(key==='plan-package'?10:1)&&quantity<=999;
    const apartments=key==='plan-package'||key==='cards-package';
    const list=[];
    if(key==='extras'){
      const services=new Map([
        ['print','Przygotowanie obrazu do druku'],
        ['logo','Logo inwestycji'],
        ['video-4k','Poprawa jakości wideo do 4K'],
        ['render-4k','Ulepszenie wizualizacji do 4K']
      ]);
      for(const id of new Set((params.get('uslugi')||'').split(','))){
        if(services.has(id))list.push('• '+services.get(id));
      }
    }
    if(apartments&&quantityValid) list.push('Liczba mieszkań: '+quantity+'.');
    if(key==='cards'&&quantityValid) list.push('Liczba kart: '+quantity+'.');
    if(key==='cards'&&/^[01]$/.test(params.get('szablon')??'')) list.push('Nowy szablon: '+(params.get('szablon')==='1'?'tak.':'nie.'));
    if(key==='cards-package'&&/^[01]{3}$/.test(params.get('zakres')??'')){
      const scopes=['przygotowanie rzutu 3D','projekt szablonu karty','opracowanie kart mieszkań'];
      list.push('Zakres: '+(scopes.filter((_,i)=>params.get('zakres')[i]==='1').join(', ')||'do ustalenia')+'.');
    }
    if(key==='plan-single'||key==='plan-package'){
      if(/^[01]$/.test(params.get('meble')??'')) list.push('Umeblowanie: '+(params.get('meble')==='1'?'tak.':'nie.'));
      if(/^[01]$/.test(params.get('nazwy')??'')) list.push('Nazwy pomieszczeń: '+(params.get('nazwy')==='1'?'tak.':'nie.'));
    }
    if(key==='plan-package'){
      try {
        const saved=JSON.parse(sessionStorage.getItem('archiviz.planRemarks')||'null');
        sessionStorage.removeItem('archiviz.planRemarks');
        if(saved?.url===location.href&&typeof saved.note==='string')list.push('Dodatkowe wymagania: '+saved.note.slice(0,480));
      } catch {}
    }
    service.value=category;
    if(!message.value.trim())message.value=['Proszę o wycenę '+request+'.',...list].join('\n');
    variantSubject=title+(apartments&&quantityValid?' (liczba mieszkań: '+quantity+')':'');
  }
  if(project&&!offer&&!message.value.trim()){
    message.value='Proszę o wycenę realizacji podobnej do projektu „'+project+'”.';
  }
  const settings=['oferta','liczba','szablon','zakres','meble','nazwy','uslugi'];
  const quoteBox=document.getElementById('contact-quote-details');
  const quoteRows=()=>archivizQuoteDetails(k=>params.get(k)||'',service.value);
  const showQuote=()=>{
    const rows=quoteRows();
    quoteBox.hidden=!rows.length;
    if(!rows.length){quoteBox.replaceChildren();return;}
    const heading=document.createElement('strong');
    heading.textContent='Wybrane usługi i orientacyjna cena';
    const list=document.createElement('ul');
    for(const row of rows){const li=document.createElement('li');li.textContent=row;list.append(li);}
    quoteBox.replaceChildren(heading,list);
  };
  showQuote();
  service.addEventListener('change',showQuote);

  const status=document.getElementById('contact-form-status');
  const button=contactForm.querySelector('button[type="submit"]');
  const endpoint=window.ARCHIVIZ_CONTACT_ENDPOINT||'';
  const canSend=/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(endpoint)&&['https://archiviz.company','https://www.archiviz.company'].includes(location.origin);
  button.disabled=false;
  let pending=null;
  if(canSend){
    button.textContent='Wyślij zapytanie →';
    status.textContent='Dane z formularza trafią e-mailem do ARCHIVIZ w celu odpowiedzi na zapytanie.';
    window.addEventListener('message',event=>{
      if(!pending||!/^https:\/\/(?:script\.google\.com|(?:[a-z0-9-]+\.)*googleusercontent\.com)$/.test(event.origin))return;
      const result=event.data;
      if(!result||result.type!=='ARCHIVIZ_INQUIRY_RESULT'||result.token!==pending.token)return;
      clearTimeout(pending.timer);pending.frame.remove();pending=null;button.disabled=false;
      status.textContent=result.ok?'Dziękujemy. Zapytanie zostało wysłane.':'Nie udało się potwierdzić wysyłki. Spróbuj później lub napisz na archiviz.pl@gmail.com.';
      if(result.ok){contactForm.reset();showQuote();}
    });
  }else{
    status.textContent='Wersja podglądowa: skopiuj zapytanie i wyślij je na archiviz.pl@gmail.com.';
  }

  contactForm.addEventListener('submit',async event=>{
    event.preventDefault();
    if(!contactForm.reportValidity())return;
    const values=new FormData(contactForm);
    const get=key=>String(values.get(key)||'').trim();
    const body=['Dzień dobry,','',get('message'),'','Rodzaj usługi: '+get('service'),'Imię i nazwisko: '+get('name'),'E-mail: '+get('email')];
    if(get('phone'))body.push('Telefon: '+get('phone'));
    if(get('reference'))body.push('Dokumentacja lub inspiracje: '+get('reference'));
    const subject=offer&&get('service')===offer[0]?variantSubject:project&&!offer?get('service')+' — inspiracja: '+project:get('service');
    const rows=quoteRows();
    if(rows.length)body.push('', 'Wybór na stronie (wycena orientacyjna):', ...rows);
    if(canSend){
      if(pending)return;
      const token=crypto.randomUUID();
      const frame=document.createElement('iframe');
      frame.name='archiviz-inquiry-'+token;frame.hidden=true;frame.title='Potwierdzenie wysłania zapytania';
      const post=document.createElement('form');
      post.hidden=true;post.method='POST';post.action=endpoint;post.target=frame.name;
      const payload={token,origin:location.origin,subject,...Object.fromEntries(values)};
      for(const field of settings)payload[field]=params.get(field)||'';
      if((key==='plan-single'||key==='plan-package')&&rows.length){
        payload.oferta='';
        const heading="Wycena orientacyjna pokazana na stronie:";
        const addendum=[heading,...rows].join('\n');
        if(get('message').length+addendum.length+2<=1800)payload.message=get('message')+'\n\n'+addendum;
      }
      for(const [key,value] of Object.entries(payload)){const input=document.createElement('input');input.type='hidden';input.name=key;input.value=String(value);post.append(input);}
      document.body.append(frame,post);button.disabled=true;status.textContent='Wysyłanie zapytania…';
      const timer=setTimeout(()=>{if(!pending||pending.token!==token)return; frame.remove();pending=null;button.disabled=false;status.textContent='Brak potwierdzenia wysyłki. Nie wysyłaj ponownie od razu; skontaktuj się z nami: archiviz.pl@gmail.com.';},25000);
      pending={frame,token,timer};post.submit();post.remove();
      return;
    }
    const draft=['Temat: ARCHIVIZ: '+subject,'',...body].join('\n');
    try{
      await navigator.clipboard.writeText(draft);
      status.textContent='Zapytanie skopiowane. Wklej je do wiadomości na archiviz.pl@gmail.com. Nie zostało jeszcze wysłane.';
    }catch{
      const draftField=document.createElement('textarea');
      draftField.value=draft;draftField.readOnly=true;draftField.rows=6;draftField.setAttribute('aria-label','Treść zapytania do skopiowania');
      status.replaceChildren('Skopiuj treść i wyślij na archiviz.pl@gmail.com. ',draftField);
      draftField.focus();draftField.select();
    }
  });
}
