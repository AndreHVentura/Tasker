import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  AlertCircle,
  FileText,
  Code,
  Database,
  GitBranch,
  Activity,
  Users,
  Tag,
  Calendar,
} from "lucide-react";

import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

import { useProjects } from "@/contexts/ProjectContext";

import {
  ApiEndpoint,
  DocumentAttachment,
  BpmnDiagram,
  UseCase,
} from "@/types/documentation";

const generateMockDocumentation = (project: any) => {
  return {
    overview: {
      summary: project.description,
      lastUpdated: new Date(project.updatedAt),
      totalEndpoints: 3,
      totalDiagrams: 1,
      totalUseCases: 1,
      totalAttachments: 1,
    },

    technicalDetails: {
      architecture: getArchitectureForProject(project),
      technologies: project.technologies,
      infrastructure: getInfrastructureForProject(project),
      databaseSchema: getDatabaseSchemaForProject(project),
    },

    requirements: {
      functional: project.functionalRequirements || [],
      nonFunctional: project.nonFunctionalRequirements || [],
      businessRules: getBusinessRulesForProject(project),
    },

    endpoints: getEndpointsForProject(project),

    useCases: getUseCasesForProject(project),

    attachments: getAttachmentsForProject(project),

    bpmnDiagrams: getBpmnDiagramsForProject(project),
  };
};

const getArchitectureForProject = (project: any) => {
  switch (project.id) {
    case "aussel-crm":
      return "Microsserviços com React, Node.js e PostgreSQL.";

    case "chat-interno":
      return "Sistema realtime com WebSocket, Redis e Node.js.";

    case "portal-2":
      return "Portal corporativo React integrado com CMS.";

    default:
      return "Arquitetura padrão.";
  }
};

const getInfrastructureForProject = (project: any) => {
  switch (project.id) {
    case "aussel-crm":
      return "AWS + PostgreSQL + Docker";

    case "chat-interno":
      return "Redis + Node.js + WebSocket";

    case "portal-2":
      return "Cloud + CMS";

    default:
      return "Infraestrutura cloud";
  }
};

const getDatabaseSchemaForProject = (project: any) => {
  switch (project.id) {
    case "aussel-crm":
      return "Tabelas: clientes, leads, oportunidades";

    case "chat-interno":
      return "Coleções: mensagens, canais e usuários";

    case "portal-2":
      return "Tabelas: páginas, documentos e categorias";

    default:
      return "Schema padrão";
  }
};

const getBusinessRulesForProject = (project: any) => {
  switch (project.id) {
    case "aussel-crm":
      return [
        {
          id: "1",
          code: "RN001",
          description: "Todo lead deve possuir responsável",
          category: "CRM",
        },
      ];

    case "chat-interno":
      return [
        {
          id: "2",
          code: "RN002",
          description: "Mensagens devem ser auditáveis",
          category: "Segurança",
        },
      ];

    case "portal-2":
      return [
        {
          id: "3",
          code: "RN003",
          description: "Conteúdo deve passar por aprovação",
          category: "Portal",
        },
      ];

    default:
      return [];
  }
};

const getEndpointsForProject = (project: any): ApiEndpoint[] => {
  switch (project.id) {
    case "aussel-crm":
      return [
        {
          id: "1",
          method: "GET",
          path: "/api/clientes",
          description: "Lista clientes",
          parameters: "page, limit",
          response: "Array",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

    case "chat-interno":
      return [
        {
          id: "2",
          method: "GET",
          path: "/api/mensagens",
          description: "Lista mensagens",
          parameters: "canal",
          response: "Array",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

    case "portal-2":
      return [
        {
          id: "3",
          method: "GET",
          path: "/api/documentos",
          description: "Lista documentos",
          parameters: "categoria",
          response: "Array",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

    default:
      return [];
  }
};

const getUseCasesForProject = (project: any): UseCase[] => {
  switch (project.id) {
    case "aussel-crm":
      return [
        {
          id: "1",
          code: "UC001",
          name: "Cadastrar Cliente",
          description: "Cadastro de cliente",
          actors: ["Comercial"],
          preConditions: ["Usuário autenticado"],
          postConditions: ["Cliente salvo"],
          mainFlow: ["Abrir tela", "Preencher dados", "Salvar"],
        },
      ];

    case "chat-interno":
      return [
        {
          id: "2",
          code: "UC002",
          name: "Enviar Mensagem",
          description: "Envio de mensagens",
          actors: ["Usuário"],
          preConditions: ["Usuário logado"],
          postConditions: ["Mensagem enviada"],
          mainFlow: ["Selecionar canal", "Escrever mensagem", "Enviar"],
        },
      ];

    default:
      return [];
  }
};

const getAttachmentsForProject = (project: any): DocumentAttachment[] => {
  switch (project.id) {
    case "aussel-crm":
      return [
        {
          id: "1",
          name: "crm.pdf",
          type: "PDF",
          size: "2MB",
          sizeInBytes: 2000000,
          url: "#",
          uploadedAt: new Date(),
          uploadedBy: "Joao",
        },
      ];

    case "chat-interno":
      return [
        {
          id: "2",
          name: "chat.fig",
          type: "FIGMA",
          size: "1MB",
          sizeInBytes: 1000000,
          url: "#",
          uploadedAt: new Date(),
          uploadedBy: "Lucas",
        },
      ];

    default:
      return [];
  }
};

const getBpmnDiagramsForProject = (project: any): BpmnDiagram[] => {
  switch (project.id) {
    case "aussel-crm":
      return [
        {
          id: "1",
          name: "Fluxo CRM",
          description: "Fluxo comercial",
          url: "#",
          thumbnailUrl: "#",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

    case "chat-interno":
      return [
        {
          id: "2",
          name: "Fluxo CHAT",
          description: "Fluxo mensagens",
          url: "#",
          thumbnailUrl: "#",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

    default:
      return [];
  }
};

export default function DocumentationDetail() {
  const { id } = useParams();

  const { projects } = useProjects();

  const [activeTab, setActiveTab] = useState("overview");

  const [documentation, setDocumentation] = useState<any>(null);

  // CORREÇÃO PRINCIPAL
  const project = projects.find((p) => p.projectNumber === id);

  useEffect(() => {
    if (project) {
      const doc = generateMockDocumentation(project);
      setDocumentation(doc);
    }
  }, [project]);

  if (!project || !documentation) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center py-12 min-h-[60vh]">
          <AlertCircle className="h-12 w-12 mb-4" />

          <h2 className="text-2xl font-bold">Documentação não encontrada</h2>

          <Button asChild className="mt-6">
            <Link to="/documentation">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/documentation">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>

          <div>
            <h1 className="text-3xl font-bold">{project.title}</h1>

            <p className="text-muted-foreground">{project.objective}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Badge variant="outline">
            <Tag className="h-3.5 w-3.5 mr-1" />v{project.currentVersion}
          </Badge>

          <Badge variant="outline">
            <Users className="h-3.5 w-3.5 mr-1" />
            {project.company}
          </Badge>

          <Badge variant="outline">
            <Calendar className="h-3.5 w-3.5 mr-1" />
            {new Date(project.updatedAt).toLocaleDateString("pt-BR")}
          </Badge>
        </div>

        {project.status === "in-progress" && (
          <Card>
            <CardContent className="pt-6">
              <div className="flex justify-between text-sm mb-2">
                <span>Progresso</span>
                <span>67%</span>
              </div>

              <Progress value={67} />
            </CardContent>
          </Card>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="overview">
              <FileText className="h-4 w-4 mr-2" />
              Visão Geral
            </TabsTrigger>

            <TabsTrigger value="endpoints">
              <Code className="h-4 w-4 mr-2" />
              Endpoints
            </TabsTrigger>

            <TabsTrigger value="details">
              <Database className="h-4 w-4 mr-2" />
              Detalhes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle>Resumo do Projeto</CardTitle>
              </CardHeader>

              <CardContent>
                <p>{documentation.overview.summary}</p>

                <Separator className="my-4" />

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech: string) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="endpoints">
            <Card>
              <CardHeader>
                <CardTitle>Endpoints da API</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                {documentation.endpoints.map((endpoint: ApiEndpoint) => (
                  <div key={endpoint.id} className="border rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge>{endpoint.method}</Badge>

                      <code>{endpoint.path}</code>
                    </div>

                    <p>{endpoint.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="details">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Arquitetura</CardTitle>
                </CardHeader>

                <CardContent>
                  <p>{documentation.technicalDetails.architecture}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Infraestrutura</CardTitle>
                </CardHeader>

                <CardContent>
                  <p>{documentation.technicalDetails.infrastructure}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Banco de Dados</CardTitle>
                </CardHeader>

                <CardContent>
                  <p>{documentation.technicalDetails.databaseSchema}</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
