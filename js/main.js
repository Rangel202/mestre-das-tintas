/* =========================================================
   Mestre das Tintas: site principal
   ========================================================= */
(() => {
  'use strict';

  /* ---------- EDITAR: número do WhatsApp (DDI + DDD + número, só dígitos) ---------- */
  const CONFIG = {
    whatsapp: '5551985641249',
    mensagemPadrao: 'Olá, Mestre das Tintas! Vim pelo site e quero um orçamento grátis.'
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const G = window.gsap;
  const ST = window.ScrollTrigger;
  const animar = !!(G && ST) && !reduce;
  if (animar) G.registerPlugin(ST);

  /* ---------- WhatsApp ---------- */
  const waUrl = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  const setWa = (a, msg) => { a.href = waUrl(msg); };
  $$('[data-wa]').forEach((a) => { setWa(a, a.dataset.wa || CONFIG.mensagemPadrao); a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- Cor do site ---------- */
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
      .map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); })
      .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  };
  /* Texto branco quando dá boa leitura (como no azul da logo); senão, preto */
  const textoSobre = (hex) => { const L = lum(hex); const cw = 1.05 / (L + 0.05), cb = (L + 0.05) / 0.0556; return cw >= 3.8 || cw >= cb ? '#FFFFFF' : '#111110'; };
  function setAccent(hex) {
    root.style.setProperty('--accent', hex);
    root.style.setProperty('--on-accent', textoSobre(hex));
  }
  const corInicial = (getComputedStyle(root).getPropertyValue('--accent') || '#007CFF').trim().toUpperCase();
  setAccent(corInicial);

  /* ---------- Quebra de texto para animar ---------- */
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function splitWords(el, inner) {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => inner ? `<span class="w"><span class="w__in">${esc(w)}</span></span>` : `<span class="wd">${esc(w)}</span>`).join(' ');
    return $$(inner ? '.w__in' : '.wd', el);
  }
  function splitChars(el) {
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map((w) => `<span class="chw" aria-hidden="true">${[...w].map((c) => `<span class="ch">${esc(c)}</span>`).join('')}</span>`).join(' ');
    return $$('.ch', el);
  }

  /* ---------- Rolagem suave (computador) ---------- */
  let lenis = null;
  if (animar && finePointer && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 3.2) });
    root.classList.add('lenis');
    lenis.on('scroll', ST.update);
    G.ticker.add((t) => lenis.raf(t * 1000));
    G.ticker.lagSmoothing(0);
  }
  const hdrH = () => $('.hdr').offsetHeight;
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const alvo = document.querySelector(id);
      if (!alvo) return;
      if (lenis) { e.preventDefault(); lenis.scrollTo(alvo, { offset: id === '#inicio' ? 0 : -hdrH() - 8 }); }
    });
  });

  /* ---------- Topo: some ao descer, volta ao subir ---------- */
  const hdr = $('.hdr');
  let ultimoY = window.scrollY;
  const aoRolar = () => {
    const y = window.scrollY;
    hdr.classList.toggle('is-solid', y > 20);
    if (Math.abs(y - ultimoY) > 6) {
      hdr.classList.toggle('is-hidden', y > ultimoY && y > 300 && !root.classList.contains('lock'));
      ultimoY = y;
    }
  };
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  /* ---------- Palavra que troca no título ---------- */
  const swap = $('.swap'), word = $('.swap__word'), swBg = $('.swap__bg');
  const palavras = [['sua casa', '#C4532F'], ['seu apê', '#9CAF88'], ['sua fachada', '#2F5D46'], ['sua loja', '#E8A93A'], ['seu prédio', '#D99A8E']];
  const pintarPalavra = (i) => {
    const [w, c] = palavras[i];
    word.textContent = w;
    swap.style.setProperty('--sw', c);
    swap.style.setProperty('--sw-ink', textoSobre(c));
  };
  pintarPalavra(0);
  function trocaPalavras(i) {
    const prox = (i + 1) % palavras.length;
    /* A faixa de cor nunca some: muda de cor e de largura enquanto a palavra troca */
    G.timeline({ delay: 1.8, onComplete: () => trocaPalavras(prox) })
      .to(word, { yPercent: -115, duration: 0.4, ease: 'power3.in' })
      .add(() => {
        const w1 = swap.offsetWidth;
        pintarPalavra(prox);
        const w2 = swap.offsetWidth;
        G.fromTo(swap, { width: w1 }, { width: w2, duration: 0.55, ease: 'power3.inOut', clearProps: 'width' });
      })
      .fromTo(word, { yPercent: 115 }, { yPercent: 0, duration: 0.55, ease: 'power3.out' });
  }

  /* ---------- Abertura ---------- */
  const curtain = $('.curtain');
  function abertura() {
    if (!animar) { if (curtain) curtain.remove(); return; }
    G.set('.fan--1', { rotation: -9 });
    G.set('.fan--3', { rotation: 9 });
    const tl = G.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.curtain__m', { scale: 0.6, opacity: 0, duration: 0.5, ease: 'back.out(2)' })
      .to(curtain, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '+=0.15')
      .add(() => curtain.remove())
      .from('.ln__in', { yPercent: 115, duration: 1.1, stagger: 0.09 }, '-=0.45')
      .from(swBg, { scaleX: 0, transformOrigin: '0% 50%', duration: 0.8, ease: 'power3.inOut' }, '-=0.7')
      .from('.hero [data-up]', { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 }, '-=0.8')
      .from('.fan', { y: 180, opacity: 0, rotation: 0, duration: 1.3, stagger: 0.1, ease: 'expo.out' }, '-=1')
      .from('.badge', { scale: 0, rotation: -90, duration: 0.9, ease: 'back.out(1.8)' }, '-=0.7')
      .add(() => trocaPalavras(0));
    $$('.hero [data-up]').forEach((el) => el.removeAttribute('data-up'));
  }
  abertura();

  if (animar) {
    /* Fotos do topo se abrem como um leque ao rolar */
    const heroST = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
    G.to('.fan--1', { yPercent: -10, xPercent: -8, scrollTrigger: heroST });
    G.to('.fan--3', { yPercent: -20, xPercent: 8, scrollTrigger: heroST });
    G.to('.fan--2', { yPercent: -6, scrollTrigger: heroST });
    G.to('.hero__copy', { yPercent: 12, opacity: 0.3, scrollTrigger: heroST });

    /* Títulos sobem palavra por palavra */
    $$('[data-split]').forEach((el) => {
      const ws = splitWords(el, true);
      G.from(ws, { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.06, scrollTrigger: { trigger: el, start: 'top 88%' } });
    });

    /* Elementos que sobem ao aparecer */
    $$('[data-up]').forEach((el) => {
      G.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });

    /* Fotos que crescem ao entrar */
    $$('[data-grow]').forEach((el) => {
      G.fromTo(el, { scale: 0.86 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 30%', scrub: true } });
    });

    /* Frase que vai sendo "pintada" conforme rola */
    $$('[data-words]').forEach((el) => {
      const ws = splitWords(el, false);
      G.fromTo(ws, { color: 'rgba(17,17,16,.16)' }, { color: '#111110', stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: true } });
    });

    /* "Bora pintar?" letra por letra */
    $$('[data-chars]').forEach((el) => {
      const cs = splitChars(el);
      G.from(cs, { yPercent: 115, rotation: 8, duration: 1, ease: 'power4.out', stagger: 0.035, scrollTrigger: { trigger: el, start: 'top 85%' } });
    });

    /* Cartões de serviço empilhando */
    const cards = $$('.sc');
    cards.forEach((card, i) => {
      const sombra = document.createElement('span');
      sombra.className = 'sc__shade';
      card.append(sombra);
      if (i === cards.length - 1) return;
      const st = { trigger: cards[i + 1], start: 'top bottom', end: () => `top ${hdrH() + 14 + (i + 1) * 10}px`, scrub: true };
      G.to(card, { scale: 0.93, ease: 'none', scrollTrigger: st });
      G.to(sombra, { opacity: 0.28, ease: 'none', scrollTrigger: { ...st } });
    });

    /* Linha do passo a passo sendo pintada */
    G.fromTo('.steps__fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 70%', end: 'bottom 70%', scrub: true } });
    $$('.step').forEach((s) => ST.create({ trigger: s, start: 'top 70%', onEnter: () => s.classList.add('on'), onLeaveBack: () => s.classList.remove('on') }));

    /* Faixa acelera com a rolagem */
    const mq = $('.marquee__track');
    if (mq) {
      ST.create({
        trigger: '.marquee', start: 'top bottom', end: 'bottom top',
        onUpdate: (self) => { mq.style.animationDuration = `${clamp(32 - Math.abs(self.getVelocity()) / 120, 8, 32)}s`; }
      });
    }

    /* Obras: no computador a galeria anda para o lado enquanto você rola */
    const works = $('.works'), track = $('.works__track'), fill = $('.works__fill');
    const mm = G.matchMedia();
    mm.add('(min-width: 960px)', () => {
      works.classList.add('is-pinned');
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 40);
      const tw = G.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: works, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: (self) => G.set(fill, { scaleX: 0.08 + self.progress * 0.92 })
        }
      });
      return () => { works.classList.remove('is-pinned'); tw.scrollTrigger && tw.scrollTrigger.kill(); G.set(track, { x: 0 }); };
    });
  } else {
    $$('.step').forEach((s) => s.classList.add('on'));
    if (!reduce) trocaPalavrasCss();
  }

  /* Sem GSAP: a palavra troca de forma simples */
  function trocaPalavrasCss() {
    let i = 0;
    setInterval(() => { i = (i + 1) % palavras.length; pintarPalavra(i); }, 2600);
  }

  /* Barra de progresso da galeria no celular */
  const track = $('.works__track'), fill = $('.works__fill');
  if (track && fill) {
    track.addEventListener('scroll', () => {
      if ($('.works').classList.contains('is-pinned')) return;
      const max = track.scrollWidth - track.clientWidth;
      fill.style.transform = `scaleX(${0.08 + (max > 0 ? track.scrollLeft / max : 0) * 0.92})`;
    }, { passive: true });
  }

  /* Depoimentos: duplica para a faixa não ter fim */
  const rvTrack = $('.reviews__track');
  if (rvTrack && !reduce) {
    $$('.rv', rvTrack).forEach((rv) => { const c = rv.cloneNode(true); c.setAttribute('aria-hidden', 'true'); rvTrack.append(c); });
  }

  /* ---------- Pinte o site ---------- */
  const sws = $$('.sw');
  const nomeCor = $('.paint__name'), ctaNome = $('.paint__cta-name'), ctaCor = $('.paint__cta');
  function marcar(btn) {
    sws.forEach((b) => { const on = b === btn; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
    const n = btn.dataset.name, c = btn.style.getPropertyValue('--c').trim().toUpperCase();
    nomeCor.textContent = n; ctaNome.textContent = n;
    setWa(ctaCor, `Olá! Escolhi a cor ${n} (${c}) no site e quero um orçamento de pintura.`);
  }
  function pintar(btn, x, y) {
    const c = btn.style.getPropertyValue('--c').trim().toUpperCase();
    const aplicar = () => { setAccent(c); marcar(btn); try { localStorage.setItem('mestre-cor-v2', c); } catch (_) { /* nada */ } };
    if (!document.startViewTransition || reduce) { aplicar(); return; }
    const raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = document.startViewTransition(aplicar);
    t.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
        { duration: 900, easing: 'cubic-bezier(.65, 0, .35, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
  }
  const salva = sws.find((b) => b.style.getPropertyValue('--c').trim().toUpperCase() === corInicial);
  if (salva) marcar(salva);
  sws.forEach((b, i) => {
    b.addEventListener('click', (e) => {
      if (b.getAttribute('aria-checked') === 'true') return;
      const r = b.getBoundingClientRect();
      pintar(b, e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
    });
    b.addEventListener('keydown', (e) => {
      const mapa = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!(e.key in mapa)) return;
      e.preventDefault();
      const alvo = sws[(i + mapa[e.key] + sws.length) % sws.length];
      alvo.focus();
      const r = alvo.getBoundingClientRect();
      pintar(alvo, r.left + r.width / 2, r.top + r.height / 2);
    });
  });

  /* ---------- Antes e depois ---------- */
  const ba = $('.ba');
  if (ba) {
    const h = $('.ba__handle', ba);
    let arrastando = false, mexeu = false;
    const setPos = (p) => {
      p = clamp(p, 0, 100);
      ba.style.setProperty('--pos', p + '%');
      h.setAttribute('aria-valuenow', Math.round(p));
      h.setAttribute('aria-valuetext', `${Math.round(p)}% antes`);
    };
    const peloX = (x) => { const b = ba.getBoundingClientRect(); setPos(((x - b.left) / b.width) * 100); };
    ba.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      arrastando = true; mexeu = true;
      try { ba.setPointerCapture(e.pointerId); } catch (_) { /* nada */ }
      peloX(e.clientX);
    });
    ba.addEventListener('pointermove', (e) => {
      if (!arrastando || !e.isPrimary) return;
      if (e.pointerType === 'mouse' && e.buttons === 0) { arrastando = false; return; }
      peloX(e.clientX);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => ba.addEventListener(ev, () => { arrastando = false; }));
    h.addEventListener('keydown', (e) => {
      const atual = parseFloat(h.getAttribute('aria-valuenow'));
      const passo = e.shiftKey ? 10 : 4;
      let novo = null;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') novo = atual - passo;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') novo = atual + passo;
      else if (e.key === 'Home') novo = 0;
      else if (e.key === 'End') novo = 100;
      if (novo !== null) { e.preventDefault(); mexeu = true; setPos(novo); }
    });
    if (animar) {
      const demo = { p: 50 };
      ST.create({
        trigger: ba, start: 'top 65%', once: true,
        onEnter: () => {
          G.timeline({ onUpdate: () => { if (!mexeu) setPos(demo.p); } })
            .to(demo, { p: 16, duration: 0.9, ease: 'power2.inOut' })
            .to(demo, { p: 82, duration: 1.1, ease: 'power2.inOut' })
            .to(demo, { p: 45, duration: 0.8, ease: 'power2.inOut' });
        }
      });
    }
  }

  /* ---------- Dúvidas ---------- */
  $$('.faq__q').forEach((q) => q.addEventListener('click', () => {
    q.setAttribute('aria-expanded', String(q.getAttribute('aria-expanded') !== 'true'));
    if (ST) setTimeout(() => ST.refresh(), 500);
  }));

  /* ---------- Menu ---------- */
  const menu = $('.menu'), burger = $('.burger');
  if (menu && burger && typeof menu.showModal === 'function') {
    burger.addEventListener('click', () => { menu.showModal(); burger.setAttribute('aria-expanded', 'true'); root.classList.add('lock'); if (lenis) lenis.stop(); });
    $('.menu__close', menu).addEventListener('click', () => menu.close());
    menu.addEventListener('close', () => { burger.setAttribute('aria-expanded', 'false'); root.classList.remove('lock'); if (lenis) lenis.start(); });
    $$('a', menu).forEach((a) => a.addEventListener('click', () => menu.close()));
  }

  /* ---------- Foto grande ---------- */
  const lb = $('.lb'), itens = $$('[data-lb]');
  if (lb && itens.length && typeof lb.showModal === 'function') {
    const img = $('.lb__img', lb), cap = $('.lb__cap', lb), num = $('.lb__n', lb);
    let idx = 0;
    const mostrar = (i) => {
      idx = (i + itens.length) % itens.length;
      const it = itens[idx];
      img.src = it.dataset.lb; img.alt = $('img', it).alt;
      cap.textContent = it.dataset.cap; num.textContent = `${idx + 1} / ${itens.length}`;
    };
    const abrir = (i) => { mostrar(i); lb.showModal(); root.classList.add('lock'); if (lenis) lenis.stop(); };
    itens.forEach((it, i) => it.addEventListener('click', () => abrir(i)));
    $$('[data-lb-go]', lb).forEach((b) => b.addEventListener('click', () => mostrar(idx + Number(b.dataset.lbGo))));
    $('.lb__close', lb).addEventListener('click', () => lb.close());
    lb.addEventListener('close', () => { root.classList.remove('lock'); if (lenis) lenis.start(); });
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') mostrar(idx + 1);
      else if (e.key === 'ArrowLeft') mostrar(idx - 1);
    });
    let x0 = null;
    const fig = $('.lb__fig', lb);
    fig.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    fig.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) mostrar(idx + (dx < 0 ? 1 : -1));
    });
    fig.addEventListener('pointercancel', () => { x0 = null; });
  }

  /* ---------- Barra fixa do celular ---------- */
  const dock = $('.dock'), heroCta = $('.hero .btn--accent'), fim = $('#contato');
  if (dock && heroCta && fim && 'IntersectionObserver' in window) {
    let heroVis = true, fimVis = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === heroCta) heroVis = e.isIntersecting || e.boundingClientRect.top > 0;
        else fimVis = e.isIntersecting;
      });
      dock.classList.toggle('on', !heroVis && !fimVis);
    });
    io.observe(heroCta); io.observe(fim);
  }

  /* ---------- Cursor e botões magnéticos (computador) ---------- */
  if (animar && finePointer) {
    root.classList.add('has-cursor');
    const cur = $('.cursor');
    const xTo = G.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = G.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });
    window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); }, { passive: true });
    document.addEventListener('pointerover', (e) => {
      const view = e.target.closest('.wk, .fan');
      const link = e.target.closest('a, button, [role=slider], .sw');
      cur.classList.toggle('is-view', !!view);
      cur.classList.toggle('is-link', !view && !!link);
    });
    $$('.magnetic').forEach((b) => {
      const bx = G.quickTo(b, 'x', { duration: 0.5, ease: 'elastic.out(1, .4)' });
      const by = G.quickTo(b, 'y', { duration: 0.5, ease: 'elastic.out(1, .4)' });
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        bx((e.clientX - r.left - r.width / 2) * 0.3);
        by((e.clientY - r.top - r.height / 2) * 0.4);
      });
      b.addEventListener('pointerleave', () => { bx(0); by(0); });
    });
  }

  /* ---------- Ano no rodapé ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* Recalcula as animações quando as fontes e fotos terminam de carregar */
  if (ST) {
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ST.refresh());
    window.addEventListener('load', () => ST.refresh());
  }
})();
