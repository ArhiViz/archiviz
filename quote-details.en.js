/* Shared with the mail endpoint. Service keys and prices are not taken from submitted text. */
function archivizQuoteDetails(get,service){
  const money=window.archivizUSDMoney;
  const base={
    'outside-building':['Wizualizacje zewnętrzne',350,"from "],
    'outside-estate':['Wizualizacje zewnętrzne',900,"from "],
    'outside-package':['Wizualizacje zewnętrzne',2400,"from "],
    'inside-render':['Wizualizacje wnętrz',350,"from "],
    'inside-design':['Wizualizacje wnętrz',1200,"from "],
    'inside-package':['Wizualizacje wnętrz',1800,"from "],
    'plan-single':['Rzuty 3D mieszkań',120,'',' / apartment'],
    'card-template':['Karty mieszkań',400,'',' jednorazowo']
  };
  const key=get('oferta');
  const customBase={
  "tour-home": [
    "Spacery wirtualne 360°",
    "$600"
  ],
  "tour-estate": [
    "Spacery wirtualne 360°",
    "$1,125"
  ],
  "film-estate": [
    "Animacja architektoniczna",
    "$22.50 per second"
  ],
  "film-home": [
    "Animacja architektoniczna",
    "$22.50 per second"
  ],
  "film-ai": [
    "Wideo AI",
    "$300 / 15 sec"
  ],
  "marketing-start": [
    "Pełny marketing projektu",
    "$1,500"
  ],
  "marketing-plus": [
    "Pełny marketing projektu",
    "$3,000"
  ]
};
  if(Object.prototype.hasOwnProperty.call(customBase,key)&&service===customBase[key][0]){
    const terms=(key==='film-estate'||key==='film-home')?["Starting rate assumes a usable 3D model. Modelling from drawings is quoted separately."]:[];
    return ["Indicative starting price: "+customBase[key][1]+".",...terms,"Final price confirmed by custom quote."];
  }
  const fixed=Object.prototype.hasOwnProperty.call(base,key)?base[key]:null;
  if(fixed&&service===fixed[0]){
    const lines=["Indicative price: "+fixed[2]+(key==='plan-single'?window.archivizUSDFormat(50):money(fixed[1]))+(fixed[3]||'')+'.'];
    if(key==='plan-single'){
      if(/^[01]$/.test(get('meble')))lines.push("Furniture: "+(get('meble')==='1'?'yes.':'no.'));
      if(/^[01]$/.test(get('nazwy')))lines.push("Room labels: "+(get('nazwy')==='1'?'yes.':'no.'));
    }
    return lines;
  }
  const raw=get('liczba'), n=/^\d{1,3}$/.test(raw)?Number(raw):0;
  if(key==='plan-package'&&service==='Rzuty 3D mieszkań'&&n>=10){
    const unit=80;
    const lines=["Number of apartments: "+n+'.',"Rate per apartment: "+money(unit)+'.',"Estimated total: "+window.archivizUSDFormat(n*window.archivizUSDPrice(unit))+'.'];
    if(/^[01]$/.test(get('meble')))lines.push("Furniture: "+(get('meble')==='1'?'yes.':'no.'));
    if(/^[01]$/.test(get('nazwy')))lines.push("Room labels: "+(get('nazwy')==='1'?'yes.':'no.'));
    return lines;
  }
  if(key==='cards'&&service==='Karty mieszkań'&&n>0){
    const withTemplate=get('szablon')==='1';
    const unitUSD=22;
    return ["Number of cards: "+n+".","Rate per card: "+window.archivizUSDFormat(unitUSD)+".","Template design: "+(withTemplate?money(400)+".":'no.'),"Estimated total: "+window.archivizUSDFormat(n*unitUSD+(withTemplate?window.archivizUSDPrice(400):0))+"."];
  }
  if(key==='cards-package'&&service==='Karty mieszkań'&&n>0){
    const scope=["3D floor plan preparation","Sales sheet template design","Apartment sales sheet production"];
    const bits=get('zakres');
    const chosen=/^[01]{3}$/.test(bits)?scope.filter((_,i)=>bits[i]==='1'):[];
    return ["Number of apartments: "+n+'.',...(chosen.length?["Scope: "+chosen.join(', ')+'.']:[]),"Custom quote."];
  }
  if(key==='extras'&&service==='Usługi dodatkowe'){
    const catalog=new Map([
      ['print',["Print-Ready Image Preparation",100]],['logo',["Development Logo",160]],
      ['video-4k',["4K Video Upscaling (up to 30 sec)",200]],['render-4k',["4K Rendering Enhancement",99]]
    ]);
    const selected=[...new Set((get('uslugi')||'').split(','))].filter(id=>catalog.has(id)).map(id=>catalog.get(id));
    if(selected.length)return [...selected.map(([name,price])=>name+': '+money(price)+'.'),"Estimated total: "+window.archivizUSDFormat(selected.reduce((sum,row)=>sum+window.archivizUSDPrice(row[1]),0))+'.'];
  }
  return [];
}
