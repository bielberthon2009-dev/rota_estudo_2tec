window.ROTA_DATA = {
  tracks: {
    frontend: {
      id: 'frontend',
      label: 'Dev Web / Software',
      title: 'Desenvolvimento Web & Software',
      category: 'Tecnologia & Programação',
      desc: 'O núcleo real cobrado em 80% das vagas de estágio em desenvolvimento. Esqueça tentar aprender 10 frameworks antes da hora: domine a base + Git + 1 biblioteca moderna.',
      goldenTip: 'Para estágio, 2 projetos próprios no GitHub explicados com README. valem mais do que 10 certificados de cursos copiados.',
      skills: [
        {
          id: 'fe-html-css',
          title: 'HTML5 Semântico & CSS3 Responsivo',
          priority: 'essencial',
          hours: 12,
          short: 'Estruturar páginas acessíveis e layouts que funcionam no celular e no desktop.',
          why: 'Quase todo teste técnico inicial pede para montar uma tela simples. Quem não domina Flexbox, Grid e semântica trava já na primeira etapa.',
          topics: [
            'Tags semânticas (header, main, section, article, footer)',
            'Flexbox para alinhamentos e CSS Grid para grades',
            'Media queries e unidades relativas (rem, %, vw/vh)',
            'Formulários acessíveis com labels e estados de foco'
          ],
          project: 'Crie uma Landing Page de produto ou portfólio pessoal 100% responsiva sem usar frameworks CSS.',
          firstStep: 'Abra um arquivo index.html e monte um cartão de perfil responsivo usando apenas display: flex e media queries.',
          keywords: ['html', 'html5', 'css', 'css3', 'flexbox', 'grid', 'responsivo', 'responsividade']
        },
        {
          id: 'fe-js',
          title: 'JavaScript Fundamentos & DOM',
          priority: 'essencial',
          hours: 20,
          short: 'Lógica de programação aplicada ao navegador, eventos e manipulação de dados.',
          why: 'É o filtro número 1 das entrevistas técnicas de estágio web. Empresas querem ver se você entende lógica e consegue dar vida à interface.',
          topics: [
            'Variáveis (let/const), funções, condicionais e laços',
            'Métodos de array essenciais: map, filter, reduce, find',
            'Manipulação do DOM (querySelector, addEventListener)',
            'Consumo de APIs com fetch() e async/await + JSON'
          ],
          project: 'Construa um Buscador de CEP ou Lista de Tarefas com filtro e salvamento em localStorage.',
          firstStep: 'Escreva um script que busca dados da API pública ViaCEP com fetch() e exibe o endereço na tela.',
          keywords: ['javascript', 'js', 'es6', 'dom', 'api', 'rest', 'fetch', 'json', 'logica']
        },
        {
          id: 'fe-git',
          title: 'Git & GitHub na Prática',
          priority: 'essencial',
          hours: 5,
          short: 'Versionar código, criar branches e publicar seus projetos com clareza.',
          why: 'No estágio você vai trabalhar em equipe desde a primeira semana. Saber commit, branch e Pull Request evita travar o time.',
          topics: [
            'git init, status, add, commit e push',
            'Criar branches e abrir Pull Requests no GitHub',
            'Resolver conflitos simples de merge',
            'Escrever um README.md claro com print e link do projeto'
          ],
          project: 'Suba seu último projeto no GitHub com commits organizados e ative o GitHub Pages para gerar um link clicável.',
          firstStep: 'Crie um repositório no GitHub, faça 3 commits semânticos (feat:, fix:, docs:) e publique via GitHub Pages.',
          keywords: ['git', 'github', 'gitlab', 'versionamento', 'pull request']
        },
        {
          id: 'fe-react',
          title: 'React Básico (Componentes & Estado)',
          priority: 'diferencial',
          hours: 18,
          short: 'Construir interfaces modernas reutilizando componentes e gerenciando estado.',
          why: 'Aparece na maioria das vagas como diferencial forte (ou obrigatório em startups). Depois de dominar JS, aprender React fica 3x mais rápido.',
          topics: [
            'JSX, Props e componentização limpa',
            'Hooks principais: useState e useEffect',
            'Renderização de listas com map() e formulários controlados',
            'Consumo de API dentro do React com tratamento de loading/erro'
          ],
          project: 'Crie um Painel de Vagas ou Catálogo com busca em tempo real usando Vite + React.',
          firstStep: 'Crie um app React com Vite e faça um contador ou filtro de lista com useState em menos de 30 minutos.',
          keywords: ['react', 'reactjs', 'next', 'nextjs', 'componentes', 'typescript', 'ts']
        },
        {
          id: 'fe-sql-http',
          title: 'Noções de HTTP, APIs & SQL Básico',
          priority: 'diferencial',
          hours: 8,
          short: 'Entender como front-end e back-end conversam e como dados são guardados.',
          why: 'Mesmo em vagas de front-end, recrutadores perguntam o que é GET/POST, status 200/404 e como funciona um banco de dados.',
          topics: [
            'Métodos HTTP (GET, POST, PUT, DELETE) e status codes',
            'Como funciona autenticação básica e JSON',
            'Consultas SQL básicas: SELECT, WHERE, INSERT'
          ],
          project: 'Documente no README do seu projeto quais endpoints ele consome e quais erros HTTP ele trata.',
          firstStep: 'Use a aba Network do navegador (F12) em qualquer site para inspecionar uma requisição GET e seu JSON.',
          keywords: ['http', 'sql', 'backend', 'node', 'nodejs', 'banco de dados', 'crud']
        }
      ]
    },

    dados: {
      id: 'dados',
      label: 'Dados & BI',
      title: 'Dados, Excel & Business Intelligence',
      category: 'Análise de Dados & BI',
      desc: 'Você não precisa começar por Machine Learning. Vagas de estágio em dados buscam quem sabe limpar planilhas, cruzar tabelas e responder perguntas de negócio com clareza.',
      goldenTip: 'Recrutadores amam ver um dashboard limpo que responde uma pergunta real (ex: "onde a empresa perde vendas?") em vez de gráficos cheios de cor sem contexto.',
      skills: [
        {
          id: 'da-excel',
          title: 'Excel / Google Sheets Intermediário-Avançado',
          priority: 'essencial',
          hours: 14,
          short: 'PROCV/PROCX, Tabela Dinâmica, SE e limpeza de bases desorganizadas.',
          why: 'É a ferramenta #1 usada no primeiro dia de qualquer estágio em Dados, Operações ou BI. Quase sempre há um case prático de Excel.',
          topics: [
            'Funções de busca e lógica: PROCX/PROCV, SE, SOMASES, CONT.SES',
            'Tabelas Dinâmicas e segmentação de dados',
            'Tratamento de texto e datas (ARRUMAR, ESQUERDA, DATA)',
            'Validação de dados e gráficos executivos limpos'
          ],
          project: 'Pegue uma planilha pública de vendas e crie um resumo gerencial com Tabela Dinâmica + 3 KPIs principais.',
          firstStep: 'Baixe uma base CSV de vendas (ex: Kaggle) e monte uma Tabela Dinâmica mostrando faturamento por mês e categoria.',
          keywords: ['excel', 'sheets', 'planilhas', 'procv', 'procx', 'tabela dinamica', 'vba']
        },
        {
          id: 'da-sql',
          title: 'SQL para Análise de Dados',
          priority: 'essencial',
          hours: 16,
          short: 'Extrair, filtrar, agrupar e cruzar dados direto do banco de dados.',
          why: 'SQL é a linguagem universal dos dados. Mesmo sabendo pouco de Python, quem sabe fazer SELECT com JOIN e GROUP BY já passa na frente.',
          topics: [
            'SELECT, WHERE, ORDER BY e LIMIT',
            'Agregações: COUNT, SUM, AVG com GROUP BY e HAVING',
            'Cruzamento de tabelas com INNER JOIN e LEFT JOIN',
            'CASE WHEN para criar categorias de análise'
          ],
          project: 'Escreva 10 perguntas de negócio (ex: top 5 clientes, taxa de cancelamento) e responda todas com queries SQL comentadas.',
          firstStep: 'Acesse um sandbox SQL online gratuito (como SQLite Online) e pratique SELECT + GROUP BY em uma tabela de pedidos.',
          keywords: ['sql', 'postgresql', 'mysql', 'bigquery', 'select', 'join', 'banco de dados']
        },
        {
          id: 'da-bi',
          title: 'Power BI (ou Looker Studio) & Storytelling',
          priority: 'essencial',
          hours: 15,
          short: 'Transformar tabelas em painéis visuais interativos para tomada de decisão.',
          why: 'Empresas contratam estagiários de BI justamente para atualizar relatórios e construir visões para gestores.',
          topics: [
            'Tratamento de dados no Power Query (ETL básico)',
            'Modelagem simples (Tabela Fato vs Dimensão)',
            'Medidas básicas em DAX (SUM, CALCULATE, variação %)',
            'Escolha correta de gráficos e hierarquia visual'
          ],
          project: 'Publique 1 dashboard completo de Vendas ou RH com filtros por período e 3 insights escritos.',
          firstStep: 'Importe a mesma planilha do seu projeto de Excel para o Power BI Desktop e conecte 3 visuais interativos.',
          keywords: ['power bi', 'powerbi', 'bi', 'looker', 'tableau', 'dax', 'dashboard', 'power query']
        },
        {
          id: 'da-python',
          title: 'Python Básico com Pandas',
          priority: 'diferencial',
          hours: 16,
          short: 'Automatizar limpeza de arquivos grandes e análises repetitivas.',
          why: 'Excel trava com centenas de milhares de linhas. Saber ler CSV e limpar nulos com Pandas diferencia seu currículo.',
          topics: [
            'Estruturas básicas (listas, dicionários, loops)',
            'Leitura de CSV/Excel com Pandas (read_csv, read_excel)',
            'Filtragem, tratamento de valores nulos e groupby()',
            'Exportar relatório tratado automaticamente'
          ],
          project: 'Crie um notebook no Google Colab que limpa uma base suja de 50 mil linhas e gera um resumo automático.',
          firstStep: 'Abra o Google Colab, importe pandas e carregue um arquivo CSV usando pd.read_csv() e df.info().',
          keywords: ['python', 'pandas', 'numpy', 'colab', 'jupyter', 'etl', 'automacao']
        }
      ]
    },

    uxui: {
      id: 'uxui',
      label: 'UX/UI Design',
      title: 'UX/UI Design & Produto Digital',
      category: 'Design & Experiência do Usuário',
      desc: 'UX/UI não é só deixar telas bonitas. Vagas de estágio avaliam se você sabe organizar informações, usar componentes no Figma e justificar suas decisões.',
      goldenTip: 'Um estudo de caso simples mostrando "o problema -> o rascunho -> a tela final no Figma" vale 10x mais que telas soltas no Behance.',
      skills: [
        {
          id: 'ux-figma',
          title: 'Figma Prático (Auto Layout & Componentes)',
          priority: 'essencial',
          hours: 14,
          short: 'Construir interfaces organizadas, responsivas e fáceis de manter.',
          why: 'Figma é o padrão absoluto do mercado. Quem entrega arquivo bagunçado sem Auto Layout e estilos sofre nos testes.',
          topics: [
            'Frames, Grids de 8px/12 colunas e tipografia',
            'Auto Layout para botões, cards e telas responsivas',
            'Componentes reutilizáveis e variantes (ex: botão padrão/hover)',
            'Protótipo clicável conectando telas principais'
          ],
          project: 'Recrie 3 telas de um aplicativo famoso usando Auto Layout e componentes nomeados.',
          firstStep: 'Abra o Figma, crie um botão com Auto Layout (Shift+A) e transforme-o em componente com variante primária e secundária.',
          keywords: ['figma', 'auto layout', 'componentes', 'prototipo', 'ui', 'interface']
        },
        {
          id: 'ux-fundamentos',
          title: 'Fundamentos de UX, Fluxo & Usabilidade',
          priority: 'essencial',
          hours: 10,
          short: 'Entender a jornada do usuário antes de sair desenhando telas.',
          why: 'Na entrevista, vão perguntar "por que você colocou esse botão aqui?". Fundamentos de UX dão resposta sólida.',
          topics: [
            '10 Heurísticas de Nielsen aplicadas a sites reais',
            'Arquitetura da informação e fluxo do usuário (User Flow)',
            'Wireframes de baixa fidelidade (papel ou FigJam)',
            'Contraste e acessibilidade básica (WCAG)'
          ],
          project: 'Escolha um site confuso da sua cidade e faça um redesign focado em reduzir cliques e melhorar leitura.',
          firstStep: 'Analise um app que você usa e anote 3 problemas de usabilidade citando qual Heurística de Nielsen foi quebrada.',
          keywords: ['ux', 'usabilidade', 'wireframe', 'user flow', 'pesquisa', 'heuristica', 'acessibilidade']
        },
        {
          id: 'ux-case',
          title: 'Estudo de Caso (Portfólio Enxuto)',
          priority: 'essencial',
          hours: 10,
          short: 'Contar a história do problema até a solução de forma clara.',
          why: 'Vagas de design sempre pedem link de portfólio. Sem 1 ou 2 cases explicados, seu currículo perde força.',
          topics: [
            'Estrutura: Contexto/Dor -> Descoberta -> Wireframe -> UI Final',
            'Mostrar aprendizados e decisões (não apenas imagens)',
            'Publicar no Notion, Behance ou site simples'
          ],
          project: 'Monte 1 Case Study completo no Notion explicando o redesign que você criou.',
          firstStep: 'Escreva um roteiro de 4 parágrafos contando qual problema seu projeto resolve e quem é o usuário.',
          keywords: ['portfolio', 'case', 'behance', 'notion', 'design thinking']
        },
        {
          id: 'ux-handoff',
          title: 'Design System & Handoff para Devs',
          priority: 'diferencial',
          hours: 7,
          short: 'Organizar cores, fontes e tokens para o time de programação implementar.',
          why: 'Estagiários que entregam telas prontas para o time de desenvolvimento economizam horas da equipe sênior.',
          topics: [
            'Guia de estilos (paleta, escala tipográfica, espaçamentos)',
            'Estados de interface (vazio, erro, carregando, sucesso)',
            'Nomenclatura clara de camadas e especificações'
          ],
          project: 'Adicione uma página de "Style Guide + Estados de Erro" ao seu arquivo do Figma.',
          firstStep: 'Defina 3 cores, 2 fontes e os estados "sucesso" e "erro" para o formulário do seu projeto.',
          keywords: ['design system', 'style guide', 'handoff', 'tokens', 'produto']
        }
      ]
    },

    marketing: {
      id: 'marketing',
      label: 'Marketing & Growth',
      title: 'Marketing Digital, Conteúdo & Growth',
      category: 'Comunicação & Crescimento',
      desc: 'Marketing em empresas reais vai muito além de postar no Instagram. Estágios buscam quem entende funil, sabe escrever bem e acompanha números.',
      goldenTip: 'Mostre mentalidade orientada a métricas: em vez de "fiz um post bonito", diga "criei conteúdo para atrair leads e medir cliques".',
      skills: [
        {
          id: 'mk-funil-metricas',
          title: 'Funil de Marketing & Métricas Essenciais',
          priority: 'essencial',
          hours: 8,
          short: 'Entender CTR, CPC, CAC, Taxa de Conversão e jornada do cliente.',
          why: 'É o que separa o estagiário estratégico de quem só "faz arte". Entrevistas sempre perguntam como medir resultado.',
          topics: [
            'Topo, Meio e Fundo de Funil (Atração, Nutrição, Conversão)',
            'Indicadores básicos: Impressões, Alcance, CTR, CPC, Lead e Conversão',
            'Noções de Google Analytics 4 (origem de tráfego e eventos)'
          ],
          project: 'Monte uma planilha simulando um funil de 1.000 visitantes até a venda, calculando CTR e taxa de conversão.',
          firstStep: 'Estude o significado e a fórmula de CTR, CPC, CPL e Taxa de Conversão e anote 1 exemplo prático de cada.',
          keywords: ['funil', 'metricas', 'kpi', 'ctr', 'cpc', 'cac', 'ga4', 'analytics', 'growth']
        },
        {
          id: 'mk-copy',
          title: 'Copywriting & Comunicação Persuasiva',
          priority: 'essencial',
          hours: 10,
          short: 'Escrever títulos, anúncios, e-mails e páginas que geram ação.',
          why: 'Quase todo estagiário de marketing escreve textos diariamente: legendas, e-mail marketing, roteiros ou landing pages.',
          topics: [
            'Estruturas clássicas: AIDA (Atenção, Interesse, Desejo, Ação) e PAS',
            'Diferença entre característica e benefício',
            'Criação de CTA (Chamada para Ação) clara',
            'Revisão gramatical e adaptação de tom de voz'
          ],
          project: 'Reescreva a página inicial de um produto local criando 3 versões de headline + 1 e-mail de boas-vindas.',
          firstStep: 'Pegue um anúncio que você viu hoje e reescreva a primeira frase focando na dor do cliente usando o método PAS.',
          keywords: ['copywriting', 'copy', 'redacao', 'conteudo', 'social media', 'email marketing', 'rd station']
        },
        {
          id: 'mk-seo-conteudo',
          title: 'SEO Básico & Planejamento de Conteúdo',
          priority: 'essencial',
          hours: 9,
          short: 'Pesquisar o que o público procura no Google e organizar calendário editorial.',
          why: 'Empresas precisam atrair clientes sem depender 100% de anúncios pagos. Saber o básico de SEO dá destaque imediato.',
          topics: [
            'Pesquisa de palavras-chave e intenção de busca',
            'Estrutura de artigo (H1, H2, meta description, links internos)',
            'Montagem de calendário editorial mensal no Notion/Sheets'
          ],
          project: 'Crie um calendário editorial de 4 semanas para uma marca fictícia com palavras-chave definidas.',
          firstStep: 'Use o autocompletar do Google para listar 10 dúvidas reais sobre um nicho e organize em um calendário simples.',
          keywords: ['seo', 'blog', 'calendario editorial', 'palavras-chave', 'wordpress', 'inbound']
        },
        {
          id: 'mk-midia-paga',
          title: 'Noções de Meta Ads, Google Ads & Canva',
          priority: 'diferencial',
          hours: 10,
          short: 'Entender estrutura de campanhas (Campanha -> Conjunto -> Anúncio) e criativos.',
          why: 'Muitas vagas pedem apoio na criação de criativos e acompanhamento de campanhas no Meta/Google Ads.',
          topics: [
            'Estrutura de conta: Objetivo, Público/Segmentação e Criativo',
            'Testes A/B simples (testar 2 títulos ou 2 imagens)',
            'Design rápido e alinhado à marca no Canva'
          ],
          project: 'Desenhe 3 variações de criativo no Canva para um mesmo produto testando ângulos diferentes.',
          firstStep: 'Crie no Canva 2 anúncios quadrados (1080x1080) com foco em legibilidade e um botão de CTA visível.',
          keywords: ['meta ads', 'google ads', 'trafego pago', 'canva', 'anuncios', 'crm']
        }
      ]
    },

    gestao: {
      id: 'gestao',
      label: 'Gestão & Finanças',
      title: 'Administração, Processos & Finanças',
      category: 'Negócios & Operações',
      desc: 'Na área de Administração e Finanças, a faculdade ensina muita teoria, mas o estágio cobra agilidade em planilhas, organização de processos e comunicação executiva.',
      goldenTip: 'Quem resolve problemas operacionais com planilhas organizadas e e-mails claros se destaca já no primeiro mês.',
      skills: [
        {
          id: 'ge-excel',
          title: 'Excel Corporativo (Fórmulas & Relatórios)',
          priority: 'essencial',
          hours: 14,
          short: 'Dominar funções financeiras, lógicas e formatação profissional de planilhas.',
          why: '90% dos testes práticos de estágio em Administração, RH e Finanças são feitos no Excel.',
          topics: [
            'SOMASE, SOMASES, CONT.SE, SE aninhado',
            'PROCV / PROCX para cruzar listas de fornecedores ou clientes',
            'Tabela Dinâmica para relatórios semanais',
            'Atalhos de produtividade e formatação condicional'
          ],
          project: 'Monte um Controle de Fluxo de Caixa mensal com resumo automático por categoria de despesa.',
          firstStep: 'Crie uma planilha com 20 lançamentos fictícios de entrada/saída e use SOMASE para somar cada categoria.',
          keywords: ['excel', 'planilhas', 'procv', 'procx', 'tabela dinamica', 'powerpoint', 'office']
        },
        {
          id: 'ge-processos',
          title: 'Mapeamento de Processos & KPIs',
          priority: 'essencial',
          hours: 8,
          short: 'Documentar rotinas, achar gargalos e acompanhar indicadores da área.',
          why: 'Estagiários frequentemente ajudam a organizar tarefas do time, criar manuais e atualizar metas.',
          topics: [
            'Fluxograma simples (Início -> Ação -> Decisão -> Fim)',
            'Definição de KPIs e metas SMART',
            'Uso de ferramentas de gestão: Trello, Asana, Jira ou Notion'
          ],
          project: 'Mapeie um processo real (ex: aprovação de compras ou onboarding de cliente) em um fluxograma de 1 página.',
          firstStep: 'Desenhe em 6 blocos no papel ou Miro/Canva o passo a passo de como funciona o atendimento de um pedido.',
          keywords: ['processos', 'kpi', 'indicadores', 'bpm', 'trello', 'notion', 'organizacao', 'administrativo']
        },
        {
          id: 'ge-financas',
          title: 'Noções de Fluxo de Caixa, DRE & Conciliação',
          priority: 'essencial',
          hours: 10,
          short: 'Entender receita, custos, despesas, margem e conciliação bancária.',
          why: 'Mesmo fora do financeiro puro, entender como a empresa ganha e gasta dinheiro muda o nível das suas respostas na entrevista.',
          topics: [
            'Diferença entre Regime de Caixa e Competência',
            'Estrutura básica de DRE (Receita Bruta -> Lucro Líquido)',
            'Contas a pagar, contas a receber e conciliação'
          ],
          project: 'Estruture um mini-DRE de uma cafeteria fictícia calculando margem de lucro.',
          firstStep: 'Liste a diferença prática entre custo fixo, custo variável e despesa usando 3 exemplos de uma empresa.',
          keywords: ['financeiro', 'fluxo de caixa', 'dre', 'contas a pagar', 'conciliacao', 'faturamento']
        },
        {
          id: 'ge-comunicacao',
          title: 'Apresentações Executivas & Comunicação',
          priority: 'diferencial',
          hours: 6,
          short: 'Resumir problemas e dados em slides claros (PowerPoint/Google Slides).',
          why: 'Saber apresentar um relatório em 3 slides objetivos faz gestores confiarem mais rápido no seu trabalho.',
          topics: [
            'Regra do 1 insight por slide (título conclusivo)',
            'Escrita objetiva de e-mails e atas de reunião',
            'Preparação de pitch pessoal (método STAR para entrevistas)'
          ],
          project: 'Crie uma apresentação de 4 slides resumindo os resultados do seu projeto de Fluxo de Caixa.',
          firstStep: 'Escreva sua resposta para "Me fale sobre você" usando a estrutura Presente -> Passado -> Futuro em 60 segundos.',
          keywords: ['powerpoint', 'apresentacao', 'comunicacao', 'slides', 'email', 'star']
        }
      ]
    }
  },

  jobSamples: {
    frontend: `Vaga: Estágio em Desenvolvimento Front-end
Requisitos obrigatórios:
- Cursando Ciência da Computação, ADS, Engenharia ou áreas correlatas
- Conhecimento sólido em HTML5, CSS3 (Flexbox/Grid) e JavaScript
- Noções de Git e GitHub para controle de versão
- Vontade de aprender e boa comunicação em equipe

Diferenciais (não eliminatórios):
- Conhecimento básico em React ou TypeScript
- Noções de consumo de APIs REST e HTTP`,

    dados: `Vaga: Estágio em Business Intelligence & Dados
O que você vai fazer: Apoiar na criação de relatórios gerenciais e análise de indicadores.
Requisitos:
- Excel intermediário/avançado (PROCV, Tabela Dinâmica, SOMASES)
- Conhecimento básico em SQL (SELECT, JOIN, GROUP BY)
- Experiência acadêmica ou projetos em Power BI ou Looker Studio

Diferenciais:
- Noções de Python (Pandas) para automação de planilhas`,

    marketing: `Vaga: Estágio em Marketing Digital & Growth
Atividades: Apoiar campanhas de aquisição, análise de funil e produção de conteúdo.
Requisitos:
- Boa escrita e noções de Copywriting
- Conhecimento de funil de vendas e métricas (CTR, CPC, Taxa de Conversão)
- Noções de SEO e planejamento de conteúdo
- Perfil analítico e organizado

Diferenciais:
- Experiência com Canva e noções de Meta Ads ou Google Analytics 4`
  },

  keywordDictionary: [
    { label: 'HTML5 & CSS3', terms: ['html', 'html5', 'css', 'css3', 'flexbox', 'grid', 'responsivo'], core: true },
    { label: 'JavaScript', terms: ['javascript', 'js', 'es6', 'dom'], core: true },
    { label: 'Git & GitHub', terms: ['git', 'github', 'gitlab', 'versionamento'], core: true },
    { label: 'React', terms: ['react', 'reactjs', 'next.js', 'nextjs'], core: false },
    { label: 'TypeScript', terms: ['typescript', 'ts'], core: false },
    { label: 'APIs REST / HTTP', terms: ['api', 'rest', 'http', 'json'], core: false },
    { label: 'Excel / Planilhas', terms: ['excel', 'sheets', 'procv', 'procx', 'tabela dinamica', 'somases'], core: true },
    { label: 'SQL', terms: ['sql', 'mysql', 'postgresql', 'bigquery', 'join', 'select'], core: true },
    { label: 'Power BI / BI', terms: ['power bi', 'powerbi', 'looker', 'tableau', 'dax', 'dashboard'], core: true },
    { label: 'Python / Pandas', terms: ['python', 'pandas', 'numpy'], core: false },
    { label: 'Copywriting & Redação', terms: ['copywriting', 'copy', 'escrita', 'redacao', 'conteudo'], core: true },
    { label: 'Métricas & Funil', terms: ['ctr', 'cpc', 'cac', 'funil', 'metricas', 'conversao', 'kpi'], core: true },
    { label: 'SEO', terms: ['seo', 'palavras-chave', 'google search'], core: true },
    { label: 'Google Analytics / Ads', terms: ['analytics', 'ga4', 'meta ads', 'google ads', 'trafego'], core: false },
    { label: 'Canva / Design', terms: ['canva', 'figma', 'ui', 'ux', 'prototipo'], core: false },
    { label: 'Processos & Gestão', terms: ['processos', 'fluxo de caixa', 'dre', 'trello', 'notion', 'powerpoint'], core: true }
  ],

  applicationChecklist: [
    { id: 'chk-base', text: 'Concluí pelo menos 70% das habilidades "Essenciais" da minha trilha' },
    { id: 'chk-proj', text: 'Tenho ao menos 1 mini-projeto prático publicado com link (GitHub, Power BI, Notion ou Drive)' },
    { id: 'chk-cv', text: 'Meu currículo de 1 página destaca projetos e ferramentas reais (não só matérias da faculdade)' },
    { id: 'chk-linkedin', text: 'Meu título do LinkedIn diz claramente a área de estágio que busco + 3 ferramentas principais' },
    { id: 'chk-pitch', text: 'Treinei um resumo de 60 segundos explicando o que estudei e o projeto que construí' }
  ]
};
