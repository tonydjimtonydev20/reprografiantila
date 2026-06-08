
  // Nav scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach(el => observer.observe(el));

  // Upload de imagem
function triggerUpload(index) {
  if (!isAdmin) {
    alert("Apenas o administrador pode adicionar imagens.");
    return;
  }
  document.getElementById('file-' + index).click();
}

  function loadImage(index, input) {
    if (!input.files || !input.files[0]) return;
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      const container = document.getElementById('img-' + index);
      // guardar título e categoria
      const card = container.closest('.gallery-card');
      const title = card.querySelector('h3').textContent;
      const tag = card.querySelector('.card-tag').textContent;

      container.innerHTML = `
        <img src="${e.target.result}" alt="${title}" onclick="openLightbox(${index})">
        <div class="img-overlay">
          <div class="img-overlay-actions">
            <div class="img-action" onclick="openLightbox(${index})" title="Ver">🔍</div>
            <div class="img-action" onclick="removeImage(${index})" title="Remover">✕</div>
          </div>
        </div>
      `;
      imageData[index] = { src: e.target.result, title, tag };
      updateCount();
    };
    reader.readAsDataURL(file);
  }

  function removeImage(index) {
    const container = document.getElementById('img-' + index);
    const card = container.closest('.gallery-card');
    const icon = card.querySelector('[data-category]') ? '🖼️' : '🖼️';
    const icons = ['🖨️','🎨','📚','🪪','📊','🔍','🖼️','📄','📋','🏷️','🏅','✨'];
    const names = ['Impressão Colorida','Design Gráfico','Encadernação','Cartões de Visita','PowerPoint','Digitalização','Flyers','Material Didáctico','Encad. Espiral','Logótipos','Etiquetas','Trabalho Especial'];
    container.innerHTML = `
      <div class="card-placeholder" onclick="triggerUpload(${index})">
        <div class="placeholder-icon">${icons[index]}</div>
        <div class="placeholder-text">${names[index]}</div>
        <div class="upload-overlay">
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
          <span>Adicionar foto</span>
        </div>
      </div>`;
    imageData[index] = null;
    updateCount();
  }

  // Estado das imagens para o lightbox
  const imageData = new Array(12).fill(null);

  // Lightbox
  let currentLightbox = 0;

  function openLightbox(index) {
    if (!imageData[index]) return;
    currentLightbox = index;
    document.getElementById('lightboxImg').src = imageData[index].src;
    document.getElementById('lightboxTitle').textContent = imageData[index].title;
    document.getElementById('lightboxTag').textContent = imageData[index].tag;
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox(e) {
    if (e && e.target !== document.getElementById('lightbox') && !e.target.classList.contains('lightbox-close')) return;
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  }

  function lightboxNext() {
    let next = currentLightbox;
    for (let i = 1; i <= 12; i++) {
      const idx = (currentLightbox + i) % 12;
      if (imageData[idx]) { next = idx; break; }
    }
    if (next !== currentLightbox) openLightbox(next);
  }

  function lightboxPrev() {
    let prev = currentLightbox;
    for (let i = 1; i <= 12; i++) {
      const idx = (currentLightbox - i + 12) % 12;
      if (imageData[idx]) { prev = idx; break; }
    }
    if (prev !== currentLightbox) openLightbox(prev);
  }

  // Teclado no lightbox
  document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox({target: document.getElementById('lightbox')});
    if (e.key === 'ArrowRight') lightboxNext();
    if (e.key === 'ArrowLeft') lightboxPrev();
  });

  // Filtros
  function filterCards(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.gallery-card').forEach(card => {
      if (category === 'todos' || card.dataset.category === category) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
    updateCount();
  }

  // Contagem
  function updateCount() {
    const visible = document.querySelectorAll('.gallery-card:not(.hidden)').length;
    document.getElementById('countVisible').textContent = visible;
  }

  // Vista grelha / lista
  function setView(mode) {
    const grid = document.getElementById('galleryGrid');
    const gridBtn = document.getElementById('gridViewBtn');
    const listBtn = document.getElementById('listViewBtn');
    if (mode === 'list') {
      grid.classList.add('list-view');
      listBtn.classList.add('active');
      gridBtn.classList.remove('active');
    } else {
      grid.classList.remove('list-view');
      gridBtn.classList.add('active');
      listBtn.classList.remove('active');
    }
  }


function loginAdmin() {
  const pass = prompt("Digite a senha de administrador:");

  if (pass === "tonydjimtony@gmail.com2026") {
    isAdmin = true;
    alert("Modo administrador ativado!");

    document.body.classList.add("admin");

    // mostrar botão admin
    const btn = document.querySelector(".admin-btn");
    if (btn) {
      btn.style.display = "inline-flex";
    }

  } else {
    alert("Senha incorreta!");
  }
}  