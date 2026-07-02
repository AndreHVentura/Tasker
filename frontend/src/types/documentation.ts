import { Project, Requirement } from './project';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface ApiEndpoint {
  id: string;
  method: HttpMethod;
  path: string;
  description: string;
  parameters?: string;
  requestBody?: string;
  response?: string;
  headers?: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
}

export interface DocumentAttachment {
  id: string;
  name: string;
  type: 'PDF' | 'Imagem' | 'DOC' | 'XLS' | 'Outro';
  size: string;
  sizeInBytes: number;
  url: string;
  uploadedAt: Date;
  uploadedBy: string;
}

export interface BpmnDiagram {
  id: string;
  name: string;
  description?: string;
  url: string;
  thumbnailUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UseCase {
  id: string;
  code: string;
  name: string;
  description: string;
  actors: string[];
  preConditions: string[];
  postConditions: string[];
  mainFlow: string[];
  alternativeFlows?: string[];
}

export interface Documentation {
  projectId: string;
  overview: {
    summary: string;
    lastUpdated: Date;
    totalEndpoints: number;
    totalDiagrams: number;
    totalUseCases: number;
    totalAttachments: number;
  };
  technicalDetails: {
    architecture: string;
    technologies: string[];
    infrastructure?: string;
    codeSnippets?: Record<string, string>;
    databaseSchema?: string;
  };
  requirements: {
    functional: Requirement[];
    nonFunctional: Requirement[];
    businessRules: Array<{
      id: string;
      code: string;
      description: string;
      category?: string;
    }>;
  };
  endpoints: ApiEndpoint[];
  useCases: UseCase[];
  attachments: DocumentAttachment[];
  bpmnDiagrams: BpmnDiagram[];
}

export interface ExportOptions {
  format: 'pdf' | 'csv' | 'json' | 'yaml';
  includeRequirements: boolean;
  includeEndpoints: boolean;
  includeUseCases: boolean;
  includeDiagrams: boolean;
  includeAttachments: boolean;
}