import { ReactNode } from "react";
import {
  BookOpen,
  ClipboardList,
  ClipboardPlus,
  FileBarChart,
  Home,
  ListChecks,
  Wrench,
} from "lucide-react";
import { TaskerShell } from "@/components/layout/TaskerShell";

export function TechnicianLayout({ children }: { children: ReactNode }) {
  return (
    <TaskerShell
      title="Suporte e Infraestrutura"
      subtitle="Ambiente tecnico"
      homePath="/technician"
      brandLabel="Suporte"
      brandIcon={Wrench}
      menuItems={[
        { title: "Inicio", icon: Home, path: "/technician" },
        { title: "Chamados", icon: ClipboardList, path: "/technician/tickets" },
        { title: "Tarefas", icon: ListChecks, path: "/technician/tasks" },
        { title: "Manuais", icon: BookOpen, path: "/technician/manuals" },
        { title: "Relatorios", icon: FileBarChart, path: "/technician/reports" },
      ]}
      headerActions={[
        { label: "Abrir chamado", icon: ClipboardPlus, path: "/technician/new-ticket" },
        { label: "Ambiente tecnico", icon: Wrench, path: "/technician" },
      ]}
    >
      {children}
    </TaskerShell>
  );
}
