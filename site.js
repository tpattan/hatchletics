'use strict';
(() => {
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const config=window.HATCHLETICS;
 if(config){
  $$('.store-link').forEach(a=>{a.href=config.appStoreUrl});
  if(config.status==='released'){
   $('#store-badge-art').src='assets/app-store-download.svg';$('#store-badge-art').alt='Download on the App Store';$('.nav-cta').textContent='Download on the App Store';$('.final-cta .button').textContent='Download on the App Store';
   $$('.availability').forEach(x=>x.textContent='Available now for iPhone');
   const schema=$('script[type="application/ld+json"]');const data=JSON.parse(schema.textContent);data.offers.availability='https://schema.org/InStock';schema.textContent=JSON.stringify(data);
   const releaseQuestion=$$('.faq-list details').find(d=>d.querySelector('summary').textContent==='When can I play?');releaseQuestion.querySelector('p').textContent='Hatchletics is available for iPhone on the App Store. Check the listing for availability in your region.';
  }
 }
 const menu=$('.menu-toggle'),nav=$('#navigation');
 const closeMenu=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open')};
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open)});
 nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}});
 const motion=matchMedia('(prefers-reduced-motion: reduce)');let manuallyPaused=false;let visible=new Set();
 const motionOff=()=>motion.matches||manuallyPaused;
 function updateAnimation(img,shown=true){img.src=(!motionOff()&&!document.hidden&&shown)?img.dataset.animated:img.dataset.still}
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{e.isIntersecting?visible.add(e.target):visible.delete(e.target);updateAnimation(e.target,e.isIntersecting)}),{rootMargin:'60px'});
 $$('img[data-animated]').forEach(img=>observer.observe(img));
 const refreshMotion=()=>{$$('img[data-animated]').forEach(img=>updateAnimation(img,visible.has(img)));document.documentElement.classList.toggle('motion-paused',motionOff());$('#motion-toggle').setAttribute('aria-pressed',String(motionOff()));$('#motion-toggle').textContent=motionOff()?'Animations paused':'Pause animations';renderCreature()};
 motion.addEventListener('change',refreshMotion);document.addEventListener('visibilitychange',refreshMotion);
 $('#motion-toggle').addEventListener('click',()=>{if(motion.matches){$('#motion-toggle').textContent='Reduced motion follows your device';return}manuallyPaused=!manuallyPaused;refreshMotion()});
 let taps=0;const egg=$('#hatch-egg'),result=$('#hatch-result');
 egg.addEventListener('click',()=>{taps++;egg.classList.remove('shake');requestAnimationFrame(()=>egg.classList.add('shake'));if(taps<3){$('#egg-hint').textContent=taps===1?'A little spark…':'One more tap!';egg.setAttribute('aria-label',$('#egg-hint').textContent+' Tap to keep hatching.');$('#hatch-status').textContent=`${3-taps} more ${taps===1?'taps':'tap'} to hatch.`}else{egg.hidden=true;result.hidden=false;$('#hatch-status').textContent='You hatched Nimbit! A tiny Lightning friend. This is a website demo; game hatching uses earned energy.';$('#hatch-reset').focus()}});
 $('#hatch-reset').addEventListener('click',()=>{taps=0;result.hidden=true;egg.hidden=false;$('#egg-hint').textContent='Psst. Tap the egg.';egg.setAttribute('aria-label','Psst. Tap the egg. Tap three times to hatch a surprise creature');$('#hatch-status').textContent='A new egg is ready.';egg.focus()});
 const creatures={nimbit:{name:'Nimbit',element:'LIGHTNING',description:'A tiny storm cloud that floats along on little sparks. Fluffy, cheerful, and full of zip.'},cinderkit:{name:'Cinderkit',element:'FIRE',description:'A warm, curious fox kit with a tail that glows like a coal. Loves a good run.'},pearlpup:{name:'Pearlpup',element:'WATER',description:'A playful otter pup that treasures a shiny pearl. Loves splashing and making friends.'}};
 let creature='nimbit';
 function renderCreature(){const c=creatures[creature],img=$('#showcase-pet');img.dataset.still=`assets/${creature}-baby.png`;img.dataset.animated=`assets/${creature}-baby-idle.webp`;updateAnimation(img,visible.has(img));img.alt=c.name;$('#creature-name').textContent=c.name;$('#creature-description').textContent=c.description;$('#creature-element').textContent=`${c.element} · STARTER`;$$('[data-creature]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.creature===creature)))}
 $$('[data-creature]').forEach(b=>b.addEventListener('click',()=>{creature=b.dataset.creature;renderCreature();$('#creature-announcement').textContent=`${creatures[creature].name}, ${creatures[creature].element} starter.`}));
 observer.observe($('#showcase-pet'));
 refreshMotion();
})();
