// Venda de demonstração no topo da página. Tudo acontece no navegador: não
// guarda nem envia nada. Dinheiro em centavos inteiros, como na aplicação.
(() => {
  const root = document.getElementById('experimentar');
  if (!root) return;
  const $ = (name) => root.querySelector(`[data-${name}]`);

  const products = [
    { mark: 'A', name: 'Arroz 5 kg', of: 'de arroz', price: 42000, stock: 14 },
    { mark: 'Ó', name: 'Óleo 1 L', of: 'de óleo', price: 16500, stock: 36 },
    { mark: 'P', name: 'Pão', of: 'de pão', price: 1250, stock: 60 },
    { mark: 'R', name: 'Refresco 2 L', of: 'de refresco', price: 9500, stock: 28 },
  ];
  const cart = products.map(() => 0);
  let method = 'dinheiro';
  let received = 235000;
  let credit = 60000;
  let creditCustomers = 1;
  let sales = 0;
  let started = false;
  let shown = 0; // produto cujo stock está à vista

  const money = (cents) => {
    const [int, dec] = (cents / 100).toFixed(2).split('.');
    return `MZN ${int.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${dec}`;
  };
  const report = (name) => root.dispatchEvent(new CustomEvent('tareqo:demo', { bubbles: true, detail: name }));
  const total = () => products.reduce((sum, p, i) => sum + p.price * cart[i], 0);
  const count = () => cart.reduce((a, b) => a + b, 0);
  const pulse = (name) => {
    const box = root.querySelector(`[data-r="${name}"]`);
    box.classList.remove('mudou');
    void box.offsetWidth; // recomeça a animação
    box.classList.add('mudou');
  };

  const list = $('produtos');
  list.innerHTML = products.map((p, i) => `<li>
      <span class="p-mark" aria-hidden="true">${p.mark}</span>
      <span class="p-name"><b>${p.name}</b><small>${money(p.price)}</small></span>
      <span class="p-qty"><button type="button" data-menos="${i}" aria-label="Retirar ${p.name}" hidden>−</button><output aria-label="Quantidade de ${p.name}" hidden>0</output><button type="button" data-mais="${i}" aria-label="Adicionar ${p.name}">+</button></span>
    </li>`).join('');

  const render = () => {
    [...list.children].forEach((row, i) => {
      const qty = cart[i];
      row.classList.toggle('no-carrinho', qty > 0);
      row.querySelector('output').value = qty;
      row.querySelector('output').hidden = qty === 0;
      row.querySelector('[data-menos]').hidden = qty === 0;
      row.querySelector('[data-mais]').disabled = qty >= products[i].stock;
    });
    const n = count();
    $('itens').textContent = n === 1 ? '1 artigo' : `${n} artigos`;
    $('total').textContent = money(total());
    $('confirmar').disabled = n === 0;
    $('recebido').textContent = money(received);
    $('stock').textContent = `${products[shown].stock} un.`;
    $('stock-nome').textContent = products[shown].of;
    $('fiado').textContent = money(credit);
  };

  list.addEventListener('click', (e) => {
    const more = e.target.closest('[data-mais]');
    const less = e.target.closest('[data-menos]');
    if (!more && !less) return;
    const i = Number(more ? more.dataset.mais : less.dataset.menos);
    const next = cart[i] + (more ? 1 : -1);
    if (next < 0 || next > products[i].stock) return;
    cart[i] = next;
    if (more) shown = i;
    if (!started) {
      started = true;
      report('DemoIniciada');
    }
    render();
    // O "−" desaparece quando chega a zero: o foco passa para o "+".
    if (less && cart[i] === 0) list.children[i].querySelector('[data-mais]').focus();
    $('aviso').textContent = `${products[i].name}: ${cart[i]}. Total ${money(total())}.`;
  });

  $('pagamento').addEventListener('click', (e) => {
    const button = e.target.closest('[data-forma]');
    if (!button) return;
    method = button.dataset.forma;
    $('pagamento').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === button));
  });

  $('confirmar').addEventListener('click', () => {
    const value = total();
    if (value === 0) return;
    sales += 1;
    const motion = window.tareqoMotion;
    const origin = $('total').getBoundingClientRect();
    const old = { received, credit };
    // O stock à vista passa a ser o do primeiro produto vendido.
    shown = cart.findIndex((q) => q > 0);
    old.stock = products[shown].stock;
    products.forEach((p, i) => { p.stock -= cart[i]; });
    let note;
    if (method === 'fiado') {
      credit += value;
      creditCustomers += 1;
      const due = new Date();
      due.setDate(due.getDate() + 30);
      const date = [due.getDate(), due.getMonth() + 1].map((n) => String(n).padStart(2, '0')).join('/');
      $('fiado-quem').textContent = `Ana Macuácua, até ${date}`;
      note = `Ana Macuácua paga até ${date}. O Tareqo avisa nesse dia.`;
    } else {
      received += value;
      note = method === 'mpesa' ? 'Recebido por M-Pesa. O stock já baixou.' : 'O dinheiro entrou no caixa. O stock já baixou.';
    }
    cart.fill(0);
    render();
    pulse(method === 'fiado' ? 'fiado' : 'recebido');
    pulse('stock');
    if (motion) {
      const key = method === 'fiado' ? 'fiado' : 'recebido';
      motion.fly(origin, root.querySelector(`[data-r="${key}"]`), money(value));
      motion.count($('recebido'), old.received, received, money);
      motion.count($('fiado'), old.credit, credit, money);
      motion.count($('stock'), old.stock, products[shown].stock, (n) => `${n} un.`);
    }
    $('feito-titulo').textContent = method === 'fiado' ? 'Fiado registado' : 'Venda concluída';
    $('feito-total').textContent = money(value);
    $('feito-nota').textContent = note;
    $('venda').hidden = true;
    $('feito').hidden = false;
    $('feito').focus({ preventScroll: true });
    $('aviso').textContent = `${$('feito-titulo').textContent}, ${money(value)}. ${note}`;
    if (sales === 1) report('DemoConcluida');
  });

  $('outra').addEventListener('click', () => {
    $('feito').hidden = true;
    $('venda').hidden = false;
    render();
    list.querySelector('[data-mais]').focus({ preventScroll: true });
  });

  render();
})();
