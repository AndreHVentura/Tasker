import { Navigate, useParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DevelopmentLayout } from "@/components/development/DevelopmentLayout";
import { StatCard } from "@/components/development/DevelopmentCards";
import { developmentProjects } from "@/data/developmentMockData";

export default function DevelopmentProjectDetail() {
  const { projectId } = useParams();
  const project = developmentProjects.find((item) => item.id === projectId);
  if (!project) return <Navigate to="/development/projects" replace />;

  return (
    <DevelopmentLayout>
      <div className="space-y-6">
        <div>
          <div className="flex flex-wrap gap-2">
            <Badge>{project.status}</Badge>
            <Badge variant="secondary">{project.priority}</Badge>
            <Badge variant="outline">{project.visibility}</Badge>
          </div>
          <h2 className="mt-3 text-3xl font-semibold">{project.title}</h2>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{project.description}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="Prazo" value={new Date(project.endDate).toLocaleDateString("pt-BR")} detail={`${project.sprintCount} sprints de ${project.sprintWeeks} semanas`} />
          <StatCard label="Equipe" value={`${project.team.length} membros`} detail={project.team.join(", ")} />
          <StatCard label="Custo estimado" value={project.estimatedCost.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} detail={project.company} />
        </div>
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="flex h-auto flex-wrap justify-start">
            <TabsTrigger value="overview">Visao geral</TabsTrigger>
            <TabsTrigger value="requirements">Requisitos</TabsTrigger>
            <TabsTrigger value="schedule">Cronograma</TabsTrigger>
            <TabsTrigger value="team">Equipe</TabsTrigger>
            <TabsTrigger value="versions">Versao</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="grid gap-4 lg:grid-cols-2">
            <InfoCard title="Descricao detalhada" items={[project.objective, project.description]} />
            <InfoCard title="Tecnologias" items={project.technologies} badge />
            <div className="rounded-md border border-border bg-card p-5 shadow-sm">
              <h3 className="font-semibold">Triplice restricao</h3>
              <div className="mt-4 space-y-3">
                <Metric label="Custo" value={64} />
                <Metric label="Progresso" value={project.progress} />
                <Metric label="Escopo" value={project.scope} />
              </div>
            </div>
            <InfoCard title="Risco" items={[project.risk]} />
          </TabsContent>
          <TabsContent value="requirements" className="grid gap-4 lg:grid-cols-2">
            <InfoCard title="Requisitos funcionais" items={project.functionalRequirements} />
            <InfoCard title="Requisitos nao funcionais" items={project.nonFunctionalRequirements} />
            <div className="lg:col-span-2"><InfoCard title="User cases" items={project.useCases} /></div>
          </TabsContent>
          <TabsContent value="schedule"><Gantt projectId={project.id} /></TabsContent>
          <TabsContent value="team" className="grid gap-4 lg:grid-cols-2"><InfoCard title="Time de desenvolvimento" items={project.team} /><InfoCard title="Partes interessadas" items={project.stakeholders} /></TabsContent>
          <TabsContent value="versions"><InfoCard title="Historico de versoes" items={project.versions} /></TabsContent>
        </Tabs>
      </div>
    </DevelopmentLayout>
  );
}

function InfoCard({ title, items, badge = false }: { title: string; items: string[]; badge?: boolean }) {
  return (
    <div className="rounded-md border border-border bg-card p-5 shadow-sm">
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => badge ? <Badge key={item} variant="secondary">{item}</Badge> : <p key={item} className="w-full text-sm text-muted-foreground">{item}</p>)}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return <div><div className="mb-1 flex justify-between text-sm"><span>{label}</span><span>{value}%</span></div><Progress value={value} className="h-2" /></div>;
}

function Gantt({ projectId }: { projectId: string }) {
  const project = developmentProjects.find((item) => item.id === projectId)!;
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
      <div className="grid grid-cols-[280px_repeat(8,1fr)] border-b border-border bg-muted p-3 text-xs text-muted-foreground">
        <span>Tarefa</span>{["May 1", "May 6", "May 11", "May 16", "May 21", "May 26", "Jun 1", "Jun 6"].map((day) => <span key={day}>{day}</span>)}
      </div>
      {project.tasks.map((task, index) => (
        <div key={task.id} className="grid grid-cols-[280px_repeat(8,1fr)] items-center border-b border-border p-3 text-sm last:border-b-0">
          <span>{task.title} {task.id}</span>
          <div className="col-span-8 h-7 rounded bg-muted">
            <div className="h-7 rounded bg-primary/80 text-xs text-primary-foreground" style={{ marginLeft: `${(index % 4) * 9}%`, width: `${24 + index * 6}%` }}>{task.title}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
