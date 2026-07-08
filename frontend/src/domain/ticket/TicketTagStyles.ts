import { TicketType } from "./Ticket.types";
import { TicketStatus } from "./TicketStatus";

export const ticketBadgeStyle = "rounded-full border px-3 py-1 text-xs font-bold";

export const ticketIdStyle = "border-[#006b75] bg-[#006b75] text-white";

export const ticketTypeStyles: Record<TicketType, string> = {
  HARDWARE: "border-[#ff3500] bg-[#ff3500] text-white",
  SOFTWARE: "border-[#0094ff] bg-[#0094ff] text-white",
  NEW_SYSTEM: "border-[#6900ff] bg-[#6900ff] text-white",
  SYSTEM_UPDATE: "border-[#00ffca] bg-[#00ffca] text-slate-950",
};

export const ticketStatusStyles: Record<TicketStatus, string> = {
  OPEN: "border-[#00b4d8] bg-[#00b4d8] text-white",
  IN_PROGRESS: "border-[#ff8300] bg-[#ff8300] text-white",
  PENDING: "border-[#ff001a] bg-[#ff001a] text-white",
  DONE: "border-[#13ff00] bg-[#13ff00] text-white",
};

