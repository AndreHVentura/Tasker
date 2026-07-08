import { ReactNode } from "react";
import { BookOpen, History, Home, Search, SquarePen, Wrench } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { TaskerShell } from "./TaskerShell";

const workAreaPathByRole = {
  USER: "/",
  SUPERVISOR: "/",
  TECHNICIAN: "/technician",
  DEVELOPER: "/development",
  OWNER: "/development",
  MANAGER: "/manager",
} as const;

export function WorkspaceLayout({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const workAreaPath = user ? workAreaPathByRole[user.role] : "/";

  return (
    <TaskerShell
      title="Atendimento Tasker"
      subtitle="Central de chamados"
      homePath="/"
      brandLabel="Tasker"
      menuItems={[
        { title: "Inicio", icon: Home, path: "/" },
        { title: "Novo chamado", icon: SquarePen, path: "/tickets/new" },
        { title: "Busca de chamados", icon: Search, path: "/tickets/search" },
        { title: "Biblioteca", icon: BookOpen, path: "/library" },
        { title: "Historico", icon: History, path: "/history" },
      ]}
      headerActions={[
        { label: "Novo chamado", icon: SquarePen, path: "/tickets/new" },
        { label: "Área de trabalho", icon: Wrench, path: workAreaPath },
      ]}
    >
      {children}
    </TaskerShell>
  );
}
