// Eventos de conversão do Meta Pixel (o PageView vem do snippet no <head>).
//
// - Lead: clique num botão de demonstração/preços no WhatsApp (objectivo principal);
// - Contact: clique no apoio pelo WhatsApp;
// - Download (personalizado): APK Android ou instalador Windows;
// - OpenWebApp (personalizado): abrir a versão web em app.tareqo.com;
// - CriarConta (personalizado): clique em criar conta, com o bloco da página;
// - DemoIniciada, DemoConcluida, CalculadoraUsada (personalizados): só o
//   facto de terem sido usadas, nunca os valores.
//
// Usa delegação de eventos: funciona em todas as páginas e em links futuros.
(() => {
  const track = (...args) => {
    if (typeof window.fbq === 'function') window.fbq(...args);
  };

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href') || '';

    if (link.classList.contains('whatsapp-link')) {
      const intent = link.dataset.message || 'demo';
      if (intent === 'support') {
        track('track', 'Contact', { content_name: 'whatsapp_support' });
      } else {
        track('track', 'Lead', { content_name: `whatsapp_${intent}` });
      }
      return;
    }

    if (href.startsWith('/baixar/android')) {
      track('trackCustom', 'Download', { platform: 'android' });
    } else if (href.startsWith('/baixar/windows')) {
      track('trackCustom', 'Download', { platform: 'windows' });
    } else if (href.includes('app.tareqo.com')) {
      track('trackCustom', 'OpenWebApp');
      if (href.endsWith('/criar-conta')) {
        track('trackCustom', 'CriarConta', { bloco: link.dataset.bloco || 'outro' });
      }
    }
  });

  document.addEventListener('tareqo:demo', (event) => track('trackCustom', event.detail));
})();
