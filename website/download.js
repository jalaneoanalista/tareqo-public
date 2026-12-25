// Downloads directos: /baixar/android e /baixar/windows (vercel.json) entregam
// logo o ficheiro da versão mais recente. O navegador fica nesta página; este
// aviso confirma o clique e diz onde ver o progresso e o que fazer no fim.
(() => {
  const TEXT = {
    android: ['O download para Android está a começar', 'São cerca de 103 MB. Veja o progresso nas notificações do telemóvel. No fim, abra o ficheiro e toque em Instalar ou Actualizar.'],
    windows: ['O download para Windows está a começar', 'São cerca de 18 MB. Veja o progresso nos downloads do navegador. No fim, abra o ficheiro TAREQO_SETUP.exe.'],
  };
  const style = document.createElement('style');
  style.textContent = `
    .dl-toast{position:fixed;z-index:60;left:50%;bottom:20px;transform:translateX(-50%);display:flex;gap:16px;align-items:flex-start;width:min(480px,calc(100% - 32px));padding:18px 12px 18px 20px;border-radius:20px;background:#0a0e15;color:#fff;box-shadow:0 24px 60px -20px rgb(10 14 21 / 55%);font-size:15px;line-height:1.45;text-align:left}
    .dl-toast[hidden]{display:none}
    .dl-toast b{display:block;font-size:16px;font-weight:600}
    .dl-toast p{margin:4px 0 0;color:#d3d7de;font-size:15px}
    .dl-toast a{display:inline-block;padding:10px 0 2px;color:#fff;text-decoration:underline;text-underline-offset:3px}
    .dl-toast button{flex:none;width:44px;height:44px;margin:-8px 0 0 auto;border:0;border-radius:50%;background:none;color:#fff;font:24px/1 Arial,sans-serif;cursor:pointer}
    .dl-toast :focus-visible{outline:2px solid #fff;outline-offset:2px;box-shadow:none}`;
  document.head.append(style);

  const toast = document.createElement('div');
  toast.className = 'dl-toast';
  toast.hidden = true;
  toast.innerHTML = '<div><div role="status"><b></b><p></p></div><a>Não começou? Tentar de novo</a></div><button type="button" aria-label="Fechar aviso">×</button>';
  document.body.append(toast);
  toast.querySelector('button').addEventListener('click', () => { toast.hidden = true; });

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="/baixar/"]');
    if (!link) return;
    const href = link.getAttribute('href');
    const [title, body] = TEXT[href.split('/').pop()];
    toast.hidden = false;
    toast.querySelector('a').href = href;
    toast.querySelector('b').textContent = title;
    toast.querySelector('p').textContent = body;
  });
})();
