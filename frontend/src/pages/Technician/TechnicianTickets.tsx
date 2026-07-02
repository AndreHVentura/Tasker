import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TechnicianLayout } from "@/components/technician/TechnicianLayout";
import { TechnicianTicketDialog } from "@/components/technician/TechnicianTicketDialog";
import { TechnicianTicketList } from "@/components/technician/TechnicianTicketList";
import { mockTickets } from "@/data/ticketMockData";
import { Ticket } from "@/domain/ticket/Ticket.types";

const supportTickets = mockTickets.filter((ticket) => ticket.type === "HARDWARE" || ticket.type === "SOFTWARE");

export default function TechnicianTickets() {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  function openTicket(ticket: Ticket) {
    setSelectedTicket(ticket);
    setDialogOpen(true);
  }

  return (
    <TechnicianLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Chamados</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Todos os chamados de hardware e software recebidos pelo suporte.
            </p>
          </div>
          <Button>Atribuir selecionados</Button>
        </div>

        <TechnicianTicketList tickets={supportTickets} onSelect={openTicket} />
      </div>
      <TechnicianTicketDialog ticket={selectedTicket} open={dialogOpen} onOpenChange={setDialogOpen} />
    </TechnicianLayout>
  );
}
