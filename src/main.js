const menu = document.querySelector('.header__menu');
const nav = document.querySelector('.header__nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');nav.classList.remove('is-open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open){closeMenu();return;}menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Закрыть меню');nav.classList.add('is-open');});
nav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
document.addEventListener('click',event=>{if(!event.target.closest('.header'))closeMenu();});
function onMediaChange(query, handler) { if (query.addEventListener) query.addEventListener('change', handler); else if (query.addListener) query.addListener(handler); }
onMediaChange(window.matchMedia('(min-width: 1001px)'), closeMenu);
const dialog=document.querySelector('#booking');
const form=document.querySelector('#booking-form');
const topic=document.querySelector('#topic');
const availability=document.querySelector('#availability');
const message=document.querySelector('#message');
const status=document.querySelector('.booking__status');
const send=document.querySelector('#send-message');
const whatsapp=document.querySelector('#send-whatsapp');
const email=document.querySelector('#send-email');
let opener=null;
function updateMessage(){message.value=['Здравствуйте, Эльнара! Хотелось бы записаться на консультацию.',topic.value?`Тема обращения: ${topic.value}.`:'',availability.value?`Удобное время: ${availability.value}.`:'','Подскажите, пожалуйста, доступное время, формат и стоимость.'].filter(Boolean).join('\n');status.textContent='';const draft=encodeURIComponent(message.value);send.href=`https://t.me/Elnara_Pavlenko?text=${draft}`;whatsapp.href=`https://wa.me/37125945207?text=${draft}`;email.href=`mailto:elnarapavlenko2@gmail.com?subject=${encodeURIComponent('Запись на консультацию')}&body=${draft}`;}
function openBooking(button){opener=button;form.reset();topic.value=button.dataset.topic||'';updateMessage();dialog.showModal();document.body.classList.add('dialog-open');topic.focus();}
document.querySelectorAll('[data-topic]').forEach(button=>button.addEventListener('click',()=>openBooking(button)));
form.addEventListener('change',updateMessage);
dialog.querySelector('.booking__close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');opener?.focus();});
form.addEventListener('submit',async event=>{event.preventDefault();try{await navigator.clipboard.writeText(message.value);status.textContent='Сообщение скопировано. Его можно вставить в переписку.';}catch{message.focus();message.select();let copied=false;try{copied=document.execCommand('copy');}catch{}status.textContent=copied?'Сообщение скопировано.':'Текст выделен. Нажмите Ctrl+C или скопируйте вручную.';}});

const links=[...nav.querySelectorAll('a[href^="#"]:not(.button)')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){for(const link of links){if(link.hash===`#${entry.target.id}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}}},{rootMargin:'-25% 0px -55% 0px'});for(const link of links){const section=document.querySelector(link.hash);if(section)observer.observe(section);}}
document.querySelector('#year').textContent=new Date().getFullYear();

// Keep browser restoration separate from intentional smooth anchor navigation.
const scrollState = window.elnaraScroll;
let restoringScroll = scrollState && scrollState.restore !== null;
let certificateScroll = null;
function saveScroll() {
  if (restoringScroll || !scrollState) return;
  try { sessionStorage.setItem(scrollState.key, String(certificateScroll === null ? window.scrollY : certificateScroll)); } catch (_) {}
}
window.addEventListener('scroll', saveScroll, {passive: true});
window.addEventListener('pagehide', saveScroll);
function restoreScroll() {
  if (!restoringScroll) return;
  window.scrollTo(0, scrollState.restore);
  requestAnimationFrame(() => {
    window.scrollTo(0, scrollState.restore);
    restoringScroll = false;
    if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
    saveScroll();
  });
}
if (restoringScroll) {
  if (document.readyState === 'complete') restoreScroll();
  else window.addEventListener('load', restoreScroll, {once:true});
} else {
  window.addEventListener('load', saveScroll, {once:true});
}
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.classList.contains('skip-link')) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduced ? 'auto' : 'smooth';
    if (link.hash === '#top') window.scrollTo({top: 0, left: 0, behavior});
    else target.scrollIntoView({block: 'start', behavior});
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  });
}

// A fixed overlay works even on iOS versions without native dialog support.
const viewer = document.querySelector('#certificate-viewer');
const certificateImage = document.querySelector('#certificate-image');
const certificateTitle = document.querySelector('#certificate-title');
const certificateOriginal = document.querySelector('#certificate-original');
const certificateLoading = document.querySelector('#certificate-loading');
const certificateClose = viewer.querySelector('.certificate-viewer__close');
let certificateOpener = null;
function closeCertificate() {
  if (viewer.hidden) return;
  viewer.hidden = true;
  certificateImage.removeAttribute('src');
  certificateImage.hidden = true;
  document.body.classList.remove('certificate-open');
  document.body.style.removeProperty('--certificate-scroll');
  const y = certificateScroll;
  certificateScroll = null;
  if (certificateOpener) certificateOpener.focus({preventScroll: true});
  window.scrollTo(0, y || 0);
  saveScroll();
}
for (const link of document.querySelectorAll('[data-certificate]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    certificateOpener = link;
    certificateScroll = window.scrollY;
    certificateTitle.textContent = link.dataset.certificate;
    certificateImage.alt = link.querySelector('img').alt;
    certificateOriginal.href = link.href;
    certificateLoading.textContent = 'Загрузка документа…';
    certificateLoading.hidden = false;
    certificateImage.hidden = true;
    certificateImage.onload = () => { if (!viewer.hidden) { certificateLoading.hidden = true; certificateImage.hidden = false; } };
    certificateImage.onerror = () => { if (!viewer.hidden) { certificateLoading.textContent = 'Не удалось загрузить изображение. Откройте оригинал по ссылке ниже.'; } };
    viewer.hidden = false;
    document.body.style.setProperty('--certificate-scroll', `-${certificateScroll}px`);
    document.body.classList.add('certificate-open');
    certificateImage.src = link.dataset.preview || link.href;
    certificateClose.focus({preventScroll:true});
  });
}
certificateClose.addEventListener('click', closeCertificate);
viewer.addEventListener('click', event => { if (event.target === viewer) closeCertificate(); });
document.addEventListener('keydown', event => {
  if (viewer.hidden) return;
  if (event.key === 'Escape') { event.preventDefault(); closeCertificate(); }
  if (event.key === 'Tab') {
    const controls = [certificateClose, certificateOriginal];
    if (event.shiftKey && document.activeElement !== controls[1]) { event.preventDefault(); controls[1].focus(); }
    else if (!event.shiftKey && document.activeElement !== controls[0]) { event.preventDefault(); controls[0].focus(); }
  }
});

// Reveal individual content blocks once they enter the viewport.
// Keep the first screen, keyboard navigation and reduced-motion mode usable.
function initScrollReveals() {
  if (!('IntersectionObserver' in window)) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;

  const items = new Map();
  function collect(selector, direction = 'up', stagger = false) {
    document.querySelectorAll(selector).forEach((element, index) => {
      const x = direction === 'left' ? -24 : direction === 'right' ? 24 : 0;
      element.style.setProperty('--reveal-x', `${x}px`);
      element.style.setProperty('--reveal-y', `${x ? 12 : 30}px`);
      element.style.setProperty('--reveal-delay', `${stagger ? (index % 3) * 90 : 0}ms`);
      items.set(element, false);
    });
  }
  collect('.stats__item, .stats__quote', 'up', true);
  collect('.about .section__side', 'left');
  collect('.about__content', 'right');
  collect('.section__head');
  collect('.certificates__info', 'left');
  collect('.certificate', 'up', true);
  collect('.services__grid > .service', 'up', true);
  collect('.approach__intro, .faq > div:first-child', 'left');
  collect('.approach__methods > .method', 'right', true);
  collect('.journey__grid > article', 'up', true);
  collect('.faq__list > details', 'right', true);
  collect('.contact__inner > div:first-child');
  collect('.contact__art', 'right');

  function reveal(element, animate = true) {
    element.classList.remove('scroll-reveal--pending');
    if (animate) {
      element.classList.add('scroll-reveal--visible');
      element.addEventListener('animationend', () => {
        element.classList.remove('scroll-reveal--visible');
      }, { once: true });
    } else {
      element.classList.remove('scroll-reveal--visible');
    }
    observer.unobserve(element);
    items.set(element, true);
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) reveal(entry.target);
    }
  }, { threshold: 0.01 });

  for (const element of items.keys()) {
    if (!element.getClientRects().length || element.getBoundingClientRect().top < window.innerHeight) {
      items.set(element, true);
      continue;
    }
    element.classList.add('scroll-reveal--pending');
    observer.observe(element);
  }

  document.addEventListener('focusin', event => {
    const element = event.target.closest('.scroll-reveal--pending, .scroll-reveal--visible');
    if (element) reveal(element, false);
  });
  onMediaChange(motion, event => {
    if (!event.matches) return;
    observer.disconnect();
    for (const element of items.keys()) reveal(element, false);
  });
}
initScrollReveals();
