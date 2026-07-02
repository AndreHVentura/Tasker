export type ProjectStatus = 'completed' | 'in-progress' | 'pending' | 'interrupted';
export type ProjectPriority = 'low' | 'medium' | 'high' | 'critical';
export type ProjectPhase = 'definition' | 'planning' | 'execution' | 'monitoring' | 'control' | 'closure';
export type Company = 'Compbyte' | 'Aussel' | 'Memorial';

export interface ProjectVersion {
  id: string;
  version: string;
  createdAt: Date;
  notes: string;
  changes: string[];
}

export interface Requirement {
  id: string;
  type: 'functional' | 'non-functional';
  description: string;
  priority: ProjectPriority;
}

export type TaskStatus = 'backlog' | 'sprint-backlog' | 'in-progress' | 'review' | 'completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus | 'pending';
  dueDate: Date;
  assignee: string;
  startDate?: Date;
  labels?: string[];
  badges?: string[];
  milestone?: string;
  sprint?: string;
  area?: string;
  completedAt?: Date;
}

export interface Stakeholder {
  id: string;
  name: string;
  role: string;
  department: string;
  email?: string;
}

export interface Project {
  id: string;
  projectNumber: string;
  title: string;
  objective: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  phase: ProjectPhase;
  company: Company;
  responsible: string;
  team: string[];
  stakeholders: Stakeholder[];
  functionalRequirements: Requirement[];
  nonFunctionalRequirements: Requirement[];
  technologies: string[];
  currentVersion: string;
  versions: ProjectVersion[];
  tasks: Task[];
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
  estimatedCost: number;
  actualCost: number;
  scope: string;
  risks: string[];
  resources: string[];
  qualityMetrics: string[];
  communicationPlan: string;
  acquisitions: string[];
}

export interface Process {
  id: string;
  name: string;
  description: string;
  projectId?: string;
  status: ProjectStatus;
  bpmnDiagram?: string;
  systemFlowchart?: string;
  umlDiagrams?: {
    useCase?: string;
    classDiagram?: string;
    sequence?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface DashboardStats {
  totalProjects: number;
  completedProjects: number;
  inProgressProjects: number;
  pendingProjects: number;
  totalProcesses: number;
  activeProcesses: number;
  interruptedProjects: number;
  averageDevelopmentDays: number;
  maintenanceProjects: number;
}
