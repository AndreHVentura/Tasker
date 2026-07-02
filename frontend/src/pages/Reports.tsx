import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Clock,
  FolderKanban,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { MainLayout } from "@/components/layout/MainLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useProjects } from "@/contexts/ProjectContext";
import { Project } from "@/types/project";

const daysBetween = (startDate: Date, endDate: Date) => {
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();
  return Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
};

const monthLabels = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

const getProjectDuration = (project: Project) => {
  const endDate = project.status === "completed" ? project.endDate : project.updatedAt;
  return daysBetween(project.startDate, endDate);
};

const getPlannedDuration = (project: Project) => daysBetween(project.startDate, project.endDate);

const getProjectProgress = (project: Project) => {
  if (project.tasks.length === 0) return 0;
  const progressWeight = project.tasks.reduce((acc, task) => {
    const weightByStatus = {
      completed: 100,
      review: 80,
      "in-progress": 50,
      "sprint-backlog": 20,
      pending: 0,
      backlog: 0,
    };

    return acc + weightByStatus[task.status];
  }, 0);

  return Math.round(progressWeight / project.tasks.length);
};

const getProjectedDuration = (project: Project) => {
  if (project.status === "completed") return getProjectDuration(project);
  const progress = Math.max(5, getProjectProgress(project));
  const elapsed = getProjectDuration(project);
  return Math.round(elapsed / (progress / 100));
};

const getScheduleEfficiency = (project: Project) => {
  const planned = getPlannedDuration(project);
  const projected = getProjectedDuration(project);
  return Math.round((planned / Math.max(1, projected)) * 100);
};

const getScheduleStatus = (efficiency: number) => {
  if (efficiency >= 115) return "Prazo folgado";
  if (efficiency >= 90) return "Dentro da margem";
  if (efficiency >= 70) return "Revisar estimativa";
  return "Risco de capacidade";
};

export default function Reports() {
  const { projects } = useProjects();
  const completedOrActiveProjects = projects.filter(
    (project) => project.status === "completed" || project.status === "in-progress",
  );
  const averageDevelopmentDays = Math.round(
    completedOrActiveProjects.reduce((acc, project) => acc + getProjectDuration(project), 0) /
      Math.max(1, completedOrActiveProjects.length),
  );
  const teamMembers = Array.from(new Set(projects.flatMap((project) => [project.responsible, ...project.team])));
  const scheduleData = projects.map((project) => {
    const planned = getPlannedDuration(project);
    const projected = getProjectedDuration(project);
    const efficiency = getScheduleEfficiency(project);
    const variance = planned - projected;

    return {
      id: project.id,
      name: project.title,
      planned,
      projected,
      variance,
      efficiency,
      progress: getProjectProgress(project),
      status: getScheduleStatus(efficiency),
      teamSize: project.team.length + 1,
      isCompleted: project.status === "completed",
    };
  });
  const averageScheduleEfficiency = Math.round(
    scheduleData.reduce((acc, project) => acc + project.efficiency, 0) / Math.max(1, scheduleData.length),
  );
  const totalProblems = projects.reduce((acc, project) => acc + project.risks.length, 0);
  const highImpactProblems = projects.reduce(
    (acc, project) =>
      acc +
      project.risks.filter((risk) =>
        ["legado", "performance", "escopo", "dados", "adesao"].some((keyword) =>
          risk.toLowerCase().includes(keyword),
        ),
      ).length,
    0,
  );

  const durationData = projects.map((project) => ({
    name: project.title,
    dias: getProjectDuration(project),
    progresso: getProjectProgress(project),
  }));

  const demandByMonth = projects.reduce(
    (acc, project) => {
      const month = new Date(project.startDate).getMonth();
      acc[month].projetos += 1;
      acc[month].tarefas += project.tasks.length;
      return acc;
    },
    monthLabels.map((month) => ({ month, projetos: 0, tarefas: 0 })),
  );

  const busiestMonth = demandByMonth.reduce((best, item) =>
    item.projetos + item.tarefas > best.projetos + best.tarefas ? item : best,
  );
  const projectsNeedingReview = scheduleData.filter((project) => project.efficiency < 90).length;

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Relatorios</h1>
          <p className="text-muted-foreground mt-1">
            Indicadores para medir prazos, demanda, capacidade da equipe e impactos no ciclo dos projetos
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
          <StatCard title="Total de Projetos" value={projects.length} icon={FolderKanban} variant="primary" />
          <StatCard
            title="Em Andamento"
            value={projects.filter((project) => project.status === "in-progress").length}
            icon={Clock}
            variant="warning"
          />
          <StatCard
            title="Concluidos"
            value={projects.filter((project) => project.status === "completed").length}
            icon={CheckCircle2}
            variant="success"
          />
          <StatCard
            title="Tempo Medio"
            value={`${averageDevelopmentDays} dias`}
            icon={TrendingUp}
            variant="primary"
            description="base para estimar novos prazos"
          />
          <StatCard
            title="Equipe"
            value={teamMembers.length}
            icon={Users}
            variant="success"
            description={`${averageScheduleEfficiency}% de aproveitamento de prazo`}
          />
          <StatCard
            title="Problemas"
            value={totalProblems}
            icon={AlertTriangle}
            variant="destructive"
            description={`${highImpactProblems} com alto impacto potencial`}
          />
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Tempo de desenvolvimento por projeto
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={durationData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="dias" name="Dias de desenvolvimento" radius={[4, 4, 0, 0]}>
                      {durationData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={
                            entry.dias > averageDevelopmentDays
                              ? "hsl(var(--warning))"
                              : "hsl(var(--primary))"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Insights principais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Insight
                label="Prazo medio"
                value={`${averageDevelopmentDays} dias`}
                description="Use essa media como referencia inicial para estimativas futuras."
              />
              <Insight
                label="Maior demanda"
                value={busiestMonth.month}
                description={`${busiestMonth.projetos} projeto(s) iniciado(s) e ${busiestMonth.tarefas} tarefa(s) planejada(s).`}
              />
              <Insight
                label="Aproveitamento de prazo"
                value={`${averageScheduleEfficiency}%`}
                description={
                  averageScheduleEfficiency >= 90
                    ? "Os prazos atuais parecem compativeis com a capacidade registrada."
                    : "Os prazos estao pressionados; vale revisar estimativas ou capacidade da equipe."
                }
              />
              <Insight
                label="Projetos em atencao"
                value={`${projectsNeedingReview}`}
                description="Projetos com indicio de atraso ou necessidade de revisar prazo/equipe."
              />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Meses com maiores demandas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={demandByMonth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="projetos" name="Projetos iniciados" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="tarefas" name="Tarefas planejadas" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Aproveitamento de prazo da equipe</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {scheduleData.map((project) => {
                const progressValue = Math.min(140, project.efficiency);
                const varianceText =
                  project.variance > 0
                    ? `${project.variance} dias de folga`
                    : project.variance < 0
                      ? `${Math.abs(project.variance)} dias acima do prazo`
                      : "no limite do prazo";

                return (
                  <div key={project.id} className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium">{project.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Prazo: {project.planned} dias | {project.isCompleted ? "Realizado" : "Projetado"}:{" "}
                          {project.projected} dias | {varianceText}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {project.status}
                          {project.efficiency < 70
                            ? " - considerar reforco de equipe ou reducao de escopo."
                            : project.efficiency < 90
                              ? " - revisar prazo e estimativa antes de assumir novas demandas."
                              : " - prazo estimado coerente com a execucao atual."}
                        </p>
                      </div>
                      <Badge
                        variant={
                          project.efficiency >= 90
                            ? "outline"
                            : project.efficiency >= 70
                              ? "priority-medium"
                              : "destructive"
                        }
                      >
                        {project.efficiency}%
                      </Badge>
                    </div>
                    <Progress value={Math.min(100, progressValue)} className="h-2" />
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Problemas encontrados e impacto no projeto</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 lg:grid-cols-3">
              {projects.map((project) => (
                <div key={project.id} className="rounded-lg border p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-medium">{project.title}</h3>
                    <Badge variant={project.risks.length > 1 ? "destructive" : "outline"}>
                      {project.risks.length} risco(s)
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Impacto estimado: {project.risks.length > 1 ? "alto" : project.risks.length === 1 ? "medio" : "baixo"}
                  </p>
                  <div className="mt-3 space-y-2">
                    {project.risks.length > 0 ? (
                      project.risks.map((risk) => (
                        <div key={risk} className="flex gap-2 text-sm">
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                          <span>{risk}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">Nenhum problema registrado.</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}

function Insight({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
