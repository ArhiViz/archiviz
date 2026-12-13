document.querySelectorAll('[data-print-case]').forEach(section=>{
 const versions=[...section.querySelectorAll('[data-version]')], details=[...section.querySelectorAll('.dd-detail')];
 const status=section.querySelector('[data-print-status]'), before=section.querySelector('.dd-before'), after=section.querySelector('.dd-after'), point=section.querySelector('.dd-point'), lens=section.querySelector('[data-detail-lens]');
 function view(mode){
  section.dataset.state=mode;
  versions.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.version===mode)));
  before.setAttribute('aria-hidden',String(mode!=='before'));
  after.setAttribute('aria-hidden',String(mode!=='after'));
  status.textContent=mode==='after'?"After: full frame of the uploaded version for printing.":"Before: intentionally reduced and slightly softened preview.";
  if(mode==='before'){point.hidden=lens.hidden=true;details.forEach(b=>b.setAttribute('aria-pressed','false'));}
 }
 versions.forEach(b=>b.addEventListener('click',()=>view(b.dataset.version)));
 details.forEach(b=>b.addEventListener('click',()=>{
  view('after');
  details.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  point.style.setProperty('--x',b.dataset.x+'%'); point.style.setProperty('--y',b.dataset.y+'%');
  lens.style.setProperty('--bx',b.dataset.bx); lens.style.setProperty('--by',b.dataset.by);
  point.hidden=lens.hidden=false;
 }));
});
