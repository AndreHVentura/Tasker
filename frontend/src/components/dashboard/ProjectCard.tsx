import { Link } from "react-router-dom";
import { Calendar, Users, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Project } from "@/types/project";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
}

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

export function ProjectCard({ project }: ProjectCardProps) {
  const completedTasks = project.tasks.filter((t) => t.status === "completed").length;
  const totalTasks = project.tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <Link
      to={`/projects/${project.id}`}
      className="group block rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-elevated hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          {/* Header */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={project.status}>{statusLabels[project.status]}</Badge>
            <Badge variant={`priority-${project.priority}` as any}>
              {priorityLabels[project.priority]}
            </Badge>
            <Badge variant={project.company.toLowerCase() as any}>
              {project.company}
            </Badge>
          </div>

          {/* Title */}
          <div>
            <p className="text-xs text-muted-foreground mb-1">
              {project.projectNumber}
            </p>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {project.objective}
          </p>

          {/* Progress */}
          {totalTasks > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Progresso</span>
                <span className="font-medium text-foreground">
                  {completedTasks}/{totalTasks} tarefas
                </span>
              </div>
              <Progress value={progress} className="h-1.5" />
            </div>
          )}

          {/* Meta */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {format(new Date(project.endDate), "dd MMM yyyy", { locale: ptBR })}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              <span>{project.team.length + 1} membros</span>
            </div>
          </div>
        </div>

        {/* Arrow */}
        <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
