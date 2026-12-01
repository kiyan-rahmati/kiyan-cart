/* Modals + terminal typing line (Linux / C# / C / .NET). */
const bind=(id,openBtn,closeBtn)=>{
  const m=document.getElementById(id);
  const toggle=o=>{m.classList.toggle('open',o);m.setAttribute('aria-hidden',String(!o));(document.getElementById(o?closeBtn:openBtn)||document.body).focus()};
  document.getElementById(openBtn).addEventListener('click',()=>toggle(true));
  document.getElementById(closeBtn).addEventListener('click',()=>toggle(false));
  m.addEventListener('click',e=>{if(e.target===m)toggle(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open'))toggle(false)});
};
bind('modal','artax','mx');
bind('works','worksBtn','wx');
let typeTimer=null;
window.startTyping=list=>{
  const el=document.getElementById('typed');clearTimeout(typeTimer);
  const W=[...list,list.join(' · ')];
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=W[W.length-1];return}
  let i=0,n=0,del=false;
  (function tick(){
    const w=W[i];el.textContent=w.slice(0,n);
    if(!del&&n<w.length){n++;return typeTimer=setTimeout(tick,110)}
    if(!del){del=true;return typeTimer=setTimeout(tick,i===W.length-1?2600:900)}
    if(n>0){n--;return typeTimer=setTimeout(tick,45)}
    del=false;i=(i+1)%W.length;typeTimer=setTimeout(tick,250);
  })();
};
