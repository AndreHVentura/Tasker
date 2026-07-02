import { Project, Process, DashboardStats } from "@/types/project";

const date = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const diagramTemplates = {
  useCase: `Ator: Usuario do sistema
Objetivo: Descrever como o usuario interage com o processo

Fluxo principal:
1. Usuario acessa o sistema
2. Sistema valida permissao
3. Usuario executa a acao principal
4. Sistema registra o resultado`,
  classDiagram: `Classe: EntidadePrincipal
- id
- nome
- status

Relacionamentos:
EntidadePrincipal 1..* Historico
EntidadePrincipal 1..* Tarefa`,
  sequence: `Participantes:
Usuario
Frontend
API
Banco de Dados

Sequencia:
Usuario -> Frontend: solicita acao
Frontend -> API: envia dados
API -> Banco de Dados: persiste informacoes
API -> Frontend: retorna resultado
Frontend -> Usuario: exibe confirmacao`,
};

export const mockProjects: Project[] = [
  {
    id: "aussel-crm",
    projectNumber: "TI-2026-001",
    title: "Aussel CRM",
    objective:
      "Centralizar relacionamento comercial, funil de vendas e acompanhamento de clientes da Aussel.",
    description:
      "Sistema de CRM criado para o setor comercial, com cadastro de leads, carteira de clientes, oportunidades, historico de contato, indicadores do funil e acompanhamento pos-entrega.",
    status: "in-progress",
    priority: "critical",
    phase: "execution",
    company: "Aussel",
    responsible: "Joao",
    team: ["Thales", "Lucas", "Guilherme"],
    stakeholders: [
      {
        id: "crm-st-1",
        name: "Setor Comercial",
        role: "Solicitante",
        department: "Comercial",
      },
      {
        id: "crm-st-2",
        name: "Gestao de TI",
        role: "Sponsor",
        department: "TI",
      },
    ],
    functionalRequirements: [
      {
        id: "crm-rf-1",
        type: "functional",
        description: "Gerenciar leads, clientes e oportunidades comerciais.",
        priority: "critical",
      },
      {
        id: "crm-rf-2",
        type: "functional",
        description: "Registrar historico de interacoes por cliente.",
        priority: "high",
      },
      {
        id: "crm-rf-3",
        type: "functional",
        description: "Exibir indicadores de funil e previsao de vendas.",
        priority: "high",
      },
    ],
    nonFunctionalRequirements: [
      {
        id: "crm-rnf-1",
        type: "non-functional",
        description: "Permissoes por perfil comercial e administrativo.",
        priority: "critical",
      },
      {
        id: "crm-rnf-2",
        type: "non-functional",
        description: "Interface responsiva para uso em reunioes externas.",
        priority: "medium",
      },
    ],
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    currentVersion: "0.8.0",
    versions: [
      {
        id: "crm-v1",
        version: "0.1.0",
        createdAt: date("2026-02-10"),
        notes: "Descoberta e escopo inicial",
        changes: ["Mapeamento do processo comercial", "Definicao de personas"],
      },
      {
        id: "crm-v2",
        version: "0.5.0",
        createdAt: date("2026-03-18"),
        notes: "MVP operacional",
        changes: ["Cadastro de clientes", "Funil de oportunidades"],
      },
      {
        id: "crm-v3",
        version: "0.8.0",
        createdAt: date("2026-05-02"),
        notes: "Ciclo atual de desenvolvimento",
        changes: ["Dashboard comercial", "Ajustes de permissoes"],
      },
    ],
    tasks: [
      {
        id: "crm-t1",
        title: "Configurar pipeline comercial",
        description:
          "Definir etapas do funil, probabilidades e regras de movimentacao.",
        status: "completed",
        startDate: date("2026-03-01"),
        dueDate: date("2026-03-08"),
        completedAt: date("2026-03-07"),
        assignee: "Joao",
        labels: ["CRM", "Funil"],
        badges: ["P0"],
        milestone: "MVP Comercial",
        sprint: "Sprint 1",
        area: "Produto",
      },
      {
        id: "crm-t2",
        title: "Criar cadastro de clientes",
        description:
          "CRUD de clientes com contatos, setor, origem e responsavel comercial.",
        status: "completed",
        startDate: date("2026-03-09"),
        dueDate: date("2026-03-20"),
        completedAt: date("2026-03-19"),
        assignee: "Lucas",
        labels: ["Frontend", "Backend"],
        badges: ["DEV-FULL"],
        milestone: "MVP Comercial",
        sprint: "Sprint 1",
        area: "Cadastro",
      },
      {
        id: "crm-t3",
        title: "Implementar historico de interacoes",
        description:
          "Timeline por cliente com ligacoes, reunioes, e-mails e observacoes.",
        status: "in-progress",
        startDate: date("2026-05-06"),
        dueDate: date("2026-05-21"),
        assignee: "Thales",
        labels: ["Backend", "Auditoria"],
        badges: ["P1"],
        milestone: "Relacionamento",
        sprint: "Sprint 2",
        area: "CRM",
      },
      {
        id: "crm-t4",
        title: "Dashboard do funil",
        description:
          "Indicadores de oportunidades por etapa, valor previsto e taxa de conversao.",
        status: "review",
        startDate: date("2026-05-12"),
        dueDate: date("2026-05-24"),
        assignee: "Guilherme",
        labels: ["BI", "Dashboard"],
        badges: ["DEV-FRONT"],
        milestone: "Indicadores",
        sprint: "Sprint 2",
        area: "Analytics",
      },
      {
        id: "crm-t5",
        title: "Plano de manutencao comercial",
        description:
          "Criar checklist de suporte, backlog recorrente e monitoramento pos-entrega.",
        status: "backlog",
        startDate: date("2026-06-01"),
        dueDate: date("2026-06-15"),
        assignee: "Joao",
        labels: ["Manutencao"],
        badges: ["P2"],
        milestone: "Operacao assistida",
        sprint: "Sprint 3",
        area: "Suporte",
      },
    ],
    startDate: date("2026-02-10"),
    endDate: date("2026-06-30"),
    createdAt: date("2026-02-10"),
    updatedAt: date("2026-05-20"),
    estimatedCost: 92000,
    actualCost: 61000,
    scope:
      "CRM interno para o setor comercial da Aussel, do lead ao pos-venda.",
    risks: [
      "Mudanca de regras comerciais durante o ciclo",
      "Importacao de dados legados incompleta",
    ],
    resources: [
      "1 responsavel de projeto",
      "3 colaboradores de TI",
      "Representantes do comercial",
    ],
    qualityMetrics: [
      "Tempo de cadastro menor que 2 minutos",
      "Rastreabilidade completa das interacoes",
    ],
    communicationPlan:
      "Review semanal com comercial e checkpoint tecnico duas vezes por semana.",
    acquisitions: ["Hospedagem cloud", "Servico de e-mail transacional"],
  },
  {
    id: "chat-interno",
    projectNumber: "TI-2026-002",
    title: "CHAT",
    objective:
      "Disponibilizar comunicacao interna segura e organizada entre equipes.",
    description:
      "Chat interno para conversas por canal, mensagens diretas, historico pesquisavel e comunicados operacionais.",
    status: "in-progress",
    priority: "high",
    phase: "monitoring",
    company: "Aussel",
    responsible: "Lucas",
    team: ["Guilherme", "Thales"],
    stakeholders: [
      {
        id: "chat-st-1",
        name: "Equipe Interna Aussel",
        role: "Solicitante",
        department: "Operacoes",
      },
      { id: "chat-st-2", name: "TI", role: "Mantenedor", department: "TI" },
    ],
    functionalRequirements: [
      {
        id: "chat-rf-1",
        type: "functional",
        description: "Enviar mensagens diretas e por canais.",
        priority: "critical",
      },
      {
        id: "chat-rf-2",
        type: "functional",
        description: "Pesquisar historico de conversas.",
        priority: "high",
      },
      {
        id: "chat-rf-3",
        type: "functional",
        description: "Gerenciar participantes e permissoes por canal.",
        priority: "medium",
      },
    ],
    nonFunctionalRequirements: [
      {
        id: "chat-rnf-1",
        type: "non-functional",
        description: "Mensagens em tempo real com baixa latencia.",
        priority: "critical",
      },
      {
        id: "chat-rnf-2",
        type: "non-functional",
        description: "Logs de auditoria para canais administrativos.",
        priority: "high",
      },
    ],
    technologies: ["React", "TypeScript", "WebSocket", "Node.js", "Redis"],
    currentVersion: "1.1.0",
    versions: [
      {
        id: "chat-v1",
        version: "1.0.0",
        createdAt: date("2026-01-29"),
        notes: "Primeira entrega interna",
        changes: ["Mensagens diretas", "Canais publicos"],
      },
      {
        id: "chat-v2",
        version: "1.1.0",
        createdAt: date("2026-04-12"),
        notes: "Melhorias de acompanhamento",
        changes: ["Busca no historico", "Indicadores de leitura"],
      },
    ],
    tasks: [
      {
        id: "chat-t1",
        title: "Revisar notificacoes",
        description:
          "Ajustar notificacoes por canal, mencoes e mensagens diretas.",
        status: "review",
        startDate: date("2026-05-08"),
        dueDate: date("2026-05-19"),
        assignee: "Lucas",
        labels: ["UX", "Notificacoes"],
        badges: ["P1"],
        milestone: "Adocao interna",
        sprint: "Sprint 2",
        area: "Frontend",
      },
      {
        id: "chat-t2",
        title: "Permissoes de canal",
        description: "Criar regras para canais privados e administradores.",
        status: "in-progress",
        startDate: date("2026-05-10"),
        dueDate: date("2026-05-25"),
        assignee: "Thales",
        labels: ["Seguranca", "Backend"],
        badges: ["DEV-BACK"],
        milestone: "Governanca",
        sprint: "Sprint 2",
        area: "Backend",
      },
      {
        id: "chat-t3",
        title: "Retencao de historico",
        description:
          "Definir politica de arquivamento e exportacao de conversas.",
        status: "sprint-backlog",
        startDate: date("2026-05-22"),
        dueDate: date("2026-06-05"),
        assignee: "Guilherme",
        labels: ["Auditoria"],
        badges: ["P2"],
        milestone: "Manutencao",
        sprint: "Sprint 3",
        area: "Operacao",
      },
    ],
    startDate: date("2026-01-05"),
    endDate: date("2026-06-10"),
    createdAt: date("2026-01-05"),
    updatedAt: date("2026-05-18"),
    estimatedCost: 58000,
    actualCost: 44000,
    scope: "Chat interno web para usuarios corporativos da Aussel.",
    risks: [
      "Baixa adesao sem regras claras de uso",
      "Crescimento do historico impactar performance",
    ],
    resources: ["2 desenvolvedores", "1 responsavel tecnico"],
    qualityMetrics: [
      "Entrega de mensagem abaixo de 1 segundo",
      "Busca retornando em ate 2 segundos",
    ],
    communicationPlan:
      "Acompanhamento quinzenal com usuarios-chave e monitoramento de incidentes.",
    acquisitions: ["Servidor Redis gerenciado"],
  },
  {
    id: "portal-2",
    projectNumber: "TI-2026-003",
    title: "Portal 2.0",
    objective:
      "Modernizar o portal de informacoes da Aussel para consulta, comunicados e servicos internos.",
    description:
      "Portal de informacoes da Aussel com conteudo institucional, comunicados, documentos, atalhos de sistemas e acompanhamento de solicitacoes.",
    status: "pending",
    priority: "high",
    phase: "planning",
    company: "Aussel",
    responsible: "Reinaldo",
    team: ["Lucas", "Thales"],
    stakeholders: [
      {
        id: "portal-st-1",
        name: "Diretoria Aussel",
        role: "Solicitante",
        department: "Diretoria",
      },
      {
        id: "portal-st-2",
        name: "Comunicacao Interna",
        role: "Colaborador",
        department: "Administrativo",
      },
    ],
    functionalRequirements: [
      {
        id: "portal-rf-1",
        type: "functional",
        description: "Publicar comunicados e documentos por categoria.",
        priority: "critical",
      },
      {
        id: "portal-rf-2",
        type: "functional",
        description: "Oferecer busca centralizada por conteudo.",
        priority: "high",
      },
      {
        id: "portal-rf-3",
        type: "functional",
        description: "Disponibilizar atalhos para sistemas internos.",
        priority: "medium",
      },
    ],
    nonFunctionalRequirements: [
      {
        id: "portal-rnf-1",
        type: "non-functional",
        description: "Layout responsivo para desktop e mobile.",
        priority: "high",
      },
      {
        id: "portal-rnf-2",
        type: "non-functional",
        description: "Controle editorial para publicacao de conteudo.",
        priority: "high",
      },
    ],
    technologies: ["React", "TypeScript", "CMS", "Node.js"],
    currentVersion: "0.2.0",
    versions: [
      {
        id: "portal-v1",
        version: "0.1.0",
        createdAt: date("2026-04-02"),
        notes: "Kickoff e inventario de conteudo",
        changes: ["Mapa de paginas", "Levantamento de documentos"],
      },
      {
        id: "portal-v2",
        version: "0.2.0",
        createdAt: date("2026-05-06"),
        notes: "Planejamento visual e backlog",
        changes: ["Wireframes", "Priorizacao do MVP"],
      },
    ],
    tasks: [
      {
        id: "portal-t1",
        title: "Mapear conteudos atuais",
        description:
          "Listar paginas, documentos, donos e frequencia de atualizacao.",
        status: "completed",
        startDate: date("2026-04-02"),
        dueDate: date("2026-04-12"),
        completedAt: date("2026-04-11"),
        assignee: "Reinaldo",
        labels: ["Descoberta", "Conteudo"],
        badges: ["P0"],
        milestone: "Escopo do portal",
        sprint: "Sprint 1",
        area: "Produto",
      },
      {
        id: "portal-t2",
        title: "Criar wireframes navegaveis",
        description:
          "Desenhar fluxo de home, comunicados, documentos e atalhos.",
        status: "sprint-backlog",
        startDate: date("2026-05-20"),
        dueDate: date("2026-06-03"),
        assignee: "Lucas",
        labels: ["UX", "Frontend"],
        badges: ["DEV-FRONT"],
        milestone: "Experiencia",
        sprint: "Sprint 2",
        area: "Design",
      },
      {
        id: "portal-t3",
        title: "Definir modelo editorial",
        description: "Regras de publicacao, revisao e permissao de conteudo.",
        status: "backlog",
        startDate: date("2026-06-04"),
        dueDate: date("2026-06-14"),
        assignee: "Thales",
        labels: ["Governanca"],
        badges: ["P1"],
        milestone: "CMS",
        sprint: "Sprint 3",
        area: "Administracao",
      },
    ],
    startDate: date("2026-04-02"),
    endDate: date("2026-08-15"),
    createdAt: date("2026-04-02"),
    updatedAt: date("2026-05-16"),
    estimatedCost: 76000,
    actualCost: 12000,
    scope:
      "Portal de informacoes e servicos internos da Aussel com gestao editorial.",
    risks: [
      "Conteudo sem dono definido",
      "Escopo crescer para funcionalidades de intranet completa",
    ],
    resources: ["1 responsavel de negocio", "2 colaboradores de TI"],
    qualityMetrics: [
      "Conteudos principais acessiveis em ate 3 cliques",
      "Processo editorial documentado",
    ],
    communicationPlan:
      "Comite quinzenal com diretoria e validacao por area solicitante.",
    acquisitions: ["Servico de hospedagem", "Ferramenta CMS"],
  },
];

export const mockProcesses: Process[] = [
  {
    id: "process-crm",
    name: "Aussel CRM",
    description:
      "Backlog, planejamento e desenvolvimento.",
    projectId: "aussel-crm",
    status: "in-progress",
    createdAt: date("2026-02-10"),
    updatedAt: date("2026-05-20"),
  },
  {
    id: "process-chat",
    name: "CHAT",
    description:
      "Escopo, fluxo e desenvolvimento.",
    projectId: "chat-interno",
    status: "in-progress",
    createdAt: date("2026-01-05"),
    updatedAt: date("2026-05-18"),
  },
  {
    id: "process-portal",
    name: "Portal 2.0",
    description:
      "Mapeamento de conteudo, backlog editorial e roadmap de desenvolvimento do portal.",
    projectId: "portal-2",
    status: "pending",
    createdAt: date("2026-04-02"),
    updatedAt: date("2026-05-16"),
  },
];

export const getDashboardStats = (): DashboardStats => {
  const completedProjects = mockProjects.filter(
    (p) => p.status === "completed",
  ).length;
  const inProgressProjects = mockProjects.filter(
    (p) => p.status === "in-progress",
  ).length;
  const pendingProjects = mockProjects.filter(
    (p) => p.status === "pending",
  ).length;
  const interruptedProjects = mockProjects.filter(
    (p) => p.status === "interrupted",
  ).length;
  const activeProcesses = mockProcesses.filter(
    (p) => p.status !== "completed",
  ).length;
  const completedOrActiveProjects = mockProjects.filter(
    (p) => p.status === "completed" || p.status === "in-progress",
  );
  const averageDevelopmentDays = Math.round(
    completedOrActiveProjects.reduce((acc, project) => {
      const start = new Date(project.startDate).getTime();
      const end = new Date(
        project.status === "completed" ? project.endDate : project.updatedAt,
      ).getTime();
      return (
        acc + Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)))
      );
    }, 0) / Math.max(1, completedOrActiveProjects.length),
  );
  const maintenanceProjects = mockProjects.filter((project) =>
    project.tasks.some((task) =>
      task.labels?.some((label) => label.toLowerCase().includes("manutencao")),
    ),
  ).length;

  return {
    totalProjects: mockProjects.length,
    completedProjects,
    inProgressProjects,
    pendingProjects,
    interruptedProjects,
    totalProcesses: mockProcesses.length,
    activeProcesses,
    averageDevelopmentDays,
    maintenanceProjects,
  };
};
