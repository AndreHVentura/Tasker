import { useState } from "react";
import { TechnicianLayout } from "@/components/technician/TechnicianLayout";
import { TechnicianTicketDialog } from "@/components/technician/TechnicianTicketDialog";
import { TechnicianTicketList } from "@/components/technician/TechnicianTicketList";
import { mockTickets } from "@/data/ticketMockData";
import { mockUsers } from "@/data/userMockData";
import { Ticket } from "@/domain/ticket/Ticket.types";
import { TicketStatus } from "@/domain/ticket/TicketStatus";

const supportTickets = mockTickets.filter((ticket) => ticket.type === "HARDWARE" || ticket.type === "SOFTWARE");
const technicians = mockUsers.filter((user) => user.role === "TECHNICIAN");

export default function TechnicianTickets() {
  const [tickets, setTickets] = useState<Ticket[]>(supportTickets);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  function openTicket(ticket: Ticket) {
    setSelectedTicket(ticket);
    setDialogOpen(true);
  }

  function assignTicket(ticketId: string, technicianId: string) {
    const technician = technicians.find((user) => user.id === technicianId);

    setTickets((currentTickets) =>
      currentTickets.map((ticket) => {
        if (ticket.id !== ticketId) return ticket;

        if (!technician) {
          return { ...ticket, assignedTo: undefined, assignedToName: undefined, status: "OPEN" };
        }

        return {
          ...ticket,
          assignedTo: technician.id,
          assignedToName: technician.name,
          status: ticket.status === "OPEN" ? "IN_PROGRESS" : ticket.status,
        };
      }),
    );

    setSelectedTicket((currentTicket) => {
      if (!currentTicket || currentTicket.id !== ticketId) return currentTicket;

      if (!technician) {
        return { ...currentTicket, assignedTo: undefined, assignedToName: undefined, status: "OPEN" };
      }

      return {
        ...currentTicket,
        assignedTo: technician.id,
        assignedToName: technician.name,
        status: currentTicket.status === "OPEN" ? "IN_PROGRESS" : currentTicket.status,
      };
    });
  }

  function changeTicketStatus(ticketId: string, status: TicketStatus) {
    setTickets((currentTickets) =>
      currentTickets.map((ticket) => (ticket.id === ticketId ? { ...ticket, status } : ticket)),
    );

    setSelectedTicket((currentTicket) => {
      if (!currentTicket || currentTicket.id !== ticketId) return currentTicket;
      return { ...currentTicket, status };
    });
  }

  return (
    <TechnicianLayout>
      <div className="space-y-6">
        <div>
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Chamados</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Todos os chamados de hardware e software recebidos pelo suporte.
            </p>
          </div>
        </div>

        <TechnicianTicketList
          tickets={tickets}
          onSelect={openTicket}
          onAssign={assignTicket}
          onStatusChange={changeTicketStatus}
          editableAssignee
          editableStatus
        />
      </div>
      <TechnicianTicketDialog ticket={selectedTicket} open={dialogOpen} onOpenChange={setDialogOpen} />
    </TechnicianLayout>
  );
}
