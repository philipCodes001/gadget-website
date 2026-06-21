document.addEventListener('DOMContentLoaded', () => {
  // Loader
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('done'), 600);
  });
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();
  // Sticky nav
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    document.getElementById('toTop').classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll);
  onScroll();
  // Mobile menu
  const burger = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  burger.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  // Back to top
  document.getElementById('toTop').addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target);} });
  }, {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  // Counters
  const counters = document.querySelectorAll('[data-count]');
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const dur = 1600, start = performance.now();
      const tick = (now) => {
        const p = Math.min((now-start)/dur, 1);
        el.textContent = Math.floor(p * target).toLocaleString();
        if(p<1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString() + (target===100?'':'+');
      };
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, {threshold:.4});
  counters.forEach(c => cio.observe(c));
  // Parallax hero
  const heroBg = document.querySelector('.hero-bg');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if(y < 800 && heroBg) heroBg.style.transform = `translateY(${y*0.3}px) scale(1.1)`;
  });
  // Product filters
  const chips = document.querySelectorAll('.chip');
  const cards = document.querySelectorAll('.p-card');
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const f = chip.dataset.filter;
    cards.forEach(card => {
      const match = f==='all' || card.dataset.cat===f;
      card.classList.toggle('hide', !match);
    });
  }));
  // Testimonial slider
  const slides = document.getElementById('slides');
  const slideCount = slides.children.length;
  const dotsWrap = document.getElementById('dots');
  let cur = 0;
  for(let i=0;i<slideCount;i++){
    const b = document.createElement('button');
    b.addEventListener('click', () => go(i));
    dotsWrap.appendChild(b);
  }
  const dots = dotsWrap.children;
  const go = (i) => {
    cur = (i+slideCount)%slideCount;
    slides.style.transform = `translateX(-${cur*100}%)`;
    Array.from(dots).forEach((d,idx)=>d.classList.toggle('active', idx===cur));
  };
  go(0);
  setInterval(() => go(cur+1), 5000);
  // Contact form
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const note = document.getElementById('formNote');
    note.textContent = '✓ Message sent! We will get back to you shortly.';
    form.reset();
    setTimeout(()=> note.textContent='', 5000);
  });
});