import { useMemo, useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarDays, CheckCircle2, Circle, Clock, Flag, ListChecks, Plus, Tags } from "lucide-react";
import { Project, Task, TaskStatus } from "@/types/project";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const columns: Array<{ status: TaskStatus; title: string; tone: string }> = [
  { status: "backlog", title: "Backlog", tone: "border-l-purple-500" },
  { status: "sprint-backlog", title: "Sprint backlog", tone: "border-l-blue-500" },
  { status: "in-progress", title: "Em andamento", tone: "border-l-amber-500" },
  { status: "review", title: "Em revisao", tone: "border-l-rose-500" },
  { status: "completed", title: "Entregue", tone: "border-l-emerald-500" },
];

const normalizeStatus = (status: Task["status"]): TaskStatus =>
  status === "pending" ? "backlog" : status;

interface ProjectWorkboardProps {
  project: Project;
  onChange: (tasks: Task[]) => void;
}

export function ProjectWorkboard({ project, onChange }: ProjectWorkboardProps) {
  const [draftTitle, setDraftTitle] = useState("");
  const [draftAssignee, setDraftAssignee] = useState(project.responsible);
  const [draftMilestone, setDraftMilestone] = useState("Proxima entrega");

  const collaborators = useMemo(
    () => Array.from(new Set([project.responsible, ...project.team])),
    [project.responsible, project.team],
  );

  const updateTask = (taskId: string, patch: Partial<Task>) => {
    onChange(
      project.tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              ...patch,
              completedAt:
                patch.status === "completed"
                  ? new Date()
                  : patch.status
                    ? undefined
                    : task.completedAt,
            }
          : task,
      ),
    );
  };

  const addTask = () => {
    if (!draftTitle.trim()) return;
    const now = new Date();
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: draftTitle.trim(),
      description: "Nova tarefa do backlog do projeto.",
      status: "backlog",
      assignee: draftAssignee,
      startDate: now,
      dueDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
      labels: ["Backlog"],
      badges: ["P2"],
      milestone: draftMilestone,
      sprint: "A planejar",
      area: "Projeto",
    };

    onChange([...project.tasks, newTask]);
    setDraftTitle("");
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-3 lg:grid-cols-[1fr_180px_180px_auto]">
            <Input
              value={draftTitle}
              onChange={(event) => setDraftTitle(event.target.value)}
              placeholder="Nova tarefa"
            />
            <Select value={draftAssignee} onValueChange={setDraftAssignee}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {collaborators.map((member) => (
                  <SelectItem key={member} value={member}>
                    {member}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              value={draftMilestone}
              onChange={(event) => setDraftMilestone(event.target.value)}
              placeholder="Milestone"
            />
            <Button onClick={addTask}>
              <Plus className="h-4 w-4 mr-2" />
              Adicionar
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="kanban" className="space-y-4">
        <TabsList>
          <TabsTrigger value="kanban">Kanban</TabsTrigger>
          <TabsTrigger value="list">Lista de tarefas</TabsTrigger>
          <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
        </TabsList>

        <TabsContent value="kanban">
          <div className="grid gap-4 xl:grid-cols-5">
            {columns.map((column) => {
              const tasks = project.tasks.filter((task) => normalizeStatus(task.status) === column.status);
              return (
                <Card key={column.status} className={cn("border-l-4", column.tone)}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center justify-between text-sm">
                      {column.title}
                      <Badge variant="outline">{tasks.length}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {tasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        collaborators={collaborators}
                        onUpdate={(patch) => updateTask(task.id, patch)}
                      />
                    ))}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="list">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-3">
                {project.tasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    collaborators={collaborators}
                    onUpdate={(patch) => updateTask(task.id, patch)}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roadmap">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {project.tasks
                  .slice()
                  .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                  .map((task) => (
                    <div key={task.id} className="grid gap-3 rounded-lg border p-4 lg:grid-cols-[180px_1fr_180px]">
                      <div className="text-sm text-muted-foreground">
                        <CalendarDays className="mb-2 h-4 w-4" />
                        {task.startDate && format(new Date(task.startDate), "dd MMM", { locale: ptBR })} -{" "}
                        {format(new Date(task.dueDate), "dd MMM yyyy", { locale: ptBR })}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-medium">{task.title}</h4>
                          <Badge variant="outline">{task.milestone || "Sem milestone"}</Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">{task.description}</p>
                        <TaskMeta task={task} />
                      </div>
                      <Select
                        value={normalizeStatus(task.status)}
                        onValueChange={(value) => updateTask(task.id, { status: value as TaskStatus })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {columns.map((column) => (
                            <SelectItem key={column.status} value={column.status}>
                              {column.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function TaskCard({
  task,
  collaborators,
  onUpdate,
}: {
  task: Task;
  collaborators: string[];
  onUpdate: (patch: Partial<Task>) => void;
}) {
  return (
    <div className="rounded-lg border bg-card p-3 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="text-sm font-medium">{task.title}</h4>
          <p className="mt-1 text-xs text-muted-foreground">{task.description}</p>
        </div>
        {normalizeStatus(task.status) === "completed" ? (
          <CheckCircle2 className="h-4 w-4 text-status-completed" />
        ) : normalizeStatus(task.status) === "in-progress" ? (
          <Clock className="h-4 w-4 text-status-in-progress" />
        ) : (
          <Circle className="h-4 w-4 text-muted-foreground" />
        )}
      </div>
      <TaskMeta task={task} />
      <div className="mt-3 grid gap-2">
        <Select
          value={normalizeStatus(task.status)}
          onValueChange={(value) => onUpdate({ status: value as TaskStatus })}
        >
          <SelectTrigger className="h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {columns.map((column) => (
              <SelectItem key={column.status} value={column.status}>
                {column.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={task.assignee} onValueChange={(value) => onUpdate({ assignee: value })}>
          <SelectTrigger className="h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {collaborators.map((member) => (
              <SelectItem key={member} value={member}>
                {member}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

function TaskRow({
  task,
  collaborators,
  onUpdate,
}: {
  task: Task;
  collaborators: string[];
  onUpdate: (patch: Partial<Task>) => void;
}) {
  return (
    <div className="grid gap-3 rounded-lg border p-3 lg:grid-cols-[1fr_180px_160px_160px]">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <ListChecks className="h-4 w-4 text-muted-foreground" />
          <h4 className="font-medium">{task.title}</h4>
          <Badge variant="outline">{task.milestone || "Sem milestone"}</Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{task.description}</p>
        <TaskMeta task={task} />
      </div>
      <Select value={normalizeStatus(task.status)} onValueChange={(value) => onUpdate({ status: value as TaskStatus })}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {columns.map((column) => (
            <SelectItem key={column.status} value={column.status}>
              {column.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={task.assignee} onValueChange={(value) => onUpdate({ assignee: value })}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {collaborators.map((member) => (
            <SelectItem key={member} value={member}>
              {member}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Input
        value={task.milestone || ""}
        onChange={(event) => onUpdate({ milestone: event.target.value })}
        placeholder="Milestone"
      />
    </div>
  );
}

function TaskMeta({ task }: { task: Task }) {
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      <Badge variant="secondary">
        <Flag className="mr-1 h-3 w-3" />
        {task.sprint || "Sem sprint"}
      </Badge>
      {task.badges?.map((badge) => (
        <Badge key={badge} variant="outline">
          {badge}
        </Badge>
      ))}
      {task.labels?.map((label) => (
        <Badge key={label} variant="outline">
          <Tags className="mr-1 h-3 w-3" />
          {label}
        </Badge>
      ))}
    </div>
  );
}
