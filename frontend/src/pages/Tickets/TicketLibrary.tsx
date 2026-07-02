import { FileText, ImageIcon } from "lucide-react";
import { WorkspaceLayout } from "@/components/layout/WorkspaceLayout";
import { mockTickets } from "@/data/ticketMockData";
import { useAuth } from "@/hooks/useAuth";

export default function TicketLibrary() {
  const { user } = useAuth();
  const files = mockTickets
    .filter((ticket) => ticket.requesterId === user?.id)
    .flatMap((ticket) => ticket.attachments.map((attachment) => ({ ...attachment, ticketId: ticket.id })));

  return (
    <WorkspaceLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Biblioteca</h2>
          <p className="mt-1 text-sm text-muted-foreground">Imagens e arquivos enviados nos seus chamados.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {files.map((file) => {
            const isImage = file.mimeType.startsWith("image");
            const Icon = isImage ? ImageIcon : FileText;
            return (
              <article key={file.id} className="rounded-md border border-border bg-card p-4 shadow-sm">
                <Icon className="mb-4 h-9 w-9 text-primary" />
                <h3 className="font-semibold text-card-foreground">{file.fileName}</h3>
                <p className="mt-1 text-sm text-muted-foreground">Chamado {file.ticketId}</p>
                <p className="mt-3 text-xs text-muted-foreground">
                  Enviado em {new Date(file.uploadedAt).toLocaleDateString("pt-BR")}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </WorkspaceLayout>
  );
}
