import { Link } from "react-router-dom";
import { PlusCircle, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DevelopmentLayout } from "@/components/development/DevelopmentLayout";
import { ProjectCard } from "@/components/development/DevelopmentCards";
import { developmentProjects } from "@/data/developmentMockData";
import { useAuth } from "@/hooks/useAuth";

export default function DevelopmentProjects() {
  const { user } = useAuth();
  const canCreate = user?.role === "OWNER" || user?.role === "MANAGER";
  const canDelete = user?.role === "MANAGER";

  return (
    <DevelopmentLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Projetos</h2>
            <p className="mt-1 text-sm text-muted-foreground">Busque, filtre e acompanhe os projetos de desenvolvimento.</p>
          </div>
          {canCreate && (
            <Button asChild className="gap-2">
              <Link to="/development/projects/new">
                <PlusCircle className="h-4 w-4" />
                Novo projeto
              </Link>
            </Button>
          )}
        </div>
        <div className="grid gap-3 lg:grid-cols-[minmax(260px,1fr)_180px_180px_180px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder="Pesquisar por nome do projeto" />
          </div>
          <Select defaultValue="ALL"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="ALL">Status</SelectItem><SelectItem value="ACTIVE">Ativo</SelectItem><SelectItem value="PLANNING">Planejamento</SelectItem></SelectContent></Select>
          <Select defaultValue="ALL"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="ALL">Prioridade</SelectItem><SelectItem value="HIGH">Alta</SelectItem><SelectItem value="MEDIUM">Media</SelectItem></SelectContent></Select>
          <Select defaultValue="ALL"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="ALL">Empresa</SelectItem><SelectItem value="Compbyte">Compbyte</SelectItem><SelectItem value="Aussel">Aussel</SelectItem></SelectContent></Select>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {developmentProjects.map((project) => (
            <div key={project.id} className="space-y-2">
              <ProjectCard project={project} />
              {canDelete && (
                <Button variant="outline" className="w-full gap-2 text-destructive hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                  Excluir projeto
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </DevelopmentLayout>
  );
}
