const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

if (menuButton && navigation) {
  const menuButtonLabel = menuButton.querySelector('.sr-only');

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
    if (menuButtonLabel) menuButtonLabel.textContent = isOpen ? 'Abrir menu' : 'Fechar menu';
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
      if (menuButtonLabel) menuButtonLabel.textContent = 'Abrir menu';
    });
  });
}

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('nome')?.toString().trim() || '';
    const phone = data.get('telefone')?.toString().trim() || '';
    const subject = data.get('assunto')?.toString().trim() || 'Orientação jurídica';
    const message = data.get('mensagem')?.toString().trim() || '';
    const lines = [
      'Olá, gostaria de solicitar um atendimento.',
      name && `Nome: ${name}`,
      phone && `Telefone: ${phone}`,
      `Assunto: ${subject}`,
      message && `Mensagem: ${message}`,
    ].filter(Boolean);
    window.open(`https://wa.me/5562992460853?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealElements = document.querySelectorAll('.reveal');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((element) => element.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealElements.forEach((element) => observer.observe(element));
}

document.querySelector('#current-year').textContent = new Date().getFullYear();
