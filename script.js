(() => {
  'use strict';
  const controls = document.querySelector('.certificate-tools');
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.certificate-card')];
  const count = document.querySelector('.certificate-count');
  const messages = {
    es: {singular: 'certificado', plural: 'certificados'},
    en: {singular: 'certificate', plural: 'certificates'}
  };
  const language = document.documentElement.lang.toLowerCase().split('-')[0];
  const labels = Object.hasOwn(messages, language) ? messages[language] : messages.es;

  if (controls && count && buttons.length && cards.length) {
    for (const button of buttons) {
      button.addEventListener('click', () => {
        const selected = button.dataset.filter;
        let visible = 0;
        for (const card of cards) {
          card.hidden = selected !== 'todos' && card.dataset.category !== selected;
          if (!card.hidden) visible += 1;
        }
        for (const option of buttons) {
          option.setAttribute('aria-pressed', String(option === button));
        }
        count.textContent = `${visible} ${visible === 1 ? labels.singular : labels.plural}${selected === 'todos' ? '' : ` · ${button.textContent.trim()}`}`;
      });
    }
    controls.hidden = false;
  }

  const navigation = [...document.querySelectorAll('nav a[href^="#"]')];
  const header = document.querySelector('.site-header');
  const sections = navigation.map(link => ({link, section: document.querySelector(link.getAttribute('href'))})).filter(item => item.section);
  let scheduled = false;
  const updateNavigation = () => {
    const offset = (header?.getBoundingClientRect().height || 0) + 90;
    let active = null;
    for (const item of sections) {
      if (item.section.getBoundingClientRect().top <= offset) active = item;
    }
    // La última sección puede ser demasiado corta para llegar al umbral superior.
    const last = sections[sections.length - 1];
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (atBottom && last && last.section.getBoundingClientRect().top < window.innerHeight) active = last;
    for (const item of sections) {
      if (item === active) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    }
    scheduled = false;
  };
  const schedule = () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateNavigation);
    }
  };
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', schedule, {passive: true});
  updateNavigation();
})();
