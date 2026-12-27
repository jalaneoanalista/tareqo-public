// Calculadora de fiado: multiplica os números do visitante. Não promete
// recuperar nada, não guarda nem envia o que se escreve.
(() => {
  const form = document.querySelector('[data-calculadora]');
  if (!form) return;
  const ESSENTIAL = 750; // MZN por mês, o mesmo dos Preços
  const people = form.querySelector('#calc-clientes');
  const average = form.querySelector('#calc-valor');
  const link = form.querySelector('[data-calc-whatsapp]');
  let used = false;

  const digits = (input, max) => Math.min(Number(input.value.replace(/\D/g, '').slice(0, 9)) || 0, max);
  const group = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  const update = () => {
    const total = digits(people, 99999) * digits(average, 9999999);
    const months = Math.floor(total / ESSENTIAL);
    form.querySelector('[data-calc-total]').textContent = `MZN ${group(total)}`;
    form.querySelector('[data-calc-nota]').textContent =
      total === 0 ? 'Escreva quantos clientes lhe devem e quanto.'
        : months === 0 ? 'Mesmo pouco, convém saber quem deve e até quando.'
          : months === 1 ? 'É o mesmo que 1 mês do plano Essencial.'
            : `É o mesmo que ${group(months)} meses do plano Essencial.`;
    if (used && total > 0) {
      const text = `Olá! Tenho cerca de ${group(total)} MZN em fiado e quero passá-lo para o Tareqo.`;
      link.href = `https://wa.me/258846606062?text=${encodeURIComponent(text)}`;
    }
  };

  form.addEventListener('input', () => {
    if (!used) {
      used = true;
      form.dispatchEvent(new CustomEvent('tareqo:demo', { bubbles: true, detail: 'CalculadoraUsada' }));
    }
    update();
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  update();
})();
