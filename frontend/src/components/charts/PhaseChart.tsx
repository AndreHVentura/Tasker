import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { mockProjects } from "@/data/mockData";

const phaseLabels = {
  definition: "Definição",
  planning: "Planejamento",
  execution: "Execução",
  monitoring: "Monitoramento",
  control: "Controle",
  closure: "Encerramento",
};

const phaseOrder = [
  "definition",
  "planning",
  "execution",
  "monitoring",
  "control",
  "closure",
];

export function PhaseChart() {
  const phaseCounts = mockProjects.reduce((acc, project) => {
    acc[project.phase] = (acc[project.phase] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const data = phaseOrder.map((phase) => ({
    name: phaseLabels[phase as keyof typeof phaseLabels],
    projetos: phaseCounts[phase] || 0,
  }));

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-card">
      <h3 className="font-semibold text-foreground mb-4">
        Projetos por Fase do Ciclo de Vida
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
            <YAxis
              dataKey="name"
              type="category"
              width={100}
              stroke="hsl(var(--muted-foreground))"
              tick={{ fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
            />
            <Bar
              dataKey="projetos"
              fill="hsl(217, 91%, 50%)"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
