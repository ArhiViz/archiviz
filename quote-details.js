/* Shared with the mail endpoint. Service keys and prices are not taken from submitted text. */
function archivizQuoteDetails(get,service){
  const money=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' zł';
  const base={
    'outside-building':['Wizualizacje zewnętrzne',350,'od '],
    'outside-estate':['Wizualizacje zewnętrzne',900,'od '],
    'outside-package':['Wizualizacje zewnętrzne',2400,'od '],
    'inside-render':['Wizualizacje wnętrz',350,'od '],
    'inside-design':['Wizualizacje wnętrz',1200,'od '],
    'inside-package':['Wizualizacje wnętrz',1800,'od '],
    'plan-single':['Rzuty 3D mieszkań',250,'',' / mieszkanie'],
    'card-template':['Karty mieszkań',400,'',' jednorazowo']
  };
  const key=get('oferta');
  const fixed=Object.prototype.hasOwnProperty.call(base,key)?base[key]:null;
  if(fixed&&service===fixed[0]){
    const lines=['Cena orientacyjna z oferty: '+fixed[2]+money(fixed[1])+(fixed[3]||'')+'.'];
    if(key==='plan-single'){
      if(/^[01]$/.test(get('meble')))lines.push('Umeblowanie: '+(get('meble')==='1'?'tak.':'nie.'));
      if(/^[01]$/.test(get('nazwy')))lines.push('Nazwy pomieszczeń: '+(get('nazwy')==='1'?'tak.':'nie.'));
    }
    return lines;
  }
  const raw=get('liczba'), n=/^\d{1,3}$/.test(raw)?Number(raw):0;
  if(key==='plan-package'&&service==='Rzuty 3D mieszkań'&&n>=20){
    const unit=n>=50?175:n>=30?200:225;
    const lines=['Liczba mieszkań: '+n+'.','Stawka za mieszkanie: '+money(unit)+'.','Szacunkowa suma: '+money(n*unit)+'.'];
    if(/^[01]$/.test(get('meble')))lines.push('Umeblowanie: '+(get('meble')==='1'?'tak.':'nie.'));
    if(/^[01]$/.test(get('nazwy')))lines.push('Nazwy pomieszczeń: '+(get('nazwy')==='1'?'tak.':'nie.'));
    return lines;
  }
  if(key==='cards'&&service==='Karty mieszkań'&&n>0){
    const withTemplate=get('szablon')==='1';
    return ['Liczba kart: '+n+' × 35 zł.','Projekt szablonu: '+(withTemplate?'400 zł.':'nie.') ,'Szacunkowa suma: '+money(n*35+(withTemplate?400:0))+'.'];
  }
  if(key==='cards-package'&&service==='Karty mieszkań'&&n>0){
    const scope=['Przygotowanie rzutu 3D','Projekt szablonu karty','Opracowanie kart mieszkań'];
    const bits=get('zakres');
    const chosen=/^[01]{3}$/.test(bits)?scope.filter((_,i)=>bits[i]==='1'):[];
    return ['Liczba mieszkań: '+n+'.',...(chosen.length?['Zakres: '+chosen.join(', ')+'.']:[]),'Wycena indywidualna.'];
  }
  if(key==='extras'&&service==='Usługi dodatkowe'){
    const catalog=new Map([
      ['print',['Przygotowanie obrazu do druku',100]],['logo',['Logo inwestycji',160]],
      ['video-4k',['Poprawa jakości wideo do 4K',200]],['render-4k',['Ulepszenie wizualizacji do 4K',99]]
    ]);
    const selected=[...new Set((get('uslugi')||'').split(','))].filter(id=>catalog.has(id)).map(id=>catalog.get(id));
    if(selected.length)return [...selected.map(([name,price])=>name+': '+money(price)+'.'),'Szacunkowa suma: '+money(selected.reduce((sum,row)=>sum+row[1],0))+'.'];
  }
  return [];
}
