(() => {
  const header = document.querySelector('header');
  const menu = document.getElementById('section-index');
  const button = header.querySelector('.index-trigger');
  const group = button.parentElement;
  const items = [...menu.querySelectorAll('a')];
  const shortcuts = [...document.querySelectorAll('#primary-nav a')];
  const sections = items.map(a => document.getElementById(a.hash.slice(1)));
  let current, frame;
  function mark() {
    frame = null;
    const top = header.offsetHeight;
    const threshold = top + Math.min(225, (innerHeight-top)*.30);
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let id = 'main';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= threshold) id = section.id;
    }
    // A short final section may not have enough space below to reach the header.
    if (end) {
      const anchor = sections.find(el => '#' + el.id === location.hash);
      id = anchor && anchor.getBoundingClientRect().top >= top - 2 ? anchor.id : 'contact';
    }
    if (id === current) return;
    current = id;
    for (const a of [...items, ...shortcuts]) {
      if (a.hash === '#' + id) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
    const named = shortcuts.some(a => a.hasAttribute('aria-current') && a.offsetWidth);
    button.classList.toggle('is-current', id !== 'main' && !named && innerWidth > 880);
  }
  const refresh = () => { if (!frame) frame = requestAnimationFrame(mark); };
  const resized = () => {
    document.documentElement.style.setProperty('--mast',header.offsetHeight+'px');
    current = null;
    refresh();
  };
  if (window.ResizeObserver) new ResizeObserver(resized).observe(header);
  addEventListener('resize',resized);
  addEventListener('pageshow',refresh);
  addEventListener('hashchange',refresh);
  addEventListener('scroll',refresh,{passive:true});
  document.addEventListener('site-language-change',resized);
  resized();
  function setOpen(open) {
    menu.hidden = !open;
    button.setAttribute('aria-expanded',String(open));
    if (open) {
      const active = menu.querySelector('[aria-current]');
      if (active) menu.scrollTop = active.offsetTop - (menu.clientHeight-active.offsetHeight)/2;
    }
  }
  button.addEventListener('click',()=>setOpen(menu.hidden));
  button.addEventListener('keydown',e=>{
    if (e.key !== 'ArrowDown') return;
    e.preventDefault(); setOpen(true);
    (menu.querySelector('[aria-current]') || items[0]).focus();
  });
  menu.addEventListener('click',e=>{
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown',e=>{
    if (e.key === 'Escape' && !menu.hidden) {setOpen(false);button.focus();}
  });
  const outside = e=>{ if (!menu.hidden && !group.contains(e.target)) setOpen(false); };
  document.addEventListener('click',outside);
  document.addEventListener('focusin',outside);
})();
