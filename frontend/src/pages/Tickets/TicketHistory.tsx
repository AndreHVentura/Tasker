import { CalendarDays, MapPin, Paperclip } from "lucide-react";
import { WorkspaceLayout } from "@/components/layout/WorkspaceLayout";
import { mockTickets } from "@/data/ticketMockData";
import { Ticket, ticketTypeLabel, TicketType } from "@/domain/ticket/Ticket.types";
import { TicketStatus, ticketStatusLabel } from "@/domain/ticket/TicketStatus";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const columns: TicketStatus[] = ["DONE", "IN_PROGRESS", "OPEN"];

const typeStyles: Record<TicketType, string> = {
  HARDWARE: "bg-[#ff3500] text-white",
  SOFTWARE: "bg-[#0094ff] text-white",
  NEW_SYSTEM: "bg-[#6900ff] text-white",
  SYSTEM_UPDATE: "bg-[#00ffca] text-tasker-black",
};

const statusStyles: Record<TicketStatus, string> = {
  OPEN: "bg-white/10 text-tasker-light",
  IN_PROGRESS: "bg-tasker-blue/25 text-white",
  PENDING: "bg-tasker-orange/20 text-tasker-orange",
  DONE: "bg-[#00ffca]/20 text-[#00ffca]",
};

function HistoryTicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <article className="rounded-[1.5rem] border border-white/10 bg-tasker-surface p-5 text-white shadow-sm transition-all hover:-translate-y-1 hover:border-tasker-orange/60 hover:bg-tasker-black">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-tasker-silver">{ticket.id}</span>
        <span className={cn("rounded-full px-3 py-1 text-xs font-bold", typeStyles[ticket.type])}>
          {ticketTypeLabel[ticket.type]}
        </span>
        <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", statusStyles[ticket.status])}>
          {ticketStatusLabel[ticket.status]}
        </span>
      </div>

      <h3 className="mt-3 text-base font-semibold text-white">{ticket.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-tasker-silver">{ticket.description}</p>

      <div className="mt-5 flex flex-wrap gap-4 text-xs text-tasker-silver">
        <span className="inline-flex items-center gap-1">
          <CalendarDays className="h-4 w-4" />
          {new Date(ticket.createdAt).toLocaleDateString("pt-BR")}
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-4 w-4" />
          {ticket.location} - {ticket.department}
        </span>
        <span className="inline-flex items-center gap-1">
          <Paperclip className="h-4 w-4" />
          {ticket.attachments.length} arquivo(s)
        </span>
      </div>
    </article>
  );
}

export default function TicketHistory() {
  const { user } = useAuth();
  const tickets = mockTickets.filter((ticket) => ticket.requesterId === user?.id);

  return (
    <WorkspaceLayout>
      <div className="space-y-7">
        <div>
          <h2 className="text-3xl font-semibold tracking-normal text-foreground">Historico</h2>
          <p className="mt-2 text-sm text-muted-foreground">Chamados solucionados, em atendimento e em espera.</p>
        </div>

        <div className="grid gap-5 xl:grid-cols-3">
          {columns.map((status) => {
            const statusTickets = tickets.filter((ticket) => ticket.status === status);
            return (
              <section key={status} className="min-h-80 rounded-[1.75rem] border border-white/10 bg-tasker-panel p-5 text-white shadow-sm">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-white">{ticketStatusLabel[status]}</h3>
                  <span className="rounded-full bg-tasker-black px-3 py-1 text-xs font-semibold text-white">
                    {statusTickets.length}
                  </span>
                </div>

                <div className="space-y-4">
                  {statusTickets.map((ticket) => (
                    <HistoryTicketCard key={ticket.id} ticket={ticket} />
                  ))}
                </div>

                {statusTickets.length === 0 && (
                  <p className="rounded-[1.25rem] border border-dashed border-tasker-silver/50 bg-tasker-surface p-5 text-sm text-tasker-silver">
                    Nenhum chamado nesta etapa.
                  </p>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </WorkspaceLayout>
  );
}
