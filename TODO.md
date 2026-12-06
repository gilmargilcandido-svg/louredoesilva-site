# Entregas

- [x] **Página institucional profissional e responsiva**
  - Apresenta Louredo & Silva Advogados Associados, com assinatura visual L & S e a mensagem “Experiência. Respeito. Resultados.”, em uma página única clara e responsiva.
  - Comunica atuação estratégica em âmbito nacional, mantendo Anápolis/GO exclusivamente como sede e endereço do escritório.
  - Inclui apresentação, áreas de atuação, método de atendimento, chamadas para agendamento e contato.

- [x] **Áreas de atuação e conteúdo jurídico claros**
  - Explica Direito Penal, Assessoria Empresarial e Direito de Família em blocos informativos e responsáveis.
  - Inclui informações públicas do escritório em Anápolis/GO e CTAs contextuais para atendimento.

- [x] **Conteúdo institucional aprofundado e orientação inicial**
  - Ampliar as explicações do escritório, dos pilares de atendimento e do que o cliente pode esperar no primeiro contato.
  - Incluir perguntas frequentes que esclareçam confidencialidade, documentos iniciais e a natureza orientativa do contato inicial.

- [x] **Aba Artigos e conteúdo educativo**
  - Inserir a aba “Artigos” na navegação e uma seção de leituras introdutórias sobre depoimentos, contratos empresariais e questões de guarda e convivência.
  - Indicar expressamente que os conteúdos têm finalidade informativa e não substituem análise jurídica individual.

- [x] **Aba Avaliações e depoimentos éticos**
  - Inserir a aba “Avaliações” e uma seção que explique como consultar avaliações públicas e convidar clientes a deixarem sua experiência no Google.
  - Não publicar citações, nomes, notas, casos ou resultados fictícios; preservar confidencialidade e reservar o espaço para depoimentos que venham a ser autorizados.

- [x] **Canais de contato e conversão por WhatsApp**
  - Conecta CTAs ao WhatsApp público (62) 99246-0853 com texto de início de conversa.
  - Exibe telefones, e-mail e endereço e apresenta formulário que leva a conversa ao WhatsApp, sem armazenamento de dados no site.
  - Exibe ícones oficiais de Instagram, Facebook e WhatsApp no cabeçalho e rodapé; o ícone do WhatsApp direciona para conversa com +55 62 99246-0853.

- [x] **Identidade, acessibilidade e descoberta pública**
  - Aplica sistema visual institucional com azul-noite, marfim, dourado, assinatura textual L & S e tipografia editorial, sem o monograma criado no protótipo.
  - Fornece HTML semântico, foco visível, labels acessíveis, suporte a redução de movimento, metatags, `robots.txt`, `sitemap.xml` e `manus-routes.json`.

- [x] **Prévia e pacote final atualizados**
  - Os novos conteúdos, âncoras e arquivos públicos respondem corretamente; a página foi conferida em desktop e celular.
  - A versão ampliada, com conteúdo progressivo mesmo sem JavaScript, está pronta para registro no repositório do projeto.

- [x] **Troca da assistente virtual GEANE (sem publicar)**
  - Removido o script `https://api.gcjurisvo.com.br/v1/widget/loader.js?site_id=site_uwC0wGEoo63Mf5Jc`, o iframe do widget e o CSS de ajuste do quadro antigo (título GEANE / "Atendimento inicial do escritório").
  - Inserida apenas a linha `<script src="https://preview.gcjurisvo.com.br/geane/loader.js?site=gs_kuSecC7ykiLUESHYTb9Ys6cq" defer></script>` antes de `</body>`, que cria o botão flutuante "Fale com a GEANE" e o quadro do chat.
  - O botão flutuante do WhatsApp, que ficava no mesmo canto inferior direito, foi elevado cerca de 70 px (21px → 91px no desktop; 15px → 85px no celular) para não sobrepor.
  - Nenhum outro texto, cor ou seção do site foi alterado; a alteração fica apenas na prévia, aguardando publicação manual.

- [x] **Ajustes finais da GEANE (sem publicar)**
  - Botão flutuante fixo do WhatsApp removido do HTML e do CSS (regra `.whatsapp-float` e suas variações), preservando os links de WhatsApp do cabeçalho, da seção de contato, do botão "Falar com um advogado" e do formulário.
  - Script da GEANE atualizado para `https://preview.gcjurisvo.com.br/geane/loader.js?site=gs_kuSecC7ykiLUESHYTb9Ys6cq&aberto=1`, que abre o quadro automaticamente no computador e mantém apenas o botão no celular.
