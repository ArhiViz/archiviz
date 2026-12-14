(()=>{
const en=document.documentElement.lang==='en';
const playLabel=en?'Play video comparison':'Odtwórz porównanie wideo';
const pauseLabel=en?'Pause video comparison':'Wstrzymaj porównanie wideo';
for(const root of document.querySelectorAll('[data-quality-video]')){
 const stage=root.querySelector('.compare-motion'),video=root.querySelector('.video-quality-high');
 const low=root.querySelector('.video-quality-low-canvas'),poster=root.querySelector('.video-quality-low-poster');
 const play=root.querySelector('.video-quality-play'),seek=root.querySelector('.video-quality-seek');
 const split=root.querySelector('.compare-range');
 if(!stage||!video||!low||!poster||!play||!seek||!split)continue;
 const ctx=low.getContext('2d',{alpha:false});
 if(ctx)ctx.imageSmoothingQuality='low';
 const frameAPI=typeof video.requestVideoFrameCallback==='function'&&typeof video.cancelVideoFrameCallback==='function';
 let inView=!('IntersectionObserver' in window),userPaused=false,starting=false;
 let frame=null,lastFrame=-1,lastControl=-1,ready=false,scrubbing=false;
 let seekFrame=null,pendingSeek=null;

 function controls(){
  const paused=video.paused;
  if(play.firstElementChild)play.firstElementChild.textContent=paused?'▶':'Ⅱ';
  play.setAttribute('aria-label',paused?playLabel:pauseLabel);
 }
 function updateSeek(time,now,force=false){
  if(!scrubbing&&pendingSeek===null&&!video.seeking&&(force||now-lastControl>=125)){
   seek.value=String(time);
   lastControl=now;
  }
 }
 function paint(time,now,force=false){
  if(video.readyState<2||video.seeking)return;
  // A single decoder and timebase feed both sides. The divider only clips the low side.
  if(ctx&&Number(split.value)>0&&(force||!ready||time!==lastFrame)){
   ctx.drawImage(video,0,0,low.width,low.height);
   lastFrame=time;
   if(!ready){ready=true;low.hidden=false;poster.hidden=true;}
  }
  updateSeek(time,now,force);
 }
 function tick(now,metadata){
  frame=null;
  if(video.paused)return;
  const time=metadata?.mediaTime??video.currentTime;
  // On the RAF fallback avoid drawing the same 24-fps frame on every display refresh.
  paint(frameAPI?time:Math.floor(time*24+.001)/24,now);
  schedule();
 }
 function schedule(){
  if(frame!==null||video.paused)return;
  frame=frameAPI?video.requestVideoFrameCallback(tick):requestAnimationFrame(tick);
 }
 function cancel(){
  if(frame===null)return;
  if(frameAPI)video.cancelVideoFrameCallback(frame);else cancelAnimationFrame(frame);
  frame=null;
 }
 function resume(){
  if(starting||!video.paused||document.hidden)return;
  starting=true;
  video.play().catch(()=>{}).finally(()=>{
   starting=false;
   if(!inView||userPaused||document.hidden)video.pause();
   controls();
  });
 }
 function visibility(){
  if(inView&&!userPaused&&!document.hidden)resume();
  else if(!video.paused)video.pause();
 }
 function applySeek(){
  seekFrame=null;
  if(pendingSeek===null||video.readyState<1||!Number.isFinite(video.duration))return;
  const time=Math.max(0,Math.min(pendingSeek,Math.max(0,video.duration-1/24)));
  pendingSeek=null;
  video.currentTime=time;
 }

 play.addEventListener('click',()=>{
  userPaused=!video.paused;
  if(userPaused)video.pause();else resume();
 });
 seek.addEventListener('pointerdown',()=>{scrubbing=true;});
 for(const type of ['pointerup','pointercancel','lostpointercapture','blur']){
  seek.addEventListener(type,()=>{scrubbing=false;});
 }
 seek.addEventListener('input',()=>{
  pendingSeek=Number(seek.value);
  if(video.readyState<1)video.preload='metadata';
  if(seekFrame===null)seekFrame=requestAnimationFrame(applySeek);
 });
 // The shared comparison script handles clipping and keyboard accessibility.
 split.addEventListener('input',()=>{
  if(video.paused)paint(video.currentTime,performance.now(),true);
 });
 video.addEventListener('loadedmetadata',()=>{
  if(Number.isFinite(video.duration))seek.max=String(video.duration);
  applySeek();
 });
 for(const type of ['loadeddata','seeked']){
  video.addEventListener(type,()=>paint(video.currentTime,performance.now(),true));
 }
 video.addEventListener('playing',()=>{controls();schedule();});
 video.addEventListener('pause',()=>{
  cancel();controls();
  if(inView&&!document.hidden)paint(video.currentTime,performance.now(),true);
 });
 document.addEventListener('visibilitychange',visibility);
 if('IntersectionObserver' in window){
  const preload=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    video.preload='metadata';
    preload.disconnect();
   }
  },{rootMargin:'320px 0px'});
  preload.observe(stage);
  const observer=new IntersectionObserver(entries=>{
   inView=entries.some(entry=>entry.intersectionRatio>=.3);
   visibility();
  },{threshold:.3});
  observer.observe(stage);
 }else visibility();
 controls();
}
})();
