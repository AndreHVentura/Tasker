import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { TicketCard } from "@/components/ticket/TicketCard";
import { WorkspaceLayout } from "@/components/layout/WorkspaceLayout";
import { mockTickets } from "@/data/ticketMockData";
import { useAuth } from "@/hooks/useAuth";

export default function TicketSearch() {
  const { user } = useAuth();
  const tickets = mockTickets.filter((ticket) => ticket.requesterId === user?.id);

  return (
    <WorkspaceLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Busca de chamados</h2>
          <p className="mt-1 text-sm text-muted-foreground">Todos os chamados abertos por voce.</p>
        </div>
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Buscar por titulo, codigo ou sistema" />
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
