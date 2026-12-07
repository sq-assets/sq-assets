/* Courtney menu stickers */
(()=>{const run=async()=>{
  const c=document.getElementById('ct-menu-stickers');if(!c||c.dataset.ready)return;c.dataset.ready=1;
  const d=c.dataset,N=Math.max(1,parseInt(d.count)||2),TILT=parseFloat(d.tilt)||18;
  if(d.size)document.documentElement.style.setProperty('--cms-size',d.size);
  if(d.sizeMobile)document.documentElement.style.setProperty('--cms-size-m',d.sizeMobile);
  if(d.layer==='above')document.documentElement.classList.add('cms-above');
  let urls=[];
  try{const j=await (await fetch((d.collection||'/process')+'?format=json')).json();
    const src=d.images||'body';(j.items||[]).forEach(i=>{if(src!=='body'&&i.assetUrl)urls.push(i.assetUrl);if(src!=='main')(i.body||'').replace(/data-src="([^"]+)"/g,(m,u)=>urls.push(u))});}catch(e){return}
  urls=[...new Set(urls)].map(u=>u.split('?')[0]+'?format=500w');if(!urls.length)return;
  urls.forEach(u=>{const im=new Image();im.src=u});
  if(matchMedia('(hover:none)').matches&&d.touch!=='on')return;
  /* spots around the word: [x%, y%] of the link box */
  const spots=[[-8,-35],[108,-30],[105,120],[-6,125],[50,-60],[50,150]];let last=[];
  const pick=()=>{let u;for(let k=0;k<10;k++){u=urls[Math.random()*urls.length|0];if(!last.includes(u)||urls.length<=N)break}return u};
  const bind=a=>{if(a.dataset.cms)return;a.dataset.cms=1;
    a.addEventListener('mouseenter',()=>{a.querySelectorAll('.cms-stk').forEach(s=>s.remove());
      const sp=spots.slice().sort(()=>Math.random()-.5),now=[];
      for(let k=0;k<Math.min(N,urls.length);k++){const im=document.createElement('img'),u=pick();now.push(u);im.src=u;im.alt='';im.className='cms-stk';
        const [x,y]=sp[k];im.style.left=x+(Math.random()*10-5)+'%';im.style.top=y+(Math.random()*16-8)+'%';
        im.style.setProperty('--r',(Math.random()*2-1)*TILT+'deg');im.style.setProperty('--d',k*.07+'s');a.append(im)}last=now});
    a.addEventListener('mouseleave',()=>a.querySelectorAll('.cms-stk').forEach(s=>{s.classList.add('cms-out');setTimeout(()=>s.remove(),230)}))};
  const scan=()=>document.querySelectorAll(d.selector||'.header-menu-nav-item a').forEach(bind);scan();
  new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',run):run()})();
