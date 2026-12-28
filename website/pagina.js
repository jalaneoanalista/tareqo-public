// Página inicial: WhatsApp, separadores, preços por mês/ano e barra fixa.
(() => {
  // Número em formato internacional, sem + nem espaços.
  const WHATSAPP_NUMBER = '258846606062';
  const MESSAGES = {
    annual: 'Olá! Quero pagar o Tareqo por um ano, com 10 % de desconto.',
    demo: 'Olá! Gostaria de solicitar uma demonstração do Tareqo.',
    fiado: 'Olá! Quero passar o fiado da minha loja para o Tareqo.',
    sales: 'Olá! Tenho interesse no Tareqo e gostaria de conhecer os preços e condições.',
    support: 'Olá! Preciso de assistência relacionada com o Tareqo.',
  };
  document.querySelectorAll('.whatsapp-link').forEach((link) => {
    const message = MESSAGES[link.dataset.message];
    if (message) link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  });

  // Separadores (padrão ARIA: setas, Home e End). Sem JavaScript, os quatro
  // blocos ficam à vista.
  const list = document.querySelector('[role="tablist"]');
  if (list) {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      // No palco (motion.js), o separador leva o scroll até à cena.
      if (window.tareqoMotion && window.tareqoMotion.stage) {
        window.tareqoMotion.go(tabs.indexOf(tab));
        if (focus) tab.focus({ preventScroll: true });
        return;
      }
      tabs.forEach((t) => {
        const on = t === tab;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        panel.hidden = !on;
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', t.id);
      });
      if (focus) tab.focus();
    };
    list.hidden = false;
    list.parentElement.classList.add('com-separadores');
    select(tabs[0]);
    list.addEventListener('click', (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (tab) select(tab);
    });
    list.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (i < 0 || to === undefined) return;
      e.preventDefault();
      select(tabs[(to + tabs.length) % tabs.length], true);
    });
  }

  // Preços por mês ou por ano.
  const billing = document.querySelector('.billing');
  if (billing) {
    const plans = document.querySelector('[data-planos]');
    billing.hidden = false;
    plans.classList.add('com-escolha');
    billing.addEventListener('click', (e) => {
      const button = e.target.closest('button');
      if (!button) return;
      plans.dataset.planos = button.dataset.periodo;
      billing.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === button));
    });
  }

  // Barra fixa no telemóvel: aparece depois do botão do topo e sai no fecho.
  const bar = document.querySelector('[data-barra]');
  const top = document.querySelector('[data-topo-cta]');
  const end = document.querySelector('.final');
  if (bar && top && end && 'IntersectionObserver' in window) {
    const seen = new Map([[top, true], [end, false]]);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting || (e.target === end && e.boundingClientRect.top < 0)));
      bar.hidden = seen.get(top) || seen.get(end);
    });
    io.observe(top);
    io.observe(end);
  }

  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
