/**
 * Todo o conteúdo do portfólio vive aqui.
 * Para atualizar textos, experiências ou projetos, edite apenas este arquivo.
 */

export const site = {
  url: "https://cesarportfolio.netlify.app",
  name: "César Henrique Sousa Lima",
  shortName: "César Lima",
  initials: "CL",
  role: "AI Engineer · AI Fullstack Developer · Liderança Técnica",
  title: "César Lima | AI Engineer · AI Fullstack · Liderança Técnica",
  description:
    "Portfólio de César Henrique Sousa Lima — AI Engineer e Supervisor de Desenvolvimento. Agentes de IA, RAG, integração de LLMs, APIs e dados com Python, Node.js/TypeScript e SQL.",
  location: "Salvador, BA",
  email: "cesar.henrique1620@gmail.com",
  phone: "(75) 99169-7025",
  whatsapp:
    "https://wa.me/5575991697025?text=Ol%C3%A1%20C%C3%A9sar%2C%20vim%20pelo%20seu%20portf%C3%B3lio",
  linkedin: "https://www.linkedin.com/in/cesar-lima-251873297/",
  github: "https://github.com/Cesarhsl",
};

export const nav = [
  { id: "sobre", label: "Sobre" },
  { id: "experiencia", label: "Experiência" },
  { id: "projetos", label: "Projetos" },
  { id: "stack", label: "Stack" },
  { id: "contato", label: "Contato" },
] as const;

export const hero = {
  rotating: [
    "agentes de IA",
    "fluxos com LLMs",
    "RAG e embeddings",
    "APIs e integrações",
    "pipelines de dados",
  ],
  summary:
    "Supervisor de Desenvolvimento com mais de 4 anos em sistemas, dados e automação. Crio agentes e fluxos com IA generativa que se conectam a processos reais de negócio — com foco em escalabilidade, segurança e geração de valor.",
  stats: [
    { value: "4+", label: "anos em tecnologia" },
    { value: "2", label: "cargos de liderança técnica" },
    { value: "LLM", label: "agentes, RAG e embeddings" },
  ],
};

export const about = {
  lead: "Conecto soluções técnicas a processos reais de negócio.",
  paragraphs: [
    "Comecei pelos dados — BI, pipelines e análises preditivas — e hoje lidero o time de desenvolvimento do Moto Clube Honda, onde construo agentes de atendimento com IA integrados a LLMs, contexto de negócio e sistemas corporativos.",
    "Gosto de problemas onde engenharia de software, dados e IA generativa se encontram: integrar APIs de LLMs, desenhar RAG com bancos vetoriais, orquestrar automações e medir de verdade se a solução funciona.",
  ],
  pillars: [
    {
      title: "IA generativa",
      text: "Agentes, APIs de LLMs, RAG, embeddings, bancos vetoriais e prompt engineering.",
    },
    {
      title: "Full stack",
      text: "Python, Node.js, TypeScript, React, Next.js e APIs REST.",
    },
    {
      title: "Dados & BI",
      text: "SQL, PostgreSQL, PySpark, Pandas, Power BI, ETL e modelagem de dados.",
    },
    {
      title: "Liderança técnica",
      text: "Prioridades, arquitetura de soluções e acompanhamento de entregas do time.",
    },
  ],
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    role: "Supervisor de Desenvolvimento de Software",
    company: "Moto Clube Honda",
    period: "jun/2026 — atual",
    location: "Feira de Santana, BA",
    current: true,
    bullets: [
      "Liderança técnica do time de desenvolvimento: definição de prioridades, arquitetura de soluções e acompanhamento das entregas.",
      "Desenvolvimento de agentes e fluxos de atendimento com IA, integrando LLMs, contexto de negócio, automações e sistemas corporativos.",
      "Construção de aplicações, APIs, integrações e pipelines de dados com Python, Node.js/TypeScript e SQL, apoiando a transformação digital da operação.",
    ],
    tags: ["Agentes de IA", "LLMs", "Node.js", "TypeScript", "Python", "SQL"],
  },
  {
    role: "Analista de Inteligência de Mercado",
    company: "Moto Clube Honda",
    period: "jan/2025 — mai/2026",
    location: "Feira de Santana, BA",
    bullets: [
      "Dashboards e indicadores para as áreas comercial, financeira e de marketing: leads, contemplações, faturamento e CAC.",
      "Automação de processos e integração de dados entre Bitrix24, Asterisk, bancos de dados e fontes operacionais, reduzindo atividades manuais e retrabalho.",
      "Análises com Python, PySpark, SQL e BI para apoiar decisões, identificar oportunidades e acompanhar desempenho.",
    ],
    tags: ["Power BI", "PySpark", "Bitrix24", "Asterisk", "SQL"],
  },
  {
    role: "Cientista de Dados / Chief Development Officer",
    company: "MaisCash Promotora",
    period: "fev/2022 — jan/2025",
    location: "Feira de Santana, BA",
    bullets: [
      "Liderança de iniciativas de automação, desenvolvimento de sistemas internos e melhoria contínua de processos operacionais.",
      "Desenvolvimento de pipelines e análises preditivas com Python, PySpark e PostgreSQL, além da coordenação técnica das entregas.",
    ],
    tags: ["Python", "PySpark", "PostgreSQL", "Machine Learning"],
  },
];

export type Project = {
  title: string;
  kind: string;
  description: string;
  highlights?: { value: string; label: string }[];
  tags: string[];
  links?: { label: string; href: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "GraphRAG Lab",
    kind: "Pesquisa aplicada · Open source",
    featured: true,
    description:
      "Laboratório para comparar RAG vetorial e GraphRAG com Neo4j e LLMs. Corpus fictício com armadilhas intencionais, perguntas geradas às cegas e revisadas, juiz LLM calibrado e protocolo pré-registrado — métricas medidas, não presumidas. Conclusão honesta: neste corpus, o grafo não superou a busca vetorial.",
    highlights: [
      { value: "0,778", label: "recall de trechos (vetorial)" },
      { value: "5", label: "estratégias comparadas" },
      { value: "US$ 0,0005", label: "custo por consulta" },
    ],
    tags: ["TypeScript", "Neo4j", "OpenAI", "RAG", "GraphRAG", "Zod", "Vitest", "Docker"],
    links: [{ label: "Repositório", href: "https://github.com/Cesarhsl/graph_rag_lab" }],
  },
  {
    title: "Agentes de atendimento com IA",
    kind: "Moto Clube Honda",
    description:
      "Agentes e fluxos de atendimento que combinam LLMs com o contexto de negócio da operação e acionam sistemas corporativos e automações.",
    tags: ["LLMs", "Agentes", "Prompt engineering", "Node.js", "TypeScript"],
  },
  {
    title: "Integrações Bitrix24 & Asterisk",
    kind: "Moto Clube Honda",
    description:
      "Integração de dados entre CRM, telefonia, bancos de dados e fontes operacionais, além de apps e formulários embarcados no Bitrix24.",
    tags: ["Bitrix24", "Asterisk", "React", "APIs REST", "n8n"],
    links: [
      { label: "spa-bitrix-form", href: "https://github.com/Cesarhsl/spa-bitrix-form" },
      { label: "bitrix-iframe-app", href: "https://github.com/Cesarhsl/bitrix-iframe-app" },
    ],
  },
  {
    title: "Inteligência de mercado",
    kind: "Dashboards & KPIs",
    description:
      "Dashboards para comercial, financeiro e marketing acompanhando leads, contemplações, faturamento e CAC.",
    tags: ["Power BI", "SQL", "PySpark", "Modelagem"],
  },
  {
    title: "Pipelines & modelos preditivos",
    kind: "MaisCash Promotora",
    description:
      "Pipelines de dados e análises preditivas para apoiar decisões da diretoria e sistemas internos.",
    tags: ["Python", "PySpark", "PostgreSQL", "Pandas"],
  },
  {
    title: "Smart Planner",
    kind: "Projeto pessoal",
    description:
      "Planejador pessoal com assistente de IA via API da OpenAI, clima e notícias em uma única interface.",
    tags: ["TypeScript", "React", "Vite", "OpenAI"],
    links: [{ label: "Repositório", href: "https://github.com/Cesarhsl/Smart-Planner" }],
  },
];

export const stack = [
  {
    group: "IA generativa",
    items: ["Agentes de IA", "APIs de LLMs", "RAG", "Embeddings", "Bancos vetoriais", "Prompt engineering", "GraphRAG", "Neo4j"],
  },
  {
    group: "Backend & Full stack",
    items: ["Python", "Node.js", "TypeScript", "JavaScript", "React", "Next.js", "APIs REST"],
  },
  {
    group: "Dados & BI",
    items: ["SQL", "PostgreSQL", "PySpark", "Pandas", "NumPy", "Power BI", "ETL", "Modelagem de dados"],
  },
  {
    group: "Plataformas",
    items: ["Docker", "Git / GitHub", "Supabase", "n8n", "Bitrix24", "Asterisk"],
  },
];

export const education = [
  {
    title: "Especialização em Engenharia de Software e IA Aplicada",
    org: "UNIPDS",
    period: "Em andamento · desde nov/2026",
  },
  {
    title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    org: "UNIFAN — Centro Universitário Nobre",
    period: "Concluído em jun/2025",
  },
];

export const courses = [
  "Machine Learning e análise de dados com Python",
  "Automação de processos com Python",
  "Power BI",
  "NLW Pocket Full Stack — Rocketseat",
  "Git e GitHub",
];

export const languages = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "B2 · profissional" },
  { name: "Espanhol", level: "A2 · básico" },
];
