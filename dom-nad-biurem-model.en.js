'use strict';
/* Stylised measured-by-eye geometry, not an engineering survey. */
const faces=[];
function face(p,c){faces.push({p,c});}
function box(x1,x2,y1,y2,z1,z2,c,r=0){
  const ring=r?[[x1+r,y1],[x2-r,y1],[x2-r*.3,y1+r*.28],[x2,y1+r],[x2,y2-r],[x2-r*.3,y2-r*.28],[x2-r,y2],[x1+r,y2],[x1+r*.3,y2-r*.28],[x1,y2-r],[x1,y1+r],[x1+r*.3,y1+r*.28]]:[[x1,y1],[x2,y1],[x2,y2],[x1,y2]];
  const W=(p,z)=>[p[0],p[1],z];
  face(ring.map(p=>W(p,z2)),c);
  face(ring.slice().reverse().map(p=>W(p,z1)),c);
  ring.forEach((v,i)=>{const u=ring[(i+1)%ring.length];face([W(v,z1),W(u,z1),W(u,z2),W(v,z2)],c)});
}
const plaster='#dfd6c5',grain='#94694a', dark='#26363f',glass='#476773', snow='#e1eced', shadow='#aab4af', roof='#c4d2d3';
/* Shared site geometry: winter plots, local road and a front drive opening. */
const site='#aebdaf',tarmac='#38474f',paving='#aab4af',fence='#3b4a4b';
box(-46,46,-25.5,31.5,-.74,-.46,site,.85);
function lane(ax,ay,bx,by){
 const wide=3.10, half=wide*.5, horizontal=ay===by;
 if(horizontal){
  box(ax,bx,ay-half,ay+half,-.458,-.370,tarmac,.07);
  for(const k of [-1,1])box(ax,bx,ay+k*1.72-.11,ay+k*1.72+.11,-.455,-.378,paving);
  for(let x=ax+.75;x<bx-.7;x+=1.55)
   if(![-31,13.7,30.7].some(j=>Math.abs(x-j)<2))box(x,x+.65,ay-.028,ay+.028,-.371,-.365,'#84908e');
 }else{
  box(ax-half,ax+half,ay,by,-.458,-.370,tarmac,.07);
  for(const k of [-1,1])box(ax+k*1.72-.11,ax+k*1.72+.11,ay,by,-.455,-.378,paving);
  for(let y=ay+.75;y<by-.7;y+=1.55)
   if(![-7.98,21.5,-19.6].some(j=>Math.abs(y-j)<2))box(ax-.028,ax+.028,y,y+.65,-.371,-.365,'#84908e');
 }
}
lane(-45.8,-7.98,45.8,-7.98);
lane(-45.8,21.5,45.8,21.5);
lane(-43.8,-19.6,-14.8,-19.6);
lane(-31,-24.6,-31,31.0);
lane(13.7,-8.1,13.7,30.9);
lane(30.7,-7.98,30.7,21.5);
lane(-31,7.2,-19.5,7.2);
lane(30.7,5.1,45.8,5.1);
box(-22.8,11.55,-6.34,-5.82,-.455,-.38,paving);
for(const [x,y] of [[-31,-7.98],[13.7,-7.98],[30.7,-7.98],[-31,21.5],[13.7,21.5],[30.7,21.5],[-31,-19.6]]){
 for(let q=-1.24;q<1.37;q+=.42)box(x+q,x+q+.17,y-2.37,y-1.89,-.375,-.364,'#d7e0dd');
}
function segments(ax,ay,bx,by){
  const n=Math.ceil(Math.hypot(ax-bx,ay-by)/.93);
  box(ax-.035,bx+.035,ay-.035,by+.035,.29,.34,fence);
  box(ax-.035,bx+.035,ay-.035,by+.035,.67,.72,fence);
  for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;
    box(x-.068,x+.068,y-.068,y+.068,-.36,.79,fence);}
}
segments(-8.68,-4.88,4.91,-4.88);
segments(7.86,-4.88,8.65,-4.88);
segments(-8.68,-4.88,-8.68,4.76);
segments(8.65,-4.88,8.65,4.76);
segments(-8.68,4.76,8.65,4.76);
/* Two leaves sit open inside the drive; distinguish the gate from a gap. */
for(const x of [4.94,7.83]){
  box(x-.091,x+.091,-4.98,-4.78,-.32,.90,'#3b4544');
  box(x-.039,x+.039,-4.84,-3.93,.2,.26,fence);
  box(x-.039,x+.039,-4.84,-3.93,.65,.71,fence);
  for(let y=-4.80;y< -3.87;y+=.18)box(x-.045,x+.045,y,y+.042,.22,.71,fence);
}
box(5.00,7.75,-6.40,-4.83,-.44,-.15,paving,.08);
box(4.93,6.32,-4.90,-1.21,-.19,-.101,'#989f9c',.06);
function residence(x,y,w,d,h,wall,ridge,kind='gable'){
  box(x-.55,x+w+.50,y-.62,y+d+.62,-.46,-.39,snow,.24);
  if(kind==='villa'){
    box(x,x+w,y,y+d,-.41,h*.55,wall,.10);
    box(x+w*.12,x+w*.82,y+d*.17,y+d*.88,h*.55,h,wall,.08);
    box(x-.1,x+w+.1,y-.09,y+d+.10,h*.52,h*.60,'#566264');
    box(x+w*.11,x+w*.84,y+d*.16,y+d*.89,h,h+.11,'#627071');
  } else {
    box(x,x+w,y,y+d,-.41,h,wall,.09);
    const c=y+d*.5,p=x-.08,q=x+w+.08,l=y-.08,r=y+d+.08,t=h+ridge;
    if(kind==='hip'){
      const u=x+w*.28,v=x+w*.72;
      face([[p,l,h],[q,l,h],[v,c,t],[u,c,t]],'#565c60');
      face([[u,c,t],[v,c,t],[q,r,h],[p,r,h]],'#687174');
      face([[p,r,h],[p,l,h],[u,c,t]],'#657076');
      face([[q,l,h],[q,r,h],[v,c,t]],'#58616a');
    } else if(kind==='shed'){
      face([[p,l,h],[q,l,h],[q,r,t],[p,r,t]],'#596970');
      face([[p,l,h],[p,r,t],[p,r,h]],wall);
      face([[q,l,h],[q,r,h],[q,r,t]],wall);
      face([[q,r,h],[p,r,h],[p,r,t],[q,r,t]],wall);
    } else if(kind==='flat'){
      box(p,q,l,r,h,h+.13,'#576162',.12);
      box(x+w*.18,x+w*.82,y+d*.20,y+d*.83,h+.13,h+.22,'#697c78',.13);
    } else {
      face([[p,l,h],[q,l,h],[q,c,t],[p,c,t]],'#596166');
      face([[p,c,t],[q,c,t],[q,r,h],[p,r,h]],'#69747a');
      face([[p,l,h],[p,c,t],[p,r,h]],wall);
      face([[q,r,h],[q,c,t],[q,l,h]],wall);
    }
  }
  const sill=kind==='villa'?h*.08:h*.24, head=kind==='villa'?h*.43:h*.66;
  const half=kind==='flat'?.42:.26;
  for(const k of [.21,.70])box(x+k*w-half,x+k*w+half,y-.026,y-.007,sill,head,'#43595f');
  box(x+w*.46-.23,x+w*.46+.23,y-.031,y-.01,-.4,head,'#6d5645');
}
residence(-24.6,-4.75,5.1,4.35,1.90,'#c7c5b7',1.22,'gable');
residence(-17.2,-4.45,5.6,4.45,1.93,'#c6c3b4',.96,'hip');
residence(-23.3,2.4,5.1,4.85,2.22,'#beb6a8',.59,'shed');
residence(-17.05,3.8,4.7,4.7,2.45,'#bec3b9',0,'villa');
residence(-7.8,7.40,5.55,3.7,1.77,'#c3baae',.98,'gable');
residence(1.05,7.52,5.1,3.44,2.01,'#b8bab1',1.14,'hip');
residence(7.7,6.85,3.6,4.05,2.11,'#c5c6b5',0,'flat');
residence(17.05,.54,3.55,4.50,2.23,'#cac4b8',.92,'shed');
residence(21.3,3.9,3.8,4.05,2.68,'#b7bcb8',0,'villa');
residence(18.45,11.45,5.4,4.28,2.02,'#c4c0af',1.09,'gable');
residence(-15.3,12.05,5.15,4.09,2.72,'#b9bfb7',0,'flat');
residence(-5.4,13.07,5.87,4.0,2.06,'#c4c2b5',1.01,'hip');
residence(-43.5,-17.2,5.3,4.6,2.1,'#bfc4b7',1.31,'hip');
residence(-43.4,-5.0,5.3,4.65,2.36,'#c7c3b4',0,'villa');
residence(-39.0,11.55,5.0,4.5,1.90,'#c8caba',1.06,'gable');
residence(-44.1,24.25,5.2,4.75,2.33,'#bac3b9',0,'flat');
residence(-27.7,10.05,4.59,4.42,2.15,'#c6c3b7',.96,'shed');
residence(-26.4,24.35,5.21,4.41,1.85,'#c6baac',1.03,'gable');
residence(-15.45,24.6,5.5,4.5,2.22,'#bbbcad',1.29,'hip');
residence(-5.4,24.75,5.4,4.1,2.32,'#c4c6b7',0,'villa');
residence(4.0,24.0,6.1,4.9,1.98,'#bbbfb1',.88,'shed');
residence(18.9,25.0,5.8,4.8,2.26,'#c4c2b5',1.15,'gable');
residence(34.15,-3.95,6.05,4.75,2.50,'#cdc5b9',0,'flat');
residence(35.1,8.7,5.6,4.0,1.98,'#c3c4b8',1.23,'gable');
residence(38.75,15.2,5.8,4.55,2.2,'#b4beb4',1.04,'hip');
residence(34.9,25.6,5.9,4.55,2.29,'#c9c4b7',.76,'shed');
residence(20.3,-17.1,5.65,4.6,2.18,'#bebeb0',0,'villa');
residence(6.7,-17.25,5.65,4.5,1.89,'#c3c9b9',1.12,'gable');
residence(-6.3,-17.2,5.7,4.7,2.20,'#b5bfb3',.96,'hip');
function spruce(x,y,scale){
  box(x-.066,x+.066,y-.065,y+.065,-.44,.45*scale,'#746a57');
  for(const [z,r] of [[.28,.53],[.76,.39],[1.20,.26]]){
    const b=Array.from({length:6},(_,i)=>[x+r*scale*Math.cos(i*Math.PI/3),y+r*scale*Math.sin(i*Math.PI/3),z*scale]);
    for(let i=0;i<6;i++)face([b[i],b[(i+1)%6],[x,y,(z+.74)*scale]],i%2?'#627c70':'#708b7d');
  }
}
for(const [x,y,t] of [[-17,-5.1,1.15],[-11,-2.4,.95],[-10,4.8,1.2],[-16,9,1.3],[-8.3,9.3,.91],[.3,9.7,.91],[7.2,9.1,1.1],[10.5,2.5,1.03],[16.8,6.9,1.2],[17.7,-3.1,1.26],[9.6,-4.8,.85],[-23.2,10.45,1.39],[-20.3,12.3,1.53],[-16.1,16.3,1.28],[-8.3,15.35,1.22],[2.25,15.8,1.4],[8.65,14.2,1.48],[19,16.25,1.27],[23.5,11.4,1.38],[24.6,-3.5,1.38],[-25.2,-12,1.31],[-17,-12.1,1.2],[15.2,-12.6,1.38],[24.7,-12.1,1.29]])spruce(x,y,t);
box(-9,9,-6.3,5,-.35,-.18,snow,.24);
box(-8,8,-5.75,-4.65,-.18,-.12,'#bac9ce',.12);
const principalStart=faces.length;
const cream='#e4d4bc', timber='#a77851', inset='#353732', mullion='#232d30';
box(-6.3,-3.18,-2.36,2.4,0,3.55,cream,.30);
box(-6.34,-3.14,-2.40,2.44,-.06,.14,'#b7a995',.31);
box(-3.17,-1.15,-.9,2.25,0,5.08,plaster,.13);
box(-3.28,-1.03,-2.2,-.92,4.35,5.12,plaster,.1);
box(-3.35,-1.13,-2.39,-.88,2.15,2.39,grain,.04);
box(-2.87,-2.15,-.927,-.89,.12,1.91,dark);
box(-3.25,-1.17,-2.31,-2.26,3.02,3.08,dark);
for(let x=-3.23;x<-1.17;x+=.155)box(x,x+.025,-2.30,-2.27,2.38,3.02,dark);
box(-1.39,4.94,-2.62,2.72,0,5.25,cream,.46);
box(-1.43,4.97,-2.66,2.76,-.07,.15,'#b4a694',.47);
box(-1.33,4.89,-2.55,2.65,5.19,5.29,'#f0e2ca',.40);
box(-1.22,4.78,-2.46,2.59,5.28,5.31,'#afbab9',.36);
box(-1.15,4.7,-2.40,2.50,5.25,5.30,roof,.18);
box(-6.04,-3.44,-2.12,2.16,3.55,3.61,roof,.12);
box(-3.1,-1.23,-1.99,2.06,5.12,5.17,roof,.1);
for(const x of [-5.88,-5.25,-4.62]){
 box(x-.022,x+.142,-2.390,-2.363,.48,3.07,'#7f7567');
 box(x,x+.103,-2.402,-2.388,.52,3.03,mullion);
 box(x+.023,x+.066,-2.411,-2.402,.65,2.96,glass);
}
box(-3.39,-1.15,-2.475,-.93,2.13,2.30,'#8e6549',.06);
box(-3.38,-1.16,-2.47,-2.433,2.24,2.36,timber);
box(-3.34,-1.16,-2.47,-2.424,3.015,3.057,mullion);
for(let x=-3.27;x<-1.17;x+=.122)box(x,x+.024,-2.465,-2.424,2.36,3.024,mullion);
for(const z of [1.01,3.35]){
  box(-.97,3.42,-2.657,-2.621,z,z+.66,dark);
  for(const [a,b] of [[-.91,-.26],[.43,1.36],[2.43,3.34]]){box(a,b,-2.678,-2.658,z+.043,z+.617,timber);for(let r=.11;r<.61;r+=.094)box(a,b,-2.688,-2.679,z+r,z+r+.012,'#76543e');}
  for(const [a,b] of [[-.22,.39],[1.40,2.39]]){box(a,b,-2.683,-2.658,z+.036,z+.622,glass);box((a+b)/2-.02,(a+b)/2+.02,-2.694,-2.68,z+.035,z+.625,dark);}
}
/* Tall recessed frame uses recess planes and four projecting frame members. */
box(4.93,5.02,-1.99,2.18,.24,3.98,inset);
box(5.024,5.055,-1.85,2.02,2.34,3.79,grain);
for(let y=-1.85;y<2.0;y+=.105)box(5.058,5.077,y,y+.011,2.34,3.79,'#6b4c37');
for(const [a,b] of [[-1.82,-.87],[-.81,.08],[.14,1.07],[1.13,2.02]]){
 box(5.039,5.074,a,b,.30,2.29,glass);
 box(5.074,5.081,a+.12,a+.25,.38,2.16,'#60777c');
 box(5.069,5.088,a-.018,a+.022,.27,2.32,mullion);
 box(5.069,5.088,b-.015,b+.025,.27,2.32,mullion);
 box(5.074,5.089,a,b,1.89,1.917,mullion);
}
box(4.97,5.35,-2.19,2.42,3.83,4.05,cream);
box(4.97,5.31,-2.20,-1.91,.20,4.04,cream);
box(4.97,5.32,2.05,2.43,.2,4.04,cream);
for(let i=0;i<3;i++)box(4.82,5.90-i*.23,-2.35+i*.09,2.56-i*.09,-.18,i*.09, i===2?cream:'#c6b89f',.08);
for(let i=0;i<3;i++)box(-3.1,-1.42,-1.41+i*.14,-.91,-.18,i*.07,shadow,.03);
/* Angles with no plans are simplified on purpose. */
for(const x of [-.7,1.15,3.04])box(x,x+.92,2.722,2.750,1.05,2.38,glass);
for(const x of [-5.55,-4.51])box(x,x+.55,2.401,2.425,1.07,2.51,glass);

// The case-study house is lower in this schematic model, not in the case-study imagery.
for(let i=principalStart;i<faces.length;i++)
  faces[i].p=faces[i].p.map(([x,y,z])=>[x*.88,y*.92,z>0?z*.72:z]);

if(typeof module!=='undefined') module.exports=faces;
if(typeof document!=='undefined'){
  const wrap=document.querySelector('[data-orbit-house]');
  if(wrap){
    const c=wrap.querySelector('canvas'), ctx=c.getContext('2d'), slider=wrap.querySelector('input'), status=wrap.querySelector('[data-angle]');
    let drag=null,zoom='wide';
    const zoomButtons=[...wrap.querySelectorAll('button[data-zoom]')];
    const setZoom=(value,redraw=true)=>{
      zoom=value;zoomButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.zoom===zoom)));
      if(redraw)draw();
    };
    zoomButtons.forEach(b=>b.addEventListener('click',()=>setZoom(b.dataset.zoom)));
    const clamp=n=>(Math.round(n)%360+360)%360;
    const routeCar=[[13.68,4.6,-.355],[13.68,-7.18,-.355],[13.12,-7.68,-.355],[7.32,-7.68,-.355],[6.25,-6.54,-.355],[6.25,-4.87,-.09],[6.25,-1.65,-.09],[5.88,-1.15,-.09],[5.02,-.49,.12]];
    const routeFoot=[[-15.1,-6.04,-.35],[-9,-6.04,-.35],[5.42,-6.04,-.22],[5.42,-4.87,-.087],[5.43,-2.2,-.087],[5.02,-.49,.12]];
    const access=wrap.closest('.access-body');
    function render(canvas,ctx,w,h,d){
      if(!ctx||!w||!h)return;
       const a=(180-Number(slider.value))*Math.PI/180, ca=Math.cos(a),sa=Math.sin(a);
      canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
      const close=zoom==='house', s=close?Math.min(w/18.5,h/12):Math.min(w/114,h/62);
      const e=close?.33:.63, ce=Math.cos(e),se=Math.sin(e);
      function proj([x,y,z]){
        const xx=x*ca-y*sa, dep=x*sa+y*ca;
        return [w*.5-xx*s,(close?h*.56:h*.53)+(dep*se-z*ce)*s,dep*ce+z*se];
      }
      const g=ctx.createRadialGradient(w*.49,h*.46,0,w*.5,h*.48,w*.68);g.addColorStop(0,'#2c3c45');g.addColorStop(1,'#0e1a21');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      const path=ps=>{ctx.beginPath();ps.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));};
      // The software depth buffer keeps long planes from covering nearer openings.
      const W=canvas.width,H=canvas.height,pixels=ctx.getImageData(0,0,W,H),depth=new Float32Array(W*H);
      depth.fill(-Infinity);
      function tri(a,b,c,r,g,bl){
        const x1=a[0]*d,y1=a[1]*d,x2=b[0]*d,y2=b[1]*d,x3=c[0]*d,y3=c[1]*d;
        const den=(y2-y3)*(x1-x3)+(x3-x2)*(y1-y3);
        if(Math.abs(den)<.002)return;
        const minX=Math.max(0,Math.floor(Math.min(x1,x2,x3))),maxX=Math.min(W-1,Math.ceil(Math.max(x1,x2,x3)));
        const minY=Math.max(0,Math.floor(Math.min(y1,y2,y3))),maxY=Math.min(H-1,Math.ceil(Math.max(y1,y2,y3)));
        const ux=(y2-y3)/den,uy=(x3-x2)/den,vx=(y3-y1)/den,vy=(x1-x3)/den;
        for(let y=minY;y<=maxY;y++){
          let u=ux*(minX+.5-x3)+uy*(y+.5-y3),v=vx*(minX+.5-x3)+vy*(y+.5-y3);
          let i=y*W+minX;
          for(let x=minX;x<=maxX;x++,i++,u+=ux,v+=vx){
            const t=1-u-v;
            if(u<-.001||v<-.001||t<-.001)continue;
            const z=u*a[2]+v*b[2]+t*c[2];
            if(z<depth[i])continue;
            depth[i]=z;const j=i*4;
            pixels.data[j]=r;pixels.data[j+1]=g;pixels.data[j+2]=bl;
          }
        }
      }
      for(const f of faces){
        const p=f.p.map(proj),[a,b,c]=f.p;
        const cross=(p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[1][1]-p[0][1])*(p[2][0]-p[0][0]);
        if(cross>=-.007)continue;
        const t=b.map((v,i)=>v-a[i]),u=c.map((v,i)=>v-a[i]),n=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]];
        const len=Math.hypot(...n)||1, shade=.86+.16*Math.max(0,(n[0]*.5-n[1]*.34+n[2]*.79)/len);
        const rgb=[1,3,5].map(i=>Math.min(255,Math.round(parseInt(f.c.slice(i,i+2),16)*shade)));
        for(let i=1;i<p.length-1;i++)tri(p[0],p[i],p[i+1],...rgb);
      }
      ctx.putImageData(pixels,0,0);
      const entry=proj([5.02,-.49,.13]);
      // Avoid drawing routes over the surrounding buildings when looking from behind.
      if(sa>.08&&ca<.1&&!close){
        const route=access.dataset.route==='walk'?routeFoot:routeCar;
        path(route.map(proj));ctx.setLineDash([6,6]);ctx.strokeStyle=access.dataset.route==='walk'?'#d1f6fc':'#ffb56e';ctx.lineWidth=3;ctx.stroke();ctx.setLineDash([]);
        const start=proj(route[0]);ctx.beginPath();ctx.arc(start[0],start[1],4,0,Math.PI*2);ctx.fillStyle=ctx.strokeStyle;ctx.fill();ctx.strokeStyle='#172329';ctx.lineWidth=1.5;ctx.stroke();
        ctx.beginPath();ctx.arc(entry[0],entry[1],5,0,Math.PI*2);ctx.fillStyle='#ffcb9c';ctx.fill();ctx.strokeStyle='#172329';ctx.lineWidth=2;ctx.stroke();
      }
    }
    function draw(){
      render(c,ctx,c.clientWidth,c.clientHeight,Math.min(devicePixelRatio||1,1.35));
      wrap.dataset.angle=slider.value;
      status.value=slider.value+'°';
    }
    const change=n=>{slider.value=String(clamp(n));draw()};
    slider.addEventListener('input',draw);
    wrap.querySelectorAll('button[data-turn]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.turn==='reset'){setZoom('wide',false);change(42)}else change(Number(slider.value)+Number(b.dataset.turn))}));
    c.addEventListener('pointerdown',e=>{drag={x:e.clientX,val:Number(slider.value)};c.setPointerCapture(e.pointerId)});
    c.addEventListener('pointermove',e=>{if(drag)change(drag.val+(e.clientX-drag.x)*.65)});
    ['pointerup','pointercancel','lostpointercapture'].forEach(name=>c.addEventListener(name,()=>{drag=null}));
    const download=wrap.querySelector('[data-map-png]');
    if(download)download.addEventListener('click',()=>{
      if(download.disabled)return;
      download.disabled=true;const original=download.textContent;download.textContent="I'm preparing PNG...";
      const restore=(message='')=>{download.disabled=false;download.textContent=original;
        const status=wrap.querySelector('[data-png-status]');if(status)status.textContent=message};
      requestAnimationFrame(()=>setTimeout(()=>{
        try{
          const exportCanvas=document.createElement('canvas'), ectx=exportCanvas.getContext('2d');
          if(!ectx)throw Error('Missing canvas');
          // A consistent 2:1 frame keeps the exported area legible regardless of device size.
          render(exportCanvas,ectx,1500,750,2);
          exportCanvas.toBlob(blob=>{
            if(!blob){restore("The painting failed to be prepared.");return;}
            const href=URL.createObjectURL(blob), a=document.createElement('a');
            a.href=href;a.download=zoom==='house'?'dom-nad-biurem-zblizenie-3000px.png':'dom-nad-biurem-mapa-3000px.png';document.body.appendChild(a);a.click();a.remove();
            setTimeout(()=>URL.revokeObjectURL(href),30000);restore("The image of the map is 3000 × 1500 px.");
          },'image/png');
        }catch(e){restore("The painting failed to be prepared.");}
      },0));
    });
    new MutationObserver(draw).observe(access,{attributes:true,attributeFilter:['data-route']});
    if(typeof ResizeObserver==='function')new ResizeObserver(draw).observe(c);
    draw();
  }
}
