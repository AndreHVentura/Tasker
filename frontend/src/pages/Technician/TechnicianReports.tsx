import { CalendarDays, Download, Filter, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TechnicianLayout } from "@/components/technician/TechnicianLayout";
import { mockTickets } from "@/data/ticketMockData";
import { ticketStatusLabel } from "@/domain/ticket/TicketStatus";

const reportItems = [
  { title: "Todos os chamados abertos", status: "OPEN" },
  { title: "Chamados criados recentemente", status: "OPEN" },
  { title: "Chamados completos", status: "DONE" },
  { title: "Chamados completos recentemente", status: "DONE" },
  { title: "Chamados pendentes", status: "PENDING" },
] as const;

export default function TechnicianReports() {
  const completed = mockTickets.filter((ticket) => ticket.status === "DONE").length;
  const open = mockTickets.filter((ticket) => ticket.status === "OPEN").length;
  const progress = mockTickets.filter((ticket) => ticket.status === "IN_PROGRESS").length;
  const pending = mockTickets.filter((ticket) => ticket.status === "PENDING").length;
  const bars = [
    { label: "Abertos", value: open, color: "bg-[#125ca2]" },
    { label: "Em andamento", value: progress, color: "bg-[#eac445]" },
    { label: "Pendentes", value: pending, color: "bg-red-500" },
    { label: "Completos", value: completed, color: "bg-green-600" },
  ];

  return (
    <TechnicianLayout>
      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-md border border-border bg-sidebar p-4 text-sidebar-foreground">
          <h2 className="text-xl font-semibold">Relatorios</h2>
          <p className="mt-6 text-xs font-semibold uppercase text-sidebar-foreground/60">Quick reports</p>
          <div className="mt-3 space-y-2">
            {reportItems.map((item) => (
              <button
                key={item.title}
                type="button"
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm hover:bg-sidebar-accent"
              >
                <span className="h-3 w-3 rounded-full border-2 border-sidebar-primary" />
                {item.title}
              </button>
            ))}
          </div>
        </aside>

        <section className="rounded-md border border-border bg-card shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Todos os chamados por estagio</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select defaultValue="ALL">
                <SelectTrigger className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Status: todos</SelectItem>
                  {Object.entries(ticketStatusLabel).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2">
                <CalendarDays className="h-4 w-4" />
                Data
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Exportar
              </Button>
              <Button className="gap-2">
                <Send className="h-4 w-4" />
                Enviar ao gestor
              </Button>
            </div>
          </div>

          <div className="p-6">
            <p className="text-sm font-semibold text-muted-foreground">Total {mockTickets.length} tasks</p>
            <div className="mt-8 grid h-80 grid-cols-4 items-end gap-6 border-b border-l border-border px-6">
              {bars.map((bar) => (
                <div key={bar.label} className="flex h-full flex-col justify-end gap-3">
                  <div className="text-center text-lg font-semibold">{bar.value}</div>
                  <div className={`${bar.color} mx-auto w-14 rounded-t-md`} style={{ height: `${Math.max(bar.value * 42, 16)}px` }} />
                  <p className="pb-3 text-center text-xs text-muted-foreground">{bar.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </TechnicianLayout>
  );
}
