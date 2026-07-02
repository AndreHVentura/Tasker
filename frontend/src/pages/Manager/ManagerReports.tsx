import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ManagerLayout } from "@/components/manager/ManagerLayout";
import { mockTickets } from "@/data/ticketMockData";
import { developmentProjects } from "@/data/developmentMockData";

export default function ManagerReports() {
  const [report, setReport] = useState("support");

  return (
    <ManagerLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Relatorios</h2>
            <p className="mt-1 text-sm text-muted-foreground">Analise suporte ou desenvolvimento em uma visao executiva.</p>
          </div>
          <Select value={report} onValueChange={setReport}>
            <SelectTrigger className="w-64"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="support">Relatorio de suporte</SelectItem><SelectItem value="development">Relatorio de desenvolvimento</SelectItem></SelectContent>
          </Select>
        </div>
        {report === "support" ? <SupportReport /> : <DevelopmentReport />}
      </div>
    </ManagerLayout>
  );
}

function SupportReport() {
  const done = mockTickets.filter((ticket) => ticket.status === "DONE").length;
  const progress = mockTickets.filter((ticket) => ticket.status === "IN_PROGRESS").length;
  const open = mockTickets.filter((ticket) => ticket.status === "OPEN").length;
  const hardware = mockTickets.filter((ticket) => ticket.type === "HARDWARE").length;
  const software = mockTickets.filter((ticket) => ticket.type === "SOFTWARE").length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4"><Kpi label="Total de chamados" value={mockTickets.length} /><Kpi label="Encerrados" value={done} /><Kpi label="Em andamento" value={progress} /><Kpi label="Em aberto" value={open} /></div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Insight title="Prazo medio" text="2,6 dias para conclusao de chamados." />
        <Insight title="Causa dos problemas" text="Rede instavel, falha de impressora e erros de upload concentram maior recorrencia." />
        <Insight title="Origem" text={`Hardware: ${hardware} · Software: ${software}`} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Breakdown title="Equipamentos com problemas" items={["Impressora: 1", "Rede: 1", "Desktop: 1"]} />
        <Breakdown title="Sistemas com maior falha" items={["Portal RH: 1", "ERP Corporativo: 1"]} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2"><Chart title="Meses com maiores demandas" values={[3, 6, 4, 8, 5]} /><Chart title="Aproveitamento da equipe" values={[68, 74, 82, 79]} /></div>
    </div>
  );
}

function DevelopmentReport() {
  const active = developmentProjects.filter((project) => project.status === "ACTIVE").length;
  const completed = developmentProjects.filter((project) => project.status === "COMPLETED").length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3"><Kpi label="Total de projetos" value={developmentProjects.length} /><Kpi label="Em andamento" value={active} /><Kpi label="Concluidos" value={completed} /></div>
      <div className="grid gap-4 lg:grid-cols-2"><Chart title="Distribuicao por status" values={[active, 1, completed]} /><Chart title="Distribuicao por fase" values={[1, 1, 2, 1]} /></div>
      <Insight title="Insights" text="Projetos em fase de desenvolvimento concentram maior atividade e maior risco de atraso por dependencia de integracao." />
      <div className="grid gap-4 lg:grid-cols-2"><Chart title="Atividade da equipe" values={[4, 7, 5, 8, 6]} /><Chart title="Aproveitamento de prazos" values={[72, 88, 64, 80]} /></div>
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: number }) {
  return <div className="rounded-md border border-border bg-card p-5 shadow-sm"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-2 text-3xl font-semibold">{value}</p></div>;
}

function Insight({ title, text }: { title: string; text: string }) {
  return <div className="rounded-md border border-border bg-card p-5 shadow-sm"><Badge>{title}</Badge><p className="mt-3 text-sm text-muted-foreground">{text}</p></div>;
}

function Breakdown({ title, items }: { title: string; items: string[] }) {
  return <div className="rounded-md border border-border bg-card p-5 shadow-sm"><h3 className="font-semibold">{title}</h3><div className="mt-4 space-y-2">{items.map((item) => <div key={item} className="rounded bg-muted px-3 py-2 text-sm">{item}</div>)}</div></div>;
}

function Chart({ title, values }: { title: string; values: number[] }) {
  const max = Math.max(...values);
  return <div className="rounded-md border border-border bg-card p-5 shadow-sm"><h3 className="font-semibold">{title}</h3><div className="mt-5 flex h-48 items-end gap-3 border-b border-l border-border px-3">{values.map((value, index) => <div key={`${title}-${index}`} className="flex flex-1 flex-col items-center gap-2"><span className="text-xs">{value}</span><div className="w-full rounded-t bg-primary" style={{ height: `${Math.max((value / max) * 150, 12)}px` }} /></div>)}</div></div>;
}
