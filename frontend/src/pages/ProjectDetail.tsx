import { useParams, Link } from "react-router-dom";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  ArrowLeft,
  Calendar,
  Users,
  Clock,
  DollarSign,
  Target,
  CheckCircle2,
  Circle,
  AlertTriangle,
  FileText,
  GitBranch,
  History,
  GanttChartSquare,
  Edit,
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GanttChart } from "@/components/charts/GanttChart";
import { useProjects } from "@/contexts/ProjectContext"; 

const statusLabels = {
  completed: "Concluído",
  "in-progress": "Em Andamento",
  pending: "Pendente",
  interrupted: "Interrompido",
};

const priorityLabels = {
  low: "Baixa",
  medium: "Média",
  high: "Alta",
  critical: "Crítica",
};

const phaseLabels = {
  definition: "Definição",
  planning: "Planejamento",
  execution: "Execução",
  monitoring: "Monitoramento",
  control: "Controle",
  closure: "Encerramento",
};

export default function ProjectDetail() {
  const { id } = useParams();
  const { projects } = useProjects();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center py-16">
          <h2 className="text-xl font-semibold">Projeto não encontrado</h2>
          <Button asChild className="mt-4">
            <Link to="/projects">Voltar aos Projetos</Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  const completedTasks = project.tasks.filter(
    (t) => t.status === "completed",
  ).length;
  const totalTasks = project.tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  const costProgress = (project.actualCost / project.estimatedCost) * 100;

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-start gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/projects">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant={project.status}>
                {statusLabels[project.status]}
              </Badge>
              <Badge variant={`priority-${project.priority}` as any}>
                {priorityLabels[project.priority]}
              </Badge>
              <Badge variant={project.company.toLowerCase() as any}>
                {project.company}
              </Badge>
              <Badge variant="outline">{phaseLabels[project.phase]}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {project.projectNumber}
            </p>
            <h1 className="text-2xl font-bold text-foreground mt-1">
              {project.title}
            </h1>
            <p className="text-muted-foreground mt-2">{project.objective}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-sm">
              v{project.currentVersion}
            </Badge>
            <Button variant="outline" size="sm" asChild>
              <Link to={`/projects/${project.id}/edit`}>
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </Link>
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Prazo</p>
                  <p className="font-semibold">
                    {format(new Date(project.endDate), "dd MMM yyyy", {
                      locale: ptBR,
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-success/10">
                  <Users className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Equipe</p>
                  <p className="font-semibold">
                    {project.team.length + 1} membros
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-warning/10">
                  <Target className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tarefas</p>
                  <p className="font-semibold">
                    {completedTasks}/{totalTasks}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Custo</p>
                  <p className="font-semibold">
                    R$ {(project.actualCost / 1000).toFixed(0)}k /{" "}
                    {(project.estimatedCost / 1000).toFixed(0)}k
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
           <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="requirements">Requisitos</TabsTrigger>
            <TabsTrigger value="timeline">Cronograma</TabsTrigger>
            <TabsTrigger value="team">Equipe</TabsTrigger>
            <TabsTrigger value="versions">Versões</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Descrição
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{project.description}</p>
                </CardContent>
              </Card>

              {/* Triple Constraint */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Tríplice Restrição
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Custo</span>
                      <span className="font-medium">
                        {costProgress.toFixed(0)}%
                      </span>
                    </div>
                    <Progress value={costProgress} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Progresso</span>
                      <span className="font-medium">
                        {progress.toFixed(0)}%
                      </span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Escopo</p>
                    <p className="text-sm">{project.scope}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Technologies */}
              <Card>
                <CardHeader>
                  <CardTitle>Tecnologias</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Risks */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    Riscos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {project.risks.length > 0 ? (
                    <ul className="space-y-2">
                      {project.risks.map((risk, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-warning mt-2" />
                          {risk}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Nenhum risco identificado
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="requirements" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Requisitos Funcionais</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {project.functionalRequirements.map((req) => (
                      <li key={req.id} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm">{req.description}</p>
                          <Badge
                            variant={`priority-${req.priority}` as any}
                            className="mt-1"
                          >
                            {priorityLabels[req.priority]}
                          </Badge>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Requisitos Não Funcionais</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {project.nonFunctionalRequirements.map((req) => (
                      <li key={req.id} className="flex items-start gap-3">
                        <Circle className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm">{req.description}</p>
                          <Badge
                            variant={`priority-${req.priority}` as any}
                            className="mt-1"
                          >
                            {priorityLabels[req.priority]}
                          </Badge>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GanttChartSquare className="h-5 w-5" />
                  Cronograma do Projeto
                </CardTitle>
              </CardHeader>
              <CardContent>
                <GanttChart
                  tasks={project.tasks}
                  startDate={new Date(project.startDate)}
                  endDate={new Date(project.endDate)}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Equipe do Projeto</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
                      <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
                        {project.responsible[0]}
                      </div>
                      <div>
                        <p className="font-medium">{project.responsible}</p>
                        <p className="text-sm text-muted-foreground">
                          Responsável
                        </p>
                      </div>
                    </div>
                    {project.team.map((member, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 rounded-lg border border-border"
                      >
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center font-semibold">
                          {member[0]}
                        </div>
                        <div>
                          <p className="font-medium">{member}</p>
                          <p className="text-sm text-muted-foreground">
                            Membro da equipe
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Partes Interessadas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {project.stakeholders.map((stakeholder) => (
                      <div
                        key={stakeholder.id}
                        className="flex items-center gap-3 p-3 rounded-lg border border-border"
                      >
                        <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center font-semibold text-accent-foreground">
                          {stakeholder.name[0]}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{stakeholder.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {stakeholder.role} • {stakeholder.department}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="versions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Histórico de Versões
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
                  <div className="space-y-6">
                    {project.versions.map((version, index) => (
                      <div key={version.id} className="relative pl-10">
                        <div
                          className={`absolute left-2 w-4 h-4 rounded-full border-2 ${
                            index === 0
                              ? "bg-primary border-primary"
                              : "bg-background border-border"
                          }`}
                        />
                        <div className="p-4 rounded-lg border border-border">
                          <div className="flex items-center justify-between mb-2">
                            <Badge
                              variant={index === 0 ? "default" : "outline"}
                            >
                              v{version.version}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              {format(
                                new Date(version.createdAt),
                                "dd MMM yyyy",
                                {
                                  locale: ptBR,
                                },
                              )}
                            </span>
                          </div>
                          <p className="font-medium mb-2">{version.notes}</p>
                          <div className="space-y-1">
                            {version.changes.map((change, i) => (
                              <p
                                key={i}
                                className="text-sm text-muted-foreground flex items-center gap-2"
                              >
                                <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                                {change}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
