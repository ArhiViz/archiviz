const marketingVideos = [...document.querySelectorAll('#pelny-marketing .mkp-video video')];
marketingVideos.forEach(video => {
 const tile=video.closest('.mkp-video'), button=tile.querySelector('.mkp-play');
 button.addEventListener('click',()=>{video.hidden=false;button.hidden=true;video.play().then(()=>video.focus({preventScroll:true})).catch(()=>{video.hidden=true;button.hidden=false;});});
 video.addEventListener('play',()=>marketingVideos.forEach(other=>{if(other!==video)other.pause();}));
});
