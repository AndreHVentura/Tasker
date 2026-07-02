import { Link } from "react-router-dom";
import { GitBranch, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { DevelopmentLayout } from "@/components/development/DevelopmentLayout";
import { developmentProcesses } from "@/data/developmentMockData";

export default function DevelopmentProcesses() {
  return (
    <DevelopmentLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">Processos</h2>
          <p className="mt-1 text-sm text-muted-foreground">Processos criados automaticamente a partir dos projetos.</p>
        </div>
        <div className="relative max-w-xl"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" placeholder="Buscar processo" /></div>
        <div className="grid gap-4 md:grid-cols-2">
          {developmentProcesses.map((process) => (
            <Link key={process.id} to={`/development/processes/${process.id}`} className="rounded-md border border-border bg-card p-5 shadow-sm hover:bg-muted/50">
              <GitBranch className="mb-4 h-7 w-7 text-primary" />
              <p className="text-xs font-semibold text-primary">{process.id}</p>
              <h3 className="mt-1 font-semibold">{process.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{process.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </DevelopmentLayout>
  );
}
