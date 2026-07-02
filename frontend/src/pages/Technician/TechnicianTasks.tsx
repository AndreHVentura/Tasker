import { DragEvent, useState } from "react";
import { CheckCircle2, Clock3, Plus, RotateCcw, SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TechnicianLayout } from "@/components/technician/TechnicianLayout";
import { mockTickets } from "@/data/ticketMockData";
import { Ticket } from "@/domain/ticket/Ticket.types";

type KanbanColumnId = "tasks" | "progress" | "pending" | "done";

interface KanbanColumn {
  id: KanbanColumnId;
  title: string;
  icon: typeof Clock3;
  color: string;
  tickets: Ticket[];
}

const initialColumns: KanbanColumn[] = [
  {
    id: "tasks",
    title: "Tarefas",
    icon: Clock3,
    color: "bg-[#125ca2]",
    tickets: mockTickets.filter((ticket) => ticket.assignedTo === "technician-1"),
  },
  {
    id: "progress",
    title: "Em andamento",
    icon: SendHorizontal,
    color: "bg-[#eac445] text-[#0c3368]",
    tickets: mockTickets.filter((ticket) => ticket.status === "IN_PROGRESS"),
  },
  {
    id: "pending",
    title: "Pendente",
    icon: RotateCcw,
    color: "bg-red-500",
    tickets: mockTickets.filter((ticket) => ticket.status === "PENDING"),
  },
  {
    id: "done",
    title: "Entregue",
    icon: CheckCircle2,
    color: "bg-green-600",
    tickets: mockTickets.filter((ticket) => ticket.status === "DONE"),
  },
];

function KanbanCard({ ticket, onDragStart }: { ticket: Ticket; onDragStart: (ticketId: string) => void }) {
  return (
    <article
      draggable
      onDragStart={() => onDragStart(ticket.id)}
      className="cursor-grab rounded-md border border-border bg-card p-4 shadow-sm active:cursor-grabbing"
    >
      <p className="text-xs font-semibold text-primary">{ticket.id}</p>
      <h3 className="mt-1 text-sm font-semibold">{ticket.title}</h3>
      <p className="mt-2 text-xs text-muted-foreground">{ticket.requesterName}</p>
      <div className="mt-3 inline-flex rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
        {ticket.type === "HARDWARE" ? "Hardware" : "Software"}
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
            Planejamento visual dos chamados atribuídos ao técnico.
          </p>
        </div>

        <div className="grid min-h-[620px] overflow-hidden rounded-md border border-border bg-muted/30 lg:grid-cols-4">
          {columns.map((column) => (
            <section
              key={column.title}
              onDragOver={allowDrop}
              onDrop={() => moveTicket(column.id)}
              className="border-b border-border lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <div className={`flex h-14 items-center justify-between px-4 text-white ${column.color}`}>
                <div className="flex items-center gap-2 font-semibold">
                  <column.icon className="h-5 w-5" />
                  {column.title}
                </div>
                <span className="text-sm">{column.tickets.length}</span>
              </div>
              <div className="space-y-3 p-4">
                <Button variant="outline" size="icon" className="mx-auto flex rounded-full">
                  <Plus className="h-4 w-4" />
                </Button>
                {column.tickets.map((ticket) => (
                  <KanbanCard key={`${column.title}-${ticket.id}`} ticket={ticket} onDragStart={setDraggedTicketId} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </TechnicianLayout>
  );
}
