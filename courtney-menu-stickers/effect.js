/* Courtney menu stickers */
(()=>{const run=async()=>{
  const c=document.getElementById('ct-menu-stickers');if(!c||c.dataset.ready)return;c.dataset.ready=1;
  const d=c.dataset,N=Math.max(1,parseInt(d.count)||2),TILT=parseFloat(d.tilt)||18;
  if(d.size)document.documentElement.style.setProperty('--cms-size',d.size);
  if(d.sizeMobile)document.documentElement.style.setProperty('--cms-size-m',d.sizeMobile);
  if(d.layer==='above')document.documentElement.classList.add('cms-above');
  let urls=[];
  /* one or more collections, comma separated: data-collection="/process,/stickers" */
  const src=d.images||'body',cols=(d.collection||'/process').split(',').map(x=>x.trim()).filter(Boolean);
  /* add :main, :body or :both after a collection to choose its images, e.g. "/process:body,/stickers:both" */
  await Promise.all(cols.map(async c=>{const [col,m]=c.split(':'),use=m||src;try{const j=await (await fetch(col+'?format=json')).json();
    (j.items||[]).forEach(i=>{if(use!=='body'&&i.assetUrl)urls.push(i.assetUrl);if(use!=='main')(i.body||'').replace(/data-src="([^"]+)"/g,(x,u)=>urls.push(u))})}catch(e){}}));
  /* the same sticker uploaded twice (same file name) only counts once */
  {const seen=new Set();urls=urls.map(u=>u.split('?')[0]).filter(u=>{const f=decodeURIComponent(u.split('/').pop()).toLowerCase();if(seen.has(f))return false;seen.add(f);return true}).map(u=>u+'?format=500w')}if(!urls.length)return;
  urls.forEach(u=>{const im=new Image();im.src=u});
  if(matchMedia('(hover:none)').matches&&d.touch!=='on')return;
  /* stickers sit out to the left and right of the word, never over the titles */
  /* spots: [side, height %, how far out (0 = next to the word, 1 = one sticker further out)] so stickers never sit on top of each other */
  const GAP=d.spread||'30px',spots=[['l',50,0],['r',50,0],['l',50,1],['r',50,1],['l',-60,0],['r',160,0]];
  /* deal stickers like cards: every sticker shows once before any repeats */
  let deck=[],last=[];const pick=used=>{if(!deck.length){deck=urls.slice().sort(()=>Math.random()-.5);if(deck.length>1&&last.includes(deck[0]))deck.push(deck.shift())}
    let i=deck.findIndex(u=>!used.includes(u));if(i<0)i=0;return deck.splice(i,1)[0]};
  const bind=a=>{if(a.dataset.cms)return;a.dataset.cms=1;
    a.addEventListener('mouseenter',()=>{a.querySelectorAll('.cms-stk').forEach(s=>s.remove());
      const flip=Math.random()<.5,sp=spots.map(([sd,y,o])=>[flip?(sd==='l'?'r':'l'):sd,y,o]),now=[];
      for(let k=0;k<Math.min(N,urls.length);k++){const im=document.createElement('img'),u=pick(now);now.push(u);im.src=u;im.alt='';im.className='cms-stk';
        const [side,y,o]=sp[k],off=`(var(--cms-size,110px)/2 + ${GAP} + ${o} * (var(--cms-size,110px) + 20px) + ${(Math.random()*12)|0}px)`;im.style.left=side==='l'?`calc(0% - ${off})`:`calc(100% + ${off})`;im.style.top=y+(Math.random()*16-8)+'%';
        im.style.setProperty('--r',(Math.random()*2-1)*TILT+'deg');im.style.setProperty('--d',k*.07+'s');a.append(im)}last=now});
    a.addEventListener('mouseleave',()=>a.querySelectorAll('.cms-stk').forEach(s=>{s.classList.add('cms-out');setTimeout(()=>s.remove(),230)}))};
  const scan=()=>document.querySelectorAll(d.selector||'.header-menu-nav-item a').forEach(bind);scan();
  new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',run):run()})();
