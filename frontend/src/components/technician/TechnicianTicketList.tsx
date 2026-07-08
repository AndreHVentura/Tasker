import { Ticket } from "@/domain/ticket/Ticket.types";
import { TicketStatus, ticketStatusLabel } from "@/domain/ticket/TicketStatus";
import { ticketBadgeStyle, ticketStatusStyles } from "@/domain/ticket/TicketTagStyles";
import { mockUsers } from "@/data/userMockData";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface TechnicianTicketListProps {
  tickets: Ticket[];
  onSelect: (ticket: Ticket) => void;
  onAssign?: (ticketId: string, technicianId: string) => void;
  onStatusChange?: (ticketId: string, status: TicketStatus) => void;
  editableAssignee?: boolean;
  editableStatus?: boolean;
  tone?: "green" | "orange" | "red" | "neutral";
}

const technicians = mockUsers.filter((user) => user.role === "TECHNICIAN");
const statusOptions: TicketStatus[] = ["OPEN", "IN_PROGRESS", "PENDING", "DONE"];

const toneStyles = {
  green: {
    container: "border-emerald-300 bg-[#303030]",
    header: "border-white/10 bg-[#303030] text-slate-200",
    row: "border-white/10 text-white hover:bg-white/10",
  },
  orange: {
    container: "border-yellow-300 bg-[#303030]",
    header: "border-white/10 bg-[#303030] text-slate-200",
    row: "border-white/10 text-white hover:bg-white/10",
  },
  red: {
    container: "border-red-300 bg-[#303030]",
    header: "border-white/10 bg-[#303030] text-slate-200",
    row: "border-white/10 text-white hover:bg-white/10",
  },
  neutral: {
    container: "border-zinc-600 bg-[#303030]",
    header: "border-white/10 bg-[#303030] text-slate-200",
    row: "border-white/10 text-white hover:bg-white/10",
  },
};

export function TechnicianTicketList({
  tickets,
  onSelect,
  onAssign,
  onStatusChange,
  editableAssignee = false,
  editableStatus = false,
  tone = "neutral",
}: TechnicianTicketListProps) {
  const styles = toneStyles[tone];

  return (
    <div className={cn("overflow-x-auto rounded-2xl border shadow-sm", styles.container)}>
      <div
        className={cn(
          "grid min-w-[920px] grid-cols-[110px_minmax(140px,1fr)_2fr_190px_150px] gap-3 border-b px-4 py-3 text-xs font-semibold uppercase",
          styles.header,
        )}
      >
        <span>ID</span>
        <span>Requerente</span>
        <span>Titulo</span>
        <span>Responsavel</span>
        <span>Status</span>
      </div>
      {tickets.map((ticket) => (
        <div
          key={ticket.id}
          onClick={() => onSelect(ticket)}
          className={cn(
            "grid min-w-[920px] cursor-pointer grid-cols-[110px_minmax(140px,1fr)_2fr_190px_150px] items-center gap-3 border-b px-4 py-3 text-left text-sm transition-colors last:border-b-0",
            styles.row,
          )}
        >
          <span className="font-semibold text-[#00ffca]">{ticket.id}</span>
          <span>{ticket.requesterName}</span>
          <span className="font-medium">{ticket.title}</span>
          {editableAssignee && onAssign ? (
            <div onClick={(event) => event.stopPropagation()}>
              <Select value={ticket.assignedTo ?? "unassigned"} onValueChange={(value) => onAssign(ticket.id, value)}>
                <SelectTrigger className="h-9 rounded-full border-white/15 bg-white/10 text-xs text-white [&>svg]:text-white/70">
                  <SelectValue placeholder="-" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unassigned">-</SelectItem>
                  {technicians.map((technician) => (
                    <SelectItem key={technician.id} value={technician.id}>
                      {technician.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ) : (
            <span className="text-white/80">{ticket.assignedToName ?? "-"}</span>
          )}
          {editableStatus && onStatusChange ? (
            <div onClick={(event) => event.stopPropagation()}>
              <Select value={ticket.status} onValueChange={(value) => onStatusChange(ticket.id, value as TicketStatus)}>
                <SelectTrigger
                  className={cn(
                    "h-9 w-[150px] rounded-full border px-3 text-xs font-bold [&>svg]:text-current",
                    ticketStatusStyles[ticket.status],
                  )}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status} value={status}>
                      {ticketStatusLabel[status]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ) : (
            <span className={cn("w-fit", ticketBadgeStyle, ticketStatusStyles[ticket.status])}>
              {ticketStatusLabel[ticket.status]}
            </span>
          )}
        </div>
      ))}
      {tickets.length === 0 && (
        <div className="px-4 py-6 text-sm text-muted-foreground">Nenhum chamado encontrado nesta lista.</div>
      )}
    </div>
  );
}
