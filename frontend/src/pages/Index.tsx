import { Link } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { ProcessCard } from "@/components/dashboard/ProcessCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { ProjectsChart } from "@/components/charts/ProjectsChart";
import { PhaseChart } from "@/components/charts/PhaseChart";
import { Button } from "@/components/ui/button";
import { mockProcesses } from "@/data/mockData";
import { useProjects } from "@/contexts/ProjectContext";

const Index = () => {
  const { projects } = useProjects();
  const recentProjects = projects.slice(0, 3);
  const activeProcesses = mockProcesses.filter((process) => process.status !== "completed").slice(0, 4);

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Inicio</h1>
            <p className="text-muted-foreground mt-1">
              Acompanhamento rapido dos projetos, processos e atividades do TI
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <ProjectsChart />
          <PhaseChart />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">
                Projetos Recentes
              </h2>
              <Button variant="ghost" asChild>
                <Link to="/projects">Ver todos</Link>
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {recentProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          <RecentActivity />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">
              Processos Ativos
            </h2>
            <Button variant="ghost" asChild>
              <Link to="/processes">Ver todos</Link>
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {activeProcesses.map((process) => (
              <ProcessCard key={process.id} process={process} />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Index;
