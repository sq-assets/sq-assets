/* Courtney Tibbets Events: heart rows. Kill Vanilla Studio, killvanillastudio.com
   Code Block in the section: <div class="heart-rows" ...></div>. Each Gallery Block in the same section becomes a row. */
(()=>{
  const HEART='M50 88 C20 66 4 50 4 30 C4 15 16 4 30 4 C39 4 46 9 50 17 C54 9 61 4 70 4 C84 4 96 15 96 30 C96 50 80 66 50 88Z';
  const clean=u=>(u||'').split('?')[0];
  const imgsOf=b=>[...new Set([...b.querySelectorAll('img')].map(i=>clean(i.getAttribute('data-src')||i.getAttribute('data-image')||i.currentSrc||i.src)).filter(u=>/^https?:\/\//.test(u)))];
  const solid=c=>c&&!/rgba\(0, 0, 0, 0\)|transparent/.test(c);
  const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const init=el=>{
    const ds=el.dataset,sec=el.closest('.page-section');if(!sec||el.dataset.hrDone)return;el.dataset.hrDone=1;
    const srcs=[...new Set([...sec.querySelectorAll('.sqs-block-gallery,.gallery-block')].map(b=>b.closest('.fe-block')||b))];
    const rows=srcs.map(imgsOf).filter(l=>l.length);if(!rows.length)return;
    srcs.forEach(b=>b.classList.add('hr-src'));
    const dirs=(ds.directions||'left,right').split(',').map(s=>s.trim());
    const set=(k,v)=>{if(v)el.style.setProperty(k,/^-?[\d.]+$/.test(v.trim())?v.trim()+'px':v)};
    set('--hr-gap',ds.gap);set('--hr-row-gap',ds.rowGap);set('--hr-radius',ds.radius);set('--hr-glow',ds.glowColor);set('--hr-glow-size',ds.glowSize);
    const TRAVEL=parseFloat(ds.travel)||40;
    /* build a set of rows into a host */
    const build=host=>{const wrap=document.createElement('div');wrap.className='hr-wrap';
      const rs=rows.map((list,i)=>{const r=document.createElement('div');r.className='hr-row';const t=document.createElement('div');t.className='hr-track';
        r.append(t);wrap.append(r);return{t,list,dir:dirs[i%dirs.length]||'left',x:0,tx:0}});
      host.append(wrap);
      const fill=()=>{rs.forEach(r=>{r.t.innerHTML='';const h=r.t.parentElement.offsetHeight||200,need=innerWidth*(1+TRAVEL/100)+innerWidth*.5;
        const per=Math.max(1,r.list.length)*h*.8,copies=Math.max(1,Math.ceil(need/per));
        for(let c=0;c<copies;c++)r.list.forEach(u=>{const im=new Image();im.src=u+'?format=750w';im.alt='';im.loading='lazy';im.decoding='async';
          im.draggable=false;im.tabIndex=0;im.setAttribute('role','button');im.setAttribute('aria-label','Open photo');im.dataset.full=u;r.t.append(im)})})};
      return{wrap,rs,fill}};
    const page=build(el);
    /* full width of the screen, whatever the Code Block's width */
    const imp=(e,p,v)=>e.style.setProperty(p,v,'important');
    const fit=()=>{const fe=el.closest('.fe-block');if(fe)el.style.height=fe.offsetHeight+'px';
      for(let p=el.parentElement;p&&p!==sec;p=p.parentElement)imp(p,'overflow','visible');imp(sec,'overflow-x','clip');
      const w=page.wrap;w.style.width=document.documentElement.clientWidth+'px';w.style.marginLeft='0';w.style.marginLeft=-w.getBoundingClientRect().left+'px'};
    /* scroll-linked slide */
    const move=(set,raw)=>{const r=set.wrap.getBoundingClientRect(),vh=innerHeight,p=Math.min(Math.max((vh-r.top)/(vh+r.height),0),1),T=innerWidth*TRAVEL/100;
      set.rs.forEach(row=>{row.tx=row.dir==='right'?-T*(1-p):-T*p;if(raw)row.x=row.tx})};
    const sets=[page];let raf=0;
    const tick=()=>{let more=0;sets.forEach(s=>s.rs.forEach(r=>{r.x+=(r.tx-r.x)*.12;if(Math.abs(r.tx-r.x)>.3)more=1;else r.x=r.tx;
      r.t.style.transform='translate3d('+r.x.toFixed(1)+'px,0,0)'}));raf=more?requestAnimationFrame(tick):0};
    const update=()=>{sets.forEach(s=>move(s));if(!raf)raf=requestAnimationFrame(tick)};
    /* lightbox */
    const bg=ds.bg||(()=>{for(const e of [sec.querySelector('.section-background'),sec,document.body]){if(!e)continue;const c=getComputedStyle(e).backgroundColor;if(solid(c))return c}return '#F8F7F3'})();
    const txt=sec.querySelector('.fe-block p,.fe-block h1,.fe-block h2,.fe-block h3')||sec;
    const lb=document.createElement('div');lb.className='hr-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Photo');
    lb.style.setProperty('--hr-bg',bg);lb.style.setProperty('--hr-ink',ds.closeColor||getComputedStyle(txt).color);
    ['--hr-radius','--hr-gap','--hr-row-gap','--hr-glow','--hr-glow-size'].forEach(k=>{const v=el.style.getPropertyValue(k);if(v)lb.style.setProperty(k,v)});
    if(ds.closeSize)lb.style.setProperty('--hr-close-w',/^[\d.]+$/.test(ds.closeSize)?ds.closeSize+'px':ds.closeSize);if(ds.speed)lb.style.setProperty('--hr-speed',ds.speed);
    lb.innerHTML='<div class="hr-hero"><img alt="" draggable="false"></div><a class="hr-close" href="#" aria-label="Close"><svg viewBox="0 0 100 90" aria-hidden="true"><path d="'+HEART+'"/></svg><span></span></a>';
    lb.querySelector('.hr-close span').textContent=ds.closeText||'Close';
    const hero=lb.querySelector('.hr-hero img');document.body.append(lb);
    const inner=build(lb);sets.push(inner);
    let opener=null,busy=0;
    const vars=img=>{const r=img&&img.isConnected?img.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:60,height:60};
      const hx=r.left+r.width/2,hy=r.top+r.height/2,W=innerWidth,H=innerHeight;
      const far=Math.max(...[[0,0],[W,0],[0,H],[W,H]].map(([x,y])=>Math.hypot(x-hx,y-hy)));
      [['--hx',hx+'px'],['--hy',hy+'px'],['--hs0',Math.max(40,Math.min(r.width,r.height))+'px'],['--hs',Math.round(far*2.7)+'px']].forEach(([k,v])=>lb.style.setProperty(k,v))};
    const show=(img,smooth,first)=>{const u=img.dataset.full;if(first){hero.src=img.currentSrc||img.src}else hero.classList.add('hr-out');
      const pre=new Image();pre.onload=()=>{hero.src=pre.src;hero.classList.remove('hr-out')};pre.src=u+'?format=2500w';
      lb.scrollTo({top:0,behavior:smooth?'smooth':'instant'})};
    const open=img=>{if(busy)return;busy=1;opener=img;show(img,0,1);vars(img);
      document.documentElement.classList.add('hr-lock');lb.classList.add('open');inner.fill();move(inner,1);update();
      if(reduce()){busy=0;lb.querySelector('.hr-close').focus();return}
      lb.classList.add('zooming');lb.addEventListener('animationend',()=>{lb.classList.remove('zooming');busy=0;lb.querySelector('.hr-close').focus({preventScroll:true})},{once:true})};
    const close=()=>{if(busy||!lb.classList.contains('open'))return;busy=1;
      const done=()=>{lb.classList.remove('open','closing');document.documentElement.classList.remove('hr-lock');busy=0;if(opener)opener.focus({preventScroll:true})};
      if(reduce()){done();return}
      vars(opener);lb.classList.add('closing');lb.addEventListener('animationend',done,{once:true})};
    el.addEventListener('click',e=>{const im=e.target.closest('.hr-track img');if(im)open(im)});
    el.addEventListener('keydown',e=>{const im=e.target.closest('.hr-track img');if(im&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(im)}});
    lb.addEventListener('click',e=>{if(e.target.closest('.hr-close')){e.preventDefault();close();return}
      const im=e.target.closest('.hr-track img');if(im)show(im,true)});
    lb.addEventListener('keydown',e=>{const im=e.target.closest('.hr-track img');if(im&&(e.key==='Enter'||e.key===' ')){e.preventDefault();show(im,true)}});
    addEventListener('keydown',e=>{if(e.key==='Escape')close()});
    /* keep guests' photos from being saved casually */
    if(ds.protect!=='off')[el,lb].forEach(x=>x.addEventListener('contextmenu',e=>{if(e.target.tagName==='IMG')e.preventDefault()}));
    lb.addEventListener('scroll',update,{passive:true});addEventListener('scroll',update,{passive:true});
    const refresh=()=>{fit();page.fill();if(lb.classList.contains('open'))inner.fill();sets.forEach(s=>move(s,1));update()};
    addEventListener('resize',refresh);addEventListener('load',refresh);refresh();
  };
  const go=()=>document.querySelectorAll('.heart-rows').forEach(init);
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
  addEventListener('load',go);
})();
