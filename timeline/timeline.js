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
  playback.addEventListener('click',()=>{
    manualChoice=!playing();
    labelPlayback();
    scheduleSlide();
  });
  document.addEventListener('site-language-change',()=>{
    labelPlayback();
    mark(current,true);
  });
  labelPlayback();
  function scheduleSlide(){
    clearTimeout(autoplayTimer);
    const paused=!playing() || !inView || document.hidden || hovering || pressing ||
      one(':focus-visible:not(.mt-playback)') || document.querySelector('.plot-modal[open]') || one('.plot-scrub:focus,.network-select:focus,.reveal:focus,.ruler-mm:focus,.fem-controls button:focus,.wheel-box button:focus,.fit-toggle:focus,.fit-slider:focus,.study-motion:focus,.values button:focus,.flow-switch:focus');
    status.setAttribute('aria-live',paused?'polite':'off');
    const time=cards[current].querySelector('[data-study=jstars],[data-study=phd]')?15500:cards[current].querySelector('[data-study=tesla]')?11900:interval;
    if(!paused)autoplayTimer=setTimeout(()=>step(1),time);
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
  document.addEventListener('plot-state',scheduleSlide);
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
    root.dispatchEvent(new Event('study-change'));
  }
  function go(i,immediate=false){
    if(!cards[i])return;
    const fast=immediate||motion.matches||Math.abs(current-i)!==1;
    const delta=Math.abs(track.scrollLeft-leftOf(i));
    waiting=!fast&&delta>1?i:null;
    mark(i,fast);
    track.scrollTo({left:leftOf(i),behavior:fast?'instant':'smooth'});
  }
  let drag=null,suppress=false;
  track.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('button,a,input,video,.plot-scrub,.network-select,.bus-tables'))return;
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
    if(e.target.closest('input,select,video,[role=slider],[data-grid]'))return;
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='Home'||e.key==='End')go(e.key==='Home'?0:cards.length-1);
    else step(e.key==='ArrowLeft'?-1:1);
    if(e.target.closest('[data-point],article'))dates[current].focus({preventScroll:true});
  });
  function locate(){
    const key=location.hash.slice(1);
    const i=cards.findIndex(c=>c.id===key);
    if(i>=0)go(i,true);
    if(i>=0||key==='timeline'||key==='gallery')root.scrollIntoView({block:'start',behavior:'instant'});
  }
  go(Math.max(0,cards.findIndex(card=>card.id===location.hash.slice(1))),true);
  // Select a linked study as soon as the timeline is ready, even when
  // unrelated photos are still downloading.
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',locate,{once:true});
  else locate();
  addEventListener('hashchange',locate);
  let prevWidth=track.clientWidth;
  if(window.ResizeObserver)new ResizeObserver(()=>{
    if(track.clientWidth!==prevWidth){prevWidth=track.clientWidth;go(current,true);}
  }).observe(track);
})();
