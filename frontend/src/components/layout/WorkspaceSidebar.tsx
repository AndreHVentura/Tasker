import { Link, useLocation } from "react-router-dom";
import { BookOpen, History, Menu, PanelLeftClose, Search, SquarePen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const menuItems = [
  { title: "Novo chamado", icon: SquarePen, path: "/tickets/new" },
  { title: "Busca de chamados", icon: Search, path: "/tickets/search" },
  { title: "Biblioteca", icon: BookOpen, path: "/library" },
  { title: "Historico", icon: History, path: "/history" },
];

interface WorkspaceSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function WorkspaceSidebar({ collapsed, onToggle }: WorkspaceSidebarProps) {
  const location = useLocation();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300",
        collapsed ? "w-20" : "w-20 lg:w-72",
      )}
    >
      <div className="flex h-16 items-center justify-between px-4">
        <Link to="/" className={cn("flex items-center gap-3", collapsed && "justify-center")}>
          <img src="/tasker_banner.png" alt="Tasker" className="h-9 w-9 rounded-md object-cover" />
          {!collapsed && <span className="hidden text-lg font-semibold lg:inline">Tasker</span>}
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="h-9 w-9 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          aria-label="Alternar menu lateral"
        >
          {collapsed ? <Menu className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
        </Button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {menuItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                collapsed && "justify-center px-0",
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span className="hidden lg:inline">{item.title}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
