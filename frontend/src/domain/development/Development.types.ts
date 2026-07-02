export type ProjectStatus = "PLANNING" | "ACTIVE" | "ON_HOLD" | "COMPLETED";
export type ProjectPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type TaskStage = "BACKLOG" | "SPRINT_BACKLOG" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";

export interface DevelopmentTask {
  id: string;
  title: string;
  labels: string[];
  sprint: string;
  assignee: string;
  role: string;
  stage: TaskStage;
  startDate: string;
  endDate: string;
}

export interface DevelopmentProject {
  id: string;
  title: string;
  objective: string;
  company: string;
  department: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  phase: string;
  startDate: string;
  endDate: string;
  estimatedCost: number;
  progress: number;
  scope: number;
  risk: string;
  visibility: "PUBLIC" | "PRIVATE";
  sprintCount: number;
  sprintWeeks: number;
  technologies: string[];
  team: string[];
  stakeholders: string[];
  functionalRequirements: string[];
  nonFunctionalRequirements: string[];
  useCases: string[];
  versions: string[];
  tasks: DevelopmentTask[];
}

export interface DevelopmentProcess {
  id: string;
  projectId: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface DevelopmentDocumentation {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: string;
  sprint: string;
  version: string;
  overview: string;
  execution: string[];
  endpoints: string[];
  sqlCommands: string[];
}

export const projectStatusLabel: Record<ProjectStatus, string> = {
  PLANNING: "Planejamento",
  ACTIVE: "Ativo",
  ON_HOLD: "Pausado",
  COMPLETED: "Concluido",
};

export const taskStageLabel: Record<TaskStage, string> = {
  BACKLOG: "Backlog",
  SPRINT_BACKLOG: "Sprint backlog",
  IN_PROGRESS: "Em andamento",
  IN_REVIEW: "Em revisao",
  DONE: "Entregue",
};
