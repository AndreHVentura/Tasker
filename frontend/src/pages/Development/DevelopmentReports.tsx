import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DevelopmentLayout } from "@/components/development/DevelopmentLayout";
import { StatCard } from "@/components/development/DevelopmentCards";
import { developmentProjects } from "@/data/developmentMockData";

export default function DevelopmentReports() {
  const active = developmentProjects.filter((project) => project.status === "ACTIVE").length;
  const completed = developmentProjects.filter((project) => project.status === "COMPLETED").length;
  const selected = developmentProjects[0];

  return (
    <DevelopmentLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">Relatorios</h2>
          <p className="mt-1 text-sm text-muted-foreground">Indicadores de projetos, sprints, prazo e atividade da equipe.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3"><StatCard label="Total de projetos" value={`${developmentProjects.length}`} detail="Projetos cadastrados" /><StatCard label="Em andamento" value={`${active}`} detail="Projetos ativos" /><StatCard label="Concluidos" value={`${completed}`} detail="Projetos finalizados" /></div>
        <section className="rounded-md border border-border bg-card p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><Badge>{selected.id}</Badge><h3 className="mt-2 text-xl font-semibold">{selected.title}</h3></div><Button>Exportar relatorio</Button></div>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <Chart title="Burndown das sprints" values={[8, 6, 5, 3, 1]} />
            <Chart title="Aproveitamento de prazo" values={[72, 80, 64, 88]} />
            <Chart title="Atividade por periodo" values={[1, 3, 2, 5, 2, 4]} />
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-md bg-muted p-4"><h4 className="font-semibold">Atividades por membro</h4><p className="mt-2 text-sm text-muted-foreground">Luana Costa: 7 · Andre Holanda: 5 · Eduardo Brito: 4</p></div>
            <div className="rounded-md bg-muted p-4"><h4 className="font-semibold">Problemas e impacto</h4><p className="mt-2 text-sm text-muted-foreground">{selected.risk} Impacto atual: medio, com mitigacao planejada para Sprint 3.</p></div>
          </div>
        </section>
      </div>
    </DevelopmentLayout>
  );
}

function Chart({ title, values }: { title: string; values: number[] }) {
  const max = Math.max(...values);
  return <div className="rounded-md border border-border p-4"><h4 className="font-semibold">{title}</h4><div className="mt-5 flex h-40 items-end gap-3 border-b border-l border-border px-3">{values.map((value, index) => <div key={`${title}-${index}`} className="flex flex-1 flex-col items-center gap-2"><span className="text-xs">{value}</span><div className="w-full rounded-t bg-primary" style={{ height: `${Math.max((value / max) * 120, 12)}px` }} /></div>)}</div></div>;
}
