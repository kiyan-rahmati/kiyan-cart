/* Animated background: drifting code tokens + soft light orbs + faint grid (canvas). */
(()=>{
const c=document.getElementById('bg'),x=c.getContext('2d');
const T=['</>','{ }','<?php','=>','SELECT','$','();','#include','npm','git','<div>','fn','vue','async','C#','.NET','sudo','::','&&','0x'];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let w,h,dpr,P=[];
const rnd=(a,b)=>a+Math.random()*(b-a);
function size(){dpr=Math.min(devicePixelRatio||1,2);w=c.width=innerWidth*dpr;h=c.height=innerHeight*dpr;
 const n=Math.round(Math.min(46,innerWidth/28));
 P=Array.from({length:n},()=>({t:T[Math.random()*T.length|0],x:rnd(0,w),y:rnd(0,h),z:rnd(.4,1),s:rnd(.15,.5)}))}
const O=[{x:.2,y:.15,r:.45,c:'45,212,191',p:0,v:.00018},{x:.85,y:.85,r:.5,c:'109,141,255',p:2,v:.00014},{x:.7,y:.1,r:.3,c:'216,230,255',p:4,v:.0002}];
function frame(t){
 x.clearRect(0,0,w,h);
 O.forEach(o=>{const px=(o.x+Math.sin(t*o.v+o.p)*.08)*w,py=(o.y+Math.cos(t*o.v*1.3+o.p)*.08)*h,r=o.r*Math.max(w,h);
  const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(${o.c},.13)`);g.addColorStop(1,`rgba(${o.c},0)`);x.fillStyle=g;x.fillRect(0,0,w,h)});
 x.strokeStyle='rgba(109,141,255,.05)';x.lineWidth=1;const gs=60*dpr,off=(t*.01*dpr)%gs;
 x.beginPath();for(let i=-gs;i<w+gs;i+=gs){x.moveTo(i+off,0);x.lineTo(i+off,h)}for(let j=-gs;j<h+gs;j+=gs){x.moveTo(0,j+off);x.lineTo(w,j+off)}x.stroke();
 P.forEach(p=>{if(!still){p.y-=p.s*p.z*dpr;p.x+=Math.sin(t*.0004+p.y*.01)*.15*dpr;if(p.y<-30*dpr){p.y=h+30*dpr;p.x=rnd(0,w)}}
  x.font=`${Math.round(13*p.z*dpr+6*dpr)}px 'JetBrains Mono',monospace`;x.fillStyle=`rgba(126,240,224,${.05+.13*p.z})`;x.fillText(p.t,p.x,p.y)});
 if(!still)requestAnimationFrame(frame)}
addEventListener('resize',size);size();requestAnimationFrame(frame);
})();
