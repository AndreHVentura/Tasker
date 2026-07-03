import { ReactNode } from "react";
import { BookText, ClipboardPlus, Code2, FileBarChart, FolderKanban, GitBranch, Home } from "lucide-react";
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
        { label: "Abrir chamado", icon: ClipboardPlus, path: "/tickets/new" },
        { label: "Ambiente de desenvolvimento", icon: Code2, path: "/development" },
      ]}
    >
      {children}
    </TaskerShell>
  );
}
