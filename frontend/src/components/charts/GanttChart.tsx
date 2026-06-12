import { useMemo } from "react";
import { format, differenceInDays, addDays, startOfMonth, endOfMonth, eachMonthOfInterval, isWithinInterval } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Task } from "@/types/project";
import { cn } from "@/lib/utils";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { CheckCircle2, Clock, Circle } from "lucide-react";

interface GanttChartProps {
  tasks: Task[];
  startDate: Date;
  endDate: Date;
}

const statusConfig = {
  completed: {
    color: "bg-status-completed",
    icon: CheckCircle2,
    label: "Concluída",
  },
  "in-progress": {
    color: "bg-status-in-progress",
    icon: Clock,
    label: "Em Andamento",
  },
  pending: {
    color: "bg-status-pending",
    icon: Circle,
    label: "Pendente",
  },
  backlog: {
    color: "bg-status-pending",
    icon: Circle,
    label: "Backlog",
  },
  "sprint-backlog": {
    color: "bg-status-in-progress",
    icon: Circle,
    label: "Sprint backlog",
  },
  review: {
    color: "bg-status-interrupted",
    icon: Clock,
    label: "Em revisao",
  },
};

export function GanttChart({ tasks, startDate, endDate }: GanttChartProps) {
  const { months, totalDays, dayWidth } = useMemo(() => {
    const projectStart = startOfMonth(startDate);
    const projectEnd = endOfMonth(endDate);
    const months = eachMonthOfInterval({ start: projectStart, end: projectEnd });
    const totalDays = differenceInDays(projectEnd, projectStart) + 1;
    const dayWidth = 4; // pixels per day

    return { months, totalDays, dayWidth, projectStart, projectEnd };
  }, [startDate, endDate]);

  const projectStart = startOfMonth(startDate);

  const getTaskPosition = (task: Task) => {
    // Task starts from project start date and ends at due date
    const taskStart = startDate;
    const taskEnd = task.dueDate;
    
    const startOffset = Math.max(0, differenceInDays(taskStart, projectStart));
    const duration = differenceInDays(taskEnd, taskStart) + 1;
    
    return {
      left: startOffset * dayWidth,
      width: Math.max(duration * dayWidth, 20), // minimum width
    };
  };

  const getCompletedWidth = (task: Task) => {
    if (task.status === "completed" && task.completedAt) {
      const taskStart = startDate;
      const completedDays = differenceInDays(task.completedAt, taskStart) + 1;
      const totalDays = differenceInDays(task.dueDate, taskStart) + 1;
      return Math.min(100, (completedDays / totalDays) * 100);
    }
    if (task.status === "completed") return 100;
    if (task.status === "in-progress") return 50;
    return 0;
  };

  const todayOffset = useMemo(() => {
    const today = new Date();
    if (isWithinInterval(today, { start: projectStart, end: endOfMonth(endDate) })) {
      return differenceInDays(today, projectStart) * dayWidth;
    }
    return null;
  }, [projectStart, endDate, dayWidth]);

  if (tasks.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-muted-foreground">
        Nenhuma tarefa cadastrada
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Legend */}
      <div className="flex items-center gap-6 text-sm">
        {Object.entries(statusConfig).map(([status, config]) => (
          <div key={status} className="flex items-center gap-2">
            <div className={cn("h-3 w-3 rounded", config.color)} />
            <span className="text-muted-foreground">{config.label}</span>
          </div>
        ))}
        <div className="flex items-center gap-2">
          <div className="h-full w-0.5 bg-destructive" style={{ height: 12 }} />
          <span className="text-muted-foreground">Hoje</span>
        </div>
      </div>

      <ScrollArea className="w-full">
        <div className="min-w-max">
          {/* Header - Months */}
          <div className="flex border-b border-border">
            <div className="w-64 shrink-0 p-3 font-medium text-sm text-muted-foreground bg-muted/50">
              Tarefa
            </div>
            <div className="flex">
              {months.map((month, idx) => {
                const daysInMonth = differenceInDays(
                  endOfMonth(month),
                  startOfMonth(month)
                ) + 1;
                return (
                  <div
                    key={idx}
                    className="border-l border-border px-2 py-3 text-center text-sm font-medium bg-muted/50"
                    style={{ width: daysInMonth * dayWidth }}
                  >
                    {format(month, "MMM yyyy", { locale: ptBR })}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tasks */}
          <div className="relative">
            {/* Today line */}
            {todayOffset !== null && (
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-destructive z-10"
                style={{ left: 256 + todayOffset }}
              />
            )}

            {tasks.map((task, idx) => {
              const position = getTaskPosition(task);
              const taskStatus = task.status === "pending" ? "backlog" : task.status;
              const StatusIcon = statusConfig[taskStatus].icon;

              return (
                <div
                  key={task.id}
                  className={cn(
                    "flex border-b border-border",
                    idx % 2 === 0 ? "bg-background" : "bg-muted/20"
                  )}
                >
                  {/* Task name */}
                  <div className="w-64 shrink-0 p-3 flex items-center gap-2">
                    <StatusIcon className={cn(
                      "h-4 w-4",
                      task.status === "completed" && "text-status-completed",
                      task.status === "in-progress" && "text-status-in-progress",
                      task.status === "pending" && "text-muted-foreground"
                    )} />
                    <span className="text-sm truncate">{task.title}</span>
                  </div>

                  {/* Timeline */}
                  <div
                    className="relative h-12 flex items-center"
                    style={{ width: totalDays * dayWidth }}
                  >
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "absolute h-6 rounded-md cursor-pointer transition-all hover:opacity-80",
                            statusConfig[taskStatus].color
                          )}
                          style={{
                            left: position.left,
                            width: position.width,
                          }}
                        >
                          {/* Progress bar inside */}
                          <div
                            className="h-full rounded-md bg-foreground/20"
                            style={{ width: `${getCompletedWidth(task)}%` }}
                          />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="max-w-xs">
                        <div className="space-y-1">
                          <p className="font-medium">{task.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {task.description}
                          </p>
                          <div className="flex items-center gap-2 text-xs">
                            <span>Prazo: {format(task.dueDate, "dd/MM/yyyy")}</span>
                            {task.completedAt && (
                              <span className="text-status-completed">
                                Concluída: {format(task.completedAt, "dd/MM/yyyy")}
                              </span>
                            )}
                          </div>
                          <p className="text-xs">Responsável: {task.assignee}</p>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
