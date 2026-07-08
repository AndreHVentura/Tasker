import { ReactNode } from "react";
import { BookText, Code2, FileBarChart, FolderKanban, GitBranch, Home, SquarePen, Wrench } from "lucide-react";
import { TaskerShell } from "@/components/layout/TaskerShell";

export function DevelopmentLayout({ children }: { children: ReactNode }) {
  return (
    <TaskerShell
      title="Projetos, processos e documentacao"
      subtitle="Ambiente de desenvolvimento"
      homePath="/development"
      brandLabel="Dev Lab"
      brandIcon={Code2}
      menuItems={[
        { title: "Inicio", icon: Home, path: "/development" },
        { title: "Projetos", icon: FolderKanban, path: "/development/projects" },
        { title: "Processos", icon: GitBranch, path: "/development/processes" },
        { title: "Documentacao", icon: BookText, path: "/development/documentation" },
        { title: "Relatorios", icon: FileBarChart, path: "/development/reports" },
      ]}
      headerActions={[
        { label: "Novo chamado", icon: SquarePen, path: "/tickets/new" },
        { label: "Área de trabalho", icon: Wrench, path: "/development" },
      ]}
    >
      {children}
    </TaskerShell>
  );
}
