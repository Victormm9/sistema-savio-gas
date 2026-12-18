# Sávio Gás — versão atualizada

Arquivos para publicar **juntos** (mesma pasta do site):

- `index.html` + `style.css` + `site.js` + `img/` (logo e fotos dos produtos)
- `app.html` + `app.css` + `app.js` + `manifest.webmanifest` + `icon-192.png` + `icon-512.png` + `sw.js` (app da equipe/PWA)
- O `index.html` continua sendo a loja; o painel é o `#admin` e o entregador é o `#entregador` dentro dele. O `app.html` é a versão enxuta da equipe (admin/entregador) com o mesmo Supabase.

A lógica do Supabase (tabelas, RPCs e a chave pública `sb_publishable_...`) **não foi alterada**.

## O que mudou

**Loja**
- Telefone (47) 98494-2485 / 3371-3377 só no rodapé; no hero ficou um único CTA principal (“Pedir agora”) + WhatsApp.
- Bloco lateral do pedido reúne os 4 passos (antes repetia “Como funciona”) e mostra horário, área de entrega, prazo e cancelamento — valores na constante `INFO`, no topo de `site.js` (e `app.js`). Horário/plantão/prazo atualizados conforme o informado pelo dono (seg–sex 8h–20h, sáb 8h–14h, dom 9h–13h30, plantão de entrega até 20h todos os dias, entrega em até 30 minutos). **Confira bairros atendidos e política de cancelamento.**
- Selo “Atendendo agora” fixo foi removido; entra o horário configurável em `INFO.horario`.
- Cards explicam a diferença: P13/P45 = “Troca — devolva seu botijão vazio”; P13 completo = “botijão cheio, sem troca”.
- Formulário em 3 grupos (1 Seus dados · 2 Entrega · 3 Pagamento), troco aparece só no “Dinheiro”, total ao vivo, `<label for>` ligado aos campos.
- Menu não some mais no celular; contraste do laranja escurecido (branco sobre `#9a3412`/`#c2410c`, acima de 4,5:1).
- “Seguro e confiável” genérico trocado por “Botijão conferido — cheio e lacrado, conferido na entrega”.

**Painel**
- Abas agrupadas: **Hoje** (Painel, Pedidos, Venda no balcão), **Clientes** (Clientes, Marketing), **Gestão** (Estoque, Entregadores, Financeiro), **Ajustes** (Preços e ajustes). “Portaria” → “Venda no balcão”; “Config” → “Preços e ajustes”.
- Painel abre com 3 destaques (faturamento do dia, pedidos pendentes, em entrega); o resto virou secundário. Alertas são clicáveis e levam à aba da ação.
- Pedidos: cliente e endereço em colunas separadas.
- Estoque: movimentação agrupada em Entrada / Saída / Ajuste (os valores internos `in`, `in_new`, `ret`, `loss`, `emp_in`, `emp_out` continuam os mesmos).
- Entregadores: a instrução técnica virou um passo a passo recolhido (“Liberar o acesso dele”).
- `alert()`/`confirm()` substituídos por aviso discreto (toast, rodapé da tela) e confirmação em modal.
- Preços de venda (públicos) separados de custos (privado) em “Preços e ajustes”.

**App da equipe**
- Depoimentos de exemplo removidos da loja.
- Mesmo formulário agrupado, mesmas renomeações de abas, toast/modal e estoque agrupado.
- `manifest.webmanifest` e ícones 192/512 criados; `sw.js` (v2) agora cacheia um a um — um ícone faltando não quebra mais a instalação.

## Antes de publicar — conferir

1. Textos da constante `INFO` em `site.js`/`app.js`: horário, plantão e prazo já estão com os valores reais informados; faltam confirmar bairros atendidos e política de cancelamento.
2. **RLS no Supabase:** a chave pública no código é normal, mas confirme no painel do Supabase (Authentication → Policies / Database → RLS) que `orders`, `customers`, `couriers`, `loc`, `counter_sales` e `kv` não permitem leitura/escrita pública de dados de clientes além do necessário para criar pedido pelo site. Não foi possível verificar isso só pelo código.
3. Publique a pasta inteira — `index.html` sozinho não funciona mais sem `style.css`, `site.js` e `img/`.

## Atualização (horários + painel profissional)
- Horários reais no site: seg–sex 8h–20h, sáb 8h–14h, dom 9h–13h30; plantão de entrega até 20h todos os dias; entrega em até 30 minutos (constante `INFO`).
- Painel administrativo redesenhado: menu lateral azul-marinho com grupos (Hoje/Clientes/Gestão/Ajustes), item ativo destacado, cabeçalho azul com título e explicação de cada aba, cards de indicadores coloridos (azul faturamento, laranja pendentes, verde em entrega), tabelas e campos com foco laranja. No celular o menu vira barra rolável no topo.
