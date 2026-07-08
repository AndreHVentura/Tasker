import { ReactNode } from "react";
import { BarChart3, Home, SquarePen, Users, Wrench } from "lucide-react";
import { TaskerShell } from "@/components/layout/TaskerShell";

export function ManagerLayout({ children }: { children: ReactNode }) {
  return (
    <TaskerShell
      title="Gestao da aplicacao"
      subtitle="Ambiente master"
      homePath="/manager"
      brandLabel="Gestao"
      brandIcon={BarChart3}
      menuItems={[
        { title: "Inicio", icon: Home, path: "/manager" },
        { title: "Usuarios", icon: Users, path: "/manager/users" },
        { title: "Relatorios", icon: BarChart3, path: "/manager/reports" },
      ]}
      headerActions={[
        { label: "Novo chamado", icon: SquarePen, path: "/tickets/new" },
        { label: "Área de trabalho", icon: Wrench, path: "/manager" },
      ]}
    >
      {children}
    </TaskerShell>
  );
}
