/* Courtney vinyl: playlist button that rolls with the page scroll. */
(()=>{const run=()=>{
  const w=document.getElementById('ct-vinyl');if(!w||w.dataset.ready)return;w.dataset.ready=1;
  const d=w.dataset,num=(v,x)=>{const n=parseFloat(v);return isNaN(n)?x:n},css=(k,v)=>v&&w.style.setProperty(k,v);
  const tracks=(d.tracks||'').split(',').map(s=>s.trim()).filter(Boolean),titles=(d.titles||'').split('|').map(s=>s.trim());
  if(!tracks.length)return;
  css('--ctv-size',d.size);css('--ctv-size-m',d.sizeMobile);css('--ctv-offset',d.offset);css('--ctv-offset-m',d.offsetMobile);
  css('--ctv-color',d.color);css('--ctv-label',d.labelColor);css('--ctv-label-text',d.labelTextColor);css('--ctv-arm',d.armColor);css('--ctv-glow',d.glowColor);css('--ctv-weight',d.fontWeight);css('--ctv-heart',d.heartColor);css('--ctv-tip',d.tipColor);css('--ctv-tip-bg',d.tipBg);
  /* her font, e.g. data-font-name="Belvare" + data-font-url="…otf" */
  if(d.fontName){if(d.fontUrl)try{const f=new FontFace(d.fontName,`url("${d.fontUrl}")`);document.fonts.add(f);f.load().catch(()=>{})}catch(e){}w.style.setProperty('--ctv-font',`"${d.fontName}",serif`)}
  const ON=d.hintOn||'Sound off',OFF=d.hintOff||'Sound on',VOL=num(d.volume,.6),ROLL=num(d.roll,1),SPIN=num(d.playSpin,45);
  w.innerHTML=`<button class="ctv" type="button" aria-pressed="false" aria-label="Play music"><span class="ctv-disc"><span class="ctv-label"><svg viewBox="-1 -4.23 26 26" aria-hidden="true"><path d="M12 21.6 10.3 20C4.2 14.5 0 10.8 0 6.3 0 2.7 2.8 0 6.4 0c2 0 4 .9 5.6 2.4C13.6.9 15.6 0 17.6 0 21.2 0 24 2.7 24 6.3c0 4.5-4.2 8.2-10.3 13.7z"/></svg><span></span></span></span><span class="ctv-sheen"></span>${d.style==='real'?`<svg class="ctv-arm" viewBox="0 0 60 70" aria-hidden="true"><defs><linearGradient id="ctvM" x1="0" x2="1"><stop offset="0" stop-color="#8d8d8d"/><stop offset=".45" stop-color="#f4f4f4"/><stop offset=".6" stop-color="#bdbdbd"/><stop offset="1" stop-color="#6e6e6e"/></linearGradient><radialGradient id="ctvB" cx=".35" cy=".35"><stop offset="0" stop-color="#fafafa"/><stop offset=".6" stop-color="#a9a9a9"/><stop offset="1" stop-color="#5a5a5a"/></radialGradient></defs><circle cx="47" cy="8" r="7.5" fill="url(#ctvB)"/><circle cx="47" cy="8" r="3" fill="#2a2a2a"/><path d="M47 8 L40 46 L22 62" fill="none" stroke="#555" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M47 8 L40 46 L22 62" fill="none" stroke="url(#ctvM)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><g transform="rotate(-40 20 62)"><rect x="13" y="57.5" width="14" height="9" rx="1.5" fill="#1b1b1b"/><rect x="13" y="57.5" width="14" height="2.2" rx="1" fill="#4a4a4a"/><rect x="18.5" y="66" width="3" height="2.2" fill="#c9c9c9"/></g></svg>`:`<svg class="ctv-arm" viewBox="0 0 60 70" aria-hidden="true"><circle cx="47" cy="8" r="7" fill="currentColor"/><path d="M47 8 L40 46 L22 62" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="58" width="13" height="8" rx="2" transform="rotate(-40 20 62)" fill="currentColor"/></svg>`}<span class="ctv-tip"></span></button>`;
  if(d.style==='real')w.classList.add('ctv-real');
  const b=w.firstChild,disc=b.querySelector('.ctv-disc'),lab=b.querySelector('.ctv-label'),tip=b.querySelector('.ctv-tip');
  lab.querySelector('span').textContent=d.labelText||'';
  if(d.labelImage){lab.style.backgroundImage=`url("${d.labelImage}")`;lab.classList.add('has-img')}
  const a=new Audio();a.preload='none';let i=0,on=false,fade;
  const setTip=()=>{tip.textContent=on?(titles[i]?'♪ '+titles[i]+' · ':'')+ON:OFF};setTip();
  const ramp=(to,done)=>{cancelAnimationFrame(fade);const from=a.volume,t0=performance.now();const s=t=>{const k=Math.min((t-t0)/700,1);try{a.volume=from+(to-from)*k}catch(e){}k<1?fade=requestAnimationFrame(s):done&&done()};fade=requestAnimationFrame(s)};
  const load=()=>{a.src=tracks[i];setTip()};
  const play=()=>{if(!a.src)load();a.volume=0;a.play().then(()=>{on=true;w.classList.add('is-on');b.setAttribute('aria-pressed','true');b.setAttribute('aria-label','Pause music');setTip();ramp(VOL);try{localStorage.ctVinyl='1'}catch(e){}}).catch(()=>{})};
  const stop=()=>{on=false;w.classList.remove('is-on');b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','Play music');setTip();ramp(0,()=>a.pause());try{localStorage.ctVinyl='0'}catch(e){}};
  b.addEventListener('click',e=>{e.stopPropagation();on?stop():play()});
  a.addEventListener('ended',()=>{i=(i+1)%tracks.length;load();a.play()});
  /* had music on before: resume on their first click anywhere (browsers need a click) */
  try{if(localStorage.ctVinyl==='1')document.addEventListener('pointerdown',e=>{if(!on&&!b.contains(e.target))play()},{once:true})}catch(e){}
  /* rolls with the scroll: the edge travels the same distance as the page; gentle extra spin while playing */
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;let cur=0,spin=0,last=performance.now();
  const tick=t=>{const dt=Math.min(t-last,100)/1000;last=t;if(on&&!still)spin+=SPIN*dt;
    const target=scrollY/(Math.PI*(disc.offsetWidth||80))*360*ROLL+spin;cur+=(target-cur)*.18;
    disc.style.transform=`rotate(${cur.toFixed(2)}deg)`;requestAnimationFrame(tick)};requestAnimationFrame(tick);
};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',run):run()})();
