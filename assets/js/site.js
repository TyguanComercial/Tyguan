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
  // As fotos surgem suavemente (fade in) quando chegam à tela; as do banner e a do contêiner aparecem direto.
  var vigia = 'IntersectionObserver' in window ? new IntersectionObserver(function (itens) {
    itens.forEach(function (it) { if (it.isIntersecting) { it.target.classList.add('na-tela'); vigia.unobserve(it.target); } });
  }, { rootMargin: '0px 0px -10% 0px' }) : null;
  document.querySelectorAll('.foto img').forEach(function (img) {
    var foto = img.closest('.foto');
    var direta = foto.classList.contains('foto--banner') || foto.classList.contains('foto--tela');
    if (vigia && !direta) vigia.observe(foto); else foto.classList.add('na-tela');
    var ok = function () { foto.classList.add('carregada'); };
    var falhou = function () { foto.classList.add('sem-foto'); img.remove(); };
    if (img.complete) { img.naturalWidth ? ok() : falhou(); }
    else { img.addEventListener('load', ok); img.addEventListener('error', falhou); }
  });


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
  var INTERVALO = 4000, SETAS = 3000;

  function ir(i) {
    atual = (i + total) % total;
    pontos.forEach(function (p, k) { p.setAttribute('aria-selected', String(k === atual)); });
    slides.forEach(function (s, k) { s.classList.toggle('ativo', k === atual); s.setAttribute('aria-hidden', String(k !== atual)); });
  }
  function parar() { clearInterval(timer); timer = null; }
  function iniciar() {
    parar();
    if (banner.contains(document.activeElement)) return;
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

// Links internos (menu e botões): rolagem suave feita pelo próprio site, quadro a quadro.
// Não depende da rolagem suave do navegador, que alguns computadores desligam.
(function () {
  var raiz = document.documentElement, animacao = null;
  function topoDe(alvo) {
    var cabecalho = document.querySelector('.topo');
    var folga = cabecalho ? cabecalho.getBoundingClientRect().height + 4 : 0;
    return Math.max(0, alvo.getBoundingClientRect().top + window.pageYOffset - folga);
  }
  function rolarAte(y) {
    var inicio = window.pageYOffset, distancia = y - inicio;
    if (Math.abs(distancia) < 2) return;
    var duracao = Math.min(1100, 380 + Math.abs(distancia) * 0.22), t0 = null;
    var suave = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    if (animacao) cancelAnimationFrame(animacao);
    raiz.style.scrollBehavior = 'auto';
    function passo(agora) {
      if (t0 === null) t0 = agora;
      var p = Math.min((agora - t0) / duracao, 1);
      window.scrollTo(0, inicio + distancia * suave(p));
      if (p < 1) animacao = requestAnimationFrame(passo); else { animacao = null; raiz.style.scrollBehavior = ''; }
    }
    animacao = requestAnimationFrame(passo);
  }
  // se a pessoa girar a roda do mouse ou tocar na tela, a animação para
  ['wheel', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, function () { if (animacao) { cancelAnimationFrame(animacao); animacao = null; raiz.style.scrollBehavior = ''; } }, { passive: true });
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="#"]') : null;
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var url;
    try { url = new URL(a.getAttribute('href'), location.href); } catch (erro) { return; }
    var pagina = function (c) { return c.replace(/index\.html$/, ''); };
    if (pagina(url.pathname) !== pagina(location.pathname) || !url.hash || url.hash.length < 2) return;
    var alvo = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!alvo) return;
    e.preventDefault();
    var rolavel = raiz.scrollHeight > window.innerHeight + 2;
    if (rolavel) rolarAte(topoDe(alvo)); else alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();

// Ao entrar no site, a página abre sempre no começo (faixa de boas-vindas e banner).
// Nada rola sozinho: o navegador não volta para a posição anterior e um endereço com #seção
// só é seguido quando a pessoa veio de um clique dentro do próprio site.
(function () {
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (erro) { /* sem histórico */ }
  var veioDoSite = false;
  try { veioDoSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (erro) { /* sem referência */ }
  if (location.hash && !veioDoSite) {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (erro) { /* pré-visualização */ }
  }
  if (!location.hash) {
    window.scrollTo(0, 0);
    // se algo empurrou a página durante o carregamento e a pessoa ainda não mexeu, volta ao começo
    window.addEventListener('load', function () {
      if (!location.hash && window.pageYOffset > 0 && !document.documentElement.dataset.rolou) window.scrollTo(0, 0);
    });
  }
  ['wheel', 'touchstart', 'keydown', 'click'].forEach(function (ev) {
    window.addEventListener(ev, function () { document.documentElement.dataset.rolou = '1'; }, { passive: true, once: true });
  });
})();
