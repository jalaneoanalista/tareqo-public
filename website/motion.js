// Movimento da página inicial: entradas, inclinação 3D, o palco de "O que faz"
// e os números. Sem bibliotecas; um só ciclo, que pára quando nada se mexe.
// A classe "mov" vem do <head>: sem ela (reduzir movimento, poupança de dados,
// pouca memória) este ficheiro não faz nada e a página fica parada.
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('mov') || !('IntersectionObserver' in window)) return;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
  const smooth = (n) => { const t = clamp(n); return t * t * (3 - 2 * t); };

  // Entradas: só o que está abaixo do ecrã começa escondido.
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visto');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  $$('.compare-col, .calc, .steps li, .plan, .trust .photo, .trust-grid>div, .faq-list details, .section>.wrap>.display, .final-inner')
    .forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      const siblings = [...el.parentElement.children];
      el.style.setProperty('--i', el.matches('.display, .final-inner') ? 0 : siblings.indexOf(el));
      el.classList.add('entra');
      io.observe(el);
    });

  // Topo: inclinação com o rato. Sobre o telemóvel fica direito, para tocar.
  const hero = $('.hero');
  const phone = $('.hero .phone');
  const cards = $$('.demo-results>div');
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  if (phone && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const still = phone.contains(e.target) || phone.contains(document.activeElement);
      const r = hero.getBoundingClientRect();
      tilt.tx = still ? 0 : clamp((e.clientX - r.left) / r.width, 0, 1) * 2 - 1;
      tilt.ty = still ? 0 : clamp((e.clientY - r.top) / r.height, 0, 1) * 2 - 1;
      wake();
    });
    hero.addEventListener('pointerleave', () => { tilt.tx = 0; tilt.ty = 0; wake(); });
    phone.addEventListener('focusin', () => { tilt.tx = 0; tilt.ty = 0; wake(); });
  }

  // Palco: o telemóvel fica fixo e roda de cena em cena com o scroll.
  const section = $('.features');
  const track = $('[data-palco]');
  const panels = $$('.panel', track);
  const tabs = $$('[role="tab"]', track);
  const room = matchMedia('(min-height: 560px)');
  let on = false;
  let scene = 0;
  let current = -1;

  const progress = () => {
    const stage = track.firstElementChild;
    const span = track.offsetHeight - stage.offsetHeight;
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    return clamp((top - track.getBoundingClientRect().top) / span);
  };
  const sceneFor = (p) => {
    const x = clamp(p * panels.length - 0.5, 0, panels.length - 1);
    const i = Math.floor(x);
    return i + smooth((x - i - 0.25) / 0.5); // parada onde se lê, rápida entre cenas
  };
  const select = (i) => {
    if (i === current) return;
    current = i;
    tabs.forEach((t, n) => {
      t.setAttribute('aria-selected', n === i);
      t.tabIndex = n === i ? 0 : -1;
    });
  };
  const paint = () => {
    panels.forEach((panel, i) => {
      const d = scene - i;
      const a = Math.abs(d);
      const near = a < 0.5;
      panel.style.visibility = near ? 'visible' : 'hidden';
      panel.style.zIndex = near ? 1 : 0;
      if (!near) return;
      const copy = panel.firstElementChild;
      const shot = panel.lastElementChild;
      copy.style.opacity = clamp(2 - a * 4);
      copy.style.transform = `translate3d(0,${d * -60}px,0)`;
      shot.style.transform = `translateZ(${a * -220}px) rotateX(3deg) rotateY(${-12 * (1 - a * 2) - d * 140}deg)`;
    });
    select(Math.round(scene));
  };
  const setStage = () => {
    const want = room.matches && panels.length > 1 && tabs.length === panels.length;
    if (want === on) return;
    on = want;
    section.classList.toggle('palco-on', on);
    track.style.setProperty('--cenas', panels.length);
    current = -1;
    if (on) {
      panels.forEach((p) => { p.hidden = false; $('img', p).loading = 'eager'; });
      scene = sceneFor(progress());
      paint();
    } else {
      panels.forEach((p, i) => {
        p.hidden = i !== 0;
        p.removeAttribute('style');
        [...p.children].forEach((c) => c.removeAttribute('style'));
      });
      select(0);
    }
  };

  // Cenas ligadas ao scroll: linha do tempo sem rede, computador e fecho.
  const steps = $('.offline-steps');
  const desk = $('.desk');
  const final = $('.final');
  const view = (el) => {
    const r = el.getBoundingClientRect();
    return { r, near: r.bottom > -100 && r.top < innerHeight + 100 };
  };
  const scrolled = () => {
    if (steps) {
      const { r, near } = view(steps);
      const p = clamp((innerHeight * 0.88 - r.top) / (innerHeight * 0.45 + r.height * 0.6));
      if (near) [...steps.children].forEach((li, i) => li.style.setProperty('--t', clamp(p * 3 - i).toFixed(3)));
    }
    if (desk) {
      const { r, near } = view(desk);
      if (near) desk.style.setProperty('--lift', (1 - smooth((innerHeight - r.top) / (innerHeight * 0.75))).toFixed(3));
    }
    if (final) {
      const { r, near } = view(final);
      if (near) final.style.setProperty('--zoom', (1 - clamp((innerHeight - r.top) / (innerHeight + r.height))).toFixed(3));
    }
  };

  let frame = 0;
  let before = 0;
  const loop = (now) => {
    const k = 1 - Math.exp(-Math.min(now - before, 64) / 120);
    before = now;
    let busy = false;

    tilt.x += (tilt.tx - tilt.x) * k;
    tilt.y += (tilt.ty - tilt.y) * k;
    if (Math.abs(tilt.tx - tilt.x) + Math.abs(tilt.ty - tilt.y) > 0.002) busy = true;
    else { tilt.x = tilt.tx; tilt.y = tilt.ty; }
    if (phone) {
      phone.style.transform = tilt.x || tilt.y ? `rotateY(${tilt.x * 5}deg) rotateX(${tilt.y * -5}deg)` : '';
      cards.forEach((card, i) => {
        const depth = 5 + i * 4;
        card.style.translate = tilt.x || tilt.y ? `${tilt.x * -depth}px ${tilt.y * -depth}px` : '';
      });
    }

    if (on) {
      const goal = sceneFor(progress());
      scene += (goal - scene) * k;
      if (Math.abs(goal - scene) > 0.001) busy = true;
      else scene = goal;
      paint();
    }
    scrolled();
    frame = busy ? requestAnimationFrame(loop) : 0;
  };
  function wake() {
    if (frame) return;
    before = performance.now();
    frame = requestAnimationFrame(loop);
  }

  // O total da calculadora roda quando muda.
  const total = $('[data-calc-total]');
  if (total && total.animate) {
    new MutationObserver(() => {
      total.animate([{ transform: 'translateY(.35em)', opacity: 0.2 }, { transform: 'none', opacity: 1 }],
        { duration: 320, easing: 'cubic-bezier(.22,.61,.36,1)' });
    }).observe(total, { childList: true });
  }

  const counting = new WeakMap();
  window.tareqoMotion = {
    get stage() { return on; },
    // Leva o scroll até à cena pedida (separadores).
    go(i) {
      const stage = track.firstElementChild;
      const span = track.offsetHeight - stage.offsetHeight;
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      const start = track.getBoundingClientRect().top + scrollY - top;
      scrollTo({ top: start + span * ((i + 0.5) / panels.length), behavior: 'smooth' });
    },
    // Conta de um valor ao outro; acaba sempre no valor exacto.
    count(el, from, to, format) {
      cancelAnimationFrame(counting.get(el));
      const start = performance.now();
      const step = (now) => {
        const t = clamp((now - start) / 800);
        el.textContent = format(Math.round(from + (to - from) * (1 - (1 - t) ** 3)));
        if (t < 1) counting.set(el, requestAnimationFrame(step));
      };
      step(start);
    },
    // O valor da venda voa do telemóvel até ao cartão.
    fly(from, to, text) {
      if (!from.width || !document.body.animate) return;
      const chip = document.createElement('span');
      chip.className = 'voa';
      chip.setAttribute('aria-hidden', 'true');
      chip.textContent = text;
      document.body.append(chip);
      const end = to.getBoundingClientRect();
      const x = from.left + from.width / 2 - chip.offsetWidth / 2;
      const y = from.top;
      const dx = end.left + end.width / 2 - chip.offsetWidth / 2 - x;
      const dy = end.top + end.height / 2 - chip.offsetHeight / 2 - y;
      chip.style.left = `${x}px`;
      chip.style.top = `${y}px`;
      chip.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 70}px) scale(1.15)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${dx}px,${dy}px) scale(.7)`, opacity: 0 },
      ], { duration: 750, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => chip.remove();
    },
  };

  setStage();
  room.addEventListener('change', () => { setStage(); wake(); });
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  wake();
})();
