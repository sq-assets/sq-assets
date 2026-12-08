/* Courtney background tile: chosen section background photos repeat (mirrored, so the joins are seamless) instead of stretching on long sections.
   Settings on <div id="ct-bg-tile" data-images="id1,id2" data-width="100%" data-width-mobile="200%"> in the Footer.
   data-images = part of each photo's address (the long code before the file name). */
(()=>{const run=()=>{
  const c=document.getElementById('ct-bg-tile');if(!c||c.dataset.ready)return;c.dataset.ready=1;
  const ids=(c.dataset.images||'').split(',').map(s=>s.trim()).filter(Boolean);if(!ids.length)return;
  const W=c.dataset.width||'100%',WM=c.dataset.widthMobile||'200%',cache={};
  const tile=src=>cache[src]||(cache[src]=new Promise((ok,no)=>{const im=new Image();im.crossOrigin='anonymous';
    im.onload=()=>{const cv=document.createElement('canvas'),w=im.naturalWidth,h=im.naturalHeight;cv.width=w;cv.height=h*2;const x=cv.getContext('2d');
      x.drawImage(im,0,0);x.save();x.translate(0,h*2);x.scale(1,-1);x.drawImage(im,0,0);x.restore();
      cv.toBlob(b=>b?ok(URL.createObjectURL(b)):no(),'image/jpeg',.9)};im.onerror=no;im.src=src}));
  const apply=()=>document.querySelectorAll('.page-section .section-background img').forEach(img=>{
    const raw=img.getAttribute('data-src')||img.currentSrc||img.src||'';if(!raw||!ids.some(id=>raw.includes(id)))return;
    const bg=img.closest('.section-background');if(!bg||bg.dataset.ctTile)return;bg.dataset.ctTile=1;bg.classList.add('ct-tiling');
    tile(raw.split('?')[0]+'?format=2500w').then(u=>{bg.style.backgroundImage=`url("${u}")`;bg.classList.add('ct-tiled')}).catch(()=>{delete bg.dataset.ctTile;bg.classList.remove('ct-tiling')})});
  document.documentElement.style.setProperty('--ct-tile-w',W);document.documentElement.style.setProperty('--ct-tile-wm',WM);
  apply();new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});
};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',run):run()})();
