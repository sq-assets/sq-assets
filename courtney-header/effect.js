/* Courtney header: anchor links that land in the right place on a one-page site with pinned/scroll effects */
(()=>{
  const container=()=>document.querySelector('article.sections')||document.querySelector('#sections')||document.querySelector('main');
  /* the outer box that holds the section (effects wrap some sections in taller scroll scenes) */
  const outer=el=>{const c=container();let n=el;while(n.parentElement&&n.parentElement!==c&&n.parentElement!==document.body)n=n.parentElement;return n.parentElement===c?n:el};
  const go=(id,smooth)=>{const el=id&&document.getElementById(id);if(!el)return false;
    const y=outer(el).getBoundingClientRect().top+scrollY;scrollTo({top:Math.max(0,y),behavior:smooth?'smooth':'auto'});return true};
  const closeMenu=()=>{if(document.body.classList.contains('header--menu-open')){const b=document.querySelector('.header-burger-btn');b&&b.click()}};
  document.addEventListener('click',e=>{const a=e.target.closest('a[href*="#"]');if(!a)return;
    const u=new URL(a.getAttribute('href'),location.href);if(u.pathname!==location.pathname||!u.hash||u.hash.length<2)return;
    const id=decodeURIComponent(u.hash.slice(1));if(!document.getElementById(id))return;
    e.preventDefault();e.stopPropagation();const was=document.body.classList.contains('header--menu-open');closeMenu();
    setTimeout(()=>{go(id,true);history.replaceState(null,'',u.hash)},was?350:0)},true);
  /* arriving with #section in the address: jump again once the effects have set their heights */
  if(location.hash.length>1){const id=decodeURIComponent(location.hash.slice(1));
    if('scrollRestoration' in history)history.scrollRestoration='manual';
    addEventListener('load',()=>{[300,900,1800].forEach(t=>setTimeout(()=>go(id),t))})}
})();
