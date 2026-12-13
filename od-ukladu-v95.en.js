const layoutBtns=[...document.querySelectorAll('[data-layout-step]')];
const layoutPlay=document.getElementById('layout-play');
const layoutFrame=document.getElementById('layout-frame');
const layoutImages=[...layoutFrame.querySelectorAll('img')];
const layoutLabels=["Empty Layout","Installation","Ready interior"];
const layoutDesc=[
"The empty interior shows the layout of the walls, passages, glazings and terraces without the furniture covering them.",
"There are permanent elements: a string of lockers, an island and basic bathroom equipment. Other rooms are still empty.",
"The sofa, table and light clean the open daylight zone, and the fabrics and greens add softness to the interior."
];
let layoutTimer=null;
function layoutShow(i){
 layoutBtns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 layoutImages.forEach((im,j)=>{
  im.classList.toggle('is-active',i===j);
  im.setAttribute('aria-hidden',String(i!==j));
  im.alt=i===j?layoutLabels[i]:'';
 });
 // The active image is first in DOM as the existing lightbox takes its alt from the first child.
 layoutFrame.prepend(layoutImages[i]);
 layoutFrame.href=layoutImages[i].src;
 layoutFrame.setAttribute('aria-label',layoutLabels[i]+" - enlarge");
 document.getElementById('layout-step-title').textContent=layoutLabels[i];
 document.getElementById('layout-step-desc').textContent=layoutDesc[i];
 document.getElementById('layout-count').textContent='0'+(i+1)+' / 03 · '+layoutLabels[i];
}
function layoutStop(){
 if(layoutTimer!==null)clearInterval(layoutTimer);
 layoutTimer=null;
 layoutPlay.setAttribute('aria-pressed','false');
 layoutPlay.textContent="Play Stages";
}
layoutBtns.forEach((b,i)=>b.addEventListener('click',()=>{layoutStop();layoutShow(i)}));
layoutPlay.addEventListener('click',()=>{
 if(layoutTimer!==null){layoutStop();return;}
 let i=0;
 layoutShow(i);
 layoutPlay.setAttribute('aria-pressed','true');
 layoutPlay.textContent='Zatrzymaj';
 layoutTimer=setInterval(()=>{layoutShow(++i);if(i===2)layoutStop()},1800);
});
