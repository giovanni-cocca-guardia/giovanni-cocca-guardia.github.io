(() => {
  'use strict';
  const root=document.querySelector('#timeline');
  if(!root)return;
  const all=(key,parent=root)=>Array.from(parent.querySelectorAll(key));
  const one=(key,parent=root)=>parent.querySelector(key);
  const track=one('.mt-track'), ruler=one('.mt-ruler'), cards=all('.mt-slide'), dates=all('[data-point]');
  const groups=all('li',ruler);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let current=0,waiting=null;
  const pad=n=>String(n).padStart(2,'0');
  const leftOf=i=>cards[i].offsetLeft;
  // Give each slide a full interval after navigation or interaction.
  const status=one('.mt-status');
  const interval=6000;
  let inView=false, hovering=false, pressing=false, autoplayTimer;
  const playback=one('.mt-playback');
  const spanish=()=>document.documentElement.lang==='es';
  // An explicit choice survives navigation, zooming and temporary hover pauses.
  let manualChoice=null;
  const playing=()=>manualChoice ?? !motion.matches;
  function labelPlayback(){
    const enabled=playing();
    const label=spanish()?(enabled?'Pausar':'Reanudar'):(enabled?'Pause':'Resume');
    playback.dataset.playing=String(enabled);
    one('span',playback).textContent=label;
    playback.title=label+(spanish()?' la línea temporal':' timeline');
    playback.setAttribute('aria-label',playback.title);
    playback.hidden=false;
  }
  function labelFigure(btn){
    const open=btn.getAttribute('aria-pressed')==='true';
    const back=spanish()?'Volver al mosaico':'Return to mosaic';
    const enlarge=spanish()?'Ampliar ':'Enlarge ';
    btn.title=open?back:(spanish()?'Ampliar figura':'Enlarge figure');
    btn.setAttribute('aria-label',open?back:enlarge+one('figcaption',btn.closest('figure')).textContent.trim());
  }
  playback.addEventListener('click',()=>{
    manualChoice=!playing();
    labelPlayback();
    scheduleSlide();
  });
  document.addEventListener('site-language-change',()=>{
    labelPlayback();
    all('.mp-zoom').forEach(labelFigure);
    mark(current,true);
  });
  labelPlayback();
  all('.mp-zoom').forEach(labelFigure);
  // Table II, SCCC 2023. Compare one pair of phase angles at a time.
  const picker=one('.angle-picker');
  if(picker){
    const panel=picker.closest('figure');
    function showAngles(){
      const bus=one('input:checked',picker);
      const nr=Number(bus.dataset.nr), gcn=Number(bus.dataset.gcn);
      const degrees=value=>value.toFixed(2).replace('-', '−').replace('.',spanish()?',':'.')+'°';
      const values={bus:bus.value,nr:degrees(nr),gcn:degrees(gcn),gap:degrees(Math.abs(nr-gcn))};
      all('[data-angle]',panel).forEach(el=>el.textContent=values[el.dataset.angle]);
    }
    picker.addEventListener('change',showAngles);
    document.addEventListener('site-language-change',showAngles);
    showAngles();
  }
  function scheduleSlide(){
    clearTimeout(autoplayTimer);
    const paused=!playing() || !inView || document.hidden || hovering || pressing ||
      one(':focus-visible:not(.mt-playback)') || one('.mt-expanded');
    status.setAttribute('aria-live',paused?'polite':'off');
    if(!paused)autoplayTimer=setTimeout(()=>step(1),interval);
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting && entry.intersectionRatio>=.1;
      scheduleSlide();
    },{threshold:.1}).observe(track);
  }else{
    inView=true;
  }
  track.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse'){hovering=true;scheduleSlide();}
  });
  track.addEventListener('pointerleave',e=>{
    if(e.pointerType==='mouse'){hovering=false;scheduleSlide();}
  });
  root.addEventListener('pointerdown',()=>{pressing=true;scheduleSlide();});
  const release=()=>{if(pressing){pressing=false;scheduleSlide();}};
  window.addEventListener('pointerup',release);
  window.addEventListener('pointercancel',release);
  window.addEventListener('blur',release);
  root.addEventListener('focusin',scheduleSlide);
  root.addEventListener('focusout',()=>queueMicrotask(scheduleSlide));
  motion.addEventListener('change',()=>{
    if(motion.matches && manualChoice===true)manualChoice=null;
    labelPlayback();
    scheduleSlide();
  });
  document.addEventListener('visibilitychange',scheduleSlide);
  window.addEventListener('pageshow',scheduleSlide);
  window.addEventListener('pagehide',()=>clearTimeout(autoplayTimer));
  function alignMarker(i,instant){
    const a=dates[i].parentElement.getBoundingClientRect(),b=ruler.getBoundingClientRect();
    if(ruler.scrollWidth<=ruler.clientWidth+1)return;
    const count=Math.max(1,Math.round(b.width/a.width));
    const anchor=Math.floor((count-1)/2);
    const index=groups.indexOf(dates[i].parentElement);
    const target=Math.min(groups.length-count,Math.max(0,index-anchor))*a.width;
    if(Math.abs(ruler.scrollLeft-target)>1)ruler.scrollTo({left:target,behavior:instant||motion.matches?'instant':'smooth'});
  }
  function mark(i,instant=false){
    current=i;
    dates.forEach((button,j)=>{
      if(i===j)button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
      cards[j].inert=i!==j;
    });
    const active=groups.indexOf(dates[i].parentElement);
    groups.forEach((group,k)=>{
      group.classList.toggle('mt-first',k===0);
      group.classList.toggle('mt-last',k===groups.length-1);
      group.classList.toggle('mt-past',k<active);
    });
    one('.mt-count').innerHTML='<strong>'+pad(i+1)+'</strong> / '+pad(cards.length);
    scheduleSlide();
    status.textContent=(i+1)+(spanish()?' de ':' of ')+cards.length+'. '+dates[i].getAttribute('aria-label');
    alignMarker(i,instant);
  }
  function zoom(card,open,figure){
    const target=figure||one('.mp-selected',card);
    if(!target)return;
    card.classList.toggle('mt-expanded',open);
    scheduleSlide();
    target.classList.toggle('mp-selected',open);
    const btn=one('.mp-zoom',target);
    btn.setAttribute('aria-pressed',String(open));
    labelFigure(btn);
    const art=one('.mp-art',target);
    if(open){
      const image=one('img',art);
      if(target.classList.contains('mp-still')){
        const ratio=image.naturalWidth/image.naturalHeight;
        art.style.setProperty('--zoom-size',Math.min(1050,Math.max(425,ratio*325))+'px');
        art.tabIndex=0;
        art.scrollLeft=0;art.scrollTop=0;
      }
    }else{art.removeAttribute('tabindex');}
  }
  function go(i,immediate=false){
    if(!cards[i])return;
    if(i!==current)zoom(cards[current],false);
    const fast=immediate||motion.matches||Math.abs(current-i)!==1;
    const delta=Math.abs(track.scrollLeft-leftOf(i));
    waiting=!fast&&delta>1?i:null;
    mark(i,fast);
    track.scrollTo({left:leftOf(i),behavior:fast?'instant':'smooth'});
  }
  let drag=null,suppress=false;
  track.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('button,a,.mt-expanded'))return;
    suppress=false;
    drag={x:e.clientX,y:e.clientY,index:current,scroll:track.scrollLeft,active:false};
  });
  track.addEventListener('pointermove',e=>{
    if(!drag||!(e.buttons&1))return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.active){
      if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){drag=null;return;}
      if(Math.abs(dx)<9)return;
      drag.active=true;track.setPointerCapture(e.pointerId);
      track.classList.add('mt-drag');
    }
    track.scrollLeft=drag.scroll-dx;
  });
  function finishDrag(e){
    if(!drag)return;
    const start=drag;
    drag=null;
    if(!start.active)return;
    const distance=start.x-e.clientX;
    const delta=Math.abs(distance)>44?Math.sign(distance):0;
    const next=Math.max(0,Math.min(cards.length-1,start.index+delta));
    track.classList.remove('mt-drag');
    suppress=true;setTimeout(()=>{suppress=false},0);
    go(next);
  }
  track.addEventListener('pointerup',finishDrag);
  track.addEventListener('pointercancel',finishDrag);
  track.addEventListener('click',e=>{if(suppress){e.stopPropagation();e.preventDefault();} },true);
  function step(n) {
    go((current+n+cards.length)%cards.length);
  }
  dates.forEach((btn,i)=>btn.addEventListener('click',()=>go(i)));
  one('.mt-prev').addEventListener('click',()=>step(-1));
  one('.mt-next').addEventListener('click',()=>step(1));
  function settle(){
    if(drag?.active)return;
    const nearest=cards.reduce((best,card,i)=>Math.abs(card.offsetLeft-track.scrollLeft)<Math.abs(leftOf(best)-track.scrollLeft)?i:best,0);
    if(waiting!==null){
      if(Math.abs(leftOf(waiting)-track.scrollLeft)>1)return;
      waiting=null;
    }
    if(nearest!==current){
      zoom(cards[current],false);
      mark(nearest);
    }
  }
  let timer;
  track.addEventListener('scroll',()=>{
    clearTimeout(timer);
    timer=setTimeout(()=>{waiting=null;settle()},150);
    settle();
  },{passive:true});
  ['touchstart','wheel','pointerdown'].forEach(type=>track.addEventListener(type,()=>{waiting=null},{passive:true}));
  root.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    if(e.key==='Escape'){
      const back=e.target.closest('.mp-selected')?.querySelector('.mp-zoom');
      zoom(cards[current],false);
      back?.focus({preventScroll:true});
      return;
    }
    if(e.target.matches('input')||e.target.closest('.mt-expanded .mp-art'))return;
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='Home'||e.key==='End')go(e.key==='Home'?0:cards.length-1);
    else step(e.key==='ArrowLeft'?-1:1);
    if(e.target.closest('[data-point],article'))dates[current].focus({preventScroll:true});
  });
  cards.forEach(card=>{
    all('.mp-tile:not(.mp-table)',card).forEach(figure=>{
      const btn=one('.mp-zoom',figure);
      const art=one('.mp-art',figure);
      const toggle=()=>zoom(card,!card.classList.contains('mt-expanded'),figure);
      btn.addEventListener('click',toggle);
      let pan=null, moved=false;
      art.addEventListener('pointerdown',e=>{
        moved=false;
        if(e.pointerType!=='mouse'||e.button!==0||!card.classList.contains('mt-expanded')||e.target.closest('.angle-picker'))return;
        pan={x:e.clientX,y:e.clientY,l:art.scrollLeft,t:art.scrollTop};
        art.setPointerCapture(e.pointerId);
      });
      art.addEventListener('pointermove',e=>{
        if(!pan)return;
        const dx=e.clientX-pan.x,dy=e.clientY-pan.y;
        if(!moved&&Math.abs(dx)+Math.abs(dy)<4)return;
        moved=true;art.scrollLeft=pan.l-dx;art.scrollTop=pan.t-dy;
      });
      art.addEventListener('lostpointercapture',()=>{pan=null});
      art.addEventListener('click',e=>{
        if(moved||e.target.closest('.angle-picker'))return;
        const b=art.getBoundingClientRect(),x=(e.clientX-b.left)/b.width;
        toggle();
        if(card.classList.contains('mt-expanded'))art.scrollLeft=x*art.scrollWidth-art.clientWidth/2;
      });
    });
  });
  function locate(){
    const key=location.hash.slice(1);
    const i=cards.findIndex(c=>c.id===key);
    if(i>=0)go(i,true);
    if(i>=0||key==='timeline'||key==='gallery')root.scrollIntoView({block:'start',behavior:'instant'});
  }
  go(0,true);
  addEventListener('load',locate,{once:true});
  addEventListener('hashchange',locate);
  let prevWidth=track.clientWidth;
  if(window.ResizeObserver)new ResizeObserver(()=>{
    if(track.clientWidth!==prevWidth){prevWidth=track.clientWidth;go(current,true);}
  }).observe(track);
})();
