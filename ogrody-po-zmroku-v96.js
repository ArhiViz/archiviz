const gardenVideo=document.getElementById('gardens-player');
const gardenStatus=document.getElementById('gardens-status');
const gardenFrames=[...document.querySelectorAll('.gardens-shot')];
let pendingSeek=null;
function gardenApply(){
 if(pendingSeek===null||!Number.isFinite(gardenVideo.duration))return;
 gardenVideo.currentTime=Math.max(0,Math.min(pendingSeek,gardenVideo.duration-.04));
 pendingSeek=null;
}
gardenVideo.addEventListener('loadedmetadata',gardenApply);
gardenFrames.forEach((b,i)=>b.addEventListener('click',()=>{
 gardenFrames.forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));
 gardenStatus.textContent=b.querySelector('small').textContent+' · '+b.querySelector('strong').textContent;
 pendingSeek=Number(b.dataset.time);
 gardenApply();
}));
