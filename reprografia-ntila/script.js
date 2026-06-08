const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
}

// ── SLIDESHOW ──
const slides        = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('dots');
let current = 0;
let timer;

// Criar bolinhas (dots)
slides.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(d);
});

function goTo(n) {
  slides[current].classList.remove('active');
  dotsContainer.children[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
  dotsContainer.children[current].classList.add('active');
  resetTimer();
}

function resetTimer() {
  clearInterval(timer);
  timer = setInterval(() => goTo(current + 1), 5000);
}

document.getElementById('arrowLeft').addEventListener('click',  () => goTo(current - 1));
document.getElementById('arrowRight').addEventListener('click', () => goTo(current + 1));

// Suporte a swipe (mobile)
let touchStartX = 0;
document.getElementById('inicio').addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
});
document.getElementById('inicio').addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
});

resetTimer(); 


// ── SCROLL REVEAL ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// ── EMAILJS ──
emailjs.init("QYzviLWUNd3tZrVPt");


// ── FORMULÁRIO ──
const form = document.getElementById('contactForm');

if(form){

  form.addEventListener('submit', function(e){

    e.preventDefault();

    // PEGAR DADOS
    const templateParams = {

      from_name: document.getElementById('from_name').value,

      contact: document.getElementById('contact').value,

      service: document.getElementById('service').value,

      message: document.getElementById('message').value
    };

    // ENVIAR EMAIL
    emailjs.send(
      "service_85arvy8",
      "template_vib0a9e",
      templateParams
    )

    .then(function(){

      alert('✅ Mensagem enviada com sucesso!');
      form.reset();

    })

    .catch(function(error){

      alert('❌ Erro ao enviar mensagem.');
      console.log(error);

    });

  });

}

function selecionarServico(servico) {
    const select = document.getElementById('service');

    if (select) {
        select.value = servico;
        console.log('Serviço selecionado:', servico);
    } else {
        console.log('Select não encontrado');
    }

    const contatos = document.getElementById('contatos');

    if (contatos) {
        contatos.scrollIntoView({
            behavior: 'smooth'
        });
    }
}   

// ── SERVICE WORKER ──
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js")
      .then(() => {
        console.log("Service Worker ativo ✔");
      })
      .catch((err) => {
        console.log("Erro no Service Worker:", err);
      });
  });
} 





function solicitarServico(servico){

let mensagem =
`Saudações!

Solicito o serviço de ${servico}.

Gostaria de receber mais informações sobre:
• Preços
• Prazo de execução
• Forma de envio dos ficheiros

Muito obrigado.`;

let url =
`https://wa.me/258845246958?text=${encodeURIComponent(mensagem)}`;

window.open(url, '_blank');

}  

document.addEventListener('DOMContentLoaded', () => {

```
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if(hamburger && navLinks){

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });

}
```

});


