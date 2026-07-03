import { ReactNode } from "react";
import { BarChart3, Code2, ClipboardPlus, Headphones, Home, Users } from "lucide-react";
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
        { label: "Abrir chamado", icon: ClipboardPlus, path: "/tickets/new" },
        { label: "Suporte tecnico", icon: Headphones, path: "/technician" },
        { label: "Desenvolvimento", icon: Code2, path: "/development" },
      ]}
    >
      {children}
    </TaskerShell>
  );
}
