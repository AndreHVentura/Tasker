import { Navigate, useParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { DevelopmentLayout } from "@/components/development/DevelopmentLayout";
import { developmentDocs, developmentProjects } from "@/data/developmentMockData";

export default function DevelopmentDocumentationDetail() {
  const { docId } = useParams();
  const doc = developmentDocs.find((item) => item.id === docId);
  const project = developmentProjects.find((item) => item.id === doc?.projectId);
  if (!doc || !project) return <Navigate to="/development/documentation" replace />;

  return (
    <DevelopmentLayout>
      <div className="space-y-6">
        <div>
          <div className="flex flex-wrap gap-2"><Badge>{doc.status}</Badge><Badge variant="secondary">{doc.sprint}</Badge><Badge variant="outline">{doc.version}</Badge></div>
          <h2 className="mt-3 text-3xl font-semibold">{doc.title}</h2>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{doc.description}</p>
          <div className="mt-4 max-w-xl"><div className="mb-1 flex justify-between text-sm"><span>Progresso</span><span>{project.progress}%</span></div><Progress value={project.progress} className="h-2" /></div>
          <div className="mt-4 flex flex-wrap gap-2">{project.technologies.map((tech) => <Badge key={tech} variant="secondary">{tech}</Badge>)}</div>
        </div>
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="flex h-auto flex-wrap justify-start"><TabsTrigger value="overview">Visao geral</TabsTrigger><TabsTrigger value="endpoints">Endpoints</TabsTrigger><TabsTrigger value="details">Detalhes</TabsTrigger></TabsList>
          <TabsContent value="overview" className="grid gap-4 lg:grid-cols-3"><DocCard title="Visao geral" items={[doc.overview]} /><DocCard title="Execucao" items={doc.execution} code /><DocCard title="Product backlog e sprints" items={project.tasks.map((task) => `${task.title} ${task.id}`)} /></TabsContent>
          <TabsContent value="endpoints" className="grid gap-4 lg:grid-cols-2"><DocCard title="Endpoints" items={doc.endpoints} code /><DocCard title="Comandos SQL" items={doc.sqlCommands} code /></TabsContent>
          <TabsContent value="details" className="grid gap-4 lg:grid-cols-2"><DocCard title="Arquitetura e infraestrutura" items={["React + API Node.js", "PostgreSQL transacional", "MongoDB para documentos"]} /><DocCard title="Estrutura e banco de dados" items={["frontend/src/domain", "backend/src/modules", "projects(id, title, status)", "tasks(id, project_id, status)"]} code /></TabsContent>
        </Tabs>
      </div>
    </DevelopmentLayout>
  );
}

function DocCard({ title, items, code = false }: { title: string; items: string[]; code?: boolean }) {
  return <div className="rounded-md border border-border bg-card p-5 shadow-sm"><h3 className="font-semibold">{title}</h3><div className="mt-4 space-y-2">{items.map((item) => code ? <code key={item} className="block rounded bg-muted px-3 py-2 text-sm">{item}</code> : <p key={item} className="text-sm text-muted-foreground">{item}</p>)}</div></div>;
}
