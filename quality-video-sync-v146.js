(()=>{const en=document.documentElement.lang==='en';
const playLabel=en?'Play video comparison':'Odtwórz porównanie wideo';
const pauseLabel=en?'Pause video comparison':'Wstrzymaj porównanie wideo';
for(const root of document.querySelectorAll('[data-quality-video]')){
 const video=root.querySelector('.video-quality-high'), low=root.querySelector('.video-quality-low-canvas');
 const poster=root.querySelector('.video-quality-low-poster'), play=root.querySelector('.video-quality-play');
 const seek=root.querySelector('.video-quality-seek'),split=root.querySelector('.compare-range');
 if(!video||!low||!poster||!play||!seek||!split)continue;
 const ctx=low.getContext('2d',{alpha:false});
 let manual=false,paintID=null,last=-1,ready=false,wanted=false;
 const layout=()=>root.style.setProperty('--split',split.value+'%');
 function paint(){
  if(!ctx||video.readyState<2||video.seeking)return;
  const time=video.currentTime;
  if(time!==last||!ready){
   ctx.drawImage(video,0,0,low.width,low.height);
   const p=Math.min(1,time/(video.duration||8));
   root.style.setProperty('--quality-zoom',(1+.042*(.5-.5*Math.cos(2*Math.PI*p))).toFixed(5));
   if(!ready){ready=true;low.hidden=false;poster.hidden=true;}
   last=time;
  }
  seek.value=time;
 }
 const runner=()=>{paintID=null;paint();if(!video.paused)schedule();};
 function schedule(){
  if(paintID!==null)return;
  paintID=typeof video.requestVideoFrameCallback==='function'?video.requestVideoFrameCallback(runner):requestAnimationFrame(runner);
 }
 function controls(){play.firstElementChild.textContent=video.paused?'▶':'Ⅱ';play.setAttribute('aria-label',video.paused?playLabel:pauseLabel);}
 function start(){if(wanted||!video.paused)return;wanted=true;video.play().catch(()=>{}).finally(()=>{wanted=false;controls();});}
 split.addEventListener('input',layout);layout();
 play.addEventListener('click',()=>{manual=true;if(video.paused)start();else video.pause();});
 seek.addEventListener('input',()=>{const t=Number(seek.value);if(video.readyState>=1)video.currentTime=t;else{video.addEventListener('loadedmetadata',()=>{video.currentTime=t;},{once:true});video.preload='metadata';}});
 video.addEventListener('loadedmetadata',()=>{seek.max=video.duration;});
 video.addEventListener('loadeddata',paint);video.addEventListener('seeked',paint);
 video.addEventListener('playing',()=>{controls();schedule();});video.addEventListener('pause',()=>{controls();paint();});
 if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){obs.disconnect();if(!manual)start();}},{threshold:.30});obs.observe(root.querySelector('.compare-motion'));}else start();
 controls();
}})();