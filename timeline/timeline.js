(() => {
  'use strict';
  const root=document.querySelector('#timeline');
  if(!root)return;
  const all=(key,parent=root)=>Array.from(parent.querySelectorAll(key));
  const one=(key,parent=root)=>parent.querySelector(key);
  const track=one('.mt-track'), ruler=one('.mt-ruler'), cards=all('.mt-slide'), dates=all('[data-point]'), filters=all('[data-filter]');
  const groups=all('li',ruler);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let order=cards.map((_,i)=>i),current=0,waiting=null;
  const pad=n=>String(n).padStart(2,'0');
  const leftOf=i=>cards[i].offsetLeft;
  function alignMarker(i,instant){
    const a=dates[i].parentElement.getBoundingClientRect(),b=ruler.getBoundingClientRect();
    if(ruler.scrollWidth<=ruler.clientWidth+1)return;
    const count=Math.max(1,Math.round(b.width/a.width));
    const anchor=Math.floor((count-1)/2);
    const visible=groups.filter(g=>!g.hidden);
    const index=visible.indexOf(dates[i].parentElement);
    const target=Math.min(visible.length-count,Math.max(0,index-anchor))*a.width;
    if(Math.abs(ruler.scrollLeft-target)>1)ruler.scrollTo({left:target,behavior:instant||motion.matches?'instant':'smooth'});
  }
  function mark(i,instant=false){
    current=i;
    const pos=order.indexOf(i);
    dates.forEach((button,j)=>{
      if(i===j)button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
      cards[j].inert=i!==j;
    });
    const visible=groups.filter(g=>!g.hidden);
    const active=visible.indexOf(dates[i].parentElement);
    visible.forEach((group,k)=>{
      group.classList.toggle('mt-first',k===0);
      group.classList.toggle('mt-last',k===visible.length-1);
      group.classList.toggle('mt-past',k<active);
    });
    one('.mt-count').innerHTML='<strong>'+pad(pos+1)+'</strong> / '+pad(order.length);
    one('.mt-status').textContent=(pos+1)+' of '+order.length+'. '+dates[i].getAttribute('aria-label');
    alignMarker(i,instant);
  }
  function zoom(card,open,figure){
    const target=figure||one('.mp-selected',card);
    if(!target)return;
    card.classList.toggle('mt-expanded',open);
    target.classList.toggle('mp-selected',open);
    const btn=one('.mp-zoom',target);
    btn.setAttribute('aria-pressed',String(open));
    btn.title=open?'Return to mosaic':'Enlarge figure';
    btn.setAttribute('aria-label',open?'Return to mosaic':('Enlarge '+one('figcaption',target).textContent.trim()));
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
    if(!order.includes(i))return;
    if(i!==current)zoom(cards[current],false);
    const fast=immediate||motion.matches||Math.abs(order.indexOf(current)-order.indexOf(i))!==1;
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
    const next=Math.max(0,Math.min(order.length-1,order.indexOf(start.index)+delta));
    track.classList.remove('mt-drag');
    suppress=true;setTimeout(()=>{suppress=false},0);
    go(order[next]);
  }
  track.addEventListener('pointerup',finishDrag);
  track.addEventListener('pointercancel',finishDrag);
  track.addEventListener('click',e=>{if(suppress){e.stopPropagation();e.preventDefault();} },true);
  function step(n) {
    const k=order.indexOf(current)+n;
    go(order[(k+order.length)%order.length]);
  }
  function mode(key){
    filters.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.filter===key)));
    order=[];
    cards.forEach((card,i)=>{
      const include=key==='all'||card.dataset.kind===key;
      dates[i].hidden=card.hidden=!include;
      if(include)order.push(i);
    });
    groups.forEach(group=>group.hidden=!one('button:not([hidden])',group));
    root.classList.toggle('mt-only',order.length===1);
    one('.mt-next').disabled=one('.mt-prev').disabled=order.length===1;
    go(order.includes(current)?current:order[0],true);
  }
  dates.forEach((btn,i)=>btn.addEventListener('click',()=>go(i)));
  filters.forEach(btn=>btn.addEventListener('click',()=>mode(btn.dataset.filter)));
  one('.mt-prev').addEventListener('click',()=>step(-1));
  one('.mt-next').addEventListener('click',()=>step(1));
  function settle(){
    if(drag?.active)return;
    const nearest=order.reduce((best,i)=>Math.abs(leftOf(i)-track.scrollLeft)<Math.abs(leftOf(best)-track.scrollLeft)?i:best);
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
    if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input'))return;
    if(e.key==='Escape'){
      zoom(cards[current],false);
      return;
    }
    if(order.length===1||e.target.closest('.mt-expanded .mp-art'))return;
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='Home'||e.key==='End')go(e.key==='Home'?order[0]:order.at(-1));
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
        if(e.pointerType!=='mouse'||e.button!==0||!card.classList.contains('mt-expanded'))return;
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
        if(moved)return;
        const b=art.getBoundingClientRect(),x=(e.clientX-b.left)/b.width;
        toggle();
        if(card.classList.contains('mt-expanded'))art.scrollLeft=x*art.scrollWidth-art.clientWidth/2;
      });
    });
  });
  function locate(){
    const key=location.hash.slice(1);
    const i=cards.findIndex(c=>c.id===key);
    if(i>=0){if(!order.includes(i))mode('all');go(i,true);}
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
