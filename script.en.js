// Меню, фільтри портфоліо та перегляд фотографій.
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nawigacja');
if (menu && nav) {
  document.documentElement.classList.add('has-menu');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
}
const offersNav=nav?.querySelector('.offer-nav');
if(offersNav){
  const trigger=offersNav.querySelector('summary');
  document.addEventListener('click',event=>{
    if(!offersNav.contains(event.target)||event.target.closest('.offer-nav-list a'))offersNav.open=false;
  });
  document.addEventListener('keydown',event=>{
    if(event.key!=='Escape'||!offersNav.open)return;
    event.preventDefault();event.stopPropagation();offersNav.open=false;trigger.focus();
  },true);
}
const toolsBar = document.querySelector('.portfolio-tools');
if (toolsBar) {
  toolsBar.hidden = false;
  const buttons = Array.from(toolsBar.querySelectorAll('button[data-filter]'));
  const search = toolsBar.querySelector('.project-search');
  const sort = toolsBar.querySelector('.project-sort');
  const grid = document.querySelector('.portfolio-grid');
  const cards = Array.from(grid.querySelectorAll('.project'));
  const simplify = v => v.toLocaleLowerCase('pl').replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  const title = card => card.querySelector('h3').textContent;
  let cat = 'all';
  function renderPortfolio() {
    const term = simplify(search.value);
    const order = [...cards];
    if (sort.value !== 'featured') order.sort((a,b) => title(a).localeCompare(title(b),'pl') * (sort.value==='za'?-1:1));
    const limit = cat==='all' && !term && sort.value==='featured' ? (Number(grid.dataset.previewLimit)||Infinity) : Infinity;
    let visible=0;
    for (const card of order) {
      card.hidden = (card.hasAttribute('data-tour-only') && cat!=='360') || (cat !== 'all' && !card.dataset.cat.split(/\s+/).includes(cat)) || !simplify(card.textContent).includes(term);
      if(!card.hidden && visible >= limit) card.hidden=true;
      if(!card.hidden) visible++;
      grid.append(card);
    }
    document.querySelector('.portfolio-empty').hidden=visible!==0;
    document.querySelector('#liczba').textContent="Number of visible projects: "+visible;
  }
  for(const button of buttons)button.addEventListener('click',()=>{
    cat=button.dataset.filter; buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderPortfolio();
  });
  search.addEventListener('input',renderPortfolio);
  sort.addEventListener('change',renderPortfolio);
  renderPortfolio();
}
const viewer = document.querySelector('dialog.viewer');
if (viewer && typeof viewer.showModal === 'function') {
  document.querySelectorAll('[data-image]').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const image = viewer.querySelector('img');
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    viewer.showModal();
  }));
}

// Subtle breeze restricted to the foreground tree in the top-right of the hero.
const cover = document.querySelector('.dusk-hero');
const scene = cover?.querySelector('.dusk-scene');
const effect = scene?.querySelector('.dusk-motion');
const still = cover?.querySelector('.hero-img');
const ctx = effect?.getContext('2d');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
if (cover && scene && effect && still && ctx) {
  const x=1460,y=0,w=588,h=465;
  const makeLayer=()=>Object.assign(document.createElement('canvas'),{width:w,height:h});
  const crown=makeLayer(), moving=makeLayer();
  const cp=crown.getContext('2d'), wp=moving.getContext('2d');
  const mask=new Image(), flame=new Image(), logs=new Image();
  mask.src='assets/hero-tree-mask-v55.webp';
  flame.src='assets/hero-fire-206890.webp';
  logs.src='assets/hero-firewood.webp';
  let ready=false,visible=false,raf=0,last=-Infinity;
  function traceLeaves(){
    if(!still.naturalWidth)return;
    cp.drawImage(still,x,y,w,h,0,0,w,h);ready=true;
  }
  function fireplace(t,sx,sy){
    ctx.save();ctx.scale(sx,sy);
    const pulse=.115+.03*Math.sin(t*7)+.018*Math.sin(t*13);
    const glow=ctx.createRadialGradient(1300,925,3,1300,925,66);
    glow.addColorStop(0,'rgba(255,144,65,'+pulse+')');glow.addColorStop(1,'rgba(255,144,65,0)');
    ctx.fillStyle=glow;ctx.fillRect(1234,859,132,132);
    ctx.beginPath();ctx.rect(1229,841,140,93);ctx.clip();
    if(logs.naturalWidth)ctx.drawImage(logs,1255,906,90,29);
    if(flame.naturalWidth){
      const step=reduce.matches?49:(t*20)%184, n=Math.floor(step), mix=Math.max(0,(step-177)/7);
      const frame=(i,a)=>{
        ctx.globalAlpha=a*.94;
        ctx.drawImage(flame,(i%12)*160,Math.floor(i/12)*74,160,74,1247,854,109,80);
      };
      frame(n,1-mix);if(mix>0)frame(n-177,mix);
    }
    ctx.restore();
  }
  function fit(){
    const box=scene.getBoundingClientRect(), dpr=Math.min(devicePixelRatio||1,1.5);
    effect.width=Math.round(box.width*dpr); effect.height=Math.round(box.height*dpr);
  }
  function paint(time){
    const t=time/1000;
    ctx.clearRect(0,0,effect.width,effect.height);
    if(!ready||!effect.width||!effect.height)return;
    const sx=effect.width/2048,sy=effect.height/1120;
    fireplace(t,sx,sy);
    if(reduce.matches||!mask.naturalWidth)return;
    wp.clearRect(0,0,w,h);
    const band=6;
    for(let j=0;j<h;j+=band){
      const k=Math.min(band,h-j), v=j/h;
      const drift=(2.7*Math.sin(t*1.46-v*3.1)+1.55*Math.sin(t*2.18+v*4.4))*(.62+v*.45);
      const bend=1.65*Math.sin(t*1.56-v*4.5)*(v+.28);
      wp.drawImage(crown,0,j,w,k,drift,j+bend,w,k+0.9);
    }
    wp.globalCompositeOperation='destination-in';wp.drawImage(mask,0,0);wp.globalCompositeOperation='source-over';
    ctx.drawImage(moving,x*sx,y*sy,w*sx,h*sy);
  }
  function tick(now){
    raf=0;
    if(!visible||document.hidden||reduce.matches||!ready)return;
    if(now-last>=33){paint(now);last=now;}
    raf=requestAnimationFrame(tick);
  }
  function refresh(){
    if(raf)cancelAnimationFrame(raf);raf=0;last=-Infinity;
    if(visible&&!document.hidden&&!reduce.matches&&ready)raf=requestAnimationFrame(tick);
    else if(ready&&visible&&reduce.matches)paint(0);
    else ctx.clearRect(0,0,effect.width,effect.height);
  }
  function loadHero(){traceLeaves();fit();refresh();}
  still.addEventListener('load',loadHero);
  [mask,flame,logs].forEach(img=>img.addEventListener('load',refresh));
  if(still.complete&&still.naturalWidth)loadHero();
  new ResizeObserver(()=>{fit();refresh();}).observe(scene);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh();}).observe(scene);
  document.addEventListener('visibilitychange',refresh);
  reduce.addEventListener('change',refresh);
}

// Deliberate section jumps, without changing normal wheel, touch or keyboard scrolling.
let scrollFrame=0, pendingProcess=null;
function processArrival(phase){
  if(pendingProcess)pendingProcess.dispatchEvent(new CustomEvent('process-navigation',{detail:phase}));
}
function cancelScroll(){
  if(!scrollFrame)return;
  cancelAnimationFrame(scrollFrame);scrollFrame=0;
  processArrival('cancel');pendingProcess=null;
}
for(const type of ['wheel','touchstart','pointerdown','keydown','popstate'])window.addEventListener(type,cancelScroll,{passive:true});
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]');
  if(!link||link.classList.contains('skip')||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||reduce.matches)return;
  const hash=link.getAttribute('href');
  if(hash.length<2)return;
  const target=document.getElementById(hash.slice(1));if(!target)return;
  event.preventDefault();cancelScroll();
  pendingProcess=hash==="#proces"?target:null;processArrival("start");
  const start=window.scrollY, gap=(document.querySelector('.header')?.getBoundingClientRect().height||62)+14;
  const end=Math.min(Math.max(0,target.getBoundingClientRect().top+start-gap),document.documentElement.scrollHeight-innerHeight);
  const duration=Math.min(1480,Math.max(900,820+Math.abs(end-start)*.25));
  const begin=performance.now();
  function move(now){
    const t=Math.min(1,(now-begin)/duration);
    const eased=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    window.scrollTo({top:start+(end-start)*eased,behavior:'instant'});
    if(t<1)scrollFrame=requestAnimationFrame(move);
    else{scrollFrame=0;if(location.hash!==hash)history.pushState(null,'',hash);target.setAttribute('tabindex','-1');target.focus({preventScroll:true});processArrival('arrive');pendingProcess=null;}
  }
  scrollFrame=requestAnimationFrame(move);
});

// A marker reaches each step, holds it for a second, then continues to the next.
const processSection=document.querySelector('.process-stage');
if(processSection&&'IntersectionObserver' in window){
  const flow=processSection.querySelector('.process-flow');
  const track=processSection.querySelector('.process-track');
  const arrow=processSection.querySelector('.trace-arrow');
  const cards=[...processSection.querySelectorAll('.process-step')];
  let raf=0, start=0, visible=false, indexShown=-1, lastPassed=-1, positions=[], length=0, vertical=false, finished=false, navigating=false;
  function active(index, passed){
    if(indexShown===index&&lastPassed===passed)return;
    for(const [i,card] of cards.entries()){
      card.classList.toggle('is-current',i===index);
      card.classList.toggle('is-passed',i<=passed);
    }
    indexShown=index;lastPassed=passed;
  }
  function measure(){
    const t=track.getBoundingClientRect();
    vertical=t.height>t.width;
    length=vertical?t.height:t.width;
    positions=cards.map(card=>{
      const p=card.querySelector('.step-pin').getBoundingClientRect();
      return vertical?p.top+p.height/2-t.top:p.left+p.width/2-t.left;
    });
  }
  function place(pos){
    track.style.setProperty('--arrow-pos',pos+'px');
    track.style.setProperty('--arrow-progress',Math.min(1,Math.max(0,pos/(length||1))));
  }
  function reset(){
    cancelAnimationFrame(raf);raf=0;start=0;finished=false;active(-1,-1);place(0);track.style.setProperty('--arrival',0);
    processSection.classList.remove('sequence-running','sequence-done');
  }
  function update(ms){
    if(!visible||document.hidden||reduce.matches){raf=0;return;}
    if(!start)start=ms;
    let elapsed=ms-start, previous=0;
    for(const [i,destination] of positions.entries()){
      const travel=i===0?380:590, hold=1000;
      if(elapsed<travel+hold){
        const progress=Math.min(1,elapsed/travel);
        const ease=progress*.16 + progress*progress*(3-2*progress)*.84;
        place(previous+(destination-previous)*Math.min(1,ease));
        const arrived=elapsed>=travel;
        track.style.setProperty('--arrival',arrived?1:0);
        active(arrived?i:-1,i-1);
        raf=requestAnimationFrame(update);return;
      }
      elapsed-=travel+hold;previous=destination;
    }
    place(positions.at(-1));active(cards.length-1,cards.length-2);finished=true;raf=0;
    processSection.classList.add('sequence-done');
  }
  function play(){
    if(navigating||!visible||document.hidden||reduce.matches||raf||finished)return;
    measure();if(!length)return;
    processSection.classList.add('sequence-running');
    raf=requestAnimationFrame(update);
  }
  const obs=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(visible)play();else reset();
  },{rootMargin:'0px 0px -10% 0px'});
  obs.observe(track);
  processSection.addEventListener('process-navigation',event=>{
    navigating=event.detail==='start';
    if(navigating){reset();return;}
    if(event.detail==='arrive'){
      const r=track.getBoundingClientRect();
      visible=r.bottom>=0&&r.top<innerHeight;
      reset();
    }
    play();
  });
  new ResizeObserver(measure).observe(flow);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();else play();});
  reduce.addEventListener('change',()=>{reset();play();});
}
// Only the blueprint lines react to the cursor; existing particles keep their own paths.
const blueprintPointer={x:0,y:0,active:false};
const blueprintMotion=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
window.addEventListener('pointermove',ev=>{
  if(ev.pointerType==='mouse'&&blueprintMotion.matches)Object.assign(blueprintPointer,{x:ev.clientX,y:ev.clientY,active:true});
},{passive:true});
const parkBlueprint=()=>{blueprintPointer.active=false};
document.documentElement.addEventListener('pointerleave',parkBlueprint);
window.addEventListener('blur',parkBlueprint);
blueprintMotion.addEventListener('change',parkBlueprint);
// Blueprint network: independent patterns per section, matching the portfolio reference.
for(const [index,layer] of [...document.querySelectorAll('.living-lines')].entries()){
  const paint=layer.getContext('2d'); if(!paint)continue;
  let width=0,height=0,ratio=1,id=0,lastPaint=0,visible=true,points=[];
  const seed=(i,m)=>((Math.sin((i+1+31*index)*m)*10000)%1+1)%1;
  function size(){
    ({width,height}=layer.getBoundingClientRect());if(!width||!height)return;
    ratio=Math.min(devicePixelRatio||1,1.35);
    layer.width=Math.ceil(width*ratio);layer.height=Math.ceil(height*ratio);
    points=Array.from({length:Math.max(15,Math.min(51,Math.round(width*height/21000)))},(_,i)=>({
      x:width*seed(i,12.9898),y:height*seed(i,71.987),a:seed(i,5.183)*42+10,b:seed(i,9.221)*34+12,p:seed(i,8.312)*6.28,s:.23+seed(i,6.14)*.29}));
  }
  function draw(now){
    if(!width||!height)return;
    paint.setTransform(ratio,0,0,ratio,0,0);paint.clearRect(0,0,width,height);
    const off=(now*.013)%57;paint.lineWidth=.6;paint.strokeStyle='rgba(87,155,204,.16)';paint.beginPath();
    for(let x=-height;x<width+70;x+=57){paint.moveTo(x+off,height);paint.lineTo(x+height*.59+off,0);}
    for(let y=off;y<height;y+=57){paint.moveTo(0,y);paint.lineTo(width,y);}paint.stroke();
    const bounds=layer.getBoundingClientRect();
    const mx=blueprintPointer.x-bounds.left,my=blueprintPointer.y-bounds.top;
    const active=blueprintPointer.active&&mx>=0&&my>=0&&mx<width&&my<height;
    const cloud=points.map(p=>{
      const x=p.x+Math.sin(now*.001*p.s+p.p)*p.a,y=p.y+Math.cos(now*.001*p.s+p.p)*p.b;
      const d=Math.hypot(mx-x,my-y);
      const pull=active&&d<116?.26*(1-d/116):0;
      p.dx=(p.dx||0)*.71+(mx-x)*pull*.29;
      p.dy=(p.dy||0)*.71+(my-y)*pull*.29;
      return [x+p.dx,y+p.dy,x,y];
    });
    const reach=Math.max(138,Math.min(250,width*.19));
    const nearby=[];
    cloud.forEach(([x,y,baseX,baseY],i)=>{
      for(let j=i+1;j<cloud.length;j++){
        const [u,v,baseU,baseV]=cloud[j],d=Math.hypot(u-x,v-y);if(d>=reach)continue;
        const a=1-d/reach;paint.strokeStyle='rgba(118,208,248,'+(a*.52)+')';
        paint.beginPath();paint.moveTo(x,y);paint.lineTo(u,v);paint.stroke();
        if((i*3+j)%7===0&&Math.hypot(baseU-baseX,baseV-baseY)<reach){
          const f=(now*.00016+i*.17+j*.09)%1;
          paint.fillStyle='rgba(168,237,255,'+(a*.74)+')';paint.beginPath();paint.arc(baseX+(baseU-baseX)*f,baseY+(baseV-baseY)*f,1.25,0,Math.PI*2);paint.fill();
        }
        if(active&&d>8){
          const t=Math.max(.12,Math.min(.88,((mx-x)*(u-x)+(my-y)*(v-y))/(d*d)));
          const px=x+(u-x)*t,py=y+(v-y)*t,distance=Math.hypot(px-mx,py-my);
          if(distance<61)nearby.push({px,py,distance,x,y,u,v,t});
        }
      }
      paint.fillStyle='#78b7e5a0';paint.beginPath();paint.arc(baseX,baseY,1.25,0,Math.PI*2);paint.fill();
    });
    if(active){
      // Catch the underlying drafting grid too, even where network nodes are sparse.
      const level=Math.round((my-off)/57)*57+off;
      if(Math.abs(level-my)<40)nearby.push({px:mx,py:level,distance:Math.abs(level-my),grid:true});
    }
    nearby.sort((p,q)=>p.distance-q.distance).slice(0,3).forEach(({px,py,distance,grid})=>{
      const strength=1-distance/64;
      const bend=(grid?.36:.52)*strength;
      const x=px+(mx-px)*bend,y=py+(my-py)*bend;
      paint.strokeStyle='rgba(101,244,234,'+(.55*strength)+')';paint.lineWidth=.8;
      paint.beginPath();paint.moveTo(px,py);paint.quadraticCurveTo(px+(x-px)*.74,py,x,y);paint.stroke();

    });

  }
  function frame(now){if(!visible||document.hidden||reduce.matches){id=0;return;}
    if(now-lastPaint>40){lastPaint=now;draw(now);}id=requestAnimationFrame(frame);
  }
  function refresh(){if(id)cancelAnimationFrame(id);id=0;size();draw(0);if(visible&&!document.hidden&&!reduce.matches)id=requestAnimationFrame(frame);}
  new ResizeObserver(refresh).observe(layer);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;refresh();}).observe(layer);
  reduce.addEventListener('change',refresh);document.addEventListener('visibilitychange',refresh);refresh();
}

// Keep quote links navigable with keyboard, mouse, and open-in-new-tab.
function inquiryLink(offer, details={}) {
  return "kontakt.en.html?"+new URLSearchParams({oferta:offer,...details})+'#zapytanie';
}

// The quantity controls, preview options and email quote use the same pricing state.
const plans = document.querySelector('.plans-stage');
if (plans) {
  const pick = (s) => plans.querySelector(s);
  const number = pick('#plan-qty'), slider = pick('#plan-range');
  const unitNode = pick('#plan-unit'), totalNode = pick('#plan-total');
  const minus = pick('#plan-minus'), plus = pick('#plan-plus');
  const labels = pick('#plan-room-labels'), furniture = pick('#plan-furniture'), remarks=pick('#plan-remarks');
  const tiers = [...plans.querySelectorAll('[data-plan-tier]')];
  const minimum=10, unit=80;
  let count=minimum;
  const money=window.archivizUSDMoney;
  const plural=n=>n===1?"apartment":"apartments";
  const packageLink=pick('#plan-package-mail');
  packageLink.addEventListener('click',()=>{
    try {
      sessionStorage.removeItem('archiviz.planRemarks');
      const note=remarks.value.trim().slice(0,480);
      if(note)sessionStorage.setItem('archiviz.planRemarks',JSON.stringify({url:packageLink.href,note}));
    } catch {}
  });
  function paintLinks() {
    const options={meble:furniture.checked?'1':'0',nazwy:labels.checked?'1':'0'};
    pick('#plan-single-mail').href=inquiryLink('plan-single',options);
    packageLink.href=inquiryLink('plan-package',{liczba:count,...options});
    pick('.plan-labels').hidden=!labels.checked;
    const art=pick('.plan-single-art');
    art.classList.toggle('is-unfurnished',!furniture.checked);
    art.querySelector('.plan-unfurnished').hidden=furniture.checked;
    art.setAttribute('aria-label',"Example of 3D projection of an apartment with a terrace "+(furniture.checked?'z umeblowaniem':"without furniture"));
  }
  function update(n, syncInput=true, animate=true) {
    if(!Number.isFinite(n))n=count;
    const prev=count;
    count=Math.max(minimum,Math.min(999,Math.round(n)));
    const rangeMax=Math.max(100,count,Number(slider.max));
    slider.max=String(rangeMax);
    slider.value=String(count);
    slider.style.setProperty('--range-fill',(100*(count-minimum)/(rangeMax-minimum))+'%');
    slider.setAttribute('aria-valuetext',count+' '+plural(count));
    const maxLabel=pick('[data-range-max]');
    maxLabel.textContent=String(rangeMax);
    pick('.plan-ticks').style.setProperty('--tick50',(100*(50-minimum)/(rangeMax-minimum))+'%');
    pick('.plan-ticks').style.setProperty('--tick30',(100*(30-minimum)/(rangeMax-minimum))+'%');
    if(syncInput)number.value=String(count);
    minus.disabled=count===minimum; plus.disabled=count===999;
    tiers.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.planTier)===count)));
    pick('#plan-total-label').textContent=count+' '+plural(count);
    unitNode.textContent=money(unit); totalNode.textContent=window.archivizUSDFormat(count*window.archivizUSDPrice(unit));
    if(animate&&prev!==count&&!reduce.matches&&typeof totalNode.animate==='function'){
      totalNode.getAnimations().forEach(x=>x.cancel());
      totalNode.animate([{opacity:.63,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:270,easing:'ease-out'});
    }
    paintLinks();
  }
  slider.addEventListener('input',()=>update(Number(slider.value)));
  number.addEventListener('input',()=>{if(number.value&&number.validity.valid)update(Number(number.value),false);});
  number.addEventListener('change',()=>update(number.value?Number(number.value):count));
  minus.addEventListener('click',()=>update(count-1));
  plus.addEventListener('click',()=>update(count+1));
  tiers.forEach(b=>b.addEventListener('click',()=>update(Number(b.dataset.planTier))));
  [labels,furniture,remarks].forEach(e=>e.addEventListener('input',paintLinks));
  update(minimum,true,false);
}

for(const card of document.querySelectorAll('[data-tour-card]')){
  const choices=[...card.querySelectorAll('[data-tour-scene]')];
  const panes=[...card.querySelectorAll('[data-tour-pane]')];
  choices.forEach((b,i)=>b.addEventListener('click',()=>{
    panes.forEach((p,j)=>{p.hidden=i!==j;});
    choices.forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));
    card.querySelector('[data-tour-current]').textContent=panes[i].getAttribute('aria-label');
  }));
}
let activeFilm=null;
for(const card of document.querySelectorAll('[data-film-card]')){
  const player=card.querySelector('.film-player'), button=card.querySelector('.film-play'), frames=[...card.querySelectorAll('.film-frame')];
  let index=0, timer=0;
  function show(i){index=i;frames.forEach((f,j)=>f.classList.toggle('is-film-frame',j===i));}
  function stop(){
    if(timer)clearInterval(timer);
    timer=0;player.classList.remove('is-playing');button.setAttribute('aria-pressed','false');
    button.setAttribute('aria-label',"Play animated preview: "+button.dataset.filmName);
    if(activeFilm===stop)activeFilm=null;
  }
  button.addEventListener('click',()=>{
    if(timer){stop();return;}
    activeFilm?.();activeFilm=stop;
    show((index+1)%frames.length);
    button.setAttribute('aria-pressed','true');button.setAttribute('aria-label',"Stop animated preview: "+button.dataset.filmName);
    player.classList.add('is-playing');
    timer=setInterval(()=>show((index+1)%frames.length),2000);
  });
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)stop();}).observe(player);
}
for(const card of document.querySelectorAll('[data-card-calc]')){
  const qty=card.querySelector('input[type="number"]'), isBundle=card.dataset.cardCalc==='bundle';
  const actions=[...card.querySelectorAll('[data-card-adjust]')], presets=[...card.querySelectorAll('[data-card-preset]')];
  const template=card.querySelector('#card-with-template'), options=[...card.querySelectorAll('.bundle-options input')], mail=card.querySelector('[data-card-mail]');
  let count=30;
  const money=window.archivizUSDMoney;
  function paint(value=count,sync=true){
    const previous=count;
    count=Number.isFinite(value)?Math.min(999,Math.max(1,Math.round(value))):count;
    if(sync)qty.value=String(count);
    actions[0].disabled=count===1;actions[1].disabled=count===999;
    presets.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.cardPreset)===count)));
    if(isBundle){
      mail.href=inquiryLink('cards-package',{liczba:count,zakres:options.map(x=>x.checked?'1':'0').join('')});
    }else{
      const addition=template.checked?400:0,subtotal=count*window.archivizUSDPrice(35),total=subtotal+window.archivizUSDPrice(addition);
      const small=card.querySelector('#card-count-total'),sum=card.querySelector('#card-grand-total');
      small.textContent=count+' '+(count===1?"sheet":count%10>=2&&count%10<=4&&!(count%100>=12&&count%100<=14)?"sheets":"sheets");
      card.querySelector('#card-subtotal').textContent=window.archivizUSDFormat(subtotal);
      card.querySelector('#card-template-price').textContent=addition?money(addition):"no new template";
      sum.textContent=window.archivizUSDFormat(total);
      if(previous!==count&&!reduce.matches){sum.getAnimations().forEach(x=>x.cancel());sum.animate([{opacity:.55},{opacity:1}],{duration:280});}
      mail.href=inquiryLink('cards',{liczba:count,szablon:template.checked?'1':'0'});
    }
  }
  actions.forEach(b=>b.addEventListener('click',()=>paint(count+Number(b.dataset.cardAdjust))));
  qty.addEventListener('input',()=>{if(qty.value&&qty.validity.valid)paint(Number(qty.value),false);});
  qty.addEventListener('change',()=>paint(qty.value?Number(qty.value):count));
  presets.forEach(b=>b.addEventListener('click',()=>paint(Number(b.dataset.cardPreset))));
  [template,...options].filter(Boolean).forEach(e=>e.addEventListener('input',()=>paint()));
  paint();
}

const extraButtons=[...document.querySelectorAll('[data-extra-price]')];
const extraQuote=document.querySelector('.extras-quote');
if(extraQuote&&extraButtons.length){
  const totalNode=extraQuote.querySelector('[data-extras-total]');
  const extraMail=extraQuote.querySelector('[data-extras-mail]');
  for(const button of extraButtons){
    button.addEventListener('click',()=>{
      const selected=button.getAttribute('aria-pressed')!=='true';
      button.setAttribute('aria-pressed',String(selected));
      button.setAttribute('aria-label',(selected?"Remove from valuation: ":"Add to the valuation: ")+button.dataset.extraName);
      button.textContent=selected?"Remove from quote":"Add to quote";
      const choices=extraButtons.filter(x=>x.getAttribute('aria-pressed')==='true');
      extraQuote.hidden=choices.length===0;
      const total=choices.reduce((sum,x)=>sum+window.archivizUSDPrice(x.dataset.extraPrice),0);
      totalNode.textContent=window.archivizUSDFormat(total);
      const list=extraQuote.querySelector('[data-extras-list]');
      list.replaceChildren(...choices.map(choice=>{
        const item=document.createElement('li');
        item.textContent=choice.dataset.extraName;
        return item;
      }));
      extraMail.href=inquiryLink('extras',{uslugi:choices.map(x=>x.dataset.extraId).join(',')});
    });
  }
}

const floatingHeader=document.querySelector('.cover-header');
if(floatingHeader){
  const paintHeader=()=>floatingHeader.classList.toggle('is-scrolled',window.scrollY>24);
  window.addEventListener('scroll',paintHeader,{passive:true});paintHeader();
}
for(const slider of document.querySelectorAll('.compare-range')){
  const sliderBox=slider.closest('.quality-compare');
  const paint=()=>{
    sliderBox.style.setProperty('--split',slider.value+'%');
    slider.setAttribute('aria-valuetext',slider.value+"% of staff before improvement, "+(100-Number(slider.value))+"% after improvement");
  };
  slider.addEventListener('input',paint);paint();
}


document.querySelectorAll('[data-office-story]').forEach((story) => {
  const stage = story.querySelector('#office-story-stage');
  const shots = [...story.querySelectorAll('[data-office-frame]')];
  const buttons = [...story.querySelectorAll('[data-office-next]')];
  const controls = story.querySelector('[data-office-controls]');
  const play = story.querySelector('[data-office-play]');
  let current = 0, timer = null;
  const show = (index) => {
    current = index;
    shots.forEach((shot,i) => { shot.hidden = i !== index; });
    buttons.forEach((button,i) => button.setAttribute('aria-pressed',String(i===index)));
  };
  const stop = () => {
    if(timer!==null)window.clearInterval(timer);
    timer=null;
    play.textContent="⁇ Play sequence";
    stage.setAttribute('aria-live','polite');
  };
  controls.hidden=false;
  play.hidden=false;
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{stop();show(i);}));
  play.addEventListener('click',()=>{
    if(timer!==null){stop();return;}
    show(0);
    play.textContent='Ⅱ Wstrzymaj';
    stage.setAttribute('aria-live','off');
    timer=window.setInterval(()=>{
      if(current===shots.length-1){stop();return;}
      show(current+1);
    },4200);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
});
