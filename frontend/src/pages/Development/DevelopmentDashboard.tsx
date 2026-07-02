import { Link } from "react-router-dom";
import { Activity, CheckCircle2, GitBranch, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DevelopmentLayout } from "@/components/development/DevelopmentLayout";
import { ProjectCard } from "@/components/development/DevelopmentCards";
import { developmentProcesses, developmentProjects } from "@/data/developmentMockData";
import { useAuth } from "@/hooks/useAuth";

export default function DevelopmentDashboard() {
  const { user } = useAuth();
  const canCreate = user?.role === "OWNER" || user?.role === "MANAGER";

  return (
    <DevelopmentLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Inicio</h2>
            <p className="mt-1 text-sm text-muted-foreground">Projetos recentes, atividades e processos ativos.</p>
          </div>
          {canCreate && (
            <Button asChild className="gap-2">
              <Link to="/development/projects/new">
                <PlusCircle className="h-4 w-4" />
                Novo projeto
              </Link>
            </Button>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="space-y-3">
            <h3 className="text-lg font-semibold">Projetos recentes</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {developmentProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
          <aside className="rounded-md border border-border bg-card p-5 shadow-sm">
            <h3 className="font-semibold">Atividades recentes</h3>
            <div className="mt-4 space-y-4">
              {["Task inserida no backlog", "Processo iniciado", "Atividade concluida"].map((activity, index) => (
                <div key={activity} className="flex gap-3">
                  {index === 2 ? <CheckCircle2 className="h-5 w-5 text-green-600" /> : <Activity className="h-5 w-5 text-primary" />}
                  <div>
                    <p className="text-sm font-medium">{activity}</p>
                    <p className="text-xs text-muted-foreground">Tasker Atendimento Integrado</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Processos ativos recentes</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {developmentProcesses.map((process) => (
              <Link key={process.id} to={`/development/processes/${process.id}`} className="rounded-md border border-border bg-card p-5 shadow-sm hover:bg-muted/50">
                <GitBranch className="mb-3 h-6 w-6 text-primary" />
                <h4 className="font-semibold">{process.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{process.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </DevelopmentLayout>
  );
}
