const menuButton = document.querySelector('.menu-button');
const mainMenu = document.querySelector('.main-menu');
const navLinks = document.querySelectorAll('.main-menu a');

if (menuButton && mainMenu) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    mainMenu.classList.toggle('is-open');
    document.body.classList.toggle('menu-open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mainMenu.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });
}

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

revealElements.forEach((element) => revealObserver.observe(element));

const sections = document.querySelectorAll('.section-anchor');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const current = `#${entry.target.id}`;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === current);
    });
  });
}, { rootMargin: '-32% 0px -58% 0px', threshold: 0.05 });

sections.forEach((section) => sectionObserver.observe(section));

// Substituição local das imagens femininas, sem alterar o código.
document.querySelectorAll('input[type="file"][data-target]').forEach((input) => {
  input.addEventListener('change', () => {
    const [file] = input.files || [];
    const target = document.getElementById(input.dataset.target);
    if (!file || !target || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.addEventListener('load', () => {
      target.src = reader.result;
      target.dataset.localPreview = 'true';
    });
    reader.readAsDataURL(file);
  });
});

const documents = {
  cf: {
    title: 'Constituição Federal de 1988',
    text: 'Reconhece a educação como direito social e estabelece os princípios que orientam a Educação Básica brasileira.'
  },
  ldb: {
    title: 'Lei de Diretrizes e Bases da Educação Nacional, Lei nº 9.394, 1996',
    text: 'Define a organização da educação nacional e estabelece as finalidades do Ensino Médio.'
  },
  pne: {
    title: 'Plano Nacional de Educação, Lei nº 13.005, 2014',
    text: 'Estabelece metas nacionais para a melhoria da qualidade da educação e a ampliação do acesso ao Ensino Médio.'
  },
  lei13415: {
    title: 'Lei nº 13.415, 2017',
    text: 'Institui o Novo Ensino Médio, promovendo alterações na organização curricular, na carga horária e na criação dos itinerários formativos.'
  },
  bncc: {
    title: 'Base Nacional Comum Curricular, BNCC',
    text: 'Define as aprendizagens essenciais e organiza o currículo brasileiro a partir do desenvolvimento de competências e habilidades.'
  },
  lei14945: {
    title: 'Lei nº 14.945, 2024',
    text: 'Reformula aspectos centrais da política do Novo Ensino Médio, redefinindo a Formação Geral Básica e os itinerários formativos.'
  },
  rcgem: {
    title: 'Referencial Curricular Gaúcho para o Ensino Médio',
    text: 'Documento elaborado pela Secretaria da Educação do Estado do Rio Grande do Sul que adapta a BNCC às especificidades da rede estadual.'
  },
  cadernos: {
    title: 'Cadernos Pedagógicos do Ensino Médio Gaúcho',
    text: 'Materiais produzidos para orientar professores e estudantes durante a implementação do Novo Ensino Médio.'
  }
};

const results = {
  protagonismo: {
    title: 'Protagonismo',
    text: 'Representa o estudante como sujeito ativo, chamado a participar, decidir e conduzir seu percurso formativo.'
  },
  autonomia: {
    title: 'Autonomia',
    text: 'Produz a imagem de um jovem capaz de organizar escolhas, assumir responsabilidades e planejar sua trajetória.'
  },
  projeto: {
    title: 'Projeto de vida',
    text: 'Articula a formação escolar à elaboração de metas, expectativas de futuro e escolhas profissionais.'
  },
  empreendedorismo: {
    title: 'Empreendedorismo',
    text: 'Insere no currículo uma lógica de iniciativa individual, inovação, mobilização de competências e adaptação.'
  },
  responsabilidade: {
    title: 'Responsabilidade',
    text: 'Enfatiza compromisso, ética, responsabilização individual e inserção social.'
  },
  flexibilidade: {
    title: 'Flexibilidade',
    text: 'Aponta para um sujeito capaz de adaptar-se às mudanças curriculares, sociais e laborais.'
  }
};

const documentDialogContent = document.getElementById('documents-dialog-content');
const resultsDialogContent = document.getElementById('results-dialog-content');

function renderDocuments(selectedKey) {
  if (!documentDialogContent) return;
  const items = Object.entries(documents);
  documentDialogContent.innerHTML = items.map(([key, item]) => `
    <article${key === selectedKey ? ' class="selected-dialog-item"' : ''}>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </article>
  `).join('');
}

function renderResults(selectedKey) {
  if (!resultsDialogContent) return;
  resultsDialogContent.innerHTML = Object.entries(results).map(([key, item]) => `
    <article${key === selectedKey ? ' class="selected-dialog-item"' : ''}>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </article>
  `).join('');
}

renderDocuments();
renderResults();

function openDialog(dialogId) {
  const dialog = document.getElementById(dialogId);
  if (!dialog) return;
  if (typeof dialog.showModal === 'function') dialog.showModal();
}

document.querySelectorAll('.open-dialog').forEach((button) => {
  button.addEventListener('click', () => openDialog(button.dataset.dialog));
});

document.querySelectorAll('.dialog-close').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog')?.close());
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    const rectangle = dialog.getBoundingClientRect();
    const inside = event.clientX >= rectangle.left && event.clientX <= rectangle.right && event.clientY >= rectangle.top && event.clientY <= rectangle.bottom;
    if (!inside) dialog.close();
  });
});

document.querySelectorAll('.document-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (event.target.closest('.document-link')) return;
    renderDocuments(card.dataset.document);
    openDialog('documents-dialog');
  });
});

document.querySelectorAll('.result-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.result-card').forEach((item) => item.classList.remove('active'));
    card.classList.add('active');
    renderResults(card.dataset.result);
    openDialog('results-dialog');
  });
});

const mapFilters = document.querySelectorAll('.map-filter');
const mapCards = document.querySelectorAll('.map-card');

mapFilters.forEach((filterButton) => {
  filterButton.addEventListener('click', () => {
    mapFilters.forEach((button) => button.classList.remove('active'));
    filterButton.classList.add('active');
    const filter = filterButton.dataset.filter;

    mapCards.forEach((card) => {
      const tags = card.dataset.tags || '';
      card.classList.toggle('hidden', filter !== 'todos' && !tags.includes(filter));
    });
  });
});

document.getElementById('show-all-maps')?.addEventListener('click', () => {
  mapFilters.forEach((button) => button.classList.toggle('active', button.dataset.filter === 'todos'));
  mapCards.forEach((card) => card.classList.remove('hidden'));
});

const mapTrack = document.getElementById('map-track');
document.querySelector('.gallery-arrow.previous')?.addEventListener('click', () => {
  mapTrack?.scrollBy({ left: -320, behavior: 'smooth' });
});
document.querySelector('.gallery-arrow.next')?.addEventListener('click', () => {
  mapTrack?.scrollBy({ left: 320, behavior: 'smooth' });
});

const imageModal = document.getElementById('image-modal');
const imageModalTitle = document.getElementById('image-modal-title');
const imageModalImage = document.getElementById('image-modal-image');

function closeImageModal() {
  if (!imageModal) return;
  imageModal.classList.remove('is-open');
  imageModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

mapCards.forEach((card) => {
  card.addEventListener('click', () => {
    if (!imageModal || !imageModalImage || !imageModalTitle) return;
    imageModalTitle.textContent = card.dataset.title || 'Mapa mental';
    imageModalImage.src = card.dataset.img || '';
    imageModalImage.alt = `${card.dataset.title || 'Mapa mental'} ampliado`;
    imageModal.classList.add('is-open');
    imageModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

document.querySelectorAll('[data-close-image]').forEach((element) => {
  element.addEventListener('click', closeImageModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeImageModal();
});

document.querySelectorAll('.missing-file').forEach((link) => {
  link.addEventListener('click', async (event) => {
    event.preventDefault();
    const response = await fetch(link.getAttribute('href'), { method: 'HEAD' }).catch(() => null);
    if (response?.ok) {
      window.location.href = link.getAttribute('href');
      return;
    }
    alert('O PDF final ainda não foi inserido. Adicione o arquivo na pasta assets/docs para liberar o download.');
  });
});
