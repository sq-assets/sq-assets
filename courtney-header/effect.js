/* Courtney Tibbets Events: buttons keep their resting look on hover (no background or colour change).
   Kill Vanilla Studio, killvanillastudio.com */
(()=>{
  const SEL='.sqs-block-button-element,.sqs-button-element--primary,.sqs-button-element--secondary,.sqs-button-element--tertiary,.newsletter-form-button,.form-button-wrapper button,.sqs-editable-button';
  const PROPS=['background-color','color','border-color','opacity','box-shadow','text-decoration-color'];
  const freeze=()=>{if(document.body.classList.contains('sqs-edit-mode-active'))return;
    document.querySelectorAll(SEL).forEach(b=>{if(b.closest('.rm-heart-btn')||b.classList.contains('rm-heart-btn')||b.matches(':hover'))return;
      PROPS.forEach(p=>b.style.removeProperty(p));const s=getComputedStyle(b);PROPS.forEach(p=>b.style.setProperty(p,s.getPropertyValue(p),'important'))})};
  const go=()=>{freeze();setTimeout(freeze,800);setTimeout(freeze,2500)};
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
  addEventListener('load',freeze);addEventListener('resize',()=>{clearTimeout(go.t);go.t=setTimeout(freeze,200)});
})();
