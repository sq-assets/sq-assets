/* Courtney Tibbets Events: process steps. Kill Vanilla Studio, killvanillastudio.com */
(()=>{
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const rnd=s=>{const x=Math.sin(s*9301+49297)*233280;return x-Math.floor(x)};
  const bodyImgs=h=>[...new DOMParser().parseFromString(h||'','text/html').querySelectorAll('img')]
    .map(i=>(i.getAttribute('data-src')||i.getAttribute('src')||'').split('?')[0]).filter(u=>/^https?:/.test(u))
    .filter((u,i,a)=>a.indexOf(u)===i);
  document.querySelectorAll('.process').forEach(async el=>{
    const ds=el.dataset,set=(k,v)=>{if(v)el.style.setProperty(k,v)};
    [['--pr-num-color',ds.numberColor],['--pr-title-color',ds.titleColor],['--pr-text-color',ds.textColor],
     ['--pr-num-size',ds.numberSize],['--pr-title-size',ds.titleSize],['--pr-title-size-mobile',ds.titleSizeMobile],
     ['--pr-text-size',ds.textSize],['--pr-step-gap',ds.stepGap],['--pr-dim',ds.dim],['--pr-radius',ds.radius],
     ['--pr-img-h',ds.imageHeight],['--pr-big-size',ds.bigSize],['--pr-big-size-mobile',ds.bigSizeMobile],['--pr-gap',ds.gap],
     ['--pr-stk',ds.stickerSize],['--pr-stk-mobile',ds.stickerSizeMobile]].forEach(([k,v])=>set(k,v));
    if(ds.fontName){el.style.setProperty('--pr-font','"'+ds.fontName+'"');
      if(ds.fontUrl&&window.FontFace)new FontFace(ds.fontName,'url("'+ds.fontUrl+'")').load().then(f=>{document.fonts.add(f);try{centre()}catch(e){}}).catch(()=>{})}
    const j=await fetch((ds.collection||'/process').replace(/\/$/,'')+'?format=json').then(r=>r.json()).catch(()=>({}));
    let items=j.items||[];if((ds.order||'oldest')==='oldest')items.reverse();if(+ds.max)items=items.slice(0,+ds.max);
    if(!items.length)return;
    const nums=(ds.media||'numbers')==='numbers',imgs=!nums&&ds.media!=='off'&&items.some(i=>i.assetUrl);
    const STK=ds.stickers!=='off',SPREAD=parseFloat(ds.stickerSpread)||1,TILT=parseFloat(ds.stickerTilt)||14;
    el.classList.toggle('pr-noimg',!imgs&&!nums);el.classList.toggle('pr-right',ds.side==='right');
    const media=document.createElement('div'),text=document.createElement('div');media.className='pr-media';text.className='pr-text';
    const stk=[];
    items.forEach((it,i)=>{
      const src=it.assetUrl?it.assetUrl+'?format=1500w':'';
      const no=String(i+1).padStart(2,'0');
      if(nums){const b=document.createElement('div');b.className='pr-big';b.textContent=no;media.append(b)}
      if(imgs){const im=new Image();im.src=src;im.alt=it.title||'';media.append(im)}
      const ex=(it.excerpt||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
      const s=document.createElement('div');s.className='pr-step';
      s.innerHTML=(nums?'<div class="pr-mbig">'+no+'</div>':'')+(imgs&&src?'<img class="pr-mimg" src="'+esc(src)+'" alt="" loading="lazy">':'')+
        (!nums&&ds.numbers!=='off'?'<div class="pr-num">'+no+'</div>':'')+
        '<h3 class="pr-title">'+esc(it.title||'')+'</h3><p class="pr-desc">'+esc(ex)+'</p>';
      /* stickers: images in the post body (or the thumbnail, in numbers mode) */
      const list=STK?bodyImgs(it.body):[];
      if(STK&&!list.length&&nums&&it.assetUrl)list.push(it.assetUrl.split('?')[0]);
      stk[i]=list.map((u,k)=>{
        const r=v=>rnd(i*31+k*7+v),c=list.length,a=(k/c)*Math.PI*2+r(1)*.8-Math.PI/2;
        const im=new Image();im.src=u+'?format=750w';im.alt='';im.className='pr-stk';
        im.style.left=(50+Math.cos(a)*(46+r(2)*14)*SPREAD)+'%';im.style.top=(50+Math.sin(a)*(58+r(3)*14)*SPREAD)+'%';
        im.style.setProperty('--r',((r(4)*2-1)*TILT).toFixed(1)+'deg');im.style.setProperty('--d',(k*.09)+'s');
        media.append(im);
        if(k<2){const m=im.cloneNode();m.className='pr-mstk';m.style.left=(k?18:82)+'%';m.style.top=(k?'62%':'14%');s.append(m)}
        return im;
      });
      text.append(s);
    });
    el.innerHTML='';if(imgs||nums)el.append(media);el.append(text);
    const sec=el.closest('.page-section');
    for(let p=el.parentElement;p&&p!==sec;p=p.parentElement)p.style.setProperty('overflow','visible','important');
    if(sec)sec.style.setProperty('overflow-x','clip','important');
    /* centre the number in the screen, below the header */
    function centre(){const hd=document.querySelector('#header'),hb=hd?Math.max(0,hd.getBoundingClientRect().bottom):0;
      media.style.setProperty('--pr-top',Math.max(hb,hb+(innerHeight-hb-media.offsetHeight)/2)+'px')}
    const steps=[...text.children],pics=[...media.querySelectorAll('.pr-big,.pr-media>img:not(.pr-stk)')];let cur=-1,raf=0;
    const show=k=>{if(k===cur)return;cur=k;steps.forEach((s,i)=>s.classList.toggle('on',i===k));pics.forEach((p,i)=>p.classList.toggle('on',i===k));
      stk.forEach((l,i)=>l.forEach(x=>x.classList.toggle('on',i===k)))};
    const update=()=>{raf=0;const m=media.getBoundingClientRect();
      const line=(m.height?m.top+m.height*(parseFloat(ds.trigger)||.5):innerHeight/2);let best=0;
      steps.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)best=i});show(best)};
    centre();show(0);update();
    if(document.fonts)document.fonts.ready.then(()=>{centre();update()});
    addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(update)},{passive:true});
    addEventListener('resize',()=>{centre();update()});addEventListener('load',()=>{centre();update()});
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.2});
    steps.forEach(s=>io.observe(s));
  });
})();
