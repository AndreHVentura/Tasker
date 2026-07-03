import { useMemo, useState } from "react";
import {
  Archive,
  ChevronDown,
  Download,
  Edit3,
  FileArchive,
  FileText,
  FolderInput,
  Grid3X3,
  ImageIcon,
  List,
  Search,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { WorkspaceLayout } from "@/components/layout/WorkspaceLayout";
import { mockTickets } from "@/data/ticketMockData";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const formatFileType = (mimeType: string) => {
  if (mimeType.includes("word")) return "DOCX";
  if (mimeType.includes("pdf")) return "PDF";
  if (mimeType.includes("zip")) return "ZIP";
  if (mimeType.includes("jpeg")) return "JPEG";
  if (mimeType.includes("png")) return "PNG";
  if (mimeType.includes("text")) return "TXT";
  return "ARQ";
};

const fileSizeFor = (id: string) => {
  const sizes: Record<string, string> = {
    "att-1": "885 KB",
    "att-2": "1,24 MB",
    "att-3": "2,18 MB",
    "att-4": "740 KB",
    "att-5": "956 KB",
  };

  return sizes[id] ?? "620 KB";
};

const iconFor = (mimeType: string) => {
  if (mimeType.startsWith("image")) return ImageIcon;
  if (mimeType.includes("zip")) return FileArchive;
  if (mimeType.includes("word")) return Archive;
  return FileText;
};

type LibraryFilter = "all" | "images" | "files";

export default function TicketLibrary() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<LibraryFilter>("all");
  const [search, setSearch] = useState("");

  const files = useMemo(
    () =>
      mockTickets
        .filter((ticket) => ticket.requesterId === user?.id)
        .flatMap((ticket) =>
          ticket.attachments.map((attachment) => ({
            ...attachment,
            ticketId: ticket.id,
            ticketTitle: ticket.title,
            type: formatFileType(attachment.mimeType),
            size: fileSizeFor(attachment.id),
          })),
        )
        .filter((file) => {
          const matchesSearch = file.fileName.toLowerCase().includes(search.toLowerCase());
          const matchesFilter =
            filter === "all" ||
            (filter === "images" && file.mimeType.startsWith("image")) ||
            (filter === "files" && !file.mimeType.startsWith("image"));

          return matchesSearch && matchesFilter;
        }),
    [filter, search, user?.id],
  );

  const filters: Array<{ label: string; value: LibraryFilter }> = [
    { label: "Tudo", value: "all" },
    { label: "Imagens", value: "images" },
    { label: "Arquivos", value: "files" },
  ];

  return (
    <WorkspaceLayout>
      <section className="min-h-[calc(100vh-7rem)] p-2 text-foreground md:p-4">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-normal text-foreground">Biblioteca</h2>
            <p className="mt-2 text-sm text-muted-foreground">Arquivos, imagens e documentos enviados nos seus chamados.</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Pesquisar"
                className="h-12 rounded-full border-tasker-silver bg-white pl-11 text-tasker-black placeholder:text-muted-foreground focus-visible:ring-tasker-orange"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-3">
            {filters.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                className={cn(
                  "rounded-full px-5 py-3 text-sm font-semibold transition-colors",
                  filter === item.value ? "bg-tasker-panel text-white" : "text-foreground hover:bg-tasker-light dark:hover:bg-white/10",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {files.map((file) => {
            const Icon = iconFor(file.mimeType);
            const isImage = file.mimeType.startsWith("image");

            return (
              <article
                key={file.id}
                className="group relative flex min-h-64 flex-col rounded-[1.75rem] border border-white/10 bg-tasker-panel p-6 text-white shadow-sm transition-all hover:-translate-y-1 hover:border-tasker-orange/60 hover:bg-tasker-surface"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold">{file.fileName}</h3>
                    <p className="mt-1 truncate text-xs text-tasker-silver">Chamado {file.ticketId}</p>
                  </div>
                </div>

                <div className="grid flex-1 place-items-center">
                  <div className="rounded-2xl bg-tasker-black/30 p-4">
                    <Icon className={cn("h-10 w-10", isImage ? "text-tasker-orange" : "text-tasker-blue")} />
                  </div>
                </div>

                <div className="absolute right-5 top-20 hidden flex-col gap-4 text-tasker-silver transition-opacity group-hover:flex">
                  <Edit3 className="h-5 w-5 hover:text-white" />
                  <FolderInput className="h-5 w-5 hover:text-white" />
                  <Download className="h-5 w-5 hover:text-white" />
                  <Trash2 className="h-5 w-5 text-tasker-orange hover:text-white" />
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 text-xs text-tasker-silver">
                  <span>{file.type} - {file.size}</span>
                  <span>{new Date(file.uploadedAt).toLocaleDateString("pt-BR")}</span>
                </div>
              </article>
            );
          })}
        </div>

        {files.length === 0 && (
          <div className="mt-10 rounded-[1.75rem] border border-dashed border-tasker-silver bg-white p-10 text-center text-muted-foreground">
            Nenhum arquivo encontrado para o filtro selecionado.
          </div>
        )}
      </section>
    </WorkspaceLayout>
  );
}
