import { ReactNode } from "react";
import { BookOpen, History, Home, Search, SquarePen } from "lucide-react";
import { TaskerShell } from "./TaskerShell";

export function WorkspaceLayout({ children }: { children: ReactNode }) {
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
    >
      {children}
    </TaskerShell>
  );
}
