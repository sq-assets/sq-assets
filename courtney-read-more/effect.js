/* Courtney Tibbets Events: read more (expandable sections). Kill Vanilla Studio, killvanillastudio.com
   Hidden section: a Code Block with <div class="read-more-section" data-more="about"></div>
   Button: any Button/link whose URL is #more-about (same name). Several sections can share a name. */
(()=>{
  const go=()=>{
    const groups={},edit=()=>document.body.classList.contains('sqs-edit-mode-active');
    document.querySelectorAll('.read-more-section[data-more]').forEach(m=>{
      const s=m.closest('.page-section');if(!s)return;const n=m.dataset.more.trim();
      const g=groups[n]=groups[n]||{secs:[],less:'Read less'};g.secs.push(s);s.classList.add('rm-sec');
      if(m.dataset.less)g.less=m.dataset.less;if(m.dataset.button)g.button=m.dataset;if(m.dataset.zoomColor)g.zoomColor=m.dataset.zoomColor;if(m.dataset.close)g.close=m.dataset.close;if(m.dataset.closeText)g.closeText=m.dataset.closeText;if(m.dataset.heartStart!=null&&m.dataset.heartStart!=='')g.start=parseFloat(m.dataset.heartStart)||0;if(m.dataset.closeSize)g.closeSize=m.dataset.closeSize;if(m.dataset.closeColor)g.closeColor=m.dataset.closeColor;
      if(!g.button&&(m.dataset.glowColor||m.dataset.heartColor))g.button=m.dataset;
      s.dataset.rmReveal=(m.dataset.reveal||'slide').toLowerCase();
      s.querySelectorAll('.fe-block').forEach((b,i)=>b.style.setProperty('--rm-i',i));
    });
    if(!Object.keys(groups).length)return;
    const html=document.documentElement,state={};
    const hb=()=>{const h=document.querySelector('#header');return h?Math.max(0,h.getBoundingClientRect().bottom):0};
    const links=n=>[...document.querySelectorAll('a[href]')].filter(a=>(a.getAttribute('href')||'').endsWith('#more-'+n));
    const label=(n,open)=>links(n).forEach(a=>{if(a.classList.contains('rm-close')||groups[n].keep)return;const t=a.querySelector('.sqs-block-button-element--text, span')||a;
      if(!a.dataset.rmLabel)a.dataset.rmLabel=t.textContent.trim();t.textContent=open?groups[n].less:a.dataset.rmLabel;
      a.setAttribute('aria-expanded',open)});
    const shut=(s,now)=>{s.classList.remove('rm-open');s.style.height=s.scrollHeight+'px';
      if(now){s.style.height='0px';s.classList.add('rm-closed');return}s.offsetHeight;s.style.height='0px';
      const end=e=>{if(e.target!==s||e.propertyName!=='height')return;s.removeEventListener('transitionend',end);if(!s.classList.contains('rm-open'))s.classList.add('rm-closed')};
      s.addEventListener('transitionend',end)};
    const open=(s,a)=>{s.classList.remove('rm-closed','rm-done');
      if(s.dataset.rmReveal==='glide'){const W=s.offsetWidth,H=s.scrollHeight,sr=s.getBoundingClientRect(),r=a&&a.getBoundingClientRect();
        const hx=r?r.left+r.width/2-sr.left:W/2,hy=r?r.top+r.height/2-sr.top:H/2;
        const far=Math.max(...[[0,0],[W,0],[0,H],[W,H]].map(([x,y])=>Math.hypot(x-hx,y-hy)));
        s.style.setProperty('--hx',hx+'px');s.style.setProperty('--hy',hy+'px');s.style.setProperty('--hs0',(r?Math.max(r.width,r.height)*.9:0)+'px');s.style.setProperty('--hs',Math.round(far*2.7)+'px');
        const fin=e=>{if(e.target!==s||e.animationName!=='rmHeart')return;s.removeEventListener('animationend',fin);s.classList.add('rm-done')};s.addEventListener('animationend',fin)}
      s.classList.add('rm-open');s.style.height=s.scrollHeight+'px';
      const done=e=>{if(e.target!==s||e.propertyName!=='height')return;s.removeEventListener('transitionend',done);
        if(s.classList.contains('rm-open'))s.style.height='auto';dispatchEvent(new Event('resize'))};
      s.addEventListener('transitionend',done)};
    const bg=s=>{for(const e of [s.querySelector('.section-background'),s,document.body]){if(!e)continue;
      const c=getComputedStyle(e).backgroundColor;if(c&&!/rgba\(0, 0, 0, 0\)|transparent/.test(c))return c}return '#fff'};
    let busy=0;
    const heartC=(a,d)=>{const c=getComputedStyle(a,'::before').backgroundColor;return c&&!/rgba\(0, 0, 0, 0\)|transparent/.test(c)?c:d};
    const zoom=(a,c0,c1,back,mid)=>{const r=a.getBoundingClientRect(),W=innerWidth,H=innerHeight,hx=r.left+r.width/2,hy=r.top+r.height/2;
      const far=Math.max(...[[0,0],[W,0],[0,H],[W,H]].map(([x,y])=>Math.hypot(x-hx,y-hy)));
      const z=document.createElement('div');z.className='rm-zoom'+(back?' rm-back':'');
      [['--hx',hx+'px'],['--hy',hy+'px'],['--hs0',Math.max(r.width,20)+'px'],['--hs',Math.round(far*2.7)+'px'],['--c0',c0],['--c1',c1]]
        .forEach(([k,v])=>z.style.setProperty(k,v));
      document.body.append(z);busy=1;
      z.addEventListener('animationend',()=>{if(!back){mid();z.classList.add('rm-fade');setTimeout(()=>{z.remove();busy=0},520)}else{z.remove();busy=0}},{once:true});
      return z};
    const zoomOpen=(n,a)=>{const g=groups[n],s0=g.secs[0],c1=g.zoomColor||bg(s0),c0=heartC(a,c1);
      state[n]=1;label(n,true);
      g.last=a;zoom(a,c0,c1,0,()=>{g.secs.forEach(s=>{s.classList.remove('rm-closed');s.classList.add('rm-instant','rm-open');s.style.height='auto'});
        scrollTo({top:s0.getBoundingClientRect().top+scrollY-hb(),behavior:'instant'});
        requestAnimationFrame(()=>g.secs.forEach(s=>s.classList.remove('rm-instant')));dispatchEvent(new Event('resize'))})};
    const zoomClose=(n,a)=>{const g=groups[n],s0=g.secs[0],c1=g.zoomColor||bg(s0);
      const z=document.createElement('div');z.className='rm-zoom rm-fade';z.style.background=c1;z.style.animation='none';z.style.webkitMask=z.style.mask='none';
      document.body.append(z);busy=1;requestAnimationFrame(()=>z.classList.remove('rm-fade'));
      setTimeout(()=>{g.secs.forEach(s=>{s.classList.add('rm-instant');shut(s,1)});state[n]=0;label(n,false);
        const btn=links(n).find(x=>!g.secs.some(s=>s.contains(x)))||a;g.last=btn;
        btn.scrollIntoView({block:'center',behavior:'instant'});
        requestAnimationFrame(()=>{g.secs.forEach(s=>s.classList.remove('rm-instant'));z.remove();
          const c0=heartC(btn,c1);zoom(btn,c0,c1,1)})},500)};
    const inVars=(s,a,top,g)=>{const r=a&&a.isConnected?a.getBoundingClientRect():{left:innerWidth/2-40,top:innerHeight/2-40,width:80,height:80};
      const W=innerWidth,H=innerHeight-top,hx=r.left+r.width/2,hy=r.top+r.height/2-top;
      const far=Math.max(...[[0,0],[W,0],[0,H],[W,H]].map(([x,y])=>Math.hypot(x-hx,y-hy)));
      [['--hx',hx+'px'],['--hy',hy+'px'],['--hs0',(g&&g.start!=null?g.start:(a&&a.classList&&a.classList.contains('rm-heart-btn')?Math.max(r.width,r.height)*.95:0))+'px'],['--hs',Math.round(far*2.7)+'px'],['--rm-top',top+'px']].forEach(([k,v])=>s.style.setProperty(k,v))};
    const animEnd=(s,fn)=>{let d=0;const go=()=>{if(!d){d=1;fn()}};const h=e=>{if(e.target===s){s.removeEventListener('animationend',h);go()}};
      s.addEventListener('animationend',h);setTimeout(go,(parseFloat(getComputedStyle(s).getPropertyValue('--rm-heart-speed'))||1.4)*1000+300)};
    let y0=null;
    const heartOpen=(n,a)=>{busy=1;const g=groups[n],s0=g.secs[0],top=hb();y0=scrollY;g.last=a;
      g.secs.forEach(s=>{s.classList.remove('rm-closed','rm-done');s.classList.add('rm-instant','rm-open');s.style.height='auto'});
      const natH=s0.offsetHeight;s0.style.height=natH+'px';s0.classList.add('rm-float');inVars(s0,a,top,g);s0.classList.add('rm-heartin');state[n]=1;label(n,true);
      animEnd(s0,()=>{s0.classList.remove('rm-float','rm-heartin');s0.classList.add('rm-done');s0.style.height='auto';
        scrollTo({top:s0.getBoundingClientRect().top+scrollY-top,behavior:'instant'});
        setTimeout(()=>g.secs.forEach(s=>s.classList.remove('rm-instant')),60);busy=0;dispatchEvent(new Event('resize'))})};
    const heartClose=n=>{busy=1;const g=groups[n],s0=g.secs[0],top=hb();
      const btn=links(n).find(x=>!g.secs.some(s=>s.contains(x)))||g.last;
      g.secs.forEach(s=>s.classList.add('rm-instant'));
      const r0=s0.getBoundingClientRect();if(r0.top>top+1||r0.bottom<innerHeight)scrollTo({top:r0.top+scrollY-top,behavior:'instant'});
      s0.classList.remove('rm-done');s0.style.height=s0.offsetHeight+'px';s0.classList.add('rm-float');
      g.secs.slice(1).forEach(s=>shut(s,1));
      if(y0!==null)scrollTo({top:y0,behavior:'instant'});else if(btn)btn.scrollIntoView({block:'center',behavior:'instant'});
      inVars(s0,btn,top,g);s0.classList.add('rm-heartin','rm-back');
      animEnd(s0,()=>{s0.classList.remove('rm-float','rm-heartin','rm-back');shut(s0,1);state[n]=0;label(n,false);
        setTimeout(()=>g.secs.forEach(s=>s.classList.remove('rm-instant')),60);busy=0;if(btn)btn.focus({preventScroll:true})})};
    const set=(n,o,scroll,a)=>{if(busy)return;
      if(groups[n].secs[0].dataset.rmReveal==='heart'&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&(a||!o)){o?heartOpen(n,a):heartClose(n);return}
      if(a&&groups[n].secs[0].dataset.rmReveal==='zoom'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){o?zoomOpen(n,a):zoomClose(n,a);return}state[n]=o;const g=groups[n];
      g.secs.forEach(s=>o?open(s,a):shut(s));label(n,o);
      if(scroll&&o)setTimeout(()=>scrollTo({top:g.secs[0].getBoundingClientRect().top+scrollY-hb(),behavior:'smooth'}),120);
      if(!o){const prev=g.secs[0].previousElementSibling;const r=prev&&prev.getBoundingClientRect();
        if(r&&r.bottom<hb())scrollTo({top:r.top+scrollY-hb(),behavior:'smooth'})}};
    const live=()=>{if(edit()){html.classList.remove('rm-live');Object.values(groups).forEach(g=>g.secs.forEach(s=>{s.style.height='';s.classList.remove('rm-closed')}));return}
      html.classList.add('rm-live');Object.keys(groups).forEach(n=>{if(state[n])return;groups[n].secs.forEach(s=>shut(s,1));label(n,false)})};
    document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||edit())return;
      const m=(a.getAttribute('href')||'').match(/#more-([\w-]+)$/);if(!m||!groups[m[1]])return;
      e.preventDefault();set(m[1],!state[m[1]],true,a)},true);
    Object.keys(groups).forEach(n=>{const b=groups[n].button;if(!b||b.button!=='heart')return;
      links(n).forEach(a=>{a.classList.add('rm-heart-btn');if(b.heartColor)a.style.setProperty('--rm-heart-color',b.heartColor);
        if(b.heartText)a.style.setProperty('--rm-heart-text',b.heartText);if(b.heartSize)a.style.setProperty('--rm-heart-w',b.heartSize);
        if(b.glowColor)a.style.setProperty('--rm-glow',b.glowColor);if(b.glowSize)a.style.setProperty('--rm-glow-size',b.glowSize);
        if(b.buttonMotion==='throb')a.classList.add('rm-throb')})});
    /* heart zoom areas get a Close heart on the section itself */
    Object.keys(groups).forEach(n=>{const g=groups[n],s0=g.secs[0];if(!/^(heart|zoom|glide)$/.test(s0.dataset.rmReveal)||g.close==='off')return;
      g.keep=1;const c=document.createElement('a');c.href='#more-'+n;c.className='rm-close';c.setAttribute('aria-label',g.closeText||'Close');
      c.innerHTML='<svg viewBox="0 0 100 90" aria-hidden="true"><path d="M50 88 C20 66 4 50 4 30 C4 15 16 4 30 4 C39 4 46 9 50 17 C54 9 61 4 70 4 C84 4 96 15 96 30 C96 50 80 66 50 88Z"/></svg><span></span>';
      c.querySelector('span').textContent=g.closeText||'Close';const b=g.button||{};
      const txt=s0.querySelector('.fe-block p, .fe-block h1, .fe-block h2, .fe-block h3, .fe-block h4')||s0;
      c.style.setProperty('--rm-close-color',g.closeColor||getComputedStyle(txt).color);
      if(g.closeSize)c.style.setProperty('--rm-close-w',g.closeSize);
      if(b.glowColor)c.style.setProperty('--rm-glow',b.glowColor);if(b.glowSize)c.style.setProperty('--rm-glow-size',b.glowSize);
      s0.append(c);
      const top=()=>c.style.setProperty('--rm-close-top',(Math.max(24,(document.querySelector('#header')||{offsetHeight:0}).offsetHeight+16))+'px');
      top();addEventListener('resize',top)});
    live();
    new MutationObserver(live).observe(document.body,{attributes:true,attributeFilter:['class']});
    const h=location.hash.match(/^#more-([\w-]+)$/);if(h&&groups[h[1]])setTimeout(()=>set(h[1],true,true),400);
  };
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
