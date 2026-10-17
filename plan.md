# Plano — L & S Advogados Associados

## Objetivo

Entregar um site institucional estático, responsivo e profissional para **Louredo & Silva Advogados Associados**, com assinatura visível **L & S**. O site deve explicar com clareza a forma de atuação do escritório, apresentar suas áreas jurídicas, facilitar o contato por WhatsApp e reforçar a confiança de pessoas e empresas em todo o território nacional, com sede em Anápolis/GO.

## Escopo confirmado

- Assinatura visual **L & S** e identificação institucional completa do escritório nos conteúdos, metadados e contato.
- Ícones oficiais de Instagram, Facebook e WhatsApp no cabeçalho e rodapé; o WhatsApp deve abrir conversa com o número público +55 62 99246-0853.
- Assinatura visual textual “L & S Advogados Associados”, sem uso do monograma criado no protótipo.
- Hero com mensagem principal, proposta de valor e CTA de atendimento.
- Apresentação institucional aprofundada, pilares de atendimento e diferenciais de condução do caso.
- Áreas de atuação: Direito Penal, Assessoria Empresarial e Direito de Família, com explicações diretas e pontos de orientação.
- Processo de atendimento em três etapas, perguntas frequentes e chamadas para WhatsApp.
- Aba **Artigos**, com conteúdos introdutórios sobre temas jurídicos e avisos de caráter informativo.
- Aba **Avaliações**, preparada para avaliações públicas e futuros depoimentos autorizados, sem atribuir falas fictícias a clientes nem expor casos confidenciais.
- Bloco de contato com endereço, telefones, e-mail e formulário que direciona a conversa ao WhatsApp sem coletar dados em servidor.
- Navegação por âncoras, menu móvel, sem login, pagamentos, banco de dados ou armazenamento de dados pessoais.

## Implementação

O projeto será um site HTML estático com CSS e JavaScript leves, publicado a partir de `site/`. As novas abas serão âncoras de navegação para `#artigos` e `#avaliacoes`, com HTML semântico e conteúdo disponível sem depender de JavaScript. Os artigos serão apresentados como leituras introdutórias em cartões expansíveis. A seção de avaliações explicará a política de confidencialidade, fará referência a avaliações públicas e terá link para a consulta do perfil do escritório no Google; nomes, notas ou depoimentos só poderão ser publicados após confirmação e autorização do escritório.

### Estrutura de arquivos

```text
site/
├── index.html                 # conteúdo institucional, artigos, avaliações e metadados
├── styles.css                 # sistema visual responsivo, componentes e acessibilidade
├── script.js                  # menu móvel, formulário e animações de entrada
├── manus-routes.json          # manifesto da rota pública
├── robots.txt                 # política de rastreamento
└── sitemap.xml                # mapa da página pública
app.config.ts                  # logo público do projeto na plataforma
TODO.md                        # resultados entregáveis e status
```

## Direção de design

A referência será reinterpretada em uma linguagem mais refinada e contemporânea, preservando sua atmosfera institucional em azul-noite, marfim e dourado, sem replicar sua interface.

- **Movimento de design:** institucional editorial contemporâneo, inspirado em papelaria jurídica de alta confiança e composição de revista.
- **Princípios centrais:** autoridade sem excessos; leitura tranquila; hierarquia nítida; conversão discreta e contextual.
- **Filosofia de cor:** azul-noite comunica estabilidade e confidencialidade; marfim aquece o contato humano; o dourado envelhecido acentua momentos de decisão e prestígio sem ostentação.
- **Paradigma de layout:** narrativa vertical de “margem editorial”, alternando áreas de respiro, colunas assimétricas e faixas integrais; as novas áreas de conteúdo usam cartões editoriais e painéis de leitura, não uma grade genérica.
- **Elementos de assinatura:** filete dourado vertical, selo circular tipográfico L & S e sobreposições sutis de linhas topográficas/arquivísticas.
- **Interação:** movimentos breves e sóbrios, microtransições em botões e revelação gradual nas seções; os detalhes de artigos e dúvidas usam elementos nativos acessíveis.
- **Animação:** entrada suave ao rolar, com deslocamento curto e opacidade; o menu móvel abre sem saltos de layout; `prefers-reduced-motion` desabilita efeitos não essenciais.
- **Tipografia:** Cormorant Garamond nos títulos para gravidade editorial e Manrope nos textos para legibilidade digital. Títulos amplos e arejados; texto com largura contida.
- **Essência da marca:** advocacia estratégica e acolhedora para decisões que exigem segurança jurídica. Personalidade: serena, precisa e respeitosa.
- **Voz da marca:** direta, calma e humana. Exemplos: “A orientação certa muda o próximo passo.” e “Converse com quem entende a dimensão da sua decisão.”
- **Wordmark e logo:** assinatura textual visível “L & S” acompanhada de “Advogados Associados”, sem monograma gráfico.
- **Cor de assinatura:** Dourado Firmo `#B68A45`.

## Conteúdo e SEO

A página contém conteúdo HTML significativo, título e descrição adequados à localização, metadados de Open Graph, `robots.txt`, `sitemap.xml` e manifesto de rotas. Os artigos indicam expressamente que têm finalidade informativa e não substituem análise jurídica individual. A área de avaliações preserva o dever de confidencialidade: não inventa depoimentos, nomes, resultados ou notas e aponta para o canal público de avaliações. A página mantém navegação por teclado, contraste suficiente e rótulos acessíveis.
