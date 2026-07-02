import { Link } from "react-router-dom";
import { Code2, Headphones, PlusCircle, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ManagerLayout } from "@/components/manager/ManagerLayout";
import { mockTickets } from "@/data/ticketMockData";
import { developmentProjects } from "@/data/developmentMockData";
import { mockUsers } from "@/data/userMockData";

export default function ManagerDashboard() {
  return (
    <ManagerLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Painel do gestor</h2>
            <p className="mt-1 text-sm text-muted-foreground">Visao master de suporte, desenvolvimento e usuarios.</p>
          </div>
          <Button asChild className="gap-2">
            <Link to="/development/projects/new"><PlusCircle className="h-4 w-4" />Novo projeto</Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <ManagerStat title="Usuarios ativos" value={mockUsers.length} icon={Users} />
          <ManagerStat title="Chamados de suporte" value={mockTickets.length} icon={Headphones} />
          <ManagerStat title="Projetos" value={developmentProjects.length} icon={Code2} />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Shortcut title="Abrir chamado" description="Acesse o prompt de abertura de chamado." href="/tickets/new" />
          <Shortcut title="Ambiente de suporte" description="Acompanhe chamados, tarefas e historico tecnico." href="/technician" />
          <Shortcut title="Ambiente de desenvolvimento" description="Crie, acompanhe ou exclua projetos." href="/development" />
        </div>
      </div>
    </ManagerLayout>
  );
}

function ManagerStat({ title, value, icon: Icon }: { title: string; value: number; icon: typeof Users }) {
  return <div className="rounded-md border border-border bg-card p-5 shadow-sm"><Icon className="mb-3 h-6 w-6 text-primary" /><p className="text-3xl font-semibold">{value}</p><p className="text-sm text-muted-foreground">{title}</p></div>;
}

function Shortcut({ title, description, href }: { title: string; description: string; href: string }) {
  return <Link to={href} className="rounded-md border border-border bg-card p-5 shadow-sm hover:bg-muted/50"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{description}</p></Link>;
}
