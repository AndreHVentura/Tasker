import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { AlertCircle, CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  type: "completed" | "updated" | "created" | "alert";
  title: string;
  project: string;
  timestamp: Date;
}

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "completed",
    title: "Cadastro de clientes concluido",
    project: "Aussel CRM",
    timestamp: new Date("2026-05-20T14:30:00"),
  },
  {
    id: "2",
    type: "updated",
    title: "Permissoes de canal em desenvolvimento",
    project: "CHAT",
    timestamp: new Date("2026-05-18T10:00:00"),
  },
  {
    id: "3",
    type: "alert",
    title: "Roadmap aguardando validacao",
    project: "Portal 2.0",
    timestamp: new Date("2026-05-16T16:45:00"),
  },
  {
    id: "4",
    type: "created",
    title: "Plano de manutencao criado",
    project: "Aussel CRM",
    timestamp: new Date("2026-05-15T09:00:00"),
  },
];

const activityIcons = {
  completed: CheckCircle2,
  updated: Clock,
  created: Circle,
  alert: AlertCircle,
};

const activityColors = {
  completed: "text-success bg-success/10",
  updated: "text-primary bg-primary/10",
  created: "text-muted-foreground bg-muted",
  alert: "text-warning bg-warning/10",
};

export function RecentActivity() {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-card">
      <h3 className="font-semibold text-foreground mb-4">Atividade Recente</h3>
      <div className="space-y-4">
        {mockActivities.map((activity) => {
          const Icon = activityIcons[activity.type];
          return (
            <div key={activity.id} className="flex gap-3">
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                  activityColors[activity.type],
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {activity.title}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {activity.project}
                </p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {format(activity.timestamp, "dd MMM", { locale: ptBR })}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
