import { FileText, MapPin, Paperclip, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Ticket, ticketTypeLabel } from "@/domain/ticket/Ticket.types";
import { ticketStatusLabel } from "@/domain/ticket/TicketStatus";
import {
  ticketBadgeStyle,
  ticketIdStyle,
  ticketStatusStyles,
  ticketTypeStyles,
} from "@/domain/ticket/TicketTagStyles";
import { cn } from "@/lib/utils";

interface TechnicianTicketDialogProps {
  ticket: Ticket | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TechnicianTicketDialog({ ticket, open, onOpenChange }: TechnicianTicketDialogProps) {
  if (!ticket) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl rounded-md">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className={cn(ticketBadgeStyle, ticketIdStyle)}>
              {ticket.id}
            </Badge>
            <Badge className={cn(ticketBadgeStyle, ticketTypeStyles[ticket.type])}>
              {ticketTypeLabel[ticket.type]}
            </Badge>
            <Badge variant="outline" className={cn(ticketBadgeStyle, ticketStatusStyles[ticket.status])}>
              {ticketStatusLabel[ticket.status]}
            </Badge>
          </div>
          <DialogTitle className="pt-2 text-2xl">{ticket.title}</DialogTitle>
          <DialogDescription>{ticket.description}</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-md border border-border p-4">
            <h3 className="mb-3 font-semibold">Solicitante</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <UserRound className="h-4 w-4 text-primary" />
                {ticket.requesterName}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                {ticket.location} · {ticket.department}
              </p>
              <p>Categoria: {ticketTypeLabel[ticket.type]}</p>
              <p>Responsavel: {ticket.assignedToName ?? "-"}</p>
              {ticket.equipment && <p>Equipamento: {ticket.equipment}</p>}
              {ticket.systemName && <p>Sistema: {ticket.systemName}</p>}
            </div>
          </div>

          <div className="rounded-md border border-border p-4">
            <h3 className="mb-3 font-semibold">Arquivos anexados</h3>
            <div className="space-y-2">
              {ticket.attachments.map((attachment) => (
                <div key={attachment.id} className="flex items-center gap-3 rounded-md bg-muted p-3 text-sm">
                  <FileText className="h-4 w-4 text-primary" />
                  <div>
                    <p className="font-medium">{attachment.fileName}</p>
                    <p className="text-xs text-muted-foreground">
                      Enviado em {new Date(attachment.uploadedAt).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                </div>
              ))}
              {ticket.attachments.length === 0 && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Paperclip className="h-4 w-4" />
                  Nenhum arquivo enviado.
                </p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
