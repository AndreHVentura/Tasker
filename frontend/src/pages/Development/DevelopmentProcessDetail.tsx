import { Navigate, useParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DevelopmentLayout } from "@/components/development/DevelopmentLayout";
import { StatCard } from "@/components/development/DevelopmentCards";
import { developmentProcesses, developmentProjects } from "@/data/developmentMockData";
import { taskStageLabel } from "@/domain/development/Development.types";

const stageColors = {
  BACKLOG: "border-purple-500",
  SPRINT_BACKLOG: "border-blue-500",
  IN_PROGRESS: "border-[#eac445]",
  IN_REVIEW: "border-red-500",
  DONE: "border-green-600",
};

export default function DevelopmentProcessDetail() {
  const { processId } = useParams();
  const process = developmentProcesses.find((item) => item.id === processId);
  const project = developmentProjects.find((item) => item.id === process?.projectId);
  if (!process || !project) return <Navigate to="/development/processes" replace />;

  return (
    <DevelopmentLayout>
      <div className="space-y-6">
        <div>
          <Badge>{process.id}</Badge>
          <h2 className="mt-3 text-3xl font-semibold">{process.title}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{process.description}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="Criado em" value={new Date(process.createdAt).toLocaleDateString("pt-BR")} detail="Data de criacao" />
          <StatCard label="Ultima atualizacao" value={new Date(process.updatedAt).toLocaleDateString("pt-BR")} detail="Mudancas recentes" />
          <StatCard label="Projeto vinculado" value={project.id} detail={project.title} />
        </div>
        <section className="rounded-md border border-border bg-card p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between"><h3 className="font-semibold">Backlog</h3><Button>Criar tarefa</Button></div>
          <div className="grid gap-3 lg:grid-cols-5">
            {Object.entries(taskStageLabel).map(([stage, label]) => (
              <div key={stage} className={`min-h-56 rounded-md border-t-4 ${stageColors[stage as keyof typeof stageColors]} bg-muted/40 p-3`}>
                <h4 className="text-sm font-semibold">{label}</h4>
                <div className="mt-3 space-y-2">
                  {project.tasks.filter((task) => task.stage === stage).map((task) => (
                    <div key={task.id} className="rounded-md border border-border bg-card p-3 text-sm shadow-sm">
                      <p className="font-medium">{task.title}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{task.id} · {task.assignee}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <h4 className="mb-3 font-semibold">Lista de tarefas</h4>
            <Table><TableHeader><TableRow><TableHead>Titulo</TableHead><TableHead>Labels</TableHead><TableHead>Sprint</TableHead><TableHead>Assignee</TableHead><TableHead>Funcao</TableHead></TableRow></TableHeader><TableBody>{project.tasks.map((task) => <TableRow key={task.id}><TableCell>{task.title} {task.id}</TableCell><TableCell>{task.labels.join(", ")}</TableCell><TableCell>{task.sprint}</TableCell><TableCell>{task.assignee}</TableCell><TableCell>{task.role}</TableCell></TableRow>)}</TableBody></Table>
          </div>
          <div className="mt-6 rounded-md bg-muted p-4"><h4 className="font-semibold">Roadmap</h4><p className="mt-2 text-sm text-muted-foreground">Sprint 1: Fundacao · Sprint 2: Desenvolvimento funcional · Sprint 3: Testes e entrega.</p></div>
        </section>
        <DiagramSection title="Mapeamento" items={["Fluxograma do projeto", "Diagrama BPMN", "Fluxograma de sistema"]} />
        <DiagramSection title="UML" items={["Caso de uso", "Classe", "Sequencia"]} />
      </div>
    </DevelopmentLayout>
  );
}

function DiagramSection({ title, items }: { title: string; items: string[] }) {
  return <section className="rounded-md border border-border bg-card p-5 shadow-sm"><h3 className="font-semibold">{title}</h3><div className="mt-4 grid gap-4 md:grid-cols-3">{items.map((item) => <div key={item} className="flex min-h-36 items-center justify-center rounded-md border border-dashed border-border bg-muted/40 text-sm text-muted-foreground">{item}</div>)}</div></section>;
}
