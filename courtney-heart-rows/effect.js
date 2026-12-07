/* Courtney Tibbets Events: heart rows. Kill Vanilla Studio, killvanillastudio.com
   Code Block in the section: <div class="heart-rows" ...></div>. Each Gallery Block in the same section becomes a row. */
(()=>{
  const HEART='M50 88 C20 66 4 50 4 30 C4 15 16 4 30 4 C39 4 46 9 50 17 C54 9 61 4 70 4 C84 4 96 15 96 30 C96 50 80 66 50 88Z';
  const SVG='<svg viewBox="0 0 100 90" aria-hidden="true"><path d="'+HEART+'"/></svg>';
  const clean=u=>(u||'').split('?')[0];
  const imgsOf=b=>{const seen=new Set();return [...b.querySelectorAll('img')].map(i=>({u:clean(i.getAttribute('data-src')||i.getAttribute('data-image')||i.currentSrc||i.src),
    fp:(i.getAttribute('data-image-focal-point')||'0.5,0.5').split(',').map(Number),dim:(i.getAttribute('data-image-dimensions')||'').split('x').map(Number)}))
    .filter(x=>/^https?:\/\//.test(x.u)&&!seen.has(x.u)&&seen.add(x.u))};
  const solid=c=>c&&!/rgba\(0, 0, 0, 0\)|transparent/.test(c);
  const px=v=>v&&/^-?[\d.]+$/.test(v.trim())?v.trim()+'px':v;
  const clamp=x=>Math.min(Math.max(x,0),1);
  const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const edit=()=>document.body.classList.contains('sqs-edit-mode-active');
  const init=el=>{
    const ds=el.dataset,sec=el.closest('.page-section');if(!sec||el.dataset.hrDone)return;el.dataset.hrDone=1;
    const srcs=[...new Set([...sec.querySelectorAll('.sqs-block-gallery,.gallery-block')].map(b=>b.closest('.fe-block')||b))];
    const rows=srcs.map(imgsOf).filter(l=>l.length);if(!rows.length)return;
    srcs.forEach(b=>b.classList.add('hr-src'));
    const dirs=(ds.directions||'left,right').split(',').map(s=>s.trim());
    const vars={'--hr-gap':px(ds.gap),'--hr-row-gap':px(ds.rowGap),'--hr-radius':px(ds.radius),'--hr-glow':ds.glowColor||'#ff62c2','--hr-glow-size':px(ds.glowSize),
      '--hr-hover-color':ds.hoverColor,'--hr-hover-text':ds.hoverTextColor,'--hr-hover-size':px(ds.hoverSize),'--hr-hover-font':px(ds.hoverFontSize),
      '--hr-close-color':ds.closeColor,'--hr-close-text':ds.closeTextColor,'--hr-close-w':px(ds.closeSize),'--hr-speed':ds.speed,'--hr-fit':ds.fit,'--hr-hero-gap':px(ds.heroGap),'--hr-ring':ds.ringColor};
    const apply=t=>Object.entries(vars).forEach(([k,v])=>{if(v)t.style.setProperty(k,v)});apply(el);
    const ROWS=Math.min(100,Math.max(20,parseFloat(ds.rowsHeight)||70)),OFF=(ds.open||'')==='off',HOVER=ds.hover!=='off'&&!OFF,HTEXT=ds.hoverText||'View',PACE=parseFloat(ds.pace)||1;
    /* rows */
    const build=host=>{const wrap=document.createElement('div');wrap.className='hr-wrap';
      const rs=rows.map((list,i)=>{const r=document.createElement('div');r.className='hr-row';const t=document.createElement('div');t.className='hr-track';
        r.append(t);wrap.append(r);return{r,t,list,dir:dirs[i%dirs.length]||'left',x:0,tx:0,d:0}});
      host.append(wrap);return{wrap,rs}};
    const fill=(set,onload)=>set.rs.forEach(row=>{row.t.innerHTML='';
      const add=({u,fp,dim})=>{const it=document.createElement('div');it.className='hr-item';if(!OFF){it.tabIndex=0;it.setAttribute('role','button');it.setAttribute('aria-label','Open photo')}it.dataset.full=u;
        it.dataset.fp=(isFinite(fp[0])?fp[0]:.5)*100+'% '+(isFinite(fp[1])?fp[1]:.5)*100+'%';
        const im=new Image();im.alt='';im.draggable=false;im.decoding='async';im.onload=onload;if(dim[0]&&dim[1])im.style.aspectRatio=dim[0]+'/'+dim[1];im.style.objectPosition=it.dataset.fp;im.src=u+'?format=750w';it.append(im);
        if(HOVER){const b=document.createElement('span');const plain=ds.hoverStyle==='button';b.className='hr-badge'+(plain?' hr-btn-badge':'');b.innerHTML=(plain?'':SVG)+'<span></span>';b.lastChild.textContent=HTEXT;it.append(b)}
        row.t.append(it)};
      row.list.forEach(add)});
    const measure=set=>set.rs.forEach(row=>{row.d=Math.max(0,row.t.scrollWidth-set.wrap.clientWidth)});
    const place=(set,p,raw)=>set.rs.forEach(row=>{row.tx=row.dir==='right'?-row.d*(1-p):-row.d*p;if(raw)row.x=row.tx});
    /* page: full width, section holds until every photo has passed */
    const page=build(el);
    const imp=(e,p,v)=>e.style.setProperty(p,v,'important');
    const scene=document.createElement('div');scene.className='hr-scene';let stickTop=0;
    const D=set=>Math.max(0,...set.rs.map(r=>r.d));
    const mode=()=>((innerWidth<768?ds.heightMobile||ds.height:ds.height)||'block').trim();
    /* optional heading above the rows */
    const TITLE=(ds.title||'').trim();let title=null,head=null;
    if(TITLE==='section'){/* use the real heading from a text block in this section (keeps the H2 for SEO) */
      const h=[...sec.querySelectorAll('.fe-block h1,.fe-block h2,.fe-block h3,.fe-block h4')].find(x=>!el.contains(x));
      if(h&&!edit()){title=document.createElement('div');title.className='hr-title hr-title-real';const fb=h.closest('.fe-block');title.append(h);head=h;
        if(fb)fb.classList.add('hr-src');el.append(title)}}
    else if(TITLE){title=document.createElement('h2');title.className='hr-title';title.textContent=TITLE;head=title;el.append(title)}
    if(title){const tv={'--hr-title-color':ds.titleColor,'--hr-title-size':px(ds.titleSize),'--hr-title-size-m':px(ds.titleSizeMobile),'--hr-title-align':ds.titleAlign,'--hr-title-case':ds.titleCase};
      Object.entries(tv).forEach(([k,v])=>{if(v&&v!=='fill')el.style.setProperty(k,v)});
      if(ds.titleColor)title.classList.add('hr-t-color');
      if(ds.titleFont){title.classList.add('hr-t-font');el.style.setProperty('--hr-title-font','"'+ds.titleFont+'"');
        if(ds.titleFontUrl&&window.FontFace)new FontFace(ds.titleFont,'url("'+ds.titleFontUrl+'")').load().then(f=>{document.fonts.add(f);refresh()}).catch(()=>{})}
      if(document.fonts)document.fonts.ready.then(()=>refresh())}
    /* fill: scale the heading to span the full width */
    const fillTitle=()=>{if(!title)return;const want=(innerWidth<768?ds.titleSizeMobile||ds.titleSize:ds.titleSize)||'';
      if(want.trim()!=='fill'){head.style.removeProperty('white-space');if(want&&title.classList.contains('hr-title-real'))head.style.setProperty('font-size',px(want),'important');else head.style.removeProperty('font-size');return}
      head.style.setProperty('white-space','nowrap','important');head.style.setProperty('font-size','100px','important');
      const r=document.createRange();r.selectNodeContents(head);const tw=r.getBoundingClientRect().width,cs=getComputedStyle(title);
      const avail=title.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
      if(tw>0)head.style.setProperty('font-size',(100*avail/tw*.98).toFixed(2)+'px','important')};
    const sizeTitle=()=>{title.style.width=document.documentElement.clientWidth+'px';title.style.setProperty('margin-left','0px','important');title.style.setProperty('margin-left',-title.getBoundingClientRect().left+'px','important');fillTitle()};
    const TGAP=parseFloat(ds.titleGap||24);
    const fit=()=>{const fe=el.closest('.fe-block');if(fe)el.style.height=fe.offsetHeight+'px';
      const w0=page.wrap;
      if(edit()){sec.style.minHeight=sec.style.height='';sec.style.removeProperty('overflow');w0.style.top=w0.style.bottom=w0.style.height='';return}
      const off=el.getBoundingClientRect().top-sec.getBoundingClientRect().top;
      if(mode()==='screen'){const hd=document.querySelector('#header'),hb=hd?hd.offsetHeight:0,pad=parseFloat(ds.screenGap||24);
        sec.style.minHeight='';sec.style.height=innerHeight+'px';sec.style.setProperty('overflow','clip','important');
        let tTop=hb+pad,th=0;if(title){sizeTitle();title.style.top=(tTop-off)+'px';th=title.offsetHeight+TGAP}
        let h=innerHeight*ROWS/100,t=(innerHeight-h)/2;const minTop=tTop+th;if(t<minTop){t=minTop;h=Math.min(h,innerHeight-t-pad)}
        w0.style.top=(t-off)+'px';w0.style.bottom='auto';w0.style.height=Math.max(140,h)+'px'}
      else{sec.style.minHeight=sec.style.height='';sec.style.removeProperty('overflow');
        if(title){sizeTitle();title.style.top='0px';const th=title.offsetHeight+TGAP;w0.style.top=th+'px';w0.style.bottom='0px';w0.style.height=''}
        else w0.style.top=w0.style.bottom=w0.style.height=''}
      for(let p=el.parentElement;p&&p!==sec;p=p.parentElement)imp(p,'overflow','visible');if(mode()!=='screen')imp(sec,'overflow-x','clip');
      const w=page.wrap;w.style.width=document.documentElement.clientWidth+'px';w.style.marginLeft='0';w.style.marginLeft=-w.getBoundingClientRect().left+'px'};
    const pin=()=>{const want=!edit();
      if(want&&!scene.isConnected){sec.classList.add('hr-sec');sec.before(scene);scene.append(sec)}
      else if(!want&&scene.isConnected){scene.replaceWith(sec);sec.classList.remove('hr-sec')}
      if(!scene.isConnected){sec.style.top='';return}
      const H=innerHeight,sh=sec.offsetHeight,off=el.getBoundingClientRect().top-sec.getBoundingClientRect().top;
      stickTop=sh<=H||mode()==='screen'?0:Math.min(0,Math.max(H-sh,H/2-off-el.offsetHeight/2));sec.style.top=stickTop+'px';
      scene.style.height=(sh+D(page)*PACE)+'px'};
    const pageP=()=>{if(!scene.isConnected)return 0;const r=scene.getBoundingClientRect(),run=scene.offsetHeight-sec.offsetHeight;return run>0?clamp((stickTop-r.top)/run):0};
    /* full-screen view */
    const bg=ds.bg||(()=>{for(const e of [sec.querySelector('.section-background'),sec,document.body]){if(!e)continue;const c=getComputedStyle(e).backgroundColor;if(solid(c))return c}return '#F8F7F3'})();
    const lb=document.createElement('div');lb.className='hr-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Photo');
    lb.style.setProperty('--hr-bg',bg);apply(lb);
    lb.innerHTML='<div class="hr-hero"><img alt="" draggable="false"></div><div class="hr-inscene"></div><button type="button" class="hr-close" aria-label="Close">'+SVG+'<span></span></button>';
    lb.querySelector('.hr-close span').textContent=ds.closeText||'Close';
    if(ds.closeStyle==='button')lb.querySelector('.hr-close').classList.add('hr-pill');
    const hero=lb.querySelector('.hr-hero img'),inscene=lb.querySelector('.hr-inscene');document.body.append(lb);
    const inner=build(inscene);
    lb.style.setProperty('--hr-lb-h',ROWS+'vh');lb.style.setProperty('--hr-lb-top',((100-ROWS)/2)+'vh');
    const sizeInner=()=>{measure(inner);inscene.style.height=(innerHeight*(ROWS+(100-ROWS)/2)/100+D(inner)*PACE)+'px'};
    const innerP=()=>{const r=inscene.getBoundingClientRect(),top=Math.max(innerHeight*(100-ROWS)/200,0),run=inscene.offsetHeight-innerHeight*ROWS/100-top;return run>0?clamp((top-r.top)/run):0};
    /* motion */
    let raf=0;const sets=[page,inner];
    const tick=()=>{let more=0;sets.forEach(s=>s.rs.forEach(r=>{r.x+=(r.tx-r.x)*.14;if(Math.abs(r.tx-r.x)>.3)more=1;else r.x=r.tx;
      r.t.style.transform='translate3d('+r.x.toFixed(1)+'px,0,0)'}));raf=more?requestAnimationFrame(tick):0};
    const update=()=>{place(page,pageP());if(lb.classList.contains('open'))place(inner,innerP());if(!raf)raf=requestAnimationFrame(tick)};
    let tm=0;const remeasure=()=>{clearTimeout(tm);tm=setTimeout(()=>{measure(page);pin();if(lb.classList.contains('open'))sizeInner();update()},120)};
    fill(page,remeasure);fill(inner,remeasure);
    /* open / close with a growing heart */
    let opener=null,busy=0;
    const setVars=img=>{const r=img&&img.isConnected&&img.offsetWidth?img.getBoundingClientRect():{left:innerWidth/2-30,top:innerHeight/2-30,width:60,height:60};
      const hx=r.left+r.width/2,hy=r.top+r.height/2,W=innerWidth,H=innerHeight;
      const far=Math.max(...[[0,0],[W,0],[0,H],[W,H]].map(([x,y])=>Math.hypot(x-hx,y-hy)));
      const v=[['--hx',hx+'px'],['--hy',hy+'px'],['--hs0',Math.max(40,Math.min(r.width,r.height)*.9)+'px'],['--hs',Math.round(far*2.7)+'px']];
      return v};
    const after=(fn)=>{let d=0;const go=()=>{if(!d){d=1;fn()}};lb.addEventListener('animationend',go,{once:true});
      setTimeout(go,(parseFloat(getComputedStyle(lb).getPropertyValue('--hr-speed'))||1.3)*1000+250)};
    const ring=(v,back)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 100 90');s.setAttribute('preserveAspectRatio','none');
      s.setAttribute('class','hr-ring'+(back?' closing':''));s.innerHTML='<path d="'+HEART+'"/>';v.forEach(([k,x])=>s.style.setProperty(k,x));apply(s);
      document.body.append(s);s.addEventListener('animationend',()=>s.remove(),{once:true});setTimeout(()=>s.remove(),2500)};
    const show=(it,smooth,first)=>{const u=it.dataset.full,thumb=it.querySelector('img');hero.style.objectPosition=it.dataset.fp||'50% 50%';
      if(first)hero.src=thumb.currentSrc||thumb.src;else hero.classList.add('hr-out');
      const pre=new Image();pre.onload=()=>{hero.src=pre.src;hero.classList.remove('hr-out')};pre.src=u+'?format=2500w';
      lb.scrollTo({top:0,behavior:smooth?'smooth':'instant'})};
    const open=it=>{if(busy)return;busy=1;opener=it;show(it,0,1);const v=setVars(it);v.forEach(([k,x])=>lb.style.setProperty(k,x));
      document.documentElement.classList.add('hr-lock');lb.classList.add('open');sizeInner();place(inner,0,1);update();
      if(reduce()){busy=0;return}
      lb.classList.add('zooming');ring(v);
      after(()=>{lb.classList.remove('zooming');busy=0;lb.querySelector('.hr-close').focus({preventScroll:true})})};
    const close=()=>{if(busy||!lb.classList.contains('open'))return;busy=1;
      const done=()=>{lb.classList.remove('open','closing');document.documentElement.classList.remove('hr-lock');busy=0;if(opener)opener.focus({preventScroll:true})};
      if(reduce()){done();return}
      const v=setVars(opener);v.forEach(([k,x])=>lb.style.setProperty(k,x));lb.classList.add('closing');ring(v,1);after(done)};
    /* open on the page itself, like the read more sections */
    const MODE=(ds.open||'page').trim();
    const panel=document.createElement('div');panel.className='hr-panel';panel.style.setProperty('--hr-bg',bg);apply(panel);
    panel.innerHTML='<img alt="" draggable="false"><button type="button" class="hr-close" aria-label="Close">'+SVG+'<span></span></button>';
    panel.querySelector('.hr-close span').textContent=ds.closeText||'Close';if(ds.closeStyle==='button')panel.querySelector('.hr-close').classList.add('hr-pill');
    const pimg=panel.querySelector('img');let y0=0;
    const zoomEl=(v,cls)=>{const z=document.createElement('div');z.className='hr-zoom'+(cls?' '+cls:'');v.forEach(([k,x])=>z.style.setProperty(k,x));
      z.style.setProperty('--hr-zc',bg);apply(z);document.body.append(z);return z};
    const zEnd=(z,fn)=>{let d=0;const go=()=>{if(!d){d=1;fn()}};z.addEventListener('animationend',go,{once:true});
      setTimeout(go,(parseFloat(getComputedStyle(z).getPropertyValue('--hr-speed'))||1.3)*1000+250)};
    const pshow=(it,first)=>{const u=it.dataset.full,thumb=it.querySelector('img');pimg.style.objectPosition=it.dataset.fp||'50% 50%';
      if(first)pimg.src=thumb.currentSrc||thumb.src;else pimg.classList.add('hr-out');
      const pre=new Image();pre.onload=()=>{pimg.src=pre.src;pimg.classList.remove('hr-out')};pre.src=u+'?format=2500w'};
    const ptop=()=>panel.getBoundingClientRect().top+scrollY;
    const popen=it=>{if(busy)return;busy=1;opener=it;y0=scrollY;const v=setVars(it);pshow(it,1);
      const hd=document.querySelector('#header');panel.style.setProperty('--hr-hb',(hd?hd.offsetHeight:0)+'px');
      const finish=()=>{(scene.isConnected?scene:sec).before(panel);refresh();scrollTo({top:ptop(),behavior:'instant'});
        if(z){z.classList.add('fade');setTimeout(()=>z.remove(),480)}busy=0;panel.querySelector('.hr-close').focus({preventScroll:true})};
      if(reduce()){var z=null;finish();return}
      z=zoomEl(v);ring(v);zEnd(z,finish)};
    const pclose=()=>{if(busy||!panel.isConnected)return;busy=1;
      const flat=zoomEl([],'flat fade');requestAnimationFrame(()=>flat.classList.remove('fade'));
      setTimeout(()=>{panel.remove();refresh();scrollTo({top:y0,behavior:'instant'});place(page,pageP(),1);
        page.rs.forEach(r=>{r.x=r.tx;r.t.style.transform='translate3d('+r.x.toFixed(1)+'px,0,0)'});
        requestAnimationFrame(()=>{const v=setVars(opener);flat.remove();
          if(reduce()){busy=0;return}
          const z=zoomEl(v,'closing');ring(v,1);zEnd(z,()=>{z.remove();busy=0;if(opener)opener.focus({preventScroll:true})})})},reduce()?0:460)};
    panel.addEventListener('click',e=>{if(e.target.closest('.hr-close')){e.preventDefault();e.stopPropagation();pclose()}});
    if(ds.protect!=='off')panel.addEventListener('contextmenu',e=>{if(e.target.tagName==='IMG')e.preventDefault()});
    const pick=it=>{if(MODE!=='page'){open(it);return}
      if(panel.isConnected){opener=it;pshow(it);scrollTo({top:ptop(),behavior:'smooth'})}else popen(it)};
    /* data-open="off": photos just scroll, nothing opens */
    if(OFF)el.classList.add('hr-static');
    if(!OFF)el.addEventListener('click',e=>{const it=e.target.closest('.hr-item');if(it){e.preventDefault();e.stopPropagation();pick(it)}});
    if(!OFF)el.addEventListener('keydown',e=>{const it=e.target.closest('.hr-item');if(it&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(it)}});
    lb.addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('.hr-close')){e.preventDefault();close();return}
      const it=e.target.closest('.hr-item');if(it){opener=page.wrap.querySelector('.hr-item[data-full="'+it.dataset.full+'"]')||opener;show(it,true)}});
    lb.addEventListener('keydown',e=>{const it=e.target.closest('.hr-item');if(it&&(e.key==='Enter'||e.key===' ')){e.preventDefault();show(it,true)}});
    addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(lb.classList.contains('open')){e.stopPropagation();e.preventDefault();close()}
      else if(panel.isConnected){e.stopPropagation();e.preventDefault();pclose()}},true);
    if(ds.protect!=='off')[el,lb].forEach(x=>x.addEventListener('contextmenu',e=>{if(e.target.closest('.hr-item,.hr-hero'))e.preventDefault()}));
    lb.addEventListener('scroll',update,{passive:true});addEventListener('scroll',update,{passive:true});
    const refresh=()=>{fit();measure(page);pin();if(lb.classList.contains('open'))sizeInner();place(page,pageP(),1);update()};
    new MutationObserver(()=>refresh()).observe(document.body,{attributes:true,attributeFilter:['class']});
    addEventListener('resize',refresh);addEventListener('load',refresh);refresh();
  };
  const go=()=>document.querySelectorAll('.heart-rows').forEach(init);
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
  addEventListener('load',go);
})();
