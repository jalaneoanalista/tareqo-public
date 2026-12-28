# Guia do Utilizador — TAREQO ERP

Um guia simples e completo para usar o seu sistema de gestão do dia a dia: stock, vendas, clientes, dinheiro e relatórios — tudo em um só lugar.

> **Precisa resolver um problema?** Consulte o [Troubleshooting (resolução de problemas)](TROUBLESHOOTING.md).

---

## 1. Entrar no sistema

1. Abra o app **TAREQO** no seu telefone.
2. Digite o seu **e-mail** e a sua **senha**.
3. Toque em **Entrar**.

> **Primeira vez?** Toque em **Cadastrar**, preencha seus dados (nome, e-mail, senha), confirme o e-mail e registe o negócio. Entra logo, com **14 dias de teste grátis** — sem esperar aprovação. O **primeiro passo é registar a sua loja**: os produtos, as vendas e o caixa ficam guardados nela, por isso a app só abre depois. Para continuar depois do teste, contrate um plano em **Lojas → Contratar plano** (a equipa Tareqo confirma a activação após o pagamento).

> **Esqueceu a senha?** Toque em **"Esqueceu sua senha?"** na tela de entrada e siga o link enviado para o seu e-mail.

### Autenticação em Dois Fatores (2FA)

Se a verificação em duas etapas estiver activada para a sua conta, depois de digitar a senha o app pede o **código do aplicativo autenticador** (ex.: Google Authenticator). Digite o código de 6 dígitos para entrar.

- Para activar ou gerir o 2FA: **Mais → Segurança → Autenticação em Dois Fatores**. Guarde a chave de reserva apresentada na configuração — ela permite entrar se você perder o telefone.
- No modo SaaS, o dono pode **exigir** o 2FA para operações de dinheiro: **Lojas → Ajustes**.

---

## 2. Tela inicial (Início)

A tela inicial mostra o resumo do seu negócio **na loja activa**, com uma **pílula de período** no topo (**Hoje** por padrão — toque para ver Semana, Mês ou Tudo) e o seletor da **loja activa**:

- **Vendas** do período (com comparação % com o período anterior)
- **Caixa** do período
- **A receber (fiado)** — com contador de clientes devedores
- **Atividade de hoje**: vendas, entradas de stock, pagamentos de fiado, despesas e alertas — toque num evento para ver os detalhes.

### Alertas de validade

- **Amarelo** = produto está **para vencer** (menos de 30 dias de validade).
- **Vermelho** = produto **já venceu** e ainda tem stock.
- Toque no alerta para ver qual é o produto e o lote envolvido.

### Ações rápidas

O botão **Vender**, ao centro da barra, abre a venda a partir de qualquer ecrã. No **Início** há botões para **Despesa**, **Produto**, **Cliente** e **Fiado**. Nos outros ecrãs, o **+** cria algo desse ecrã.

Quando há algo à espera, o Início mostra **Para fazer hoje**: caixa que ficou aberto, fiados atrasados e produtos a repor. Toque na linha para tratar do assunto.

Para ir mais depressa, deslize um fiado para a esquerda para o receber, ou um produto em falta para o repor.

### Navegação

A barra tem **Início**, **Vendas**, **Vender**, **Produtos** e **Mais**. Em ecrãs largos passa para o lado. O **Mais** junta o resto em grupos (Dinheiro, Loja, Gestão e App), com pesquisa. O **Financeiro** está lá e também no cartão **Caixa** do Início. Compras, Stock e Relatórios são só para **dono/gerente**.

### Lembretes e atalhos no telemóvel

Em **Mais > Lembretes** escolhe a hora a que o telemóvel avisa dos fiados que vencem nesse dia e do caixa que ficou aberto. Funciona com a app fechada, e os avisos não mostram nomes nem valores. Mostram o que a app sabia da última vez que a abriu.

No ecrã do telemóvel, mantenha premido o ícone do TAREQO para ir directo a **Vender**, **Ler código** ou **Despesa**.

Quando há uma versão nova, aparece uma faixa em cima. Toque em **Actualizar** para a descarregar.

### No computador (Windows e Web)

- O **menu fica à esquerda**. Lojas, Add-ons, Segurança, Impressora e a aparência (clara ou escura) estão em **Definições**, na roda dentada ao fundo do menu ou com `Ctrl+,`.
- Clique numa linha e a **ficha abre ao lado da lista**. As setas `↑` `↓` mudam de registo, `Enter` entra na ficha e `Esc` fecha-a. Arraste a divisória para mudar a largura.
- Clique com o **botão direito** numa linha, ou em **⋯**, para ver as acções.
- `Ctrl+K` procura produtos, clientes, vendas e páginas. `F2` abre uma nova venda. `?` mostra todos os atalhos.
- No Início, clique num número para abrir a página de onde ele vem.
- No balcão, `F3` procura, `F4` volta ao código de barras e `Ctrl+Enter` confirma a venda.

---

## 3. Lojas — qual loja estou a ver?

O sistema pode ter **várias lojas** (ex.: Loja Central, Loja do Bairro). Cada loja tem o **seu próprio stock, vendas e caixa**.

- **Troca rápida:** toque na **pílula com o nome da loja** no topo do Início (e nos AppBars de Produtos, Vendas, Carteira e Clientes) e escolha a loja — tudo passa a mostrar os dados dela na hora.
- Também é possível trocar em **Mais → Lojas → aba Ajustes → seção "Loja activa"**.

> Com apenas uma loja, o seletor não aparece — não há o que escolher.

---

## 4. Produtos

### Cadastrar um produto

1. Abra **Produtos** → toque em **Novo produto**.
2. Preencha o **nome** e, se quiser, a **descrição**.
3. Informe o preço de **compra** e o preço de **venda**.
4. **Quantidade em stock**: informe quantas unidades você tem (ex.: `50`).
5. **Foto (opcional)**: toque na área de foto para **tirar uma foto** ou **escolher da galeria**. A foto aparece na lista de produtos e ajuda na hora do balcão.
6. **Validade (opcional)**: toque em **Definir validade** e escolha a data de vencimento. O sistema avisa quando estiver perto de vencer.
7. **Venda por peso?** Active **"Venda por peso (fração)"** para produtos vendidos por quilo/litro (ex.: arroz a granel, óleo) e escolha a unidade (kg, g, l, ml). O balcão passa a aceitar quantidades como `1,75 kg`.
8. **Código rápido**: opcional, em **Mais detalhes** — usado pelas balanças etiquetadoras (até 5 dígitos) e pelo leitor de código de barras.
9. **Avisar abaixo de** (em **Mais detalhes**): a quantidade a partir da qual o produto entra na lista **A repor**. Vazio = 5.
10. **Isento de IVA**: aparece se o dono tiver definido uma taxa de IVA (secção 10).
11. Toque em **Adicionar produto**.

### Editar / desactivar um produto

- Toque num produto da lista → **Editar produto**.
- Pode alterar nome, preços, stock (**ajuste manual** — para corrigir muitos produtos use o inventário, abaixo), foto, validade e o status **Produto activo**.
- **Desactivar** (`Produto activo` desligado): o produto some do balcão e das compras, mas **permanece no histórico** com o stock guardado — dá para reactivar depois.
- Para remover a foto, toque em **Remover foto**.

> **Atenção:** Se a foto não enviar (ex.: sem internet), o produto é salvo mesmo assim — você verá um aviso e pode adicionar a foto depois pela edição.

> **Filtros:** no topo da lista de produtos, o ícone de filtro abre a busca por nome, status, tipo de stock, disponibilidade e faixa de preço.

### Controlar o stock — dono/gerente

Em **Mais → Stock**:

- **A repor**: produtos abaixo do mínimo. Dali abre uma compra já preenchida.
- **Movimentos**: cada entrada e saída, com quem a fez e porquê.
- **Registar quebra**: produto estragado, vencido, roubado ou de uso próprio. Sai do stock sem contar como venda.
- **Fazer inventário**: conte a loja toda ou uma categoria, à mão ou com o leitor de código. Pode parar e continuar depois. No fim vê as diferenças antes de as aplicar, e pode continuar a vender enquanto conta.

---

## 5. Vendas (balcão)

1. Toque em **Nova venda** (ou em **Vender**, no centro da barra).
2. Busque o produto ou **passe o código de barras** (câmara ou balança etiquetadora).
3. Ajuste a **quantidade** (produtos por peso aceitam decimais: `1,75`).
4. Escolha a **forma de pagamento**: Dinheiro, Cartão de débito, Cartão de crédito, M-Pesa, E-Mola ou Transferência.
5. Toque em **Confirmar venda**.

No mesmo ecrã pode ainda:

- **Desconto**: em valor ou percentagem. O dono define o máximo que os funcionários podem dar (10% no início).
- **Vários artigos com a câmara**: a câmara fica aberta; leia um código a seguir ao outro e toque em **Concluir**.
- **Rever a venda**: toque no total, em baixo, para mudar quantidades ou retirar artigos.
- **Dividir ou fiado**: parte em dinheiro, parte em M-Pesa, ou deixar o resto a fiado em nome de um cliente.
- **Pôr em espera**: guarda a venda a meio para atender outra pessoa. Fica só neste aparelho.

> ✓ O stock é abatido automaticamente — **primeiro o lote mais antigo** para nada vencer parado.

Para achar uma venda antiga, escreva em **Vendas** o número, o produto, o pagamento ou o nome do cliente. O nome existe nas vendas a fiado e nas que vieram de uma cotação.

### Recibo e partilha

- Toque numa venda da lista para ver o **detalhe** (itens, total, forma de pagamento).
- **Partilhar recibo**: gere o recibo da venda e partilhe por **WhatsApp** ou outro app (também dá para partilhar como **imagem**).

### Imprimir recibos

1. Abra **Mais → Impressora** e escolha a ligação e a largura do papel (58 ou 80 mm).
2. Toque em **Imprimir teste**. Se os acentos saírem trocados, ligue **Imprimir sem acentos**.
3. Se quiser, ligue **Imprimir depois de cada venda** e **Abrir a gaveta**.

| Onde usa o TAREQO | Impressora do sistema | Térmica na rede | Térmica por Bluetooth |
|---|---|---|---|
| Android | Sim | Sim | Sim |
| iPhone e iPad | Sim | Sim | Não |
| Windows | Sim (inclui USB instalada) | Sim | Não |
| Navegador (Web) | Sim | Não | Não |

Para imprimir um recibo antigo, abra a venda → **Partilhar recibo** → **Imprimir**. Se a impressora falhar, a venda fica guardada na mesma.

O recibo mostra o NUIT, o telefone e a mensagem de fim que estiverem na ficha da loja.

### Devolver artigos (só dono/gerente)

Abra a venda → **Devolver artigos** e escolha quantos voltam. O stock regressa aos mesmos lotes e o dinheiro sai do caixa, ou abate a dívida se a venda foi a fiado.

### Anular uma venda (só dono/gerente)

Se uma venda foi feita por engano:

1. Abra o **detalhe** da venda → **Anular venda** → confirme.
2. O stock **volta aos lotes exactos** que foram vendidos (validade e custo preservados) e o caixa é **estornado**.
3. A venda **permanece no histórico** com a marca "Anulada" (para auditoria), mas **sai dos relatórios, indicadores e do resumo do dia**.

> No modo SaaS com MFA exigida, confirmar a venda (e outras operações de dinheiro) pode pedir o **código do autenticador** — é o servidor a proteger o seu caixa.

---

## 6. Compras (entrada de mercadoria) — dono/gerente

1. Abra **Mais → Compras** → toque em **Nova compra**.
2. Informe o **fornecedor** — os já usados aparecem como sugestão; os contactos ficam em **Mais → Fornecedores**.
3. Adicione os produtos comprados e as quantidades.
4. **Validade (opcional)**: para produtos que vencem, escolha a data do lote.
5. Escolha como pagou. Se for **a crédito**, fica registada a dívida ao fornecedor.
6. Confirme a compra. O stock aumenta na hora e, se já pagou, a despesa sai do caixa.

---

## 7. Clientes e Fiado (Crédito)

- **Clientes**: cadastre seus clientes com nome, telefone e e-mail (**Mais → Clientes**).
- **Registar fiado**: quando um cliente leva mercadoria para pagar depois, registe o valor e o vencimento (**Início → Fiado**).
- Na aba **Carteira → Crédito** você vê:
  - **Pendentes** = quem ainda deve (total a receber).
  - **Quitadas** = histórico de quem já pagou.
- Quando o cliente pagar, toque em **Receber** e indique o valor. Pode receber **só uma parte**: fica à vista o que falta. O dinheiro **entra no caixa automaticamente**.
- **Ficha do cliente**: toque no cliente para ver o que deve, o que comprou e o que pagou, e para lhe lembrar a dívida por WhatsApp.
- **Limite de crédito** (opcional, na ficha): acima dele o funcionário não pode vender a fiado; o dono e os gerentes podem.

---

## 8. Financeiro (Carteira)

A aba **Carteira** mostra as movimentações de dinheiro: **entradas**, **saídas** e o **saldo**.

- **Registar movimentação**: pelo **+** → **Registar despesa** (ou pela própria aba, para entradas).
- **Pendente**: deixe marcado se o valor ainda não foi recebido/pago — ele só conta no caixa **realizado** quando for recebido/pago.
- Nas pendências:
  - **Receber** (entradas pendentes): confirma que o dinheiro entrou → passa a contar no caixa.
  - **Pagar** (saídas pendentes — contas a pagar): confirma o pagamento → passa a contar no caixa.

### Caixa: abrir, movimentar e fechar

Cada pessoa tem o **seu caixa** em cada loja (**Mais → Caixa**, ou o cartão no Início).

1. **Abrir caixa**: conte o troco com que começa e escreva-o em **Fundo de caixa**.
2. Durante o dia: **Reforço** quando põe dinheiro na gaveta, **Sangria** quando tira. Não contam como venda nem como despesa.
3. **Fechar caixa**: conte o dinheiro e escreva o valor. Só depois aparece a diferença: certo, a mais ou a menos.

- Se vender com o caixa fechado, o TAREQO avisa. O dono pode **obrigar** a abri-lo em **Lojas → Ajustes**.
- Dono e gerente vêem os caixas abertos por outras pessoas e podem fechá-los.
- O relatório de cada caixa partilha-se em PDF.
- Com operações por enviar neste aparelho, espere pela internet antes de fechar.

### Fecho do dia — dono/gerente

Na **Carteira**, toque em **Fecho de caixa**. Junta os caixas de todos: vendas do dia, valores por forma de pagamento e o esperado em dinheiro. Conte, escreva o valor e toque em **Confirmar fecho**. Se errar, pode refazer o fecho do dia.

---

## 9. Relatórios — dono/gerente

Abra **Mais → Relatórios** e veja o desempenho do negócio:

- **Faturamento** (quanto vendeu no período)
- **Lucro bruto** e **margem**
- **Mais vendidos** (os produtos que mais saem)
- **Vendas por dia**

Use os filtros: **Hoje**, **7 dias**, **Este mês**, **Tudo**.

### Exportar e partilhar

Toque em **Exportar** → escolha **Exportar CSV** ou **Exportar PDF**. O relatório é gerado e você pode **partilhar** por WhatsApp, e-mail ou guardar no telefone.

---

## 10. Lojas e Funcionários (dono)

Abra **Mais → Lojas** — são 4 abas:

- **Lojas**: cadastre as suas lojas. Cada loja tem stock e caixa próprios. Na ficha da loja ponha o NUIT, o telefone e a mensagem do fim do recibo.
- **Funcionários**: crie contas para quem trabalha com você e escolha o cargo:
  - **Gerente**: opera tudo, excepto gestão de lojas/funcionários.
  - **Funcionário**: só vende (não cadastra produtos, não vê relatórios, não faz compras, anulações nem o fecho do dia; abre e fecha o seu próprio caixa).
  - Desative um funcionário a qualquer momento — ele **perde o acesso na hora**.
- **Planos**: veja e peça a mudança de plano.
- **Ajustes**: troque a **Loja activa**, a **moeda** (MZN, BRL, USD, EUR), o **idioma** (Português/Inglês/Francês) e o **Exigir MFA para operações de dinheiro** (modo SaaS). Também aqui: **Exigir caixa aberto para vender**, o **desconto máximo dos funcionários** e o **IVA**.

### IVA

Vem desligado. Se o seu negócio cobra IVA, escolha a taxa em **Ajustes**. Os preços **não mudam**: já incluem o imposto, e o recibo passa a mostrar quanto dele é IVA. Os **Relatórios** mostram o IVA de cada período, sem vendas anuladas nem devoluções. As vendas feitas antes de ligar o IVA contam como sem IVA.

> O recibo do TAREQO **não é uma factura certificada**. Confirme a taxa e as suas obrigações com quem faz a contabilidade.

---

## 11. Segurança (todas as contas)

Em **Mais → Segurança** você encontra:

- **Autenticação em Dois Fatores**: activar/gerir o segundo fator (app autenticador). Com o 2FA activo, entrar e confirmar operações de dinheiro pede o código de 6 dígitos.
- **Trocar senha**: altere a sua senha (pede a senha actual para confirmar).
- **Autenticação Biométrica**: desbloqueie o app com impressão digital/rosto (se o dispositivo suportar).

---

## 12. Add-ons (dono)

O **Mais → Add-ons** mostra os extras activos no seu plano (geridos pelo administrador):

- **Factura Personalizada**: crie facturas com o layout da sua marca (logotipo, cores), numeração automática por loja e envio por **WhatsApp**.
- **Cotações / Orçamentos**: crie cotações com modelo personalizado e acompanhe o estado — **rascunho → enviada → aceite/rejeitada**. Exporta em PDF. **Fazer venda** abre o balcão já preenchido com a cotação.
- **Relatórios Avançados**: KPIs financeiros, produtos por stock, fluxo de caixa e stock baixo.
- **Gestão de Funcionários**: registo de ponto (entrada/saída), **comissões calculadas sobre as vendas reais** de cada vendedor e metas mensais com progresso.
- **Transferências entre Lojas**: mova stock entre lojas do seu negócio — baixa na origem, entrada no destino num só passo, com histórico. O custo e a validade seguem com o produto.

---

## 13. Sincronização offline (modo SaaS)

Se a internet cair no momento de uma venda, compra, despesa, fiado, pagamento, devolução, quebra ou anulação:

1. A operação é **guardada com segurança no aparelho** (o app avisa "salvo offline").
2. Assim que a conexão volta, o app **reenvia tudo automaticamente** — sem duplicar.
3. O **banner no Início** mostra quantas operações estão pendentes; toque em **Sincronizar** para reenviar na hora.

> Suas operações também podem pedir o **código 2FA** ao serem sincronizadas, se a MFA exigida estiver activa.

---

## 14. Dicas rápidas

- Confira sempre o **total** antes de confirmar uma venda.
- Atenção: Olhe os **alertas de validade** toda semana — produto vencido é prejuízo.
- Produtos com **foto** são muito mais fáceis de identificar no balcão.
- O app guarda a sua sessão com segurança — você só precisa entrar uma vez (e pode usar biometria para reabrir).
- Precisa de ligação para vender? Só na primeira vez que entra. Depois, a app abre sem rede com os últimos dados guardados (até 7 dias) e as vendas ficam na fila (secção 13) até a ligação voltar.

---

## 15. Perguntas frequentes (FAQ)

**Esqueci a minha senha.**
Toque em **"Esqueceu sua senha?"** na tela de entrada e siga o link enviado por e-mail.

**Cadastrei-me mas não consigo entrar.**
Confirme primeiro o e-mail: abra o link de confirmação que enviámos (veja também o **spam**). Depois confira o e-mail/senha. Se o problema continuar, contacte o suporte.

**Pediu um código de 6 dígitos depois da senha.**
É a **Autenticação em Dois Fatores**. Abra o app autenticador e digite o código actual. Perdeu o telefone? Use a chave de reserva que guardou ao activar o 2FA.

**Um funcionário desactivado ainda entra?**
Não por muito tempo: o acesso é **derrubado na hora** quando o dono o desactiva. Se a sessão antiga ainda estiver aberta, feche e abra o app de novo.

**Vendi por engano. Como desfazer?**
Abra a venda → **Anular venda** (só dono/gerente). O stock volta aos lotes certos e o caixa é estornado. A venda fica no histórico marcada como **Anulada**.

**O meu stock não bate com o que contei.**
Confira se não houve vendas não anuladas, compras ou ajustes manuais de stock na edição do produto. Veja o histórico em **Mais → Stock → Movimentos** e corrija com **Fazer inventário** (dono/gerente).

**A foto do produto não aparece.**
A foto pode não ter enviado por falta de internet no momento do cadastro (o produto é salvo mesmo assim). Abra o produto → **Editar produto** → adicione a foto de novo. Se continuar, veja o [Troubleshooting](TROUBLESHOOTING.md).

**O fecho de caixa mostra "Falta" de dinheiro.**
O esperado é o fundo de caixa, mais tudo o que entrou em dinheiro (vendas, fiado recebido, reforços), menos o que saiu em dinheiro (despesas, compras, devoluções, sangrias). Cartão, M-Pesa, E-Mola e transferência não entram. Confira se alguém tirou dinheiro sem registar uma sangria ou uma despesa.

**Posso ter mais de uma loja?**
Sim — o número de lojas depende do seu **plano** (veja em **Mais → Lojas → Planos**). Cada loja tem stock, vendas e caixa separados.

**As vendas anuladas contam nos relatórios?**
Não. Vendas anuladas ficam no histórico (auditoria), mas **saem** do faturamento, dos indicadores e do resumo do dia.

**Consigo exportar os relatórios?**
Sim — **Exportar CSV** ou **Exportar PDF** na tela de Relatórios, e partilhar por WhatsApp, e-mail etc.

**O que são Add-ons e como activo um?**
Add-ons são extras do seu plano (factura personalizada, cotações, relatórios avançados, gestão de funcionários, transferências). Eles são **activados pelo administrador** — para pedir, use **Mais → Lojas → Planos**. Depois de activos, aparecem em **Mais → Add-ons**.

**O app mudou de idioma/moeda do nada?**
A moeda e o idioma são definidos pelo dono em **Mais → Lojas → Ajustes** e valem para o negócio inteiro, na hora. Se mudou, foi uma alteração feita nas definições — pode voltar a alterar lá.

**A comissão do funcionário é calculada como?**
Pelas **vendas reais** dele (vendas registadas com a conta do funcionário activo), com a taxa definida pelo dono em **Mais → Add-ons → Gestão de Funcionários** (500 pontos = 5%).

---

*Dúvidas que não estão aqui? Veja o [Troubleshooting](TROUBLESHOOTING.md) ou fale com o dono do estabelecimento / suporte.*
