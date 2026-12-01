/* =========================================================
   CONTEÚDO DO PORTFÓLIO — este é o ÚNICO arquivo que você precisa editar
   para atualizar o site e o currículo (cv.html).

   Regras rápidas:
   - Textos entre aspas. Use **assim** para negrito (use com moderação: números e resultados).
   - Itens marcados com [EDITAR] ou [EXEMPLO] são provisórios: troque pelos seus dados reais.
   - Depois de editar, rode:  npm run validate   (verifica erros)
   - Atualize meta.updatedAt sempre que mudar algo.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    updatedAt: "2026-11-28",
    language: "pt-BR"
  },

  profile: {
    name: "Matheus Abreu",
    role: "Analista de Dados",
    location: "Rio de Janeiro, RJ",
    // Três frentes de atuação, exibidas abaixo do nome
    focus: ["Engenharia e gestão de banco de dados", "Automação de processos", "Previsão de receita"],
    headline: "Responsável técnico pela base de dados do portfólio Pós-Pago da TIM Brasil, pela modernização de rotinas de processamento em nuvem e pelo cálculo de prévias de receita da companhia.",
    about: [
      "Sou Analista de Dados no time de **Revenue Control** da TIM Brasil, onde atuo de ponta a ponta entre a engenharia e a análise de dados de receita.",
      "Respondo tecnicamente pela base de dados de todo o portfólio Pós-Pago — Controle, Corporativo e Ultrafibra —, da recepção dos arquivos e validação de integridade à modelagem por consultas SQL padronizadas que sustentam as análises da equipe.",
      "Conduzi a modernização de rotinas de processamento, com a migração de fluxos do SAS Enterprise Guide para o Google Cloud Platform e de processos do Microsoft SQL Server para o BigQuery. A orquestração dessas automações envolve Pentaho, KNIME, Shell Script e Linux; atualmente, desenvolvo também automações com IA aplicadas a rotinas analíticas.",
      "Na frente financeira, sou responsável pelo cálculo e pela elaboração de prévias de receita da companhia, com foco em Roaming Internacional e Ajustes de Receita (faturamento indevido e desconto de reclamação). Anteriormente, conduzi as prévias do segmento Controle Express.",
      "Fora do ambiente corporativo, desenvolvo projetos de machine learning e engenharia de dados com Airflow, dbt e PostgreSQL. Concluo em 2027 o bacharelado em Sistemas de Informação no CEFET/RJ, onde participei de pesquisa de iniciação científica em IoT e análise de sinais fisiológicos aplicados à reabilitação física."
    ],
    cvSummary: "Analista de Dados no time de Revenue Control da TIM Brasil, com atuação de ponta a ponta em engenharia e análise de dados de receita. Responsável técnico pela base de dados do portfólio Pós-Pago; conduziu a migração de processos do SAS Enterprise Guide para o Google Cloud, com redução de cerca de 90% no tempo de processamento, e do SQL Server para o BigQuery. Responsável pelo cálculo de prévias de receita de Roaming Internacional e Ajustes de Receita.",
    contactText: "Para oportunidades ou conversas sobre infraestrutura de dados, automação e inteligência financeira, entre em contato."
  },

  // Indicadores exibidos logo abaixo da apresentação (3 funcionam melhor). Use só números verificáveis.
  stats: [
    { value: "~90%",     label: "de redução no tempo de processamento diário após a migração para o Google Cloud" },
    { value: "23 h/mês", label: "liberadas pela automação de uma rotina recorrente (de ~5 h para ~20 min por rodada)" },
    { value: "3",      label: "segmentos do Pós-Pago sob responsabilidade técnica: Controle, Corporativo e Ultrafibra" }
  ],

  // Áreas de atuação (3 recomendadas)
  services: [
    {
      title: "Banco de dados",
      description: "Bases íntegras, padronizadas e otimizadas, que sustentam as análises de receita da equipe.",
      items: ["Ingestão de arquivos e validação de integridade", "Modelagem com consultas SQL padronizadas", "SQL Server, BigQuery e PostgreSQL", "Orquestração com Pentaho, KNIME e Shell Script"]
    },
    {
      title: "Automação de processos",
      description: "Rotinas manuais e legadas convertidas em fluxos automatizados, mais rápidos e escaláveis.",
      items: ["Migração de fluxos do SAS para o Google Cloud", "Automação de rotinas recorrentes com SQL, Python e Power Query", "Pipelines com Airflow e dbt", "Automações com IA aplicadas a rotinas analíticas"]
    },
    {
      title: "Previsão de receita",
      description: "Prévias e projeções que apoiam o acompanhamento financeiro da companhia.",
      items: ["Prévias de Roaming Internacional", "Ajustes de Receita: faturamento indevido e desconto de reclamação", "KPIs de receita e base de clientes em Power BI", "Modelos de regressão e previsão"]
    }
  ],

  // Trabalhos. Campos: title, category, year, summary, results[], stack[], metric{value,label}, links[], featured, visible
  // metric = o número principal exibido à direita do trabalho. featured:true = aparece primeiro e entra no currículo.
  projects: [
    {
      title: "Migração do processamento analítico para o Google Cloud",
      category: "Engenharia de dados",
      year: "2025–2026",
      featured: true,
      summary: "Migração de processos analíticos e fluxos de dados do SAS Enterprise Guide para o Google Cloud Platform e de rotinas de processamento do Microsoft SQL Server para o Google BigQuery.",
      results: [
        "Tempo de processamento diário reduzido de **4–5 h para 20–30 min**",
        "Maior escalabilidade das consultas e melhor desempenho do ambiente analítico"
      ],
      stack: ["SAS Enterprise Guide", "Google Cloud Platform", "BigQuery", "SQL Server", "SQL"],
      metric: { value: "~90%", label: "de redução no tempo de processamento diário" },
      links: []
    },
    {
      title: "Base de dados do portfólio Pós-Pago",
      category: "Banco de dados",
      year: "2025–2026",
      featured: true,
      summary: "Responsabilidade técnica de ponta a ponta pela base de dados do portfólio Pós-Pago da TIM Brasil, da recepção dos arquivos originais à entrega de bases prontas para análise.",
      results: [
        "Ingestão e validação de integridade dos arquivos de origem",
        "Modelagem por consultas SQL padronizadas, utilizadas pelas análises táticas de toda a equipe"
      ],
      stack: ["SQL", "BigQuery", "Pentaho", "KNIME", "Shell Script", "Linux"],
      metric: { value: "3", label: "segmentos sob responsabilidade técnica: Controle, Corporativo e Ultrafibra" },
      links: []
    },
    {
      title: "Prévias de receita: Roaming Internacional e Ajustes de Receita",
      category: "Previsão de receita",
      year: "2025–2026",
      featured: true,
      confidential: true,   // números sigilosos: o site exibe "indicadores omitidos por confidencialidade"
      summary: "Cálculo e elaboração das prévias financeiras da companhia nas frentes de Roaming Internacional (ROI) e Ajustes de Receita, com monitoramento contínuo dos indicadores.",
      results: [
        "Responsável direto pelas prévias de Roaming Internacional e de Ajustes de Receita (faturamento indevido e desconto de reclamação)",
        "Condução anterior das prévias de receita do segmento Controle Express"
      ],
      stack: ["SQL", "BigQuery", "Python", "Power BI"],
      links: []
    },
    {
      title: "Automação de rotina recorrente de Revenue Control",
      category: "Automação",
      year: "2024–2025",
      featured: true,
      summary: "Reestruturação e automação de uma rotina recorrente da área de Revenue Control, executada ao menos cinco vezes por mês.",
      results: [
        "Tempo por rodada reduzido de **~5 h para ~20 min**",
        "Cerca de **23 h mensais** liberadas, considerando o mínimo de cinco rodadas por mês"
      ],
      stack: ["SQL", "Python", "Power Query"],
      metric: { value: "23 h", label: "liberadas por mês com a automação" },
      links: []
    }
  ],

  // Projetos independentes (públicos, com código no GitHub). Aparecem na seção "Projetos".
  // A seção e o item do menu só aparecem quando houver ao menos um projeto com visible: true.
  // Para publicar um projeto: preencha results (números medidos), metric e links, e mude visible para true.
  // Roteiros detalhados em docs/projetos/.
  personalProjects: [
    {
      title: "Prévia de receita mensal com backtesting",
      status: "",                 // ex.: "Em andamento" — deixe "" quando concluído
      year: "",
      visible: false,
      summary: "Estimativa diária do fechamento de receita do mês a partir dos dias já realizados, comparando run-rate, curva de acumulação, séries temporais e gradient boosting em backtesting com janela expansiva.",
      results: [],                // ex.: "WAPE de **x%** a partir do dia 10" — só números medidos
      stack: ["Python", "pandas", "statsmodels", "LightGBM", "pytest"],
      links: [{ label: "Código (GitHub)", url: "https://github.com/MatheusMosry/previa-receita" }]
    },
    {
      title: "Pipeline de dados de e-commerce com Airflow e dbt",
      status: "",
      year: "",
      visible: false,
      summary: "Pipeline ponta a ponta sobre dados públicos de e-commerce: ingestão orquestrada com Airflow, modelo dimensional em dbt sobre PostgreSQL, testes de qualidade e documentação de linhagem.",
      results: [],
      stack: ["Airflow", "dbt", "PostgreSQL", "Docker", "Python"],
      links: [{ label: "Código (GitHub)", url: "https://github.com/MatheusMosry/pipeline-dados-ecommerce" }]
    },
    {
      title: "Consultas em linguagem natural sobre data warehouse",
      status: "",
      year: "",
      visible: false,
      summary: "Assistente que converte perguntas em português em SQL sobre o modelo dimensional, com travas de segurança e avaliação de acurácia em um conjunto de perguntas com resposta conhecida.",
      results: [],
      stack: ["Python", "LLM API", "PostgreSQL", "dbt"],
      links: [{ label: "Código (GitHub)", url: "https://github.com/MatheusMosry/consultas-linguagem-natural" }]
    }
  ],

  // Experiência profissional (mais recente primeiro)
  experience: [
    {
      role: "Analista de Dados — Revenue Control",
      company: "TIM Brasil",
      location: "Rio de Janeiro, RJ",
      period: "out/2025 — atual",
      highlights: [
        "Migração de processos analíticos do SAS Enterprise Guide para o Google Cloud Platform, com redução de cerca de **90%** no tempo de processamento diário (de 4–5 h para 20–30 min).",
        "Responsável técnico pela base de dados de todo o portfólio Pós-Pago (Controle, Corporativo e Ultrafibra): ingestão, validação de integridade e modelagem por SQL padronizado.",
        "Transição de rotinas de processamento do Microsoft SQL Server para o Google BigQuery, com ganho de escalabilidade e desempenho.",
        "Cálculo e elaboração de prévias de receita de Roaming Internacional e Ajustes de Receita; anteriormente, responsável pelas prévias do segmento Controle Express."
      ]
    },
    {
      role: "Estagiário em Revenue Control",
      company: "TIM Brasil",
      location: "Rio de Janeiro, RJ",
      period: "out/2024 — out/2025",
      highlights: [
        "Atualização da base de dados de receita de serviços em SQL.",
        "Relatórios em Power BI para divulgação de KPIs de receita e base de clientes.",
        "Estruturação de modelos de consolidação de prévias no Power Apps.",
        "Automação de rotina recorrente, com redução de **~5 h para ~20 min** por rodada (mínimo de cinco rodadas mensais)."
      ]
    },
    {
      role: "Pesquisador voluntário — Iniciação Científica",
      company: "CNPq — Conselho Nacional de Desenvolvimento Científico e Tecnológico",
      location: "Rio de Janeiro, RJ",
      period: "jul/2023 — out/2025",
      highlights: [
        "Desenvolvimento de equipamentos médicos com integração IoT.",
        "Análise de sinais fisiológicos (ECG e biometria) aplicada a sistemas de reabilitação física."
      ]
    }
  ],

  education: [
    { course: "Bacharelado em Sistemas de Informação", institution: "CEFET/RJ — Centro Federal de Educação Tecnológica Celso Suckow da Fonseca", period: "2022 — 2027 (previsto)" },
    { course: "Técnico em Eletrônica", institution: "ETER/FAETEC — Escola Técnica Estadual República", period: "2016 — 2018" }
  ],

  // Competências agrupadas. note é opcional (ex.: "avançado").
  skills: [
    { group: "Banco de dados e nuvem", items: [{ name: "SQL" }, { name: "Google BigQuery" }, { name: "Google Cloud Platform" }, { name: "Microsoft SQL Server" }, { name: "PostgreSQL" }] },
    { group: "Engenharia e automação", items: [{ name: "Python" }, { name: "Airflow" }, { name: "dbt" }, { name: "Pentaho" }, { name: "KNIME" }, { name: "Shell Script" }, { name: "Linux" }, { name: "SAS Enterprise Guide" }] },
    { group: "Análise e previsão", items: [{ name: "Previsão de receita" }, { name: "Revenue analytics" }, { name: "Machine learning (regressão e previsão)" }, { name: "Power BI" }, { name: "Power Query" }, { name: "Power Apps" }] }
  ],

  // Cursos e certificados (seção "Cursos e certificados"). Deixe [] se não tiver. issuer, year e url são opcionais.
  // Certificações oficiais (ex.: Microsoft DP-900, Google Cloud) também entram aqui.
  certifications: [
    { name: "Microsoft AI for Tech — Azure Databricks", issuer: "Coursera · Microsoft", year: "", url: "" },
    { name: "Fundamentos: dados, dados, em todos os lugares", issuer: "Coursera · Google", year: "", url: "" },
    { name: "Programming for Everybody (Getting Started with Python)", issuer: "Coursera · University of Michigan", year: "", url: "" },
    { name: "Python para Análise de Dados", issuer: "Coursera", year: "", url: "" }
  ],

  languages: [
    { name: "Português", level: "nativo" },
    { name: "Inglês", level: "intermediário" }
  ],

  // Contatos. Os três primeiros aparecem na apresentação. "display" é o texto mostrado no lugar da URL.
  contacts: [
    { label: "E-mail",   url: "mailto:matheusmosry@gmail.com", display: "matheusmosry@gmail.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/matheusmosry", display: "linkedin.com/in/matheusmosry" }
  ],

  // Figura da apresentação (ilustrativa). Nunca use a receita real de uma empresa.
  forecastDemo: {
    unit: "Índice (base 100)",
    horizon: 6,
    caption: "Figura 1 — Série mensal realizada e projetada para seis meses. Dados fictícios, para ilustração do método.",
    labels: ["jan/25","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez","jan/26","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],
    actual: [102, 98, 110, 115, 112, 120, 118, 124, 131, 128, 140, 152, 121, 117, 130, 136, 133, 141]
  }
};
