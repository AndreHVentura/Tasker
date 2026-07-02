import { useState } from "react";
import { Clock, Inbox, Wrench } from "lucide-react";
import { TechnicianLayout } from "@/components/technician/TechnicianLayout";
import { TechnicianTicketDialog } from "@/components/technician/TechnicianTicketDialog";
import { TechnicianTicketList } from "@/components/technician/TechnicianTicketList";
import { mockTickets } from "@/data/ticketMockData";
import { Ticket } from "@/domain/ticket/Ticket.types";

const supportTickets = mockTickets.filter((ticket) => ticket.type === "HARDWARE" || ticket.type === "SOFTWARE");

export default function TechnicianDashboard() {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  function openTicket(ticket: Ticket) {
    setSelectedTicket(ticket);
    setDialogOpen(true);
  }

  const newTickets = supportTickets.filter((ticket) => ticket.status === "OPEN" && !ticket.assignedTo);
  const activeTickets = supportTickets.filter((ticket) => ticket.status === "IN_PROGRESS");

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
          <div className="rounded-md border border-border bg-card p-5 shadow-sm">
            <Inbox className="mb-3 h-6 w-6 text-primary" />
            <p className="text-3xl font-semibold">{newTickets.length}</p>
            <p className="text-sm text-muted-foreground">Novos sem atribuicao</p>
          </div>
          <div className="rounded-md border border-border bg-card p-5 shadow-sm">
            <Clock className="mb-3 h-6 w-6 text-primary" />
            <p className="text-3xl font-semibold">{activeTickets.length}</p>
            <p className="text-sm text-muted-foreground">Chamados em andamento</p>
          </div>
          <div className="rounded-md border border-border bg-card p-5 shadow-sm">
            <Wrench className="mb-3 h-6 w-6 text-primary" />
            <p className="text-3xl font-semibold">{supportTickets.length}</p>
            <p className="text-sm text-muted-foreground">Chamados de suporte</p>
          </div>
        </div>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Chamados novos recentes</h3>
          <TechnicianTicketList tickets={newTickets} onSelect={openTicket} />
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Chamados em andamento</h3>
          <TechnicianTicketList tickets={activeTickets} onSelect={openTicket} />
        </section>
      </div>
      <TechnicianTicketDialog ticket={selectedTicket} open={dialogOpen} onOpenChange={setDialogOpen} />
    </TechnicianLayout>
  );
}
