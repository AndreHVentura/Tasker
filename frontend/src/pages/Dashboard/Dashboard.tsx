import { Link } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TicketCard } from "@/components/ticket/TicketCard";
import { WorkspaceLayout } from "@/components/layout/WorkspaceLayout";
import { mockTickets } from "@/data/ticketMockData";
import { useAuth } from "@/hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();
  const tickets = mockTickets.filter((ticket) => ticket.requesterId === user?.id).slice(0, 3);

  return (
    <WorkspaceLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Inicio</h2>
            <p className="mt-1 text-sm text-muted-foreground">Ultimos chamados abertos por voce.</p>
          </div>
          <Button asChild className="gap-2">
            <Link to="/tickets/new">
              <PlusCircle className="h-4 w-4" />
              Novo chamado
            </Link>
          </Button>
        </div>

        <div className="grid gap-4">
          {tickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      </div>
    </WorkspaceLayout>
  );
}
