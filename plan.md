# Plano — Louredo & Silva Advogados Associados

## Objetivo

Criar uma página institucional estática, responsiva e profissional para **Louredo & Silva Advogados Associados**. O site apresentará as áreas de atuação e criará caminhos diretos para contato e agendamento por WhatsApp, usando os dados públicos do escritório em Anápolis/GO.

## Escopo confirmado

- Nome, assinatura institucional e dados de contato públicos do escritório.
- Hero com mensagem principal, atendimento estratégico e CTA para WhatsApp.
- Apresentação breve do escritório e indicadores de confiança.
- Áreas de atuação: Direito Penal, Assessoria Empresarial e Direito de Família.
- Processo de atendimento em três etapas.
- Bloco de chamada para agendamento, informações de endereço, telefone, e-mail e formulário visual.
- Navegação por âncoras, menu móvel e botões de WhatsApp.
- Página única sem login, pagamentos, banco de dados ou captura/armazenamento de dados.

## Implementação

O projeto será entregue como site HTML estático com CSS e JavaScript leves, sem dependências de runtime. A publicação utilizará o diretório `site/` como saída estática. As âncoras e CTAs enviarão o visitante ao WhatsApp público do escritório com uma mensagem pré-preenchida. O formulário será visual e terá comportamento explícito de orientação para contato via WhatsApp, para não induzir o usuário a acreditar que dados foram enviados a um servidor inexistente.

### Estrutura de arquivos

```text
site/
├── index.html                 # conteúdo semântico da página e metadados
├── styles.css                 # sistema visual responsivo, animações e acessibilidade
├── script.js                  # menu móvel, navegação e comportamento de contato
├── logo-monogram.svg          # monograma do escritório e favicon
├── hero-legal.png             # imagem autoral do hero
├── manus-routes.json          # manifesto da rota pública
├── robots.txt                 # política de rastreamento
└── sitemap.xml                # mapa da página pública
app.config.ts                  # logo do projeto na plataforma
TODO.md                        # resultados entregáveis e status
```

## Direção de design

A referência atual será reinterpretada em uma linguagem mais refinada e contemporânea, preservando sua atmosfera institucional em tons profundos e dourados, sem replicar a sua interface.

- **Movimento de design:** institucional editorial contemporâneo, inspirado em papelaria jurídica de alta confiança e composição de revista.
- **Princípios centrais:** autoridade sem excessos; leitura tranquila; hierarquia nítida; conversão discreta e contextual.
- **Filosofia de cor:** azul-noite comunica estabilidade e confidencialidade; marfim aquece o contato humano; o dourado envelhecido acentua momentos de decisão e prestígio sem ostentação.
- **Paradigma de layout:** uma narrativa vertical de “margem editorial”, alternando áreas de respiro, colunas assimétricas e faixas integrais; a página evita a repetição de grades de cards centralizadas.
- **Elementos de assinatura:** filete dourado vertical, selo circular LS e sobreposições sutis de linhas topográficas/arquivísticas.
- **Interação:** movimentos breves e sóbrios, microtransições em botões e revelação gradual nas seções; o conteúdo continua plenamente utilizável sem animação.
- **Animação:** entrada suave ao rolar, com deslocamento curto e opacidade; o menu móvel abre sem saltos de layout; `prefers-reduced-motion` desabilita efeitos não essenciais.
- **Tipografia:** Cormorant Garamond nos títulos para gravidade editorial e Manrope nos textos para legibilidade digital. Títulos amplos e arejados; texto com largura contida.
- **Essência da marca:** advocacia estratégica e acolhedora para decisões que exigem segurança jurídica. Personalidade: serena, precisa e respeitosa.
- **Voz da marca:** direta, calma e humana. Exemplos: “A orientação certa muda o próximo passo.” e “Converse com quem entende a dimensão da sua decisão.”
- **Wordmark e logo:** assinatura visível “L & S” acompanhada de “Advogados Associados”, apoiada pelo monograma geométrico dentro de um selo de linhas finas.
- **Cor de assinatura:** Dourado Firmo `#B68A45`.

## Conteúdo e SEO

A página terá conteúdo HTML significativo, título e descrição adequados à localização, metadados de Open Graph sem URLs canônicas ou imagens absolutas até haver domínio público configurado. Serão fornecidos `robots.txt`, `sitemap.xml` e manifesto de rotas. A página terá navegação por teclado, contraste suficiente e rótulos acessíveis.
