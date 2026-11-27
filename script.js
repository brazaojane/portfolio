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

// Ampliação das capturas do Clube VG
const clubeVgViewer = document.getElementById('clube-vg-viewer');
const clubeVgViewerImage = clubeVgViewer.querySelector('img');
const clubeVgViewerTitle = document.getElementById('clube-vg-viewer-title');
const clubeVgViewerCaption = document.getElementById('clube-vg-viewer-caption');
let clubeVgZoomTrigger;

document.querySelectorAll('#modal-clube-vg .clube-vg-zoom').forEach(button => {
  button.addEventListener('click', () => {
    const thumbnail = button.querySelector('img');
    const caption = button.closest('figure').querySelector('figcaption');
    clubeVgZoomTrigger = button;
    clubeVgViewerTitle.textContent = caption.querySelector('strong').textContent;
    clubeVgViewerCaption.textContent = caption.querySelector('span').textContent;
    clubeVgViewerImage.src = thumbnail.src;
    clubeVgViewerImage.width = Number(thumbnail.getAttribute('width'));
    clubeVgViewerImage.height = Number(thumbnail.getAttribute('height'));
    clubeVgViewer.showModal();
    clubeVgViewerImage.parentElement.scrollTo(0, 0);
  });
});

clubeVgViewer.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  event.preventDefault();
  clubeVgViewer.close();
});

clubeVgViewer.addEventListener('close', () => {
  clubeVgZoomTrigger.focus({ preventScroll: true });
});
