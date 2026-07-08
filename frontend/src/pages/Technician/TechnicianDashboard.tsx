import { useState } from "react";
import { AlertCircle, Clock, Inbox } from "lucide-react";
import { TechnicianLayout } from "@/components/technician/TechnicianLayout";
import { TechnicianTicketDialog } from "@/components/technician/TechnicianTicketDialog";
import { TechnicianTicketList } from "@/components/technician/TechnicianTicketList";
import { mockTickets } from "@/data/ticketMockData";
import { Ticket } from "@/domain/ticket/Ticket.types";
import { cn } from "@/lib/utils";

const supportTickets = mockTickets.filter((ticket) => ticket.type === "HARDWARE" || ticket.type === "SOFTWARE");

function KpiCard({
  icon: Icon,
  value,
  label,
  className,
  iconClassName,
}: {
  icon: typeof Inbox;
  value: number;
  label: string;
  className: string;
  iconClassName: string;
}) {
  return (
    <div className={cn("rounded-3xl border p-5 shadow-sm transition-transform hover:-translate-y-0.5", className)}>
      <div className={cn("mb-4 flex h-11 w-11 items-center justify-center rounded-2xl", iconClassName)}>
        <Icon className="h-6 w-6" />
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className="text-sm font-medium text-white/75">{label}</p>
    </div>
  );
}

function SectionTitle({
  icon: Icon,
  title,
  className,
  iconClassName,
}: {
  icon: typeof Inbox;
  title: string;
  className: string;
  iconClassName: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-3 rounded-2xl border bg-card px-3 py-2", className)}>
      <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", iconClassName)}>
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
  );
}

export default function TechnicianDashboard() {
  const [tickets, setTickets] = useState<Ticket[]>(supportTickets);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  function openTicket(ticket: Ticket) {
    setSelectedTicket(ticket);
    setDialogOpen(true);
  }

  const newTickets = tickets.filter((ticket) => ticket.status === "OPEN" && !ticket.assignedTo);
  const activeTickets = tickets.filter((ticket) => ticket.status === "IN_PROGRESS");
  const pendingTickets = tickets.filter((ticket) => ticket.status === "PENDING");

  return (
    <TechnicianLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Ambiente de trabalho</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Receba chamados de suporte, avalie detalhes e assuma atendimentos.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <KpiCard
            icon={Inbox}
            value={newTickets.length}
            label="Novos sem atribuicao"
            className="border-emerald-200 bg-[#303030]"
            iconClassName="bg-emerald-100 text-emerald-700"
          />
          <KpiCard
            icon={Clock}
            value={activeTickets.length}
            label="Chamados em andamento"
            className="border-orange-200 bg-[#303030]"
            iconClassName="bg-orange-100 text-orange-700"
          />
          <KpiCard
            icon={AlertCircle}
            value={pendingTickets.length}
            label="Chamados pendentes"
            className="border-red-200 bg-[#303030]"
            iconClassName="bg-red-100 text-red-700"
          />
        </div>

        <section className="space-y-3">
          <SectionTitle
            icon={Inbox}
            title="Chamados em aberto"
            className="border-emerald-300"
            iconClassName="bg-emerald-100 text-emerald-700"
          />
          <TechnicianTicketList tickets={newTickets} onSelect={openTicket} tone="green" />
        </section>

        <section className="space-y-3">
          <SectionTitle
            icon={Clock}
            title="Chamados em andamento"
            className="border-yellow-300"
            iconClassName="bg-orange-100 text-orange-700"
          />
          <TechnicianTicketList tickets={activeTickets} onSelect={openTicket} tone="orange" />
        </section>

        <section className="space-y-3">
          <SectionTitle
            icon={AlertCircle}
            title="Chamados pendentes"
            className="border-red-300"
            iconClassName="bg-red-100 text-red-700"
          />
          <TechnicianTicketList tickets={pendingTickets} onSelect={openTicket} tone="red" />
        </section>
      </div>
      <TechnicianTicketDialog ticket={selectedTicket} open={dialogOpen} onOpenChange={setDialogOpen} />
    </TechnicianLayout>
  );
}
