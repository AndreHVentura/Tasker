import { useMemo, useState } from "react";
import { CalendarDays, MapPin, Paperclip, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { WorkspaceLayout } from "@/components/layout/WorkspaceLayout";
import { mockTickets } from "@/data/ticketMockData";
import { Ticket, ticketTypeLabel, TicketType } from "@/domain/ticket/Ticket.types";
import { ticketStatusLabel } from "@/domain/ticket/TicketStatus";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

type TypeFilter = "ALL" | TicketType;
type PriorityFilter = "ALL" | "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
type DateFilter = "ALL" | "LAST_7" | "LAST_30";

const typeFilters: Array<{ label: string; value: TypeFilter }> = [
  { label: "Tudo", value: "ALL" },
  { label: "Hardware", value: "HARDWARE" },
  { label: "Software", value: "SOFTWARE" },
  { label: "Atualizacao/manutencao", value: "SYSTEM_UPDATE" },
  { label: "Novo sistema", value: "NEW_SYSTEM" },
];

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

const priorityLabel: Record<Exclude<PriorityFilter, "ALL">, string> = {
  LOW: "Baixa",
  MEDIUM: "Media",
  HIGH: "Alta",
  CRITICAL: "Critica",
};

const getTicketPriority = (ticket: Ticket): Exclude<PriorityFilter, "ALL"> => {
  if (ticket.status === "PENDING") return "HIGH";
  if (ticket.type === "HARDWARE") return "MEDIUM";
  if (ticket.type === "NEW_SYSTEM") return "LOW";
  return "MEDIUM";
};

const matchesDateFilter = (ticket: Ticket, filter: DateFilter) => {
  if (filter === "ALL") return true;

  const createdAt = new Date(ticket.createdAt);
  const now = new Date("2026-07-03T00:00:00");
  const diffInDays = Math.floor((now.getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24));

  return filter === "LAST_7" ? diffInDays <= 7 : diffInDays <= 30;
};

function SearchTicketCard({ ticket }: { ticket: Ticket }) {
  const priority = getTicketPriority(ticket);

  return (
    <article className="rounded-[1.5rem] border border-white/10 bg-tasker-panel p-5 text-white shadow-sm transition-all hover:-translate-y-1 hover:border-tasker-orange/60 hover:bg-tasker-surface">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-tasker-silver">{ticket.id}</span>
            <span className={cn("rounded-full px-3 py-1 text-xs font-bold", typeStyles[ticket.type])}>
              {ticketTypeLabel[ticket.type]}
            </span>
            <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", statusStyles[ticket.status])}>
              {ticketStatusLabel[ticket.status]}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-tasker-light">
              Prioridade {priorityLabel[priority]}
            </span>
          </div>
          <h3 className="text-base font-semibold text-white">{ticket.title}</h3>
          <p className="line-clamp-2 text-sm text-tasker-silver">{ticket.description}</p>
        </div>
      </div>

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

export default function TicketSearch() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("ALL");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("ALL");
  const [dateFilter, setDateFilter] = useState<DateFilter>("ALL");

  const tickets = useMemo(
    () =>
      mockTickets
        .filter((ticket) => ticket.requesterId === user?.id)
        .filter((ticket) => {
          const term = search.toLowerCase();
          const matchesSearch =
            ticket.title.toLowerCase().includes(term) ||
            ticket.id.toLowerCase().includes(term) ||
            ticket.systemName?.toLowerCase().includes(term);
          const matchesType = typeFilter === "ALL" || ticket.type === typeFilter;
          const matchesPriority = priorityFilter === "ALL" || getTicketPriority(ticket) === priorityFilter;
          const matchesDate = matchesDateFilter(ticket, dateFilter);

          return matchesSearch && matchesType && matchesPriority && matchesDate;
        }),
    [dateFilter, priorityFilter, search, typeFilter, user?.id],
  );

  return (
    <WorkspaceLayout>
      <div className="space-y-7">
        <div>
          <h2 className="text-3xl font-semibold tracking-normal text-foreground">Busca de chamados</h2>
          <p className="mt-2 text-sm text-muted-foreground">Todos os chamados abertos por voce.</p>
        </div>

        <div className="space-y-5">
          <div className="relative max-w-2xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="h-12 rounded-full border-tasker-silver bg-white pl-11 text-tasker-black placeholder:text-muted-foreground focus-visible:ring-tasker-orange"
              placeholder="Buscar por titulo, codigo ou sistema"
            />
          </div>

          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-3">
              {typeFilters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setTypeFilter(filter.value)}
                  className={cn(
                    "rounded-full px-5 py-3 text-sm font-semibold transition-colors",
                    typeFilter === filter.value ? "bg-tasker-panel text-white" : "text-foreground hover:bg-tasker-light dark:hover:bg-white/10",
                  )}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:w-[360px]">
              <Select value={priorityFilter} onValueChange={(value) => setPriorityFilter(value as PriorityFilter)}>
                <SelectTrigger className="h-10 rounded-full bg-white px-4 text-sm">
                  <SelectValue placeholder="Prioridade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Prioridade</SelectItem>
                  <SelectItem value="LOW">Baixa</SelectItem>
                  <SelectItem value="MEDIUM">Media</SelectItem>
                  <SelectItem value="HIGH">Alta</SelectItem>
                  <SelectItem value="CRITICAL">Critica</SelectItem>
                </SelectContent>
              </Select>

              <Select value={dateFilter} onValueChange={(value) => setDateFilter(value as DateFilter)}>
                <SelectTrigger className="h-10 rounded-full bg-white px-4 text-sm">
                  <SelectValue placeholder="Data" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Todas as datas</SelectItem>
                  <SelectItem value="LAST_7">Ultimos 7 dias</SelectItem>
                  <SelectItem value="LAST_30">Ultimos 30 dias</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {tickets.map((ticket) => (
            <SearchTicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>

        {tickets.length === 0 && (
          <div className="rounded-[1.5rem] border border-dashed border-tasker-silver bg-white p-10 text-center text-muted-foreground">
            Nenhum chamado encontrado com os filtros selecionados.
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
}
