// Menu mobile
const nav = document.querySelector('.nav');
const navToggle = document.getElementById('navToggle');

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.nav__links a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// Filtro de projetos
const filtros = document.querySelectorAll('.filtro');
const projectGroups = document.querySelectorAll('[data-project-group]');

filtros.forEach(botao => {
  botao.addEventListener('click', () => {
    filtros.forEach(filtro => {
      const ativo = filtro === botao;
      filtro.classList.toggle('is-active', ativo);
      filtro.setAttribute('aria-pressed', String(ativo));
    });

    const categoria = botao.dataset.filter;
    projectGroups.forEach(grupo => {
      grupo.hidden = categoria !== 'all' && grupo.dataset.projectGroup !== categoria;
    });
  });
});

// Formulário de contato (front-end apenas — conecte a um backend ou serviço de e-mail)
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  status.textContent = 'Mensagem pronta para envio — conecte este formulário a um backend ou serviço como Formspree/EmailJS.';
  form.reset();
});
// Estudos de caso
const caseDialogs = document.querySelectorAll('.case-dialog');

document.querySelectorAll('.case-card').forEach(card => {
  const trigger = card.querySelector('.case-open');
  const dialog = document.getElementById(trigger.getAttribute('aria-controls'));
  let backdropPress = false;

  card.addEventListener('click', event => {
    const control = event.target.closest('a, button, input, select, textarea, label, summary, [role="button"], [role="link"]');
    if (control && control !== trigger) return;
    if (Array.from(caseDialogs).some(modal => modal.open)) return;

    backdropPress = false;
    dialog.showModal();
    dialog.scrollTop = 0;
  });

  dialog.querySelector('.case-close').addEventListener('click', () => {
    dialog.close();
  });

  dialog.addEventListener('pointerdown', event => {
    backdropPress = event.target === dialog;
  });

  dialog.addEventListener('click', event => {
    if (backdropPress && event.target === dialog) dialog.close();
    backdropPress = false;
  });

  dialog.addEventListener('close', () => {
    trigger.focus({ preventScroll: true });
  });
});
