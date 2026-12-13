document.querySelectorAll('.pf[data-films],.case-content.pf').forEach(project=>{
 const video=project.querySelector('video');
 if(!video)return;
 project.querySelectorAll('button[data-seek]').forEach(button=>{
  button.addEventListener('click',()=>{
   const at=Number(button.dataset.seek);
   if(!Number.isFinite(at))return;
   const move=()=>{video.currentTime=at;video.play().catch(()=>{});};
   if(video.readyState>0)move();else{video.addEventListener('loadedmetadata',move,{once:true});video.load();}
   video.focus({preventScroll:true});
   const motion=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
   video.closest('section').scrollIntoView({behavior:motion,block:'start'});
  });
 });
});
