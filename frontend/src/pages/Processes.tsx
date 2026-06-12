import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Plus, Search, GitBranch, FolderKanban } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProcesses } from "@/contexts/ProcessContext";
import { useProjects } from "@/contexts/ProjectContext";
import { Process } from "@/types/project";

const statusLabels = {
  completed: { label: "Concluído", color: "bg-green-100 text-green-700" },
  "in-progress": { label: "Em Andamento", color: "bg-blue-100 text-blue-700" },
  pending: { label: "Pendente", color: "bg-yellow-100 text-yellow-700" },
  interrupted: { label: "Interrompido", color: "bg-red-100 text-red-700" },
};

const statusOptions = [
  { value: "all", label: "Todos os Status" },
  { value: "completed", label: "Concluído" },
  { value: "in-progress", label: "Em Andamento" },
  { value: "pending", label: "Pendente" },
  { value: "interrupted", label: "Interrompido" },
];

export default function Processes() {
  const navigate = useNavigate();
  const { processes } = useProcesses();
  const { projects } = useProjects();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [projectFilter, setProjectFilter] = useState<string>("all");

  const filteredProcesses = processes.filter((process) => {
    const matchesSearch =
      process.name.toLowerCase().includes(search.toLowerCase()) ||
      process.description.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || process.status === statusFilter;

    const matchesProject =
      projectFilter === "all" || process.projectId === projectFilter;

    return matchesSearch && matchesStatus && matchesProject;
  });

  const getProjectName = (projectId?: string) => {
    if (!projectId) return "Sem projeto";
    const project = projects.find((p) => p.id === projectId);
    return project ? project.title : "Projeto não encontrado";
  };

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Processos</h1>
            <p className="text-muted-foreground mt-1">
              Visualize os processos mapeados para seus projetos
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 p-4 rounded-xl border border-border bg-card">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar processos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={projectFilter} onValueChange={setProjectFilter}>
              <SelectTrigger className="w-[220px]">
                <SelectValue placeholder="Filtrar por projeto" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Projetos</SelectItem>
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results */}
        <div className="text-sm text-muted-foreground">
          {filteredProcesses.length} processo(s) encontrado(s)
        </div>

        {/* Processes List */}
        {filteredProcesses.length > 0 ? (
          <div className="grid gap-4">
            {filteredProcesses.map((process) => {
              const status = statusLabels[process.status];
              return (
                <Card
                  key={process.id}
                  className="cursor-pointer hover:shadow-md transition-all"
                  onClick={() => navigate(`/processes/${process.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <GitBranch className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{process.name}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {process.description}
                          </p>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <FolderKanban className="h-3 w-3" />
                              {getProjectName(process.projectId)}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge className={status.color}>{status.label}</Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-4">
              <GitBranch className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">
              Nenhum processo encontrado
            </h3>
            <p className="text-muted-foreground mt-1">
              Comece criando seu primeiro processo
            </p>
            <Button asChild className="mt-4">
              <Link to="/processes/new">
                <Plus className="mr-2 h-4 w-4" />
                Criar Processo
              </Link>
            </Button>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
