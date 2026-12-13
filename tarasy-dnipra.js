'use strict';
const q=(s,p=document)=>p.querySelector(s), qa=(s,p=document)=>[...p.querySelectorAll(s)];
const fmt=new Intl.NumberFormat('pl-PL',{maximumFractionDigits:2}), money=n=>new Intl.NumberFormat('pl-PL',{style:'currency',currency:'PLN',maximumFractionDigits:0}).format(n);
const floorName=n=>n===0?'Parter':'Piętro '+n;
const states={free:'Dostępne',hold:'Rezerwacja',sold:'Sprzedane'};
const floors=Array.from({length:9},(_,i)=>i);
const rack=[7,7,7,7,7,6,5,4,3];
const units=floors.flatMap(f=>Array.from({length:rack[f]},(_,i)=>{
 const rooms=1+((i+f*2)%4), size=Math.round((28.4+rooms*10.4+(i%3)*2.1+f*.23)*100)/100;
 const ext=f>4&&(i===1||i===rack[f]-1)?'Taras':'Balkon';
 const extra=ext==='Taras'?11.8+f*1.35+i*.35:3.3+(i%4)*1.6;
 const state=(f*3+i*5)%11<6?'free':((f*3+i*5)%11<8?'hold':'sold');
 return {id:'D.'+String(f).padStart(2,'0')+'.'+String(i+1).padStart(2,'0'),f,rooms,size,ext,extra,state,price:Math.round((size*(10820+f*230)+(ext==='Taras'?19000:0))/100)*100};
}));
const filters=q('#filters'),floor=q('#floor'),layout=q('.catalog-layout'),svg=q('#elevation');
floor.innerHTML+=floors.map(f=>'<option value="'+f+'">'+floorName(f)+'</option>').join('');
const NS='http://www.w3.org/2000/svg';
function shape(tag,attrib,into=svg){
 const n=document.createElementNS(NS,tag);
 Object.entries(attrib).forEach(([k,v])=>n.setAttribute(k,v));into.append(n);return n;
}
/* Reference-based illustrative massing. Coordinates model the façade rhythm, not construction measurements. */
const P=(x,y,z)=>[76+x+.61*y,433+.183*x-.60*y-z];
const widths=[500,500,500,500,500,500,408,350,249], D=152, H=36, podium=31;
const zh=f=>f?podium+(f-1)*H:0;
const grad=(id,col)=>'url(#dn-'+id+')';
const defs=shape('defs',{});
function gradient(id,colors,across=false){
 const e=shape('linearGradient',{id:'dn-'+id,x1:'0%',y1:'0%',x2:across?'100%':'16%',y2:across?'0%':'100%'},defs);
 colors.forEach(([offset,color])=>shape('stop',{offset,'stop-color':color},e));
}
gradient('bg',[[0,'#e5e9e4'],[.65,'#edf0e9'],[1,'#d7e0d9']]);
gradient('white',[[0,'#fffdf4'],[.8,'#dedfd3'],[1,'#bac2b9']]);
gradient('side',[[0,'#d9ddd3'],[1,'#a8b2a7']],true);
gradient('khaki',[[0,'#b3b09a'],[1,'#807f6d']],true);
gradient('pane',[[0,'#243838'],[.37,'#526662'],[.56,'#465b56'],[.8,'#263831'],[1,'#161f21']]);
gradient('podium',[[0,'#4e5850'],[1,'#282e2b']]);
gradient('wood',[[0,'#b99972'],[1,'#8e7456']],true);
gradient('shade',[[0,'#5e675f'],[1,'#45504b']],true);
const blur=shape('filter',{id:'dn-shadow',x:'-22%',y:'-70%',width:'150%',height:'240%'},defs);
shape('feGaussianBlur',{stdDeviation:6},blur);
const poly=(ps,fill,g=svg,extra={})=>shape('polygon',{points:ps.map(p=>p.map(t=>t.toFixed(2)).join(',')).join(' '),fill,...extra},g);
const plane=(ps,fill,g=svg,extra={})=>poly(ps.map(p=>P(...p)),fill,g,extra);
function line(ps,stroke,sw,g=svg,extra={}){
 return shape('polyline',{points:ps.map(p=>P(...p).map(t=>t.toFixed(2)).join(',')).join(' '),fill:'none',stroke,'stroke-width':sw,'stroke-linecap':'round','stroke-linejoin':'round',...extra},g);
}
const F=(a,b,u,v,y,c,g=svg,m={})=>plane([[a,y,u],[b,y,u],[b,y,v],[a,y,v]],c,g,m);
const S=(a,b,u,v,x,c,g=svg,m={})=>plane([[x,a,u],[x,b,u],[x,b,v],[x,a,v]],c,g,m);
const T=(a,b,c,d,z,fill,g=svg,m={})=>plane([[a,c,z],[b,c,z],[b,d,z],[a,d,z]],fill,g,m);
function box(a,b,c,d,u,v,top,front,side,g=svg){
 F(a,b,u,v,c,front,g);S(c,d,u,v,b,side,g);T(a,b,c,d,v,top,g);
}
shape('rect',{width:720,height:545,fill:grad('bg')});
const ground=shape('g',{'pointer-events':'none','aria-hidden':'true'});
for(let i=0;i<720;i+=32)shape('path',{d:'M'+i+' 0V545',stroke:'#607a6d',opacity:.14,'stroke-width':.45},ground);
for(let i=0;i<550;i+=32)shape('path',{d:'M0 '+i+'H720',stroke:'#607a6d',opacity:.14,'stroke-width':.45},ground);
plane([[-20,-30,-12],[501,-26,-12],[551,66,-12],[505,169,-12],[39,176,-12]],'#445c50',ground,{opacity:.29,filter:'url(#dn-shadow)'});
T(-23,524,-28,166,-10,'#b6bfb0',ground);
F(-23,524,-13,-10,-28,'#a2ad9e',ground);
S(-28,166,-13,-10,524,'#a5b0a3',ground);
T(-19,520,-26,163,-9,'#c9ccc0',ground);
T(3,419,-25,-14,-8,'#849b7f',ground);
T(503,517,4,150,-8,'#869b81',ground);
for(const [x,y] of [[15,-20],[36,-20],[59,-21],[181,-20],[202,-19],[388,-20],[406,-19],[511,23],[511,50],[511,101]]){
 const [a,b]=P(x,y,-7);shape('ellipse',{cx:a,cy:b,rx:5.7,ry:3.3,fill:'#658169'},ground);
}
function glazing(a,b,u,v,y,g,bright=false,num=3){
 F(a-.7,b+.7,u-.5,v+.5,y,'#293333',g);
 F(a,b,u,v,y-.22,grad('pane'),g);
 for(let i=0;i<num;i++){
   const h=(b-a)/num, k=a+i*h;
   F(k+h*.23,k+h*.50,u+.85,v-1,y-.35,i%3===0?'#99a794':'#bec7aa',g,{opacity:bright?.25:.12});
   line([[k+h*.2,y-.5,u+.8],[k+h*.2,y-.5,v-.6]],'#c5ccc1',.44,g,{opacity:.43});
   line([[k+.15,y-.51,u],[k+.15,y-.51,v]],'#202b2a',.91,g);
 }
 line([[b,y-.4,u],[b,y-.4,v]],'#25302d',.9,g);
 line([[a,y-.5,v-.22],[b,y-.5,v-.22]],'#c8d1c5',.45,g,{opacity:.6});
 if(bright)F(a+1.3,b-1.3,u+1,u+4.4,y-.6,'#a9906d',g,{opacity:.75});
}
function glassSide(a,b,u,v,x,g){
 S(a-.8,b+.8,u-.8,v+.8,x,'#44504a',g);
 S(a,b,u,v,x+.1,grad('pane'),g);
 S(a+2,a+(b-a)*.31,u+1,v-1,x+.21,'#93a69b',g,{opacity:.37});
 for(const t of [a+(b-a)*.34,a+(b-a)*.67])
  line([[x+.41,t,u],[x+.41,t,v]],'#1c2927',.73,g);
 line([[x+.52,a,v-.2],[x+.52,b,v-.2]],'#d3d8cd',.44,g,{opacity:.57});
}
function terrace(a,b,z,g){
 T(a,b,0,D,z,'#8a927d',g);
 T(a+5,b-4,9,142,z+.2,grad('wood'),g);
 for(let v=12;v<143;v+=5)line([[a+5,v,z+.32],[b-4,v,z+.32]],'#5e4d3e',.32,g,{opacity:.62});
 const pts=[[a+10,19],[b-9,24],[b-9,50],[b-11,102],[b-11,127],[a+13,135]];
 for(const [x,y] of pts){
   box(x-6,x+6,y-4,y+4,z,z+2,'#acaa85','#8d8872','#777967',g);
   const [px,py]=P(x,y,z+1);
   for(let j=0;j<7;j++){
    const th=j*2.399, k=1+(j%3)*1.8;
    shape('circle',{cx:px+Math.cos(th)*k,cy:py-2.8+Math.sin(th)*k*.55,r:2.8+(j%3)*.65,
      fill:['#789265','#547757','#a5aa75','#c4bc8b','#657f5a','#8f9b65','#e6dec6'][j],stroke:'#617c58','stroke-width':.16},g);
   }
 }
 const x=a+(b-a)*.46, y=57;
 box(x-9,x+9,y-4,y+4,z,z+5.6,'#f1ede0','#beb8a3','#a8a38e',g);
 box(x-10,x-5,y+9,y+15,z,z+4,'#eee8d7','#aaab95','#a3a68e',g);
 box(x+5,x+10,y+9,y+15,z,z+4,'#ece8d6','#abac97','#a7aa91',g);
 line([[x+2,y,z+5],[x+2,y,z+14]],'#624e38',.8,g);
 const cap=Array.from({length:8},(_,i)=>[x+2+10*Math.cos(i*.785398),y+9*Math.sin(i*.785398),z+12]);
 plane(cap,'#ded6bb',g,{stroke:'#ada17f','stroke-width':.45});
 for(let i=0;i<8;i+=2)line([cap[i],[x+2,y,z+13]],'#f7f0db',.55,g);
 box(x-11,x+10,106,113,z,z+4,'#eee9d9','#b2af9c','#a5a18e',g);
 box(x-11,x+10,111,114,z+3.4,z+7,'#e9e3cb','#bba989','#b2a17e',g);
 box(b-4,b,0,D,z,z+5,'#e6e9df','#c4cbbd',grad('side'),g);
 box(a,b,-2,2,z,z+5,'#f8f6e8',grad('white'),'#b9c3b9',g);
 for(let q=a+4;q<b-2;q+=10)line([[q,-2,z+5],[q,-2,z+9]],'#45534a',.48,g);
 line([[a+2,-2,z+9],[b,-2,z+9]],'#46574f',.68,g);
}
function balcony(a,b,z,xEnd,g){
 if(b>xEnd-2)return;
 const y=-15;
 F(a-1,b+1,z+2,z+30,-.45,'#4a4b41',g,{opacity:.52});
 glazing(a+1,b-1,z+4.7,z+32,-1,g,true,Math.ceil((b-a)/7));
 box(a-3,b+3,y,1,z+.2,z+5.2,'#eadfca',grad('white'),'#b7bda9',g);
 F(a-2.5,b+2.5,z+5.3,z+14,y+.05,'#899784',g,{opacity:.22});
 S(y,-1,z+5.3,z+14,b+2.5,'#788d81',g,{opacity:.24});
 for(let x=a-2;x<b+3;x+=7.3)line([[x,y,z+5.25],[x,y,z+14.2]],'#202e2a',.69,g);
 for(let k=y;k<.1;k+=4.5)line([[b+2.5,k,z+5.25],[b+2.5,k,z+14.2]],'#24332d',.67,g);
 line([[a-2.5,y,z+14.2],[b+2.5,y,z+14.2],[b+2.5,0,z+14.2]],'#232e2d',1.18,g);
 line([[a-2.5,y,z+6.2],[b+2.5,y,z+6.2],[b+2.5,0,z+6.2]],'#34453b',.64,g);
 for(const x of [a+5,b-7]){
  box(x-2,x+2,-9,-5,z+5.2,z+7.6,'#a99d81','#867e66','#6d6853',g);
  const [u,v]=P(x,-7,z+8);shape('ellipse',{cx:u,cy:v,rx:2.4,ry:2.4,fill:'#779071'},g);
 }
}
const visual=shape('g',{'pointer-events':'none','aria-hidden':'true'});
for(const f of floors){
 const z=zh(f), width=widths[f], up=f?z+H:podium;
 const fg=shape('g',{},visual);
 S(0,D,z,up,width,f?grad('side'):'#444e45',fg);
 for(let y=9;y<D-12;y+=33)glassSide(y,y+12,z+(f?7:4),up-4,width,fg);
 if(f){
   S(0,D,z+.1,z+4.7,width,grad('white'),fg);
   S(0,D,up-1.8,up-.3,width,'#e2e4d9',fg);
 }else S(0,D,z,z+2,width,'#a6ae9f',fg);
 F(0,width,z,up,0,f?grad(f>=6?'white':'khaki'):grad('podium'),fg);
 if(f){
   for(const [a,b] of [[0,27],[165,186],[204,225],[335,351],[457,476]])
   if(a<width)F(a,Math.min(width,b),z+.8,up-.5,-.05,f>=6?'#babcb0':'#a0a18a',fg,{opacity:.32});
   for(const x of [5,32,169,206,337,371,412,455,477])
    if(x+14<width)glazing(x,Math.min(width-4,x+(x===477?18:16)),z+7,up-4,-.17,fg,x%3===1,2);
   F(0,width,z+.3,z+4.6,-.64,grad('white'),fg);
   line([[0,-.8,z+.4],[width,-.8,z+.4]],'#a7afa0',.7,fg);
   if([1,3,5].includes(f)){
    for(const x of [0,width-4])F(x,x+4,z,up,0,grad('white'),fg);
   }
   balcony(52,151,z,width,fg);balcony(230,325,z,width,fg);
 }else{
   for(let x=14;x<width-15;x+=35)glazing(x,x+17,z+2,up-7,-.15,fg,x%3===0,2);
   glazing(354,379,z+.7,up-4,-.44,fg,true,2);
   glazing(463,488,z+.7,up-4,-.43,fg,true,2);
   F(0,width,0,1.3,-.6,'#87988a',fg);
 }
 if(f<8&&width>widths[f+1])terrace(widths[f+1],width,up,fg);
 if(f===8){
  T(0,width,0,D,up,'#666e70',fg);
  T(3,width-3,4,D-3,up+.1,'#747d7d',fg);
  box(0,width,146,D,up,up+6,'#edeadd','#d9dccf','#aeb9ae',fg);
  box(169,236,64,139,up,up+23,'#707a79',grad('white'),grad('side'),fg);
  box(166,238,62,142,up+23,up+26,'#edecdf','#cbcec3','#b2bbb0',fg);
  T(171,234,66,139,up+26.2,'#717a7c',fg);
  box(91,140,38,61,up,up+7,'#d5d8ca','#969f9a','#778680',fg);
  for(let i=0;i<5;i++)line([[92,37.7,up+i+1.0],[139,37.7,up+i+1.0]],'#767d74',.5,fg);
  for(const x of [42,53,64])box(x,x+2,117,120,up,up+7,'#f3f1e4','#a8b1a9','#87948a',fg);
  box(width-3,width,0,D,up,up+6,'#f0eddc','#d2d7ca',grad('side'),fg);
  box(0,width,-2,2,up,up+6,'#f4f2e6',grad('white'),grad('side'),fg);
  box(0,3,0,D,up,up+6,'#f2eee0','#dedfd3','#c1ccbd',fg);
 }
}
const key=shape('g',{'pointer-events':'none','aria-hidden':'true'});
const guide=shape('text',{x:18,y:23,'font-size':9.2,fill:'#45554c','letter-spacing':1.45,'font-weight':700},key);
guide.textContent='ZIELONE KASKADY / MODEL POGLĄDOWY';
const hits=shape('g',{});
for(const f of [...floors].reverse()){
 const z=zh(f), up=f?z+H:podium, w=widths[f];
 const group=shape('g',{class:'floor-region',role:'button',tabindex:'0','aria-label':'Wybierz '+floorName(f),'aria-pressed':'false','data-f':f},hits);
 const t=shape('title',{},group);t.textContent=floorName(f);
 F(0,w,z,up,0,'transparent',group,{class:'hit'});
 S(0,D,z,up,w,'transparent',group,{class:'hit'});
 const [u,v]=P(0,0,(z+up)*.5);
 shape('rect',{x:u-47,y:v-11,width:31,height:22,rx:2,class:'floor-chip'},group);
 const label=shape('text',{x:u-31.5,y:v+3.9,'font-size':f?13:10,'font-weight':700,'text-anchor':'middle',class:'floor-num'},group);
 label.textContent=f?'0'+f:'P';
}
q('#floor-pills').innerHTML='<button data-f="" type="button" aria-pressed="true">Wszystkie</button>'+floors.map(f=>'<button type="button" data-f="'+f+'" aria-label="'+floorName(f)+'" aria-pressed="false">'+f+'</button>').join('');
const modeButtons=qa('[data-mode]');
modeButtons.forEach(b=>b.addEventListener('click',()=>{layout.dataset.layout=b.dataset.mode;modeButtons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}));
function selectFloor(f){floor.value=f;render()}
qa('[data-f]').forEach(e=>{
 e.addEventListener('click',()=>selectFloor(e.dataset.f));
 if(e.namespaceURI===NS)e.addEventListener('keydown',evt=>{if(evt.key==='Enter'||evt.key===' '){evt.preventDefault();selectFloor(e.dataset.f)}});
});
function render(){
 const mt=q('#area').value,status=q('#status').value,rooms=q('#rooms').value,out=q('#outside').value,sort=q('#sort').value;
 const rt=units.filter(x=>(floor.value===''||String(x.f)===floor.value)&&(!rooms||String(x.rooms)===rooms)&&(!status||x.state===status)&&(!out||x.ext===out)&&
 (!mt||(mt==='small'&&x.size<45)||(mt==='mid'&&x.size>=45&&x.size<65)||(mt==='large'&&x.size>=65)));
 if(sort!=='floor')rt.sort((a,b)=>a[sort]-b[sort]);
 q('#result-count').textContent=rt.length+' '+(rt.length===1?'lokal':'lokali')+(floor.value===''?'':' · '+floorName(Number(floor.value)));
 q('#no-results').hidden=!!rt.length;
 q('#results').innerHTML=rt.map(u=>'<tr><td><strong>'+u.id+'</strong></td><td>'+u.f+'</td><td>'+u.rooms+'</td><td>'+fmt.format(u.size)+' m²</td><td><span class="status '+u.state+'">'+states[u.state]+'</span></td><td><button type="button" data-unit="'+u.id+'" aria-label="Karta lokalu '+u.id+'">Karta ↗</button></td></tr>').join('');
 qa('[data-f]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.f===floor.value)));
}
filters.addEventListener('change',render);q('#sort').addEventListener('change',render);
filters.addEventListener('submit',e=>e.preventDefault());filters.addEventListener('reset',()=>{q('#sort').value='floor';requestAnimationFrame(render)});
const dialog=q('#unit'), gallery=q('#viewer');let active=null,opener=null;
function cards(u){return [['Kondygnacja',floorName(u.f)],['Powierzchnia',fmt.format(u.size)+' m²'],['Liczba pokoi',u.rooms],[u.ext,fmt.format(u.extra)+' m²'],['Status w demo',states[u.state]],['Cena przykładowa',money(u.price)]]}
q('#results').addEventListener('click',e=>{
 const b=e.target.closest('button[data-unit]');if(!b)return;
 active=units.find(u=>u.id===b.dataset.unit);if(!active)return;
 opener=b;q('#unit-title').textContent='Mieszkanie '+active.id;
 q('#unit-details').innerHTML='<dl class="unit-grid">'+cards(active).map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>';
 q('#save-note').textContent='To nie jest rezerwacja.';
 dialog.showModal();
});
dialog.addEventListener('close',()=>opener?.focus());
q('#save-unit').addEventListener('click',()=>{if(!active)return;try{localStorage.setItem('tarasy-dnipra-zapisany-lokal',active.id);q('#save-note').textContent='Zapisano '+active.id+' na tym urządzeniu. Nie utworzono rezerwacji.'}catch{q('#save-note').textContent='Przeglądarka zablokowała zapis. Możesz pobrać kartę.'}});
q('#download-card').addEventListener('click',()=>{
 if(!active)return;
 const html='<!doctype html><meta charset="utf-8"><title>Karta '+active.id+'</title><style>body{font:18px system-ui;max-width:720px;margin:3rem auto;padding:1rem}td,th{padding:.45rem 1rem;border-bottom:1px solid #ccc;text-align:left}h1{font:2.5rem Georgia;color:#805819}button{padding:.55rem}@media print{button{display:none}}</style><p>ZIELONE KASKADY / DEMO</p><h1>Mieszkanie '+active.id+'</h1><table>'+cards(active).map(([k,v])=>'<tr><th>'+k+'</th><td>'+v+'</td></tr>').join('')+'</table><p>Dane i cena fikcyjne. Karta informacyjna, nie oferta i nie dokumentacja projektowa.</p><button onclick="window.print()">Drukuj / zapisz PDF</button>';
 const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='Tarasy-Dnipra-'+active.id+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1200);
});
let galOpener;
qa('[data-gallery]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();galOpener=a;const img=q('img',gallery);img.src=a.href;img.alt=q('img',a).alt;gallery.showModal()}));
gallery.addEventListener('close',()=>galOpener?.focus());
render();
