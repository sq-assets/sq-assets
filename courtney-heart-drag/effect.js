/* Courtney Tibbets Events: heart add-on for infinate-drag. Kill Vanilla Studio, killvanillastudio.com */
(()=>{
  /* hovered heart comes to the front */
  const sel='.ddg-gallery[data-hover="heart"] .ddg-tile';
  document.addEventListener('pointerover',e=>{
    const t=e.target.closest(sel);if(!t||t.contains(e.relatedTarget))return;
    t.dataset.z=t.style.zIndex;t.style.zIndex=999;
  });
  document.addEventListener('pointerout',e=>{
    const t=e.target.closest(sel);if(!t||t.contains(e.relatedTarget))return;
    t.style.zIndex=t.dataset.z||'';
  });
  /* full width to the screen edges */
  const imp=(el,p,v)=>el.style.setProperty(p,v,'important');
  const fit=()=>document.querySelectorAll('.ddg-gallery').forEach(g=>{
    for(let p=g.parentElement;p&&p.tagName!=='SECTION';p=p.parentElement)imp(p,'overflow','visible');
    const s=g.closest('section');if(s)imp(s,'overflow-x','clip');
    imp(g,'left','0');imp(g,'right','auto');imp(g,'margin-left','0');
    imp(g,'margin-left',-g.getBoundingClientRect().left+'px');
  });
  const go=()=>{fit();[300,800,1500,3000].forEach(t=>setTimeout(fit,t))};
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
  addEventListener('load',fit);addEventListener('resize',fit);
  /* split heading at | */
  let n=0;const split=()=>{
    document.querySelectorAll('.ddg-heading h1').forEach(h=>{
      if(h.dataset.split||!h.textContent.includes('|'))return;
      const parts=h.textContent.split('|');h.textContent='';h.dataset.split=1;
      parts.forEach(t=>{const s=document.createElement('span');s.textContent=t.trim();h.append(s)});
    });
    if(++n<40)setTimeout(split,250);
  };split();
  /* banner: move the hero section's H1 text block into a strip across the top */
  const banner=()=>document.querySelectorAll('.ddg-gallery[data-banner="section"]').forEach(g=>{
    if(document.body.classList.contains('sqs-edit-mode-active'))return;
    let b=g.querySelector(':scope > .ddg-banner');
    if(!b){const sec=g.closest('.page-section');if(!sec)return;
      const h=[...sec.querySelectorAll('.fe-block h1')].find(x=>!g.contains(x)&&x.textContent.trim());if(!h)return;
      b=document.createElement('div');b.className='ddg-banner';const fb=h.closest('.fe-block');b.append(h);if(fb)fb.style.display='none';g.append(b);
      const st=g.getAttribute('style')||'';['banner-bg','banner-color','banner-size','banner-size-mobile'].forEach(k=>{const v=g.dataset[k.replace(/-(\w)/g,(m,c)=>c.toUpperCase())];if(v)g.style.setProperty('--'+k,v)})}
    const hd=document.querySelector('#header');g.style.setProperty('--banner-top',(g.dataset.bannerPosition==='below-header'&&g.dataset.underHeader==='on'&&hd?hd.offsetHeight:0)+'px')});
  banner();addEventListener('load',banner);addEventListener('resize',banner);setTimeout(banner,800);setTimeout(banner,2500);
})();
