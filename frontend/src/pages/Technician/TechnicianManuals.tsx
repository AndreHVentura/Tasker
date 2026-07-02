import { FileText, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { TechnicianLayout } from "@/components/technician/TechnicianLayout";

const manuals = [
  { title: "Procedimento de diagnostico de rede", category: "Infraestrutura", updatedAt: "2026-06-28" },
  { title: "Checklist de impressoras corporativas", category: "Hardware", updatedAt: "2026-06-21" },
  { title: "Tratativa de erro 500 no Portal RH", category: "Software", updatedAt: "2026-06-12" },
  { title: "Padrao de atendimento e encerramento de chamados", category: "Suporte", updatedAt: "2026-06-03" },
];

export default function TechnicianManuals() {
  return (
    <TechnicianLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Manuais</h2>
          <p className="mt-1 text-sm text-muted-foreground">Base de conhecimento e procedimentos da equipe tecnica.</p>
        </div>
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Buscar por procedimento, categoria ou sistema" />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {manuals.map((manual) => (
            <article key={manual.title} className="rounded-md border border-border bg-card p-5 shadow-sm">
              <FileText className="mb-4 h-8 w-8 text-primary" />
              <h3 className="font-semibold">{manual.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{manual.category}</p>
              <p className="mt-4 text-xs text-muted-foreground">
                Atualizado em {new Date(manual.updatedAt).toLocaleDateString("pt-BR")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </TechnicianLayout>
  );
}
