import { DragEvent, useState } from "react";
import { CheckCircle2, Clock3, RotateCcw, SendHorizontal } from "lucide-react";
import { TechnicianLayout } from "@/components/technician/TechnicianLayout";
import { mockTickets } from "@/data/ticketMockData";
import { Ticket, ticketTypeLabel } from "@/domain/ticket/Ticket.types";
import { ticketStatusLabel } from "@/domain/ticket/TicketStatus";
import { ticketBadgeStyle, ticketStatusStyles, ticketTypeStyles } from "@/domain/ticket/TicketTagStyles";
import { cn } from "@/lib/utils";

type KanbanColumnId = "tasks" | "progress" | "pending" | "done";

interface KanbanColumn {
  id: KanbanColumnId;
  title: string;
  icon: typeof Clock3;
  color: string;
  countColor: string;
  tickets: Ticket[];
}

const initialColumns: KanbanColumn[] = [
  {
    id: "tasks",
    title: "Tarefas",
    icon: Clock3,
    color: "bg-[#00b4d8] text-white",
    countColor: "bg-black/10 text-white",
    tickets: mockTickets.filter((ticket) => ticket.assignedTo === "technician-1"),
  },
  {
    id: "progress",
    title: "Em andamento",
    icon: SendHorizontal,
    color: "bg-[#ff8300] text-slate-950",
    countColor: "bg-black/10 text-slate-950",
    tickets: mockTickets.filter((ticket) => ticket.status === "IN_PROGRESS"),
  },
  {
    id: "pending",
    title: "Pendente",
    icon: RotateCcw,
    color: "bg-[#ff001a] text-white",
    countColor: "bg-black/10 text-white",
    tickets: mockTickets.filter((ticket) => ticket.status === "PENDING"),
  },
  {
    id: "done",
    title: "Entregue",
    icon: CheckCircle2,
    color: "bg-[#13ff00] text-slate-950",
    countColor: "bg-black/10 text-slate-950",
    tickets: mockTickets.filter((ticket) => ticket.status === "DONE"),
  },
];

function KanbanCard({
  ticket,
  columnId,
  onDragStart,
}: {
  ticket: Ticket;
  columnId: KanbanColumnId;
  onDragStart: (ticketId: string) => void;
}) {
  const completed = columnId === "done";

  return (
    <article
      draggable
      onDragStart={() => onDragStart(ticket.id)}
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#303030] text-white shadow-sm transition-transform hover:-translate-y-0.5 active:cursor-grabbing"
    >
      {completed && (
        <div className="flex items-center gap-2 bg-[#13ff00]/20 px-4 py-2 text-sm font-semibold text-[#13ff00]">
          <CheckCircle2 className="h-4 w-4" />
          Concluída
        </div>
      )}

      <div className="cursor-grab p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#00ffca]">{ticket.id}</span>
          {!completed && (
            <span className={cn(ticketBadgeStyle, ticketStatusStyles[ticket.status])}>
              {ticketStatusLabel[ticket.status]}
            </span>
          )}
        </div>

        <h3
          className={cn(
            "mt-3 text-sm font-semibold leading-relaxed",
            completed && "text-white/55 line-through decoration-white/60 decoration-2",
          )}
        >
          {ticket.title}
        </h3>
        <p className={cn("mt-2 text-xs text-white/65", completed && "line-through decoration-white/50 decoration-2")}>
          {ticket.requesterName}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className={cn(ticketBadgeStyle, ticketTypeStyles[ticket.type])}>
            {ticketTypeLabel[ticket.type]}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function TechnicianTasks() {
  const [columns, setColumns] = useState(initialColumns);
  const [draggedTicketId, setDraggedTicketId] = useState<string | null>(null);

  function moveTicket(targetColumnId: KanbanColumnId) {
    if (!draggedTicketId) return;

    const sourceColumn = columns.find((column) => column.tickets.some((ticket) => ticket.id === draggedTicketId));
    const draggedTicket = sourceColumn?.tickets.find((ticket) => ticket.id === draggedTicketId);

    if (!sourceColumn || !draggedTicket || sourceColumn.id === targetColumnId) {
      setDraggedTicketId(null);
      return;
    }

    setColumns((currentColumns) =>
      currentColumns.map((column) => {
        if (column.id === sourceColumn.id) {
          return { ...column, tickets: column.tickets.filter((ticket) => ticket.id !== draggedTicketId) };
        }

        if (column.id === targetColumnId) {
          return { ...column, tickets: [...column.tickets, draggedTicket] };
        }

        return column;
      }),
    );
    setDraggedTicketId(null);
  }

  function allowDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault();
  }

  return (
    <TechnicianLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Tarefas</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Planejamento visual dos chamados atribuidos ao tecnico.
          </p>
        </div>

        <div className="grid min-h-[620px] overflow-hidden rounded-2xl border border-white/10 bg-[#303030] shadow-sm lg:grid-cols-4">
          {columns.map((column) => (
            <section
              key={column.title}
              onDragOver={allowDrop}
              onDrop={() => moveTicket(column.id)}
              className="border-b border-white/10 bg-[#303030] lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <div className={cn("flex h-14 items-center justify-between px-4", column.color)}>
                <div className="flex items-center gap-2 font-semibold">
                  <column.icon className="h-5 w-5" />
                  {column.title}
                </div>
                <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold", column.countColor)}>
                  {column.tickets.length}
                </span>
              </div>

              <div className="space-y-3 p-4">
                {column.tickets.map((ticket) => (
                  <KanbanCard
                    key={`${column.title}-${ticket.id}`}
                    ticket={ticket}
                    columnId={column.id}
                    onDragStart={setDraggedTicketId}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </TechnicianLayout>
  );
}
