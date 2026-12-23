# Sávio Gás — site melhorado (nova versão)

Esta pasta é o site completo, pronto para publicar no mesmo lugar onde você publica hoje (Cloudflare Workers/Pages). É só substituir os arquivos antigos por estes, **mantendo a pasta `img/`**.

> Observação: nos arquivos que você anexou faltavam o `style.css` e as imagens de produto (`img/*.webp`). Busquei esses dois itens do seu site atual publicado e incluí aqui, para a pasta ficar completa.

## O que mudou para o cliente

1. **Hero objetivo no celular** — sem o logo gigante empurrando o botão para baixo. No lugar, um card do produto mais pedido (P13 troca) com preço atual e botão “Pedir P13 agora”.
2. **Barra fixa inferior no celular** — Ligar · WhatsApp · Pedir gás, sempre visíveis.
3. **Barra do carrinho** — ao adicionar um produto, aparece “N item(ns) · R$ total — Ver pedido e finalizar”. Não rola mais a tela a cada clique.
4. **Produtos claros** — selo colorido **Troca** (amarelo, devolva o vazio) vs. **Completo** (verde, sem troca), uso de cada tamanho (P13 residencial, P20/P45 comercial…), aviso “válvula e mangueira não inclusas” e legenda explicando troca vs. completo.
5. **Formulário em 4 passos na mesma tela** — 1 Pedido · 2 Seus dados · 3 Entrega · 4 Pagamento, com:
   - máscara automática de telefone `(47) 99999-9999`;
   - campo **CEP com busca automática** (ViaCEP) que preenche rua/bairro/cidade;
   - botão **“Usar minha localização (GPS)”**;
   - campo de observações também para o cliente do site (antes só existia no balcão).
6. **Seção “Horário, área de entrega e dúvidas”** com tabela de horários, link para o mapa e FAQ (troca vs. completo, válvula inclusa?, prazo, cartão/troco).
7. **Rodapé confiável** — telefones clicáveis (`tel:`), CNPJ, status aberto/fechado e link do Google Maps. Removido o “Acesso da equipe / Painel · Entregador” da área pública (o acesso continua igual: `#admin` e `#entregador`).
8. **Ícones profissionais** (SVG) no lugar dos emojis na parte pública, foco visível no teclado e suporte a `prefers-reduced-motion`.
9. **SEO e compartilhamento** — título/descrição melhores, Open Graph/Twitter (prévia bonita ao compartilhar no WhatsApp), dados estruturados de negócio local com horário para o Google, linguagem `<noscript>` com telefone e horário.
10. **Mais rápido** — o mapa (Leaflet) não carrega mais na página inicial; só carrega quando a equipe abre o mapa no painel.

## O que NÃO mudou (de propósito)

- Painel administrativo (`#admin`), área do entregador (`#entregador`) e app da equipe (`app.html` + `app.js` + `app.css` + `manifest.webmanifest`): arquivos mantidos.
- Banco de dados (Supabase), preços, estoque, WhatsApp, Pix (QR/copia e cola), carrinho, “pedir de novo” e lembrete de cliente: mesma lógica. Só mudou a apresentação pública e o formulário ganhou CEP/GPS/máscara.
- As configurações que você edita no painel (preços, WhatsApp, horário, área, prazo, cancelamento) continuam valendo.

## Antes de publicar, 3 ajustes seus

1. **Domínio próprio** — quando migrar de `*.workers.dev` para `saviogas.com.br` (ou outro), troque a URL em `canonical` e nas tags `og:url`/`og:image` no `index.html`.
2. **Endereço completo** — não inventei endereço: o rodapé e o mapa apontam para “Sávio Gás, Jaraguá do Sul/SC”. Se quiser, adicione rua+número no rodapé (em `site.js`, função `loja()`) e no bloco `application/ld+json` do `index.html` — isso ajuda muito no Google.
3. **Google Meu Negócio** — crie/reivindique a ficha “Sávio Gás Jaraguá do Sul” com o mesmo telefone, horário e fotos (botijão, moto, equipe). É o que mais traz cliente novo de graça.

## Arquivos

- `index.html` — página pública (nova)
- `site.js` — loja + painel + entregador (loja redesenhada; painel intacto)
- `style.css` — seu CSS atual (mantido) · `redesign.css` — novo visual público
- `app.html`, `app.js`, `app.css`, `manifest.webmanifest` — app da equipe (sem alteração)
- `manifest-loja.webmanifest` — instalação do site do cliente na tela inicial (novo)
- `img/` — logo e fotos dos produtos (vindos do site atual)
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` — ícones

Teste feito antes da entrega: loja e produtos carregam com preços atuais, “Adicionar” soma no carrinho e mostra a barra do pedido, máscara de telefone funciona, `#admin` abre o login sem erros, e o mapa não carrega mais na abertura da loja.

## Atualização (v2) — logo no topo + pedir rápido

- **Logo de volta, em tamanho normal e com destaque:** maior no cabeçalho (58px, com o nome da empresa ao lado), grande no topo do hero dentro de um selo redondo branco com o nome “Sávio Gás”, o slogan e os selos de confiança (CNPJ, entregadores próprios, botijão lacrado) — e de novo no rodapé.
- **“Pedir rápido” perto da logo:** painel branco no topo do site (no celular, logo abaixo da logo) com P13 Troca e P13 Completo, seletor de quantidade e total ao vivo. Um toque em “Pedir agora” já coloca no pedido e desce para finalizar. Preços vêm do painel, sem digitar valor no código.
- **Identidade própria (menos genérico):** barra superior com telefones/horário/cidade, faixa laranja da marca sob o hero, seções numeradas (01 Produtos, 02 Pedido, 03 Informações), cards com faixa de cor por tipo (amarelo = troca, verde = completo, azul = acessório) e tipografia maior na marca.
- **Barra superior** com horário e telefones clicáveis em todas as páginas públicas.

Teste v2: logo visível no cabeçalho e no hero; trocar Troca↔Completo e a quantidade atualiza o total; “Pedir agora” soma certo no carrinho (ex.: 2× P13 completo = R$ 708,00); painel admin abre sem erros.
