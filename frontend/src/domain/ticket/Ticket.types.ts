import { TicketStatus } from "./TicketStatus";

export type TicketType = "HARDWARE" | "SOFTWARE" | "SYSTEM_UPDATE" | "NEW_SYSTEM";

export interface TicketAttachment {
  id: string;
  fileName: string;
  mimeType: string;
  uploadedAt: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  type: TicketType;
  requesterId: string;
  requesterName: string;
  assignedTo?: string;
  assignedToName?: string;
  department: string;
  location: string;
  equipment?: string;
  systemName?: string;
  status: TicketStatus;
  attachments: TicketAttachment[];
  createdAt: string;
}

export const ticketTypeLabel: Record<TicketType, string> = {
  HARDWARE: "Hardware",
  SOFTWARE: "Software",
  SYSTEM_UPDATE: "Atualizacao/manutencao de sistema",
  NEW_SYSTEM: "Novo sistema",
};
