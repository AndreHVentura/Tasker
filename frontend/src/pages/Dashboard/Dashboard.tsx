import { useState } from "react";
import {
  CalendarDays,
  Grid3X3,
  List,
  MapPin,
  Paperclip,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WorkspaceLayout } from "@/components/layout/WorkspaceLayout";
import { mockTickets } from "@/data/ticketMockData";
import { Ticket, ticketTypeLabel, TicketType } from "@/domain/ticket/Ticket.types";
import { ticketStatusLabel } from "@/domain/ticket/TicketStatus";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

type ViewMode = "gallery" | "list";

const typeStyles: Record<TicketType, string> = {
  HARDWARE: "bg-[#ff3500] text-white",
  SOFTWARE: "bg-[#0094ff] text-white",
  NEW_SYSTEM: "bg-[#6900ff] text-white",
  SYSTEM_UPDATE: "bg-[#00ffca] text-tasker-black",
};

const statusStyles: Record<Ticket["status"], string> = {
  OPEN: "bg-white/10 text-tasker-light",
  IN_PROGRESS: "bg-tasker-blue/25 text-white",
  PENDING: "bg-tasker-orange/20 text-tasker-orange",
  DONE: "bg-[#00ffca]/20 text-[#00ffca]",
};

const primaryFile = (ticket: Ticket) => ticket.attachments[0]?.fileName ?? "Sem anexo";

function TicketGalleryCard({ ticket }: { ticket: Ticket }) {
  return (
    <article className="group relative flex min-h-55 flex-col rounded-[1.75rem] border border-white/10 bg-tasker-panel p-6 text-white shadow-sm transition-all hover:-translate-y-1 hover:border-tasker-orange/60 hover:bg-tasker-surface">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold">{ticket.title}</h3>
          <p className="mt-1 text-sm text-tasker-light">Chamado {ticket.id}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className={cn("rounded-full px-3 py-1 text-xs font-bold", typeStyles[ticket.type])}>
          {ticketTypeLabel[ticket.type]}
        </span>
        <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", statusStyles[ticket.status])}>
          {ticketStatusLabel[ticket.status]}
        </span>
      </div>

      <p className="line-clamp-2 text-sm text-tasker-silver">{ticket.description}</p>

      <div className="mt-5 flex items-center justify-between gap-3 text-xs text-tasker-silver">
        <span>{primaryFile(ticket)}</span>
        <span>{new Date(ticket.createdAt).toLocaleDateString("pt-BR")}</span>
      </div>
    </article>
  );
}

function TicketListCard({ ticket }: { ticket: Ticket }) {
  return (
    <article className="rounded-[1.5rem] border border-white/10 bg-tasker-panel p-5 text-white shadow-sm transition-all hover:-translate-y-1 hover:border-tasker-orange/60 hover:bg-tasker-surface">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-tasker-silver">{ticket.id}</span>
            <span className={cn("rounded-full px-3 py-1 text-xs font-bold", typeStyles[ticket.type])}>
              {ticketTypeLabel[ticket.type]}
            </span>
            <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", statusStyles[ticket.status])}>
              {ticketStatusLabel[ticket.status]}
            </span>
          </div>
          <h3 className="text-base font-semibold text-white">{ticket.title}</h3>
          <p className="line-clamp-2 text-sm text-tasker-silver">{ticket.description}</p>
        </div>

        <div className="flex shrink-0 items-center gap-4 text-xs text-tasker-silver">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-4 w-4" />
            {new Date(ticket.createdAt).toLocaleDateString("pt-BR")}
          </span>
          <span className="inline-flex items-center gap-1">
            <Paperclip className="h-4 w-4" />
            {ticket.attachments.length}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-tasker-silver">
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-4 w-4" />
          {ticket.location} - {ticket.department}
        </span>
      </div>
    </article>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [viewMode, setViewMode] = useState<ViewMode>("gallery");
  const tickets = mockTickets.filter((ticket) => ticket.requesterId === user?.id).slice(0, 6);

  return (
    <WorkspaceLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-normal text-foreground">Inicio</h2>
            <p className="mt-2 text-sm text-muted-foreground">Ultimos chamados abertos por voce.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setViewMode("gallery")}
                className={cn(
                  "h-11 w-11 rounded-full",
                  viewMode === "gallery" ? "bg-tasker-panel text-white" : "text-muted-foreground hover:bg-tasker-light",
                )}
                aria-label="Visualizar em galeria"
              >
                <Grid3X3 className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setViewMode("list")}
                className={cn(
                  "h-11 w-11 rounded-full",
                  viewMode === "list" ? "bg-tasker-panel text-white" : "text-muted-foreground hover:bg-tasker-light",
                )}
                aria-label="Visualizar em lista"
              >
                <List className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className={cn(viewMode === "gallery" ? "grid gap-5 md:grid-cols-2 xl:grid-cols-3" : "space-y-4")}>
          {tickets.map((ticket) =>
            viewMode === "gallery" ? (
              <TicketGalleryCard key={ticket.id} ticket={ticket} />
            ) : (
              <TicketListCard key={ticket.id} ticket={ticket} />
            ),
          )}
        </div>
      </div>
    </WorkspaceLayout>
  );
}
