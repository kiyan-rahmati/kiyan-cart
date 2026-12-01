/* AJAX: loads lang/*.json (UI texts) + data/<profile>.json (profile text, links, tech, projects).
   Profile is picked with ?p=name (default: kiyan). Needs a web server (GitHub Pages / python -m http.server). */
const ICON={
 github:'<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
 telegram:'<path d="M21 4L3 11l6 2.5L11 20l3.2-4.6L19 19z"/><path d="M9 13.5L21 4"/>',
 linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
 email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>'};
const q=new URLSearchParams(location.search).get('p');
const App={lang:localStorage.getItem('lang')||'en',cache:{},profile:null,id:/^[a-z0-9_-]+$/i.test(q||'')?q:'kiyan'};
const ajax=u=>new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('GET',u);x.onload=()=>x.status<400?ok(JSON.parse(x.responseText)):no(x.status);x.onerror=()=>no('network');x.send()});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function setLang(l){
  try{
    const ui=App.cache[l]||(App.cache[l]=await ajax('lang/'+l+'.json'));
    const p=App.profile=App.profile||await ajax('data/'+App.id+'.json');
    const t=Object.assign({},ui,p.text[l]||p.text.en);
    App.t=t;App.lang=l;localStorage.setItem('lang',l);
    const h=document.documentElement;h.lang=ui.lang;h.dir=ui.dir;
    document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t[e.dataset.i]||'');
    const callLabel=l==='fa'?'تماس مستقیم':'Call me';
    const phoneHref='tel:'+String(p.phone).replace(/[^\d+]/g,'');
    document.getElementById('icons').innerHTML=p.links.filter(k=>k.url&&ICON[k.key]).map(k=>`<a href="${esc(k.url)}" target="_blank" rel="noopener" aria-label="${esc(k.title)}" title="${esc(k.title)}"><svg viewBox="0 0 24 24">${ICON[k.key]}</svg></a>`).join('')+`<a class="call-icon" href="${esc(phoneHref)}" aria-label="${callLabel}" title="${callLabel}"><svg viewBox="0 0 24 24">${ICON.phone}</svg></a>`;
    document.getElementById('tech').innerHTML=p.tech.map(k=>`<span style="--c:${esc(k.c)}">${esc(k.n)}</span>`).join('');
    document.getElementById('phoneWrap').innerHTML=`<button class="phone" id="phone"><small>${esc(t.save)}</small><b>${esc(p.phone)}</b></button>`;
    document.getElementById('grid').innerHTML=p.projects.map(j=>`<a class="proj" href="${esc(j.url)}" target="_blank" rel="noopener"><h3>${esc(j.name)}</h3><p>${esc(j.desc[l]||j.desc.en)}</p><div class="t">${j.tags.map(g=>`<span>${esc(g)}</span>`).join('')}</div><small>${esc(t.repo)} ↗</small></a>`).join('');
    document.getElementById('sign').textContent=p.text.en.name;
    const im=document.getElementById('photo');if(im.dataset.src!==p.photo){im.dataset.src=p.photo;im.src=p.photo;im.alt=t.name}
    document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));
    document.title=t.name+' | '+t.role;
    window.buildQR&&buildQR();
    window.startTyping&&startTyping(p.also);
  }catch(e){console.error('Load failed. Run via a web server (python -m http.server):',e)}
}
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
setLang(App.lang);
