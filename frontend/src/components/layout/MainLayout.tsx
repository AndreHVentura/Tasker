import { ReactNode } from "react";
import { BarChart3, FileText, FolderKanban, GitBranch, Home, Settings } from "lucide-react";
import { TaskerShell } from "./TaskerShell";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <TaskerShell
      title="Dashboard"
      subtitle="Visao geral do projeto"
      homePath="/"
      brandLabel="Tasker"
      menuItems={[
        { title: "Inicio", icon: Home, path: "/" },
        { title: "Projetos", icon: FolderKanban, path: "/projects" },
        { title: "Processos", icon: GitBranch, path: "/processes" },
        { title: "Documentacao", icon: FileText, path: "/documentation" },
        { title: "Relatorios", icon: BarChart3, path: "/reports" },
        { title: "Configuracoes", icon: Settings, path: "/settings" },
      ]}
    >
      {children}
    </TaskerShell>
  );
}
