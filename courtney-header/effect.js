/* Courtney header: anchor links that land in the right place on a one-page site with pinned/scroll effects */
(()=>{
  /* the outer box that holds the section: effects wrap some sections in taller scroll scenes */
  const isSec=x=>x.classList.contains('page-section')||!!x.querySelector(':scope > .page-section');
  const outer=el=>{let n=el;while(n.parentElement&&n.parentElement!==document.body&&![...n.parentElement.children].some(s=>s!==n&&isSec(s)))n=n.parentElement;return n};
  const go=(id,smooth)=>{const el=id&&document.getElementById(id);if(!el)return false;
    const o=outer(el),y=()=>Math.max(0,o.getBoundingClientRect().top+scrollY);scrollTo({top:y(),behavior:smooth?'smooth':'instant'});
    /* settle: if anything shifted while scrolling, land exactly on it */
    if(smooth)setTimeout(()=>{if(Math.abs(o.getBoundingClientRect().top)>4)scrollTo({top:y(),behavior:'instant'})},1100);return true};
  const closeMenu=()=>{if(document.body.classList.contains('header--menu-open')){const b=document.querySelector('.header-burger-btn');b&&b.click()}};
  document.addEventListener('click',e=>{const a=e.target.closest('a[href*="#"]');if(!a)return;
    const u=new URL(a.getAttribute('href'),location.href);if(u.pathname!==location.pathname||!u.hash||u.hash.length<2)return;
    const id=decodeURIComponent(u.hash.slice(1));if(!document.getElementById(id))return;
    e.preventDefault();e.stopPropagation();const was=document.body.classList.contains('header--menu-open');closeMenu();
    setTimeout(()=>{go(id,true);history.replaceState(null,'',u.hash)},was?350:0)},true);
  /* arriving with #section in the address: jump again once the effects have set their heights */
  if(location.hash.length>1){const id=decodeURIComponent(location.hash.slice(1));
    if('scrollRestoration' in history)history.scrollRestoration='manual';
    addEventListener('load',()=>{[300,900,1800].forEach(t=>setTimeout(()=>go(id,false),t))})}
})();
