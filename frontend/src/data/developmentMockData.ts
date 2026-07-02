import { DevelopmentDocumentation, DevelopmentProcess, DevelopmentProject } from "@/domain/development/Development.types";

export const developmentProjects: DevelopmentProject[] = [
  {
    id: "PRJ-01",
    title: "Tasker Atendimento Integrado",
    objective: "Centralizar chamados de suporte e requisicoes de desenvolvimento.",
    company: "Compbyte",
    department: "TI",
    description: "Sistema para organizar suporte, backlog, processos, documentacao e relatorios gerenciais.",
    status: "ACTIVE",
    priority: "HIGH",
    phase: "Development",
    startDate: "2026-05-06",
    endDate: "2026-08-28",
    estimatedCost: 86000,
    progress: 58,
    scope: 72,
    risk: "Dependencia de integracao com autenticacao corporativa.",
    visibility: "PUBLIC",
    sprintCount: 3,
    sprintWeeks: 4,
    technologies: ["React", "Node.js", "PostgreSQL", "MongoDB", "Docker"],
    team: ["Luana Costa", "Andre Holanda", "Eduardo Brito"],
    stakeholders: ["Marina Costa", "Operacoes", "Financeiro"],
    functionalRequirements: ["Abrir chamados por perfil", "Gerenciar backlog", "Gerar relatorios por status"],
    nonFunctionalRequirements: ["Autenticacao JWT", "Auditoria de eventos", "Tempo de resposta menor que 2s"],
    useCases: ["Usuario abre chamado", "Tecnico assume atendimento", "Analista cria projeto"],
    versions: ["v0.1 Login e chamados", "v0.2 Perfil tecnico", "v0.3 Desenvolvimento"],
    tasks: [
      { id: "#4", title: "Configurar GitHub Actions", labels: ["INFRA"], sprint: "Sprint 2", assignee: "Andre Holanda", role: "PO", stage: "BACKLOG", startDate: "2026-05-06", endDate: "2026-05-09" },
      { id: "#13", title: "Diagrama de componentes", labels: ["DOCUMENTACAO"], sprint: "Sprint 1", assignee: "Eduardo Brito", role: "DEV-BACK", stage: "DONE", startDate: "2026-05-01", endDate: "2026-05-08" },
      { id: "#20", title: "Desenvolvimento de telas funcionais", labels: ["FRONTEND"], sprint: "Sprint 2", assignee: "Luana Costa", role: "DEV-FRONT", stage: "SPRINT_BACKLOG", startDate: "2026-05-08", endDate: "2026-05-16" },
      { id: "#29", title: "Testes unitarios backend", labels: ["API"], sprint: "Sprint 2", assignee: "Andre Holanda", role: "PO", stage: "IN_PROGRESS", startDate: "2026-05-09", endDate: "2026-05-18" },
      { id: "#18", title: "Endpoint de consulta de desempenho", labels: ["API", "PERFORMANCE"], sprint: "Sprint 2", assignee: "Luana Costa", role: "DEV-BACK", stage: "IN_REVIEW", startDate: "2026-05-12", endDate: "2026-05-21" },
    ],
  },
  {
    id: "PRJ-02",
    title: "Portal de Indicadores BI",
    objective: "Disponibilizar indicadores operacionais por area.",
    company: "Aussel",
    department: "Operacoes",
    description: "Painel corporativo para acompanhamento de indicadores, metas e produtividade.",
    status: "PLANNING",
    priority: "MEDIUM",
    phase: "Analysis",
    startDate: "2026-06-10",
    endDate: "2026-09-04",
    estimatedCost: 52000,
    progress: 28,
    scope: 44,
    risk: "Regras de calculo ainda em validacao com areas de negocio.",
    visibility: "PUBLIC",
    sprintCount: 2,
    sprintWeeks: 3,
    technologies: ["React", "Python", "PostgreSQL", "Power BI"],
    team: ["Luana Costa", "Bruno Henrique"],
    stakeholders: ["Diretoria", "Operacoes"],
    functionalRequirements: ["Filtros por setor", "Exportacao de graficos", "Perfis por area"],
    nonFunctionalRequirements: ["Carga incremental", "Logs de consulta"],
    useCases: ["Gestor filtra indicador", "Analista exporta relatorio"],
    versions: ["v0.1 Discovery"],
    tasks: [
      { id: "#31", title: "Definir modelo de dados BI", labels: ["BANCO DE DADOS"], sprint: "Sprint 1", assignee: "Bruno Henrique", role: "DEV-DB", stage: "BACKLOG", startDate: "2026-06-10", endDate: "2026-06-18" },
    ],
  },
];

export const developmentProcesses: DevelopmentProcess[] = developmentProjects.map((project) => ({
  id: `PROC-${project.id.split("-")[1]}`,
  projectId: project.id,
  title: `Processo ${project.title}`,
  description: `Processo de desenvolvimento vinculado ao projeto ${project.title}.`,
  createdAt: project.startDate,
  updatedAt: "2026-07-02",
}));

export const developmentDocs: DevelopmentDocumentation[] = developmentProjects.map((project) => ({
  id: `DOC-${project.id.split("-")[1]}`,
  projectId: project.id,
  title: `Documentacao ${project.title}`,
  description: project.description,
  status: projectStatusLabelFallback(project.status),
  sprint: `Sprint ${project.sprintCount}`,
  version: project.versions.at(-1) ?? "v0.1",
  overview: project.objective,
  execution: ["npm install", "npm run dev", "npm run build"],
  endpoints: ["POST /api/auth/login", "GET /api/projects", "POST /api/tickets", "PATCH /api/tasks/:id/status"],
  sqlCommands: ["SELECT * FROM projects;", "SELECT status, COUNT(*) FROM tickets GROUP BY status;"],
}));

function projectStatusLabelFallback(status: DevelopmentProject["status"]) {
  const labels = {
    PLANNING: "Planejamento",
    ACTIVE: "Ativo",
    ON_HOLD: "Pausado",
    COMPLETED: "Concluido",
  };
  return labels[status];
}
