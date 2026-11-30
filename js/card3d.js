/* 3D card: click-to-flip, mouse tilt + glare, QR code. */
(()=>{
const scene=document.getElementById('scene'),tilt=document.getElementById('tilt');
const flip=()=>scene.classList.toggle('flipped');
scene.addEventListener('click',e=>{if(!e.target.closest('a,button'))flip()});
document.getElementById('flipBtn').addEventListener('click',flip);
scene.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch')return;
 const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,s=tilt.style;
 s.setProperty('--ry',((x-.5)*9).toFixed(1)+'deg');s.setProperty('--rx',((.5-y)*7).toFixed(1)+'deg');
 document.querySelectorAll('.glare').forEach(g=>{g.style.setProperty('--gx',x*100+'%');g.style.setProperty('--gy',y*100+'%')})});
scene.addEventListener('pointerleave',()=>{tilt.style.setProperty('--rx','0deg');tilt.style.setProperty('--ry','0deg')});
window.buildQR=()=>{const q=document.getElementById('qr');
 if(!q||q.firstChild||typeof QRCode==='undefined'||!App.profile)return;
 new QRCode(q,{text:App.profile.site,width:220,height:220,colorDark:'#0a1020',colorLight:'#eef3ff',correctLevel:QRCode.CorrectLevel.M})};
addEventListener('load',()=>buildQR());
})();
