import { GitBranch, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Process } from "@/types/project";
import { Badge } from "@/components/ui/badge";

interface ProcessCardProps {
  process: Process;
}

const statusLabels = {
  completed: "Concluído",
  "in-progress": "Em Andamento",
  pending: "Pendente",
  interrupted: "Interrompido",
};

export function ProcessCard({ process }: ProcessCardProps) {
  return (
    <div className="group flex items-center gap-4 rounded-lg border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md hover:border-primary/30 cursor-pointer">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
        <GitBranch className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-foreground truncate group-hover:text-primary transition-colors">
          {process.name}
        </h4>
        <p className="text-sm text-muted-foreground truncate">
          {process.description}
        </p>
      </div>
      <Badge variant={process.status}>{statusLabels[process.status]}</Badge>
      <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-all group-hover:opacity-100" />
    </div>
  );
}
