import { CalendarDays, MapPin, Paperclip } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Ticket, ticketTypeLabel } from "@/domain/ticket/Ticket.types";
import { ticketStatusLabel } from "@/domain/ticket/TicketStatus";
import { ticketBadgeStyle, ticketStatusStyles, ticketTypeStyles } from "@/domain/ticket/TicketTagStyles";
import { cn } from "@/lib/utils";

export function TicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <article className="rounded-md border border-border bg-card p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">{ticket.id}</span>
            <Badge variant="secondary" className={cn(ticketBadgeStyle, ticketTypeStyles[ticket.type])}>
              {ticketTypeLabel[ticket.type]}
            </Badge>
          </div>
          <h2 className="text-base font-semibold text-card-foreground">{ticket.title}</h2>
          <p className="line-clamp-2 text-sm text-muted-foreground">{ticket.description}</p>
        </div>
        <span className={cn(ticketBadgeStyle, ticketStatusStyles[ticket.status])}>
          {ticketStatusLabel[ticket.status]}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <CalendarDays className="h-4 w-4" />
          {new Date(ticket.createdAt).toLocaleDateString("pt-BR")}
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-4 w-4" />
          {ticket.location} · {ticket.department}
        </span>
        <span className="inline-flex items-center gap-1">
          <Paperclip className="h-4 w-4" />
          {ticket.attachments.length} arquivo(s)
        </span>
      </div>
    </article>
  );
}
