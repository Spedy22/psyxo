const menu = document.querySelector('.header__menu');
const nav = document.querySelector('.header__nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');nav.classList.remove('is-open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open){closeMenu();return;}menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Закрыть меню');nav.classList.add('is-open');});
nav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
document.addEventListener('click',event=>{if(!event.target.closest('.header'))closeMenu();});
window.matchMedia('(min-width: 1001px)').addEventListener('change',closeMenu);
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

// Scroll to the document origin, not the sticky header.
for (const link of document.querySelectorAll('a[href="#top"]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top: 0, left: 0, behavior: reduced ? 'instant' : 'smooth'});
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  });
}
const viewer = document.querySelector('#certificate-viewer');
const certificateImage = document.querySelector('#certificate-image');
const certificateTitle = document.querySelector('#certificate-title');
const certificateOriginal = document.querySelector('#certificate-original');
let certificateOpener = null;
for (const link of document.querySelectorAll('[data-certificate]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    certificateOpener = link;
    certificateTitle.textContent = link.dataset.certificate;
    certificateImage.src = link.href;
    certificateImage.alt = link.querySelector('img').alt;
    certificateOriginal.href = link.href;
    viewer.showModal();
    document.body.classList.add('dialog-open');
  });
}
viewer.querySelector('.certificate-viewer__close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  certificateImage.removeAttribute('src');
  certificateOpener?.focus({preventScroll: true});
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
  motion.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    for (const element of items.keys()) reveal(element, false);
  });
}
initScrollReveals();
