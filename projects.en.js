const caseViewer=document.querySelector('.case-viewer');
if(caseViewer&&typeof caseViewer.showModal==='function'){
  for(const a of document.querySelectorAll('[data-case-image]'))a.addEventListener('click',ev=>{
    if(ev.metaKey||ev.ctrlKey||ev.altKey||ev.shiftKey)return;
    const image=caseViewer.querySelector('img');
    ev.preventDefault();image.alt=a.querySelector('img')?.alt||"Visualisation of the project";image.src=a.href;
    caseViewer.showModal();
  });
  caseViewer.addEventListener('click',ev=>{if(ev.target===caseViewer)caseViewer.close()});
}
for(const group of document.querySelectorAll('[data-switch]')){
  const buttons=[...group.querySelectorAll('button[data-state]')], panes=[...group.querySelectorAll('[data-panel]')];
  function select(index,focus){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));panes.forEach((p,j)=>{p.hidden=j!==index});if(focus)buttons[index].focus();}
  buttons.forEach((b,i)=>{
    b.addEventListener('click',()=>select(i,false));
    b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select((i+buttons.length+(e.key==='ArrowRight'?1:-1))%buttons.length,true)}});
  });
  if(buttons.length)select(0,false);
}


// A direct tour link stays aligned while preceding gallery media settles.
const tourHash=location.hash;
const linkedTour=['#spacery-kuula','#spacer-parter','#spacer-pietro'].includes(tourHash) ? document.getElementById(tourHash.slice(1)) : null;
if(linkedTour){
  const stage=linkedTour.closest('.case-content');
  const stopTourAlign=new AbortController();
  const alignTour=()=>{
    if(location.hash===tourHash)linkedTour.scrollIntoView({behavior:'instant',block:'start'});
  };
  const observer=new ResizeObserver(alignTour);
  const stop=()=>{observer.disconnect();stopTourAlign.abort();};
  for(const name of ['wheel','touchstart','pointerdown','keydown','hashchange']){
    window.addEventListener(name,stop,{once:true,passive:true,signal:stopTourAlign.signal});
  }
  observer.observe(stage);
  alignTour();
  window.addEventListener('load',alignTour,{once:true,signal:stopTourAlign.signal});
  setTimeout(stop,2600);
}

for(const box of document.querySelectorAll('[data-case-compare]')){
 const range=box.querySelector('input[type="range"]');
 const paint=()=>{
   box.style.setProperty('--split',range.value+'%');
   range.setAttribute('aria-valuetext',range.value+'% widoku elewacji, '+(100-Number(range.value))+'% wizualizacji referencyjnej');
 };
 range.addEventListener('input',paint);paint();
}
