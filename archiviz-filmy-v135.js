document.querySelectorAll('.cv-film').forEach(section=>{
 const video=section.querySelector('video');
 section.querySelectorAll('[data-start]').forEach(button=>button.addEventListener('click',()=>{
  const seconds=Number(button.dataset.start);
  const seek=()=>{video.currentTime=seconds;video.play().catch(()=>{});};
  if(video.readyState>0)seek();else{video.addEventListener('loadedmetadata',seek,{once:true});video.load();}
 }));
});
