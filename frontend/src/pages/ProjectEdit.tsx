import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  X,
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
  Shield,
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GanttChart } from "@/components/charts/GanttChart";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useProjects } from "@/contexts/ProjectContext";
import {
  Project,
  ProjectVersion,
  Requirement,
  Task,
  Stakeholder,
} from "@/types/project";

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

export default function ProjectEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, updateProject } = useProjects();
  const [project, setProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState("overview");

  // Estados para inputs de listas
  const [newTechnology, setNewTechnology] = useState("");
  const [newRisk, setNewRisk] = useState("");
  const [newTeamMember, setNewTeamMember] = useState("");
  const [newTask, setNewTask] = useState<Partial<Task>>({});
  const [newVersion, setNewVersion] = useState<Partial<ProjectVersion>>({});
  const [newRequirement, setNewRequirement] = useState<Partial<Requirement>>(
    {},
  );
  const [newStakeholder, setNewStakeholder] = useState<Partial<Stakeholder>>(
    {},
  );

  // Dialog states
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [isAddVersionOpen, setIsAddVersionOpen] = useState(false);
  const [isAddRequirementOpen, setIsAddRequirementOpen] = useState(false);
  const [isAddStakeholderOpen, setIsAddStakeholderOpen] = useState(false);

  useEffect(() => {
    const found = projects.find((p) => p.id === id);
    if (found) {
      setProject(found);
    }
  }, [id, projects]);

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

  const handleSave = () => {
    updateProject(project.id, project);
    toast.success("Projeto atualizado com sucesso!");
    navigate(`/projects/${project.id}`);
  };

  const addTechnology = () => {
    if (newTechnology.trim() && project) {
      const updated = {
        ...project,
        technologies: [...project.technologies, newTechnology.trim()],
      };
      setProject(updated);
      setNewTechnology("");
    }
  };

  const removeTechnology = (index: number) => {
    if (project) {
      const updated = {
        ...project,
        technologies: project.technologies.filter((_, i) => i !== index),
      };
      setProject(updated);
    }
  };

  const addRisk = () => {
    if (newRisk.trim() && project) {
      const updated = {
        ...project,
        risks: [...project.risks, newRisk.trim()],
      };
      setProject(updated);
      setNewRisk("");
    }
  };

  const removeRisk = (index: number) => {
    if (project) {
      const updated = {
        ...project,
        risks: project.risks.filter((_, i) => i !== index),
      };
      setProject(updated);
    }
  };

  const addTeamMember = () => {
    if (newTeamMember.trim() && project) {
      const updated = {
        ...project,
        team: [...project.team, newTeamMember.trim()],
      };
      setProject(updated);
      setNewTeamMember("");
    }
  };

  const removeTeamMember = (index: number) => {
    if (project) {
      const updated = {
        ...project,
        team: project.team.filter((_, i) => i !== index),
      };
      setProject(updated);
    }
  };

  const addTask = () => {
    if (newTask.title && project) {
      const task: Task = {
        id: Date.now().toString(),
        title: newTask.title,
        description: newTask.description || "",
        status: newTask.status || "pending",
        dueDate: newTask.dueDate ? new Date(newTask.dueDate) : new Date(),
        assignee: newTask.assignee || project.responsible,
      };
      const updated = {
        ...project,
        tasks: [...project.tasks, task],
      };
      setProject(updated);
      setNewTask({});
      setIsAddTaskOpen(false);
    }
  };

  const updateTaskStatus = (taskId: string, status: Task["status"]) => {
    if (project) {
      const updated = {
        ...project,
        tasks: project.tasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                status,
                completedAt: status === "completed" ? new Date() : undefined,
              }
            : task,
        ),
      };
      setProject(updated);
    }
  };

  const deleteTask = (taskId: string) => {
    if (project) {
      const updated = {
        ...project,
        tasks: project.tasks.filter((task) => task.id !== taskId),
      };
      setProject(updated);
    }
  };

  const addVersion = () => {
    if (newVersion.version && project) {
      const version: ProjectVersion = {
        id: Date.now().toString(),
        version: newVersion.version,
        notes: newVersion.notes || "",
        changes: newVersion.changes || [],
        createdAt: new Date(),
      };
      const updated = {
        ...project,
        currentVersion: newVersion.version,
        versions: [version, ...project.versions],
      };
      setProject(updated);
      setNewVersion({});
      setIsAddVersionOpen(false);
    }
  };

  const addRequirement = (type: "functional" | "non-functional") => {
    if (newRequirement.description && project) {
      const requirement: Requirement = {
        id: Date.now().toString(),
        type,
        description: newRequirement.description,
        priority: newRequirement.priority || "medium",
      };

      const key =
        type === "functional"
          ? "functionalRequirements"
          : "nonFunctionalRequirements";
      const updated = {
        ...project,
        [key]: [...project[key], requirement],
      };
      setProject(updated);
      setNewRequirement({});
      setIsAddRequirementOpen(false);
    }
  };

  const deleteRequirement = (
    type: "functional" | "non-functional",
    reqId: string,
  ) => {
    if (project) {
      const key =
        type === "functional"
          ? "functionalRequirements"
          : "nonFunctionalRequirements";
      const updated = {
        ...project,
        [key]: project[key].filter((req) => req.id !== reqId),
      };
      setProject(updated);
    }
  };

  const addStakeholder = () => {
    if (newStakeholder.name && project) {
      const stakeholder: Stakeholder = {
        id: Date.now().toString(),
        name: newStakeholder.name,
        role: newStakeholder.role || "",
        department: newStakeholder.department || "",
        email: newStakeholder.email,
      };
      const updated = {
        ...project,
        stakeholders: [...project.stakeholders, stakeholder],
      };
      setProject(updated);
      setNewStakeholder({});
      setIsAddStakeholderOpen(false);
    }
  };

  const deleteStakeholder = (stakeholderId: string) => {
    if (project) {
      const updated = {
        ...project,
        stakeholders: project.stakeholders.filter(
          (s) => s.id !== stakeholderId,
        ),
      };
      setProject(updated);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in pb-10">
        {/* Header */}
        <div className="flex items-start gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link to={`/projects/${project.id}`}>
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Select
                value={project.status}
                onValueChange={(value: any) =>
                  setProject({ ...project, status: value })
                }
              >
                <SelectTrigger className="w-[140px] h-7">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(statusLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={project.priority}
                onValueChange={(value: any) =>
                  setProject({ ...project, priority: value })
                }
              >
                <SelectTrigger className="w-[100px] h-7">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(priorityLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={project.company}
                onValueChange={(value: any) =>
                  setProject({ ...project, company: value })
                }
              >
                <SelectTrigger className="w-[120px] h-7">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Compbyte">Compbyte</SelectItem>
                  <SelectItem value="Aussel">Aussel</SelectItem>
                  <SelectItem value="Memorial">Memorial</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={project.phase}
                onValueChange={(value: any) =>
                  setProject({ ...project, phase: value })
                }
              >
                <SelectTrigger className="w-[140px] h-7">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(phaseLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Input
              value={project.projectNumber}
              className="text-sm text-muted-foreground w-40 h-7 mb-1"
              onChange={(e) =>
                setProject({ ...project, projectNumber: e.target.value })
              }
            />

            <Input
              value={project.title}
              className="text-2xl font-bold h-10 text-foreground mt-1"
              onChange={(e) =>
                setProject({ ...project, title: e.target.value })
              }
            />

            <Textarea
              value={project.objective}
              className="text-muted-foreground mt-2 resize-none"
              onChange={(e) =>
                setProject({ ...project, objective: e.target.value })
              }
              rows={2}
            />
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-sm">
              v{project.currentVersion}
            </Badge>
            <Button variant="destructive" asChild>
              <Link to={`/projects/${project.id}`}>Cancelar</Link>
            </Button>
            <Button onClick={handleSave} size="sm">
              <Save className="h-4 w-4 mr-2" />
              Salvar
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
                  <Input
                    type="date"
                    value={format(new Date(project.endDate), "yyyy-MM-dd")}
                    onChange={(e) =>
                      setProject({
                        ...project,
                        endDate: new Date(e.target.value),
                      })
                    }
                    className="h-8 p-1 text-sm"
                  />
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
                  <div className="flex gap-1 items-center">
                    <Input
                      type="number"
                      value={project.actualCost}
                      onChange={(e) =>
                        setProject({
                          ...project,
                          actualCost: parseFloat(e.target.value),
                        })
                      }
                      className="h-8 w-20 text-sm"
                    />
                    <span>/</span>
                    <Input
                      type="number"
                      value={project.estimatedCost}
                      onChange={(e) =>
                        setProject({
                          ...project,
                          estimatedCost: parseFloat(e.target.value),
                        })
                      }
                      className="h-8 w-20 text-sm"
                    />
                    <span>k</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:inline-grid">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="requirements">Requisitos</TabsTrigger>
            <TabsTrigger value="tasks">Entregas</TabsTrigger>
            <TabsTrigger value="timeline">Cronograma</TabsTrigger>
            <TabsTrigger value="team">Equipe</TabsTrigger>
            <TabsTrigger value="versions">Versões</TabsTrigger>
          </TabsList>

          {/* Tab: Visão Geral */}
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
                  <Textarea
                    value={project.description}
                    onChange={(e) =>
                      setProject({ ...project, description: e.target.value })
                    }
                    className="min-h-[120px]"
                  />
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
                    <Textarea
                      value={project.scope}
                      onChange={(e) =>
                        setProject({ ...project, scope: e.target.value })
                      }
                      className="text-sm"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Technologies */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Tecnologias</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Nova tecnologia..."
                        value={newTechnology}
                        onChange={(e) => setNewTechnology(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && addTechnology()}
                      />
                      <Button type="button" onClick={addTechnology} size="sm">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="px-3 py-1"
                        >
                          {tech}
                          <button
                            onClick={() => removeTechnology(index)}
                            className="ml-2 hover:text-destructive"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Risks */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    Riscos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Novo risco..."
                        value={newRisk}
                        onChange={(e) => setNewRisk(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && addRisk()}
                      />
                      <Button type="button" onClick={addRisk} size="sm">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {project.risks.map((risk, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-2 bg-muted/30 rounded-lg"
                        >
                          <span className="text-sm">{risk}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeRisk(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab: Requisitos */}
          <TabsContent value="requirements" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Functional Requirements */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Requisitos Funcionais</CardTitle>
                  <Dialog
                    open={isAddRequirementOpen}
                    onOpenChange={setIsAddRequirementOpen}
                  >
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Adicionar
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Novo Requisito Funcional</DialogTitle>
                        <DialogDescription>
                          Adicione um novo requisito funcional ao projeto
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label>Descrição</Label>
                          <Textarea
                            value={newRequirement.description || ""}
                            onChange={(e) =>
                              setNewRequirement({
                                ...newRequirement,
                                description: e.target.value,
                              })
                            }
                            placeholder="Descreva o requisito..."
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Prioridade</Label>
                          <Select
                            value={newRequirement.priority || "medium"}
                            onValueChange={(value: any) =>
                              setNewRequirement({
                                ...newRequirement,
                                priority: value,
                              })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Baixa</SelectItem>
                              <SelectItem value="medium">Média</SelectItem>
                              <SelectItem value="high">Alta</SelectItem>
                              <SelectItem value="critical">Crítica</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button
                          variant="outline"
                          onClick={() => setIsAddRequirementOpen(false)}
                        >
                          Cancelar
                        </Button>
                        <Button onClick={() => addRequirement("functional")}>
                          Adicionar
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {project.functionalRequirements.map((req) => (
                      <li key={req.id} className="flex items-start gap-3 group">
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
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            deleteRequirement("functional", req.id)
                          }
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Non-Functional Requirements */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Requisitos Não Funcionais</CardTitle>
                  <Button
                    size="sm"
                    onClick={() => setIsAddRequirementOpen(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Adicionar
                  </Button>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {project.nonFunctionalRequirements.map((req) => (
                      <li key={req.id} className="flex items-start gap-3 group">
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
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            deleteRequirement("non-functional", req.id)
                          }
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab: Entregas */}
          <TabsContent value="tasks" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Entregas e Tarefas</CardTitle>
                <Dialog open={isAddTaskOpen} onOpenChange={setIsAddTaskOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Nova Tarefa
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Nova Tarefa</DialogTitle>
                      <DialogDescription>
                        Adicione uma nova tarefa ao projeto
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label>Título</Label>
                        <Input
                          value={newTask.title || ""}
                          onChange={(e) =>
                            setNewTask({ ...newTask, title: e.target.value })
                          }
                          placeholder="Título da tarefa"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Descrição</Label>
                        <Textarea
                          value={newTask.description || ""}
                          onChange={(e) =>
                            setNewTask({
                              ...newTask,
                              description: e.target.value,
                            })
                          }
                          placeholder="Descreva a tarefa..."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Responsável</Label>
                        <Select
                          value={newTask.assignee || project.responsible}
                          onValueChange={(value) =>
                            setNewTask({ ...newTask, assignee: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value={project.responsible}>
                              {project.responsible}
                            </SelectItem>
                            {project.team.map((member) => (
                              <SelectItem key={member} value={member}>
                                {member}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Data de Entrega</Label>
                        <Input
                          type="date"
                          value={
                            newTask.dueDate
                              ? format(new Date(newTask.dueDate), "yyyy-MM-dd")
                              : format(new Date(), "yyyy-MM-dd")
                          }
                          onChange={(e) =>
                            setNewTask({ ...newTask, dueDate: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        variant="outline"
                        onClick={() => setIsAddTaskOpen(false)}
                      >
                        Cancelar
                      </Button>
                      <Button onClick={addTask}>Adicionar</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {project.tasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-border group"
                    >
                      <Select
                        value={task.status}
                        onValueChange={(value: any) =>
                          updateTaskStatus(task.id, value)
                        }
                      >
                        <SelectTrigger className="w-10 h-10 p-0 border-0">
                          <div
                            className={`p-2 rounded-full ${
                              task.status === "completed"
                                ? "bg-success/10"
                                : task.status === "in-progress"
                                  ? "bg-primary/10"
                                  : "bg-muted"
                            }`}
                          >
                            {task.status === "completed" ? (
                              <CheckCircle2 className="h-5 w-5 text-success" />
                            ) : task.status === "in-progress" ? (
                              <Clock className="h-5 w-5 text-primary" />
                            ) : (
                              <Circle className="h-5 w-5 text-muted-foreground" />
                            )}
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pendente</SelectItem>
                          <SelectItem value="in-progress">
                            Em Andamento
                          </SelectItem>
                          <SelectItem value="completed">Concluído</SelectItem>
                        </SelectContent>
                      </Select>

                      <div className="flex-1">
                        <Input
                          value={task.title}
                          onChange={(e) => {
                            const updated = {
                              ...project,
                              tasks: project.tasks.map((t) =>
                                t.id === task.id
                                  ? { ...t, title: e.target.value }
                                  : t,
                              ),
                            };
                            setProject(updated);
                          }}
                          className="font-medium border-0 p-0 h-7 focus-visible:ring-0"
                        />
                        <Textarea
                          value={task.description}
                          onChange={(e) => {
                            const updated = {
                              ...project,
                              tasks: project.tasks.map((t) =>
                                t.id === task.id
                                  ? { ...t, description: e.target.value }
                                  : t,
                              ),
                            };
                            setProject(updated);
                          }}
                          className="text-sm text-muted-foreground border-0 p-0 h-auto min-h-0 resize-none focus-visible:ring-0"
                          rows={1}
                        />
                      </div>

                      <div className="text-right text-sm">
                        <Select
                          value={task.assignee}
                          onValueChange={(value) => {
                            const updated = {
                              ...project,
                              tasks: project.tasks.map((t) =>
                                t.id === task.id
                                  ? { ...t, assignee: value }
                                  : t,
                              ),
                            };
                            setProject(updated);
                          }}
                        >
                          <SelectTrigger className="w-[120px] h-7">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value={project.responsible}>
                              {project.responsible}
                            </SelectItem>
                            {project.team.map((member) => (
                              <SelectItem key={member} value={member}>
                                {member}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Input
                          type="date"
                          value={format(new Date(task.dueDate), "yyyy-MM-dd")}
                          onChange={(e) => {
                            const updated = {
                              ...project,
                              tasks: project.tasks.map((t) =>
                                t.id === task.id
                                  ? { ...t, dueDate: new Date(e.target.value) }
                                  : t,
                              ),
                            };
                            setProject(updated);
                          }}
                          className="h-7 text-xs mt-1"
                        />
                      </div>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Confirmar exclusão
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              Tem certeza que deseja excluir esta tarefa? Esta
                              ação não pode ser desfeita.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => deleteTask(task.id)}
                            >
                              Excluir
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Cronograma */}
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

          {/* Tab: Equipe */}
          <TabsContent value="team" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Team */}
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
                      <div className="flex-1">
                        <Input
                          value={project.responsible}
                          onChange={(e) =>
                            setProject({
                              ...project,
                              responsible: e.target.value,
                            })
                          }
                          className="font-medium border-0 p-0 h-7 bg-transparent"
                        />
                        <p className="text-sm text-muted-foreground">
                          Responsável
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Novo membro..."
                          value={newTeamMember}
                          onChange={(e) => setNewTeamMember(e.target.value)}
                          onKeyPress={(e) =>
                            e.key === "Enter" && addTeamMember()
                          }
                        />
                        <Button type="button" onClick={addTeamMember} size="sm">
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      {project.team.map((member, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-3 rounded-lg border border-border group"
                        >
                          <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center font-semibold">
                            {member[0]}
                          </div>
                          <div className="flex-1">
                            <Input
                              value={member}
                              onChange={(e) => {
                                const newTeam = [...project.team];
                                newTeam[index] = e.target.value;
                                setProject({ ...project, team: newTeam });
                              }}
                              className="font-medium border-0 p-0 h-7 bg-transparent"
                            />
                            <p className="text-sm text-muted-foreground">
                              Membro da equipe
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeTeamMember(index)}
                            className="opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Stakeholders */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Partes Interessadas</CardTitle>
                  <Dialog
                    open={isAddStakeholderOpen}
                    onOpenChange={setIsAddStakeholderOpen}
                  >
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Adicionar
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Novo Stakeholder</DialogTitle>
                        <DialogDescription>
                          Adicione uma nova parte interessada ao projeto
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label>Nome</Label>
                          <Input
                            value={newStakeholder.name || ""}
                            onChange={(e) =>
                              setNewStakeholder({
                                ...newStakeholder,
                                name: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Cargo</Label>
                          <Input
                            value={newStakeholder.role || ""}
                            onChange={(e) =>
                              setNewStakeholder({
                                ...newStakeholder,
                                role: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Departamento</Label>
                          <Input
                            value={newStakeholder.department || ""}
                            onChange={(e) =>
                              setNewStakeholder({
                                ...newStakeholder,
                                department: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Email</Label>
                          <Input
                            type="email"
                            value={newStakeholder.email || ""}
                            onChange={(e) =>
                              setNewStakeholder({
                                ...newStakeholder,
                                email: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button
                          variant="outline"
                          onClick={() => setIsAddStakeholderOpen(false)}
                        >
                          Cancelar
                        </Button>
                        <Button onClick={addStakeholder}>Adicionar</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {project.stakeholders.map((stakeholder) => (
                      <div
                        key={stakeholder.id}
                        className="flex items-center gap-3 p-3 rounded-lg border border-border group"
                      >
                        <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center font-semibold text-accent-foreground">
                          {stakeholder.name[0]}
                        </div>
                        <div className="flex-1">
                          <Input
                            value={stakeholder.name}
                            onChange={(e) => {
                              const updated = {
                                ...project,
                                stakeholders: project.stakeholders.map((s) =>
                                  s.id === stakeholder.id
                                    ? { ...s, name: e.target.value }
                                    : s,
                                ),
                              };
                              setProject(updated);
                            }}
                            className="font-medium border-0 p-0 h-7 bg-transparent"
                          />
                          <div className="flex gap-2 text-sm">
                            <Input
                              value={stakeholder.role}
                              onChange={(e) => {
                                const updated = {
                                  ...project,
                                  stakeholders: project.stakeholders.map((s) =>
                                    s.id === stakeholder.id
                                      ? { ...s, role: e.target.value }
                                      : s,
                                  ),
                                };
                                setProject(updated);
                              }}
                              className="text-muted-foreground border-0 p-0 h-6 w-24 bg-transparent"
                            />
                            <span className="text-muted-foreground">•</span>
                            <Input
                              value={stakeholder.department}
                              onChange={(e) => {
                                const updated = {
                                  ...project,
                                  stakeholders: project.stakeholders.map((s) =>
                                    s.id === stakeholder.id
                                      ? { ...s, department: e.target.value }
                                      : s,
                                  ),
                                };
                                setProject(updated);
                              }}
                              className="text-muted-foreground border-0 p-0 h-6 w-32 bg-transparent"
                            />
                          </div>
                        </div>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Confirmar exclusão
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                Tem certeza que deseja remover este stakeholder?
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() =>
                                  deleteStakeholder(stakeholder.id)
                                }
                              >
                                Remover
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab: Versões */}
          <TabsContent value="versions" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Histórico de Versões
                </CardTitle>
                <Dialog
                  open={isAddVersionOpen}
                  onOpenChange={setIsAddVersionOpen}
                >
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Nova Versão
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Nova Versão</DialogTitle>
                      <DialogDescription>
                        Registre uma nova versão do projeto
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label>Versão</Label>
                        <Input
                          value={newVersion.version || ""}
                          onChange={(e) =>
                            setNewVersion({
                              ...newVersion,
                              version: e.target.value,
                            })
                          }
                          placeholder="Ex: 1.1.0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Notas</Label>
                        <Textarea
                          value={newVersion.notes || ""}
                          onChange={(e) =>
                            setNewVersion({
                              ...newVersion,
                              notes: e.target.value,
                            })
                          }
                          placeholder="Descrição da versão..."
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        variant="outline"
                        onClick={() => setIsAddVersionOpen(false)}
                      >
                        Cancelar
                      </Button>
                      <Button onClick={addVersion}>Adicionar</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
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
                          <Textarea
                            value={version.notes}
                            onChange={(e) => {
                              const updated = {
                                ...project,
                                versions: project.versions.map((v) =>
                                  v.id === version.id
                                    ? { ...v, notes: e.target.value }
                                    : v,
                                ),
                              };
                              setProject(updated);
                            }}
                            className="font-medium mb-2 border-0 p-0 h-auto resize-none"
                            rows={2}
                          />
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
