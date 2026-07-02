import { Ticket } from "@/domain/ticket/Ticket.types";
import { ticketStatusLabel } from "@/domain/ticket/TicketStatus";

interface TechnicianTicketListProps {
  tickets: Ticket[];
  onSelect: (ticket: Ticket) => void;
}

export function TechnicianTicketList({ tickets, onSelect }: TechnicianTicketListProps) {
  return (
    <div className="overflow-x-auto rounded-md border border-border bg-card shadow-sm">
      <div className="grid grid-cols-[120px_minmax(140px,1fr)_2fr_150px] gap-3 border-b border-border bg-muted px-4 py-3 text-xs font-semibold uppercase text-muted-foreground">
        <span>ID</span>
        <span>Requerente</span>
        <span>Titulo</span>
        <span>Status</span>
      </div>
      {tickets.map((ticket) => (
        <button
          key={ticket.id}
          type="button"
          onClick={() => onSelect(ticket)}
          className="grid w-full grid-cols-[120px_minmax(140px,1fr)_2fr_150px] gap-3 border-b border-border px-4 py-3 text-left text-sm transition-colors last:border-b-0 hover:bg-muted/70"
        >
          <span className="font-semibold text-primary">{ticket.id}</span>
          <span>{ticket.requesterName}</span>
          <span className="font-medium">{ticket.title}</span>
          <span className="text-muted-foreground">{ticketStatusLabel[ticket.status]}</span>
        </button>
      ))}
    </div>
  );
}
