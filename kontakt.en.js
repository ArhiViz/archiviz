const contactForm=document.querySelector('.contact-form');
if(contactForm){
  const params=new URLSearchParams(location.search);
  const variants=new Map([
    ['outside-building',['Wizualizacje zewnętrzne',"Building Visualization","external visualization of the building"]],
    ['outside-estate',['Wizualizacje zewnętrzne',"Entire Development Visualization","external visualization of the entire settlement"]],
    ['outside-package',['Wizualizacje zewnętrzne',"External visualization package for developer","external visualization package for developer"]],
    ['inside-render',['Wizualizacje wnętrz',"Interior Visualization","interior visualization"]],
    ['inside-design',['Wizualizacje wnętrz',"Complete interior design","complete interior design"]],
    ['inside-package',['Wizualizacje wnętrz',"Interior visualization package for the developer","a package of interior visualizations for the developer"]],
    ['plan-single',['Rzuty 3D mieszkań',"3D Apartment Floor Plan",'rzutu 3D mieszkania']],
    ['plan-package',['Rzuty 3D mieszkań',"3D throw package for developer","3D throw package for developer"]],
    ['tour-home',['Spacery wirtualne 360°',"A walk 360° in the apartment","360° virtual walk through the apartment"]],
    ['tour-estate',['Spacery wirtualne 360°',"360° Development Tour","360° virtual walk around the entire settlement"]],
    ['film-estate',['Animacja architektoniczna',"A film presenting the estate","a film presenting the estate"]],
    ['film-home',['Animacja architektoniczna',"Apartment Showcase Film","a film presenting the apartment"]],
    ['film-ai',['Wideo AI',"AI Storytelling Film","AI promotional film with authorial history"]],
    ['card-template',['Karty mieszkań',"Apartment card template design",'projektu szablonu karty mieszkania']],
    ['cards',['Karty mieszkań','Karty mieszkań',"preparation of housing cards"]],
    ['cards-package',['Karty mieszkań',"3D roll + apartment card",'pakietu „Rzut 3D + karta mieszkania”']],
    ['marketing-start',['Pełny marketing projektu',"Start Package","Start marketing package"]],
    ['marketing-plus',['Pełny marketing projektu',"Plus Package",'pakietu marketingowego Plus']],
    ['extras',['Usługi dodatkowe',"Valuation of ancillary services","ancillary services"]],
    ['marketing-premium',['Pełny marketing projektu',"Premium Package",'pakietu marketingowego Premium']]
  ]);
  const projectTitles=new Map([
  [
    "cieplo-w-malej-skali",
    "Heat on a small scale"
  ],
  [
    "cieply-refleks",
    "Warm Reflections"
  ],
  [
    "dolina-siedmiu-mlynow",
    "The Valley of Seven Mills"
  ],
  [
    "dom-w-jasnej-ramie",
    "House in a bright frame"
  ],
  [
    "dworzec-w-tomaszowie-mazowieckim",
    "The train station in Tomaszów Mazowiecki"
  ],
  [
    "historyczny-pawilon-drewniany",
    "Historical wooden pavilion"
  ],
  [
    "kamien-i-zielen",
    "Stone and green"
  ],
  [
    "kuchnia-w-cieplych-tonach",
    "Kitchen in warm tone"
  ],
  [
    "lazienka-w-ruchu",
    "Bathroom on the move"
  ],
  [
    "linia-satynowa",
    "Satin line"
  ],
  [
    "nowy-horyzont",
    "Nowy Horyzont"
  ],
  [
    "od-dzialki-do-osiedla",
    "From the plot to the settlement"
  ],
  [
    "otwarta-strefa-dzienna",
    "Open Daily Zone"
  ],
  [
    "spokojny-gabinet",
    "Peaceful Cabinet"
  ],
  [
    "sypialnia-w-poltonach",
    "Bedroom in halftones"
  ],
  [
    "sypialnia-z-miekkim-swiatlem",
    "Bedroom with soft light"
  ],
  [
    "szalwia-i-swiatlo",
    "Sage and light"
  ],
  [
    "szkola-z-boiskiem-na-dachu",
    "School with a field on the roof"
  ],
  [
    "wieczor-z-widokiem",
    "Evening with a view"
  ],
  [
    "wiskitki",
    "Wiskitki"
  ],
  [
    "zielony-rytm",
    "Green Rhythm"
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
        ['print',"Print-Ready Image Preparation"],
        ['logo',"Development Logo"],
        ['video-4k',"4K Video Upscaling"],
        ['render-4k',"4K Rendering Enhancement"]
      ]);
      for(const id of new Set((params.get('uslugi')||'').split(','))){
        if(services.has(id))list.push('• '+services.get(id));
      }
    }
    if(apartments&&quantityValid) list.push("Number of apartments: "+quantity+'.');
    if(key==='cards'&&quantityValid) list.push("Number of sheets: "+quantity+'.');
    if(key==='cards'&&/^[01]$/.test(params.get('szablon')??'')) list.push("New Template: "+(params.get('szablon')==='1'?'yes.':'no.'));
    if(key==='cards-package'&&/^[01]{3}$/.test(params.get('zakres')??'')){
      const scopes=['przygotowanie rzutu 3D',"card template design","development of housing cards"];
      list.push("Scope: "+(scopes.filter((_,i)=>params.get('zakres')[i]==='1').join(', ')||"to be determined")+'.');
    }
    if(key==='plan-single'||key==='plan-package'){
      if(/^[01]$/.test(params.get('meble')??'')) list.push("Furniture: "+(params.get('meble')==='1'?'yes.':'no.'));
      if(/^[01]$/.test(params.get('nazwy')??'')) list.push("Room labels: "+(params.get('nazwy')==='1'?'yes.':'no.'));
    }
    if(key==='plan-package'){
      try {
        const saved=JSON.parse(sessionStorage.getItem('archiviz.planRemarks')||'null');
        sessionStorage.removeItem('archiviz.planRemarks');
        if(saved?.url===location.href&&typeof saved.note==='string')list.push('Dodatkowe wymagania: '+saved.note.slice(0,480));
      } catch {}
    }
    service.value=category;
    if(!message.value.trim())message.value=["Please send me a quote for "+request+'.',...list].join('\n');
    variantSubject=title+(apartments&&quantityValid?" (number of apartments: "+quantity+')':'');
  }
  if(project&&!offer&&!message.value.trim()){
    message.value="Please send me a quote for a project similar to “"+project+'”.';
  }
  const settings=['oferta','liczba','szablon','zakres','meble','nazwy','uslugi'];
  const quoteBox=document.getElementById('contact-quote-details');
  const quoteRows=()=>archivizQuoteDetails(k=>params.get(k)||'',service.value);
  const showQuote=()=>{
    const rows=quoteRows();
    quoteBox.hidden=!rows.length;
    if(!rows.length){quoteBox.replaceChildren();return;}
    const heading=document.createElement('strong');
    heading.textContent="Selected services and indicative price";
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
    button.textContent="Send inquiry →";
    status.textContent="The data from the form will be sent by e-mail to ARCHIVIZ in order to answer the question.";
    window.addEventListener('message',event=>{
      if(!pending||!/^https:\/\/(?:script\.google\.com|(?:[a-z0-9-]+\.)*googleusercontent\.com)$/.test(event.origin))return;
      const result=event.data;
      if(!result||result.type!=='ARCHIVIZ_INQUIRY_RESULT'||result.token!==pending.token)return;
      clearTimeout(pending.timer);pending.frame.remove();pending=null;button.disabled=false;
      status.textContent=result.ok?"Thank you.":"Could not confirm the shipment. Try later or write on archiviz.pl@gmail.com.";
      if(result.ok){contactForm.reset();showQuote();}
    });
  }else{
    status.textContent="Preview mode: copy your inquiry and email it to archiviz.pl@gmail.com.";
  }

  contactForm.addEventListener('submit',async event=>{
    event.preventDefault();
    if(!contactForm.reportValidity())return;
    const values=new FormData(contactForm);
    const get=key=>String(values.get(key)||'').trim();
    const body=["Good morning,",'',get('message'),'',"Type of service: "+get('service'),"Name: "+get('name'),'E-mail: '+get('email')];
    if(get('phone'))body.push("Telephone: "+get('phone'));
    if(get('reference'))body.push('Dokumentacja lub inspiracje: '+get('reference'));
    const subject=offer&&get('service')===offer[0]?variantSubject:project&&!offer?get('service')+' — inspiracja: '+project:get('service');
    const rows=quoteRows();
    if(rows.length)body.push('', "Selection on page (indicative valuation):", ...rows);
    if(canSend){
      if(pending)return;
      const token=crypto.randomUUID();
      const frame=document.createElement('iframe');
      frame.name='archiviz-inquiry-'+token;frame.hidden=true;frame.title="Confirmation of the sending of the query";
      const post=document.createElement('form');
      post.hidden=true;post.method='POST';post.action=endpoint;post.target=frame.name;
      const payload={token,origin:location.origin,subject,...Object.fromEntries(values)};
      for(const field of settings)payload[field]=params.get(field)||'';
      if((key==='plan-single'||key==='plan-package'||key==='cards')&&rows.length){
        payload.oferta='';
        const heading="Indicative estimate shown on the site:";
        const addendum=[heading,...rows].join('\n');
        if(get('message').length+addendum.length+2<=1800)payload.message=get('message')+'\n\n'+addendum;
      }
      for(const [key,value] of Object.entries(payload)){const input=document.createElement('input');input.type='hidden';input.name=key;input.value=String(value);post.append(input);}
      document.body.append(frame,post);button.disabled=true;status.textContent="Sending your inquiry…";
      const timer=setTimeout(()=>{if(!pending||pending.token!==token)return; frame.remove();pending=null;button.disabled=false;status.textContent="No confirmation of dispatch. Do not send it again immediately; please contact us: archiviz.pl@gmail.com.";},25000);
      pending={frame,token,timer};post.submit();post.remove();
      return;
    }
    const draft=["Subject: ARCHIVIZ: "+subject,'',...body].join('\n');
    try{
      await navigator.clipboard.writeText(draft);
      status.textContent="Inquiry copied. Paste it into an email to archiviz.pl@gmail.com. Nothing has been sent.";
    }catch{
      const draftField=document.createElement('textarea');
      draftField.value=draft;draftField.readOnly=true;draftField.rows=6;draftField.setAttribute('aria-label',"Request content to be copied");
      status.replaceChildren("Copy content and send it to archiviz.pl@gmail.com. ",draftField);
      draftField.focus();draftField.select();
    }
  });
}
