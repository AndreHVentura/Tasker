import { ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  BookOpen,
  ClipboardList,
  FileBarChart,
  ListChecks,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  Settings,
  Sun,
  User,
  Wrench,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { roleLabel } from "@/domain/user/User.types";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const menuItems = [
  { title: "Chamados", icon: ClipboardList, path: "/technician/tickets" },
  { title: "Tarefas", icon: ListChecks, path: "/technician/tasks" },
  { title: "Manuais", icon: BookOpen, path: "/technician/manuals" },
  { title: "Relatorios", icon: FileBarChart, path: "/technician/reports" },
];

export function TechnicianLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("tasker-theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("tasker-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  if (!user) return null;

  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-background">
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300",
          collapsed ? "w-20" : "w-20 lg:w-72",
        )}
      >
        <div className="flex h-16 items-center justify-between px-4">
          <Link to="/technician" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
              <Wrench className="h-5 w-5" />
            </div>
            {!collapsed && <span className="hidden text-lg font-semibold lg:inline">Suporte</span>}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed((value) => !value)}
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

      <div className={cn("min-h-screen transition-all duration-300", collapsed ? "pl-20" : "pl-20 lg:pl-72")}>
        <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 px-6 py-3 backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="icon" className="text-primary hover:bg-accent hover:text-accent-foreground">
                <Link to="/technician/new-ticket" aria-label="Abrir chamado">
                  <img src="/tasker_banner.png" alt="Tasker" className="h-7 w-7 rounded object-cover" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="icon" className="text-primary hover:bg-accent hover:text-accent-foreground">
                <Link to="/technician" aria-label="Ambiente de trabalho do tecnico">
                  <Wrench className="h-5 w-5" />
                </Link>
              </Button>
              <div className="ml-2">
                <p className="text-sm text-muted-foreground">Ambiente tecnico</p>
                <h1 className="text-xl font-semibold text-foreground">Suporte e Infraestrutura</h1>
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-auto gap-3 rounded-md px-2 py-2">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-accent text-xs font-semibold text-accent-foreground">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden text-left sm:block">
                    <span className="block text-sm font-semibold">{user.name}</span>
                    <span className="block text-xs text-muted-foreground">{user.department}</span>
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 rounded-md">
                <div className="px-3 py-2">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{roleLabel[user.role]}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Perfil
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Configuracoes
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDarkMode((value) => !value)}>
                  {darkMode ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
                  {darkMode ? "Modo claro" : "Modo escuro"}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl px-6 py-6">{children}</main>
      </div>
    </div>
  );
}
