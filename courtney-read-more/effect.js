/* Courtney Tibbets Events: read more (expandable sections). Kill Vanilla Studio, killvanillastudio.com
   Hidden section: a Code Block with <div class="read-more-section" data-more="about"></div>
   Button: any Button/link whose URL is #more-about (same name). Several sections can share a name. */
(()=>{
  const go=()=>{
    const groups={},edit=()=>document.body.classList.contains('sqs-edit-mode-active');
    document.querySelectorAll('.read-more-section[data-more]').forEach(m=>{
      const s=m.closest('.page-section');if(!s)return;const n=m.dataset.more.trim();
      const g=groups[n]=groups[n]||{secs:[],less:'Read less'};g.secs.push(s);s.classList.add('rm-sec');
      if(m.dataset.less)g.less=m.dataset.less;if(m.dataset.button)g.button=m.dataset;
      s.dataset.rmReveal=(m.dataset.reveal||'slide').toLowerCase();
      s.querySelectorAll('.fe-block').forEach((b,i)=>b.style.setProperty('--rm-i',i));
    });
    if(!Object.keys(groups).length)return;
    const html=document.documentElement,state={};
    const hb=()=>{const h=document.querySelector('#header');return h?Math.max(0,h.getBoundingClientRect().bottom):0};
    const links=n=>[...document.querySelectorAll('a[href]')].filter(a=>(a.getAttribute('href')||'').endsWith('#more-'+n));
    const label=(n,open)=>links(n).forEach(a=>{const t=a.querySelector('.sqs-block-button-element--text, span')||a;
      if(!a.dataset.rmLabel)a.dataset.rmLabel=t.textContent.trim();t.textContent=open?groups[n].less:a.dataset.rmLabel;
      a.setAttribute('aria-expanded',open)});
    const shut=(s,now)=>{s.classList.remove('rm-open');s.style.height=s.scrollHeight+'px';
      if(now){s.style.height='0px';return}s.offsetHeight;s.style.height='0px'};
    const open=(s,a)=>{
      if(s.dataset.rmReveal==='heart'){const W=s.offsetWidth,H=s.scrollHeight,sr=s.getBoundingClientRect(),r=a&&a.getBoundingClientRect();
        const hx=r?r.left+r.width/2-sr.left:W/2,hy=r?r.top+r.height/2-sr.top:H/2;
        const far=Math.max(...[[0,0],[W,0],[0,H],[W,H]].map(([x,y])=>Math.hypot(x-hx,y-hy)));
        s.style.setProperty('--hx',hx+'px');s.style.setProperty('--hy',hy+'px');s.style.setProperty('--hs',Math.round(far*2.7)+'px')}
      s.classList.add('rm-open');s.style.height=s.scrollHeight+'px';
      const done=e=>{if(e.target!==s||e.propertyName!=='height')return;s.removeEventListener('transitionend',done);
        if(s.classList.contains('rm-open'))s.style.height='auto';dispatchEvent(new Event('resize'))};
      s.addEventListener('transitionend',done)};
    const set=(n,o,scroll,a)=>{state[n]=o;const g=groups[n];
      g.secs.forEach(s=>o?open(s,a):shut(s));label(n,o);
      if(scroll&&o)setTimeout(()=>scrollTo({top:g.secs[0].getBoundingClientRect().top+scrollY-hb(),behavior:'smooth'}),120);
      if(!o){const prev=g.secs[0].previousElementSibling;const r=prev&&prev.getBoundingClientRect();
        if(r&&r.bottom<hb())scrollTo({top:r.top+scrollY-hb(),behavior:'smooth'})}};
    const live=()=>{if(edit()){html.classList.remove('rm-live');Object.values(groups).forEach(g=>g.secs.forEach(s=>s.style.height=''));return}
      html.classList.add('rm-live');Object.keys(groups).forEach(n=>{if(state[n])return;groups[n].secs.forEach(s=>shut(s,1));label(n,false)})};
    document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||edit())return;
      const m=(a.getAttribute('href')||'').match(/#more-([\w-]+)$/);if(!m||!groups[m[1]])return;
      e.preventDefault();set(m[1],!state[m[1]],true,a)},true);
    Object.keys(groups).forEach(n=>{const b=groups[n].button;if(!b||b.button!=='heart')return;
      links(n).forEach(a=>{a.classList.add('rm-heart-btn');if(b.heartColor)a.style.setProperty('--rm-heart-color',b.heartColor);
        if(b.heartText)a.style.setProperty('--rm-heart-text',b.heartText);if(b.heartSize)a.style.setProperty('--rm-heart-w',b.heartSize)})});
    live();
    new MutationObserver(live).observe(document.body,{attributes:true,attributeFilter:['class']});
    const h=location.hash.match(/^#more-([\w-]+)$/);if(h&&groups[h[1]])setTimeout(()=>set(h[1],true,true),400);
  };
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
