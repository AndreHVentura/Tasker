import { Link } from "react-router-dom";
import { BookText, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { DevelopmentLayout } from "@/components/development/DevelopmentLayout";
import { developmentDocs, developmentProjects } from "@/data/developmentMockData";

export default function DevelopmentDocumentation() {
  return (
    <DevelopmentLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">Documentacao</h2>
          <p className="mt-1 text-sm text-muted-foreground">Documentacao criada junto com cada projeto.</p>
        </div>
        <div className="relative max-w-xl"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" placeholder="Buscar documentacao" /></div>
        <div className="grid gap-4 md:grid-cols-2">
          {developmentDocs.map((doc) => {
            const project = developmentProjects.find((item) => item.id === doc.projectId)!;
            return (
              <Link key={doc.id} to={`/development/documentation/${doc.id}`} className="rounded-md border border-border bg-card p-5 shadow-sm hover:bg-muted/50">
                <BookText className="mb-4 h-7 w-7 text-primary" />
                <div className="flex flex-wrap gap-2"><Badge>{doc.status}</Badge><Badge variant="secondary">{doc.version}</Badge></div>
                <h3 className="mt-3 font-semibold">{doc.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{doc.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">{project.technologies.slice(0, 3).map((tech) => <Badge key={tech} variant="outline">{tech}</Badge>)}</div>
              </Link>
            );
          })}
        </div>
      </div>
    </DevelopmentLayout>
  );
}
