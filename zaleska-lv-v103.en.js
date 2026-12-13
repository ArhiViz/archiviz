const lvEraButtons=[...document.querySelectorAll('[data-lv-era]')];
const lvCast=[...document.querySelectorAll('[data-lv-cast]')];
lvEraButtons.forEach(btn=>btn.addEventListener('click',()=>{
 const era=btn.dataset.lvEra;
 lvEraButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 for(const person of lvCast){
  const img=person.querySelector('img');
  const label=person.dataset.lvName+' · '+(era==='po'?"20 years later":"The beginning of history");
  const src='assets/projects/zaleska-lv/'+person.dataset.lvCast+'-'+era+'.webp';
  const caption=person.parentElement.querySelector('[data-lv-caption]'); if(caption) caption.textContent=caption.dataset[era];
  img.src=src;img.alt=label;person.href=src;person.setAttribute('aria-label',label+" - enlarge");
 }
}));


for(const full of document.querySelectorAll('.lv-film-item video,.lv-micro-shot video,.lv-stage-video video')){
 full.addEventListener('play',()=>{
  for(const other of document.querySelectorAll('.lv-film-item video,.lv-micro-shot video,.lv-stage-video video'))if(other!==full)other.pause();
 });
}
