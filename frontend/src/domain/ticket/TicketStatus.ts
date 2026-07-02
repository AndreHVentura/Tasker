export type TicketStatus = "OPEN" | "IN_PROGRESS" | "PENDING" | "DONE";

export const ticketStatusLabel: Record<TicketStatus, string> = {
  OPEN: "Em espera",
  IN_PROGRESS: "Em atendimento",
  PENDING: "Pendente",
  DONE: "Solucionado",
};
