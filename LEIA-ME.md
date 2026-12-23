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

## Atualização (v3) — bloqueio por região + painel profissional

### 1. “Não entregamos nessa região” (fora de Jaraguá do Sul)
- Ao buscar o CEP (ViaCEP), o site confere a **cidade/UF**: se não for **Jaraguá do Sul/SC**, aparece um aviso vermelho grande no formulário — *“Não entregamos nessa região. Detectamos Blumenau/SC. A Sávio Gás entrega somente em Jaraguá do Sul/SC.”* — e o botão **Confirmar pedido** fica desabilitado.
- Se o cliente não informar o CEP, o endereço digitado é conferido (ex.: “Pomerode/SC” bloqueia; “Jaraguá do Sul/SC” libera). Sem CEP e sem cidade no endereço, o site pede o CEP para conferir — assim ninguém fecha pedido de longe “por omissão”.
- O botão **GPS** também passou a conferir a cidade detectada.
- A conferência é refeita no momento de confirmar (antes de abrir o WhatsApp e antes de gravar o pedido), então trocar o CEP/endereço depois do aviso não libera o pedido.
- Pedidos lançados **pela equipe no painel (telefone/balcão) não são bloqueados** — é você quem decide nesses casos.
- **Regra atual: somente o município de Jaraguá do Sul/SC** (cidades vizinhas como Guaramirim são bloqueadas). Se um dia você atender outra cidade, avise para incluir — é um ajuste rápido.
- Limitação técnica honesta: essa trava roda no navegador (site estático). Um cliente mal-intencionado com conhecimento técnico conseguiria burlar o JavaScript. Para bloquear 100% no servidor, seria preciso validar a cidade dentro da função `create_order` no Supabase — se quiser, faço essa etapa com você.

### 2. Painel administrativo reorganizado (arquivo novo: `admin.css`)
- **Menu lateral profissional:** logo da empresa, seu e-mail logado, ícones desenhados (sem emojis), grupos (Hoje · Clientes · Gestão · Ajustes) e **contador de pedidos aguardando atendimento** ao lado de “Pedidos”. No rodapé do menu: status aberto/fechado e horários.
- **Topo de cada página:** data do dia, título + descrição da seção e botões **Ver loja · Atualizar · Sair** sempre visíveis.
- **Painel (resumo do dia):** cartões principais com contexto (ticket médio, sem entregador, entregadores ao vivo), atalhos rápidos (novo pedido, venda no balcão, mapa, exportar CSV), alertas em lista clicável com contador, “Hoje por status” e “Mais vendidos” com barrinhas de comparação e tabela de últimos pedidos com cabeçalho.
- **Pedidos:** filtros por status viraram **botões com contagem** (Todos, Novo pedido, Saiu para entrega…) + busca; tabela com cabeçalho fixo.
- **Preços e ajustes:** reorganizado em 2 seções — “1 · Loja e WhatsApp” e “2 · Preços de venda e custos” (preço e custo lado a lado numa tabela só, um botão de salvar).
- **Demais abas** (Estoque, Clientes, Financeiro, Entregadores, Marketing, Venda no balcão): mesmo visual aplicado — tabelas com cabeçalho fixo e destaque ao passar o mouse, títulos de seção padronizados, cartões de indicadores alinhados. Login ganhou a logo da empresa.
- **Não mudou:** nenhuma função, campo ou cálculo foi removido/renomeado — pedidos, estoque, financeiro, mapa e entregador continuam iguais por dentro. O painel do entregador (`#entregador`) e o `app.html` não foram alterados.

Arquivos desta versão: os mesmos da v2 + **`admin.css`** (novo). O `index.html` só ganhou a linha chamando esse CSS.

## Atualização (v4) — pacote profissional + Marketing turbinado

> **Não inclui** (de propósito, conforme pedido): domínio próprio e taxa de entrega por bairro. O endereço continua o atual (`*.workers.dev`).

### Segurança e confiança
- **`supabase-seguranca.sql` (novo)** — script para colar uma única vez no SQL Editor do Supabase: cria uma trava no banco que recusa pedido com endereço fora de Jaraguá do Sul/SC (pedidos da equipe logada como admin não são bloqueados). Inclui como desfazer e como liberar outra cidade no futuro. Não é aplicado automaticamente — precisa rodar o script.
- **Página de Privacidade (LGPD)** em `#privacidade` (link no rodapé da loja): o que é coletado, finalidade, compartilhamento, retenção e direitos do cliente. O formulário de pedido ganhou uma **caixinha de autorização** (etapa 4) que precisa ser marcada para confirmar — com link para a política.
- **Atendente com acesso limitado**: em *Preços e ajustes*, campo “E-mails de atendentes” — quem estiver na lista vê no painel só **Pedidos, Clientes e Estoque** (sem Financeiro e sem custos). A conta dele precisa existir no Supabase como as demais.
- **Auditoria leve**: mudanças de status/entregador, preços/custos, dados da loja e despesas são registradas (quem fez, quando) e aparecem em *Financeiro → Atividade recente* (últimos 200 eventos).

### Operação do painel
- **Alerta sonoro de novo pedido** (botão em *Preços e ajustes*, liga/desliga; pede permissão de notificação do navegador).
- Ao mudar status para *Saiu para entrega / Entregue / Cancelado*, o painel pergunta: **alterar e avisar o cliente no WhatsApp** (mensagem automática com o status), só alterar, ou cancelar.
- Botão **Imprimir** em cada pedido (abre folha pronta para imprimir: cliente, endereço, itens, pagamento/troco e total).
- **Backups no Financeiro:** além do faturamento, agora há *Exportar TODOS os pedidos (CSV completo)* e *Backup completo (JSON)* — guarde o arquivo do backup em local seguro.

### Cliente
- **Rastrear pedido** em `#rastreio/<número>` (link aparece na confirmação do pedido e no rodapé): linha do tempo das etapas até “Entregue”. Observação: a consulta pública depende das regras (RLS) do Supabase — se o banco não liberar leitura pública, a página mostra a orientação de chamar no WhatsApp (aí vale liberar uma função de consulta só com número+telefone; posso fazer se quiser). Na mesma página: botões de **avaliação** (link do Google configurável em *Preços e ajustes* + alternativa pelo WhatsApp).
- **Endereços salvos no aparelho**: os últimos endereços usados aparecem para escolher no formulário (complementa o “pedir de novo”).
- **Cupom no pedido**: campo na etapa 4; o código vai anotado no pedido/WhatsApp para a equipe aplicar o combinado (o desconto em si não é calculado no site, pois o total é calculado pelo servidor).
- **Google Analytics 4 (opcional)**: basta colar o ID `G-XXXX` em *Preços e ajustes* para medir visitas, cliques de WhatsApp e compras confirmadas. Vazio = nada é medido.

### Marketing (remodelado)
- **6 modelos de texto** por produto/ocasião/preço/cupom: WhatsApp direto, WhatsApp completo, Status, Instagram/Facebook, Stories e post estilo Google — cada um com **Copiar, WhatsApp e Compartilhar**.
- Novas ocasiões (Black Friday, Aniversário da loja, Cliente sumido, Feriado…) e campo de **cupom para divulgar**.
- **Segmentação de clientes**: Todos, Frequentes (3+ compras), Sumidos (30+ dias) e Novos, com contagem; botões para **copiar os telefones** (lista de transmissão) e **baixar contatos em CSV**.
- **Rascunhos de campanha salvos** no aparelho (salvar, reutilizar, excluir mensagens).

### Arquivos técnicos
- **`sw.js`** criado (era referenciado pelo app da equipe e não existia no pacote).
- **`robots.txt` e `sitemap.xml`** (com a URL atual), **`wrangler.toml`** de exemplo para publicar no Cloudflare, **imagem de compartilhamento `img/og.jpg`** (1200×630) ligada nas tags Open Graph/Twitter, e preconnect com o Supabase.

Arquivos da v4 = v3 + `sw.js`, `robots.txt`, `sitemap.xml`, `wrangler.toml`, `supabase-seguranca.sql`, `img/og.jpg`. Testes feitos: sintaxe JS, remoção zero de funções/campos da v3, e no navegador — Marketing gera os 6 textos com cupom, Financeiro mostra backup/auditoria, Privacidade e Rastreio abrem, pedido sem autorização é barrado e pedido de fora de Jaraguá continua bloqueado.

## Atualização (v5) — mapa dos entregadores corrigido

**O problema:** no painel, o sistema só buscava a localização do usuário logado (o entregador). Como quem abre o painel é o administrador — que não é entregador — **nenhuma posição era carregada e o mapa ficava sempre vazio**, mesmo com entregadores compartilhando a localização. O mesmo erro existia no `app.js` da equipe (lá a busca de `loc` ainda estava ligada na consulta errada).

**A correção:**
- O administrador agora carrega a posição de **todos** os entregadores; o entregador continua vendo só a própria (sem expor a dos colegas).
- O mapa **não é mais destruído e recriado** a cada atualização em tempo real: a mesma instância é reutilizada e só os marcadores são atualizados — sem piscar, sem perder zoom/posição, e a posição se move sozinha quando o entregador anda (a tela já escutava a tabela `loc` em tempo real).
- Marcadores novos: bolinha **verde pulsante = ao vivo** (últimos 3 min) e **cinza = última posição conhecida**, com nome ao passar o mouse. Clique abre um cartão com status, horário da atualização, entregas ativas, telefone e link para o Google Maps.
- Se o servidor de mapas (OpenStreetMap) falhar, troca automaticamente para o provedor reserva (OSM França) e avisa na tela em vez de mostrar um mapa cinza em silêncio.
- Botão **“↻ Recarregar posições”** no topo do mapa e, em cada cartão da equipe, botão **“📍 Ver no mapa”** que voa até o entregador e abre os detalhes. O cartão da equipe também mostra o horário exato da última atualização.
- Coordenadas inválidas são ignoradas (não quebram o desenho), e o mapa enquadra automaticamente todos os entregadores na primeira abertura.

Testado no navegador com posições simuladas em Jaraguá do Sul: marcadores verde/cinza corretos, popup abre, posição atualiza sem recriar o mapa e o `app.js` da equipe também desenha o marcador.

## Correção (v6) — mapa com "Access blocked" (403)
O servidor de desenhos do OpenStreetMap passou a **bloquear o mapa** (imagem 403 “Access blocked — tile usage policy”) para este app. Como esse aviso carrega como imagem, o mecanismo de troca automática nunca disparava. Correção:
- Provedor principal de mapas trocado para **Esri World Street Map** (gratuito com atribuição, sem chave), com **OpenStreetMap França** e o próprio OpenStreetMap como reservas automáticas em caso de erro de carregamento — nos dois arquivos (`site.js` e `app.js`).
- **Cache atualizado** (`sw.js` virou `savio-estatico-v2` e arquivos JS/CSS agora são sempre buscados atualizados primeiro), para o navegador não ficar preso na versão antiga do mapa depois da publicação.

Se depois de publicar o mapa mostrar as ruas mas nenhum entregador, o entregador precisa abrir `#entregador` e tocar em **“Compartilhar localização”** (permitindo o acesso à localização) — a bolinha dele aparece no mapa em segundos.

## Correção (v7) — "Não foi possível registrar o pedido"
Esse aviso surgia quando a função `create_order` do Supabase devolvia erro — e o código **escondia o motivo**. Causas prováveis: (1) a trava do servidor (`supabase-seguranca.sql`) recusando endereço sem o nome “Jaraguá do Sul” escrito (o CEP conferia, mas o texto do endereço, digitado na mão, não tinha a cidade); (2) falha passageira de internet/banco; (3) erro de permissão/função no Supabase.
Correções: o endereço salvo agora é **completado automaticamente com “— Jaraguá do Sul/SC”** quando o CEP confere a cidade (na busca de CEP e na confirmação); o registro **tenta de novo uma vez** após 1 segundo em falha passageira; e o aviso passa a mostrar o **detalhe/código do erro** (“detalhe p/ a loja: …”) — se a recusa for da trava de região, a mensagem explica isso ao cliente. O detalhe completo também vai para o console do navegador (`[pedido] erro ao registrar`).

## Melhoria (v8) — identificar pela rua (sem CEP)
Para quem não sabe o CEP: no formulário, a pessoa digita **rua e número** e toca em **“🔎 Não sei meu CEP — identificar pela rua”** (ou só confirma o pedido) que o site:
1. Busca a rua **direcionada a Jaraguá do Sul/SC** (serviço de geocodificação gratuito da comunidade OpenStreetMap); se encontrar, preenche endereço normalizado (rua, número, bairro, Jaraguá do Sul/SC) e o CEP, mostra o aviso verde e libera o pedido.
2. Se não encontrar em Jaraguá, faz uma busca ampla: achando a rua em **outra cidade**, bloqueia mostrando a cidade detectada (“Detectamos Blumenau/SC…”).
3. Se a busca falhar (sem internet, por exemplo), usa uma **lista de bairros bem característicos** de Jaraguá do Sul (Ilha da Figueira, Czerniewicz, Vila Baependi, etc.) — se o bairro escrito for um deles, libera completando a cidade no endereço.
A identificação também roda automaticamente na confirmação quando o CEP está vazio ou incompleto. O endereço identificado já vai com “Jaraguá do Sul/SC”, então passa também na trava do servidor, se ela estiver ativa.

## Mudança (v9) — restrição de Jaraguá removida
O site passou a **aceitar pedidos de qualquer cidade**: CEP de outra cidade não bloqueia mais (o endereço continua sendo completado com rua/bairro/cidade/UF), a identificação pela rua aceita a cidade encontrada e o aviso verde mostra a cidade detectada. Ficou um **interruptor no painel** (*Preços e ajustes → “Aceitar pedidos de qualquer cidade?”*): se você mudar para “somente Jaraguá do Sul/SC” e salvar, a trava antiga volta a valer no formulário.
**Importante:** se você aplicou antes o script de trava no banco (`supabase-seguranca.sql` das versões v4–v8), rode **uma vez** o script desta versão (o arquivo foi substituído por comandos `DROP … IF EXISTS` que removem a trava do servidor) no SQL Editor do Supabase — senão o banco continua recusando pedidos de fora.

## Correções da auditoria (v10)
Pacote com as correções de código da auditoria completa (23/12/2026). Nada foi publicado automaticamente — depois de subir estes arquivos, confira no ar e limpe o cache do Cloudflare.
- **SEO/estrutura:** H1 agora é “Botijão de gás em casa, rápido e seguro”; a seção do pedido ganhou H2 próprio; rodapé com `<h3>`; `sitemap.xml` só com URLs reais (raiz + `/privacidade.html`); criado **`privacidade.html`** como página real e indexável (mesmo texto da política interna); textos de “área de entrega” alinhados à liberação de região (“Jaraguá do Sul e região — outras cidades são confirmadas no WhatsApp”).
- **Imagens/peso:** logo do site em **`img/logo.webp`** (360px, ~29 KB vs. 166 KB do PNG), favicon em `img/favicon.png` (64px, ~5 KB); selo verde **“Botijão completo”** sobre a foto dos cartões completo (cuja foto é igual à da troca); fonte Plus Jakarta com menos pesos (sem o 500). O PNG original continua no pacote só para usos que precisam dele (compartilhamento/legado).
- **Segurança (novo arquivo `_headers`):** HSTS, `nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy` restrita e `Permissions-Policy` (câmera/microfone desligados; geolocalização só do próprio site). A CSP entra como **Report-Only** (não quebra nada) porque o código ainda usa handlers inline — ao migrar esses handlers, troque para `Content-Security-Policy` ativa. Novo **`supabase-revisar-rls.sql`**: consultas somente-leitura para conferir as políticas RLS no SQL Editor (não altera nada sozinho).
- **UX/conversão:** no celular o H1 aparece **antes** do painel “Pedir rápido” (proposta de valor na primeira tela); hero desktop com coluna central mais larga; botões −/+, WhatsApp do topo e botões fantasma com **altura mínima de 40px**; campo de cupom com texto claro (a equipe confirma o benefício no WhatsApp — sem prometer desconto calculado); quantidade com “Qtd” visível; todos os botões de WhatsApp com **`href` real** `wa.me` (funcionam sem JavaScript e com clique do meio); erro de pedido mostra só um **código curto** ao cliente (o detalhe continua no console da loja); contraste do texto cinza (`.mu`) escurecido para passar no AA; `alt` informativo no kit instalação.
- **Pendências estruturais (não feitas nesta versão, de propósito):** consolidar os 3 CSS com seletores repetidos, unificar `site.js`/`app.js` num núcleo só, migrar os ~149 `onclick` inline para `addEventListener` (libera CSP ativa) e criar páginas reais por produto. São refatorações com risco de regressão — recomendadas como projeto separado, com testes. A publicação em si ( Cloudflare ) continua manual: subir os arquivos da v10, limpar o cache e conferir `admin.css`, `sitemap.xml`, `/privacidade.html` e o mapa no endereço público.
