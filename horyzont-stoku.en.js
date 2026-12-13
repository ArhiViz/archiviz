const slopeWipe=document.querySelector('#slope-wipe');
const slopeCompare=document.querySelector('#slope-compare');
if(slopeWipe&&slopeCompare){
  const syncSlope=()=>slopeCompare.style.setProperty('--wipe',`${100-Number(slopeWipe.value)}%`);
  slopeWipe.addEventListener('input',syncSlope);
  syncSlope();
}
