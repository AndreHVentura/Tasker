import { CalendarDays, MapPin, Paperclip } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Ticket, ticketTypeLabel } from "@/domain/ticket/Ticket.types";
import { ticketStatusLabel } from "@/domain/ticket/TicketStatus";

const statusVariant: Record<Ticket["status"], string> = {
  OPEN: "bg-[#ebd14d]/25 text-[#6d5a09] dark:bg-[#ebd14d]/20 dark:text-[#ebd14d]",
  IN_PROGRESS: "bg-[#125ca2]/12 text-[#0f4884] dark:bg-[#125ca2]/30 dark:text-[#d6e8f8]",
  PENDING: "bg-[#eac445]/20 text-[#0c3368] dark:bg-[#eac445]/20 dark:text-[#eac445]",
  DONE: "bg-[#0f4884]/12 text-[#0c3368] dark:bg-[#0f4884]/35 dark:text-[#eaf1f8]",
};

export function TicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <article className="rounded-md border border-border bg-card p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">{ticket.id}</span>
            <Badge variant="secondary">{ticketTypeLabel[ticket.type]}</Badge>
          </div>
          <h2 className="text-base font-semibold text-card-foreground">{ticket.title}</h2>
          <p className="line-clamp-2 text-sm text-muted-foreground">{ticket.description}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusVariant[ticket.status]}`}>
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
