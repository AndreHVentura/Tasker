import { TicketCard } from "@/components/ticket/TicketCard";
import { WorkspaceLayout } from "@/components/layout/WorkspaceLayout";
import { mockTickets } from "@/data/ticketMockData";
import { TicketStatus, ticketStatusLabel } from "@/domain/ticket/TicketStatus";
import { useAuth } from "@/hooks/useAuth";

const columns: TicketStatus[] = ["DONE", "IN_PROGRESS", "OPEN"];

export default function TicketHistory() {
  const { user } = useAuth();
  const tickets = mockTickets.filter((ticket) => ticket.requesterId === user?.id);

  return (
    <WorkspaceLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Historico</h2>
          <p className="mt-1 text-sm text-muted-foreground">Chamados solucionados, em atendimento e em espera.</p>
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          {columns.map((status) => {
            const statusTickets = tickets.filter((ticket) => ticket.status === status);
            return (
              <section key={status} className="space-y-3 rounded-md border border-border bg-muted/30 p-4">
                <h3 className="font-semibold text-foreground">{ticketStatusLabel[status]}</h3>
                {statusTickets.map((ticket) => (
                  <TicketCard key={ticket.id} ticket={ticket} />
                ))}
                {statusTickets.length === 0 && (
                  <p className="rounded-md border border-dashed border-border p-4 text-sm text-muted-foreground">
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
