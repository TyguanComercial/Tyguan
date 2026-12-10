/* Tyguan · comportamentos do site
   Todo o JavaScript fica em arquivos próprios (nada escrito dentro do HTML),
   o que permite uma política de segurança (CSP) que bloqueia scripts injetados. */
(function () {
  // ano atual no rodapé
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // e-mails montados só no navegador: robôs que varrem o HTML atrás de endereços não os encontram
  document.querySelectorAll('a.email[data-u][data-d]').forEach(function (a) {
    var end = a.dataset.u + '@' + a.dataset.d;
    a.href = 'mailto:' + end;
    a.textContent = end;
  });

  // fotos: aparecem suavemente ao carregar; se faltarem, mostra o aviso do espaço
  document.querySelectorAll('.foto img').forEach(function (img) {
    var foto = img.closest('.foto');
    var ok = function () { foto.classList.add('carregada'); };
    var falhou = function () { foto.classList.add('sem-foto'); img.remove(); };
    if (img.complete) { img.naturalWidth ? ok() : falhou(); }
    else { img.addEventListener('load', ok); img.addEventListener('error', falhou); }
  });

  // respeita quem prefere menos movimento (globo simples em SVG)
  var orbita = document.querySelector('.orbita');
  if (orbita && window.matchMedia('(prefers-reduced-motion: reduce)').matches && orbita.pauseAnimations) {
    orbita.pauseAnimations();
  }

  // menu no celular: painel que desliza da direita
  var botao = document.querySelector('.topo__menu-botao');
  var menu = document.getElementById('menu');
  var fundo = document.querySelector('.menu-fundo');
  if (!botao || !menu || !fundo) return;
  var abrirMenu = function (abrir) {
    botao.setAttribute('aria-expanded', String(abrir));
    botao.querySelector('.sr').textContent = abrir ? 'Fechar menu' : 'Abrir menu';
    menu.classList.toggle('aberto', abrir);
    fundo.classList.toggle('aberto', abrir);
    document.body.classList.toggle('menu-aberto', abrir);
  };
  botao.addEventListener('click', function () { abrirMenu(botao.getAttribute('aria-expanded') !== 'true'); });
  fundo.addEventListener('click', function () { abrirMenu(false); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { abrirMenu(false); }); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') abrirMenu(false); });
  addEventListener('resize', function () { if (innerWidth > 760) abrirMenu(false); });
})();

/* Banner com 3 fotos: troca a cada 4 s com transição de opacidade, pontinhos, setas que aparecem ao tocar
   (somem após 3 s) ou com o mouse em cima, e arrastar para os lados. */
(function () {
  var banner = document.querySelector('.banner');
  if (!banner) return;
  var slides = banner.querySelectorAll('.banner__slide');
  var pontos = banner.querySelectorAll('.banner__pontos button');
  var total = slides.length, atual = 0, timer = null, timerSetas = null;
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var INTERVALO = 4000, SETAS = 3000;

  function ir(i) {
    atual = (i + total) % total;
    pontos.forEach(function (p, k) { p.setAttribute('aria-selected', String(k === atual)); });
    slides.forEach(function (s, k) { s.classList.toggle('ativo', k === atual); s.setAttribute('aria-hidden', String(k !== atual)); });
  }
  function parar() { clearInterval(timer); timer = null; }
  function iniciar() {
    parar();
    if (calmo || banner.contains(document.activeElement)) return;
    timer = setInterval(function () { ir(atual + 1); }, INTERVALO);
  }
  function mostrarSetas() {
    banner.classList.add('setas-visiveis');
    clearTimeout(timerSetas);
    timerSetas = setTimeout(function () { banner.classList.remove('setas-visiveis'); }, SETAS);
  }

  banner.querySelector('.banner__seta--ant').addEventListener('click', function () { ir(atual - 1); iniciar(); mostrarSetas(); });
  banner.querySelector('.banner__seta--prox').addEventListener('click', function () { ir(atual + 1); iniciar(); mostrarSetas(); });
  pontos.forEach(function (p, k) { p.addEventListener('click', function () { ir(k); iniciar(); }); });

  // arrastar (dedo ou mouse): a contagem para enquanto segura e volta ao soltar
  var x0 = 0, y0 = 0, dx = 0, segurando = false, horizontal = null;
  banner.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button')) return;
    segurando = true; horizontal = null; x0 = e.clientX; y0 = e.clientY; dx = 0;
    parar();
    if (e.pointerType !== 'mouse') mostrarSetas();
  });
  addEventListener('pointermove', function (e) {
    if (!segurando) return;
    var mx = e.clientX - x0, my = e.clientY - y0;
    if (horizontal === null && (Math.abs(mx) > 6 || Math.abs(my) > 6)) {
      horizontal = Math.abs(mx) > Math.abs(my);
      if (horizontal) banner.classList.add('arrastando');
    }
    if (!horizontal) return;
    dx = mx;
    e.preventDefault();
  }, { passive: false });
  function soltar() {
    if (!segurando) return;
    segurando = false;
    banner.classList.remove('arrastando');
    var limite = Math.min(80, banner.clientWidth * 0.15);
    if (horizontal && dx <= -limite) ir(atual + 1);
    else if (horizontal && dx >= limite) ir(atual - 1);
    else ir(atual);
    iniciar();
  }
  addEventListener('pointerup', soltar);
  addEventListener('pointercancel', soltar);

  // teclado: setas do teclado trocam a foto quando o banner está em foco; o foco pausa a troca automática
  banner.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { ir(atual + 1); }
    if (e.key === 'ArrowLeft') { ir(atual - 1); }
  });
  banner.addEventListener('focusin', parar);
  banner.addEventListener('focusout', function () { setTimeout(iniciar, 0); });

  // não troca enquanto a aba está escondida
  document.addEventListener('visibilitychange', function () { document.hidden ? parar() : iniciar(); });

  ir(0); iniciar();
})();
