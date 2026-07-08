import { ComponentType, ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Moon,
  Settings,
  Sun,
  User,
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

type ShellMenuItem = {
  title: string;
  icon: ComponentType<{ className?: string }>;
  path: string;
};

type ShellAction = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  path: string;
};

interface TaskerShellProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  homePath: string;
  brandLabel: string;
  brandIcon?: ComponentType<{ className?: string }>;
  menuItems: ShellMenuItem[];
  headerActions?: ShellAction[];
}

export function TaskerShell({
  children,
  title,
  subtitle,
  homePath,
  brandLabel,
  menuItems,
  headerActions = [],
}: TaskerShellProps) {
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
    <div className="min-h-screen bg-background text-foreground">
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-screen flex-col bg-sidebar text-sidebar-foreground transition-all duration-300",
          collapsed ? "w-[74px]" : "w-[74px] lg:w-60",
        )}
      >
        <div className="flex h-16 items-center justify-center border-b border-sidebar-border px-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed((value) => !value)}
            className="h-10 w-10 rounded-md text-sidebar-foreground/85 hover:bg-sidebar-accent/15 hover:text-sidebar-foreground"
            aria-label="Alternar menu lateral"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {!collapsed && <p className="hidden px-3 pb-3 text-xs font-bold text-sidebar-foreground lg:block">{brandLabel}</p>}
          {menuItems.map((item) => {
            const active =
              item.path === homePath
                ? location.pathname === item.path
                : location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex h-10 items-center gap-3 rounded-md px-3 text-xs font-semibold transition-colors",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/85 hover:bg-sidebar-accent/15 hover:text-sidebar-foreground",
                  collapsed && "justify-center px-0",
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="hidden lg:inline">{item.title}</span>}
              </Link>
            );
          })}
        </nav>

      </aside>

      <div className={cn("min-h-screen transition-all duration-300", collapsed ? "pl-[74px]" : "pl-[74px] lg:pl-60")}>
        <header className="sticky top-0 z-30 border-b border-border bg-card px-5 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold text-foreground">{title}</h1>
              {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
            </div>

            <div className="flex items-center gap-2">
              {headerActions.length > 0 && (
                <nav className="flex items-center gap-1 rounded-full bg-muted/70 p-1" aria-label="Troca de ambiente">
                  {headerActions.map((action) => {
                    const exactActivePath = headerActions.find((item) => location.pathname === item.path)?.path;
                    const active = exactActivePath
                      ? action.path === exactActivePath
                      : action.path === homePath
                        ? location.pathname === action.path
                        : location.pathname === action.path || location.pathname.startsWith(`${action.path}/`);

                    return (
                      <Button
                        key={action.path}
                        asChild
                        variant="ghost"
                        className={cn(
                          "h-9 rounded-full px-3 text-xs font-bold transition-colors sm:px-4",
                          active
                            ? "bg-foreground text-background shadow-sm hover:bg-foreground/90 hover:text-background"
                            : "text-foreground hover:bg-background/80",
                        )}
                      >
                        <Link to={action.path} aria-label={action.label} className="flex items-center gap-2">
                          <action.icon className="h-4 w-4 shrink-0" />
                          <span className="hidden sm:inline">{action.label}</span>
                        </Link>
                      </Button>
                    );
                  })}
                </nav>
              )}
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-muted" aria-label="Notificacoes">
                <Bell className="h-4 w-4" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-9 gap-2 rounded-full px-2 hover:bg-muted">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="bg-accent text-[10px] font-bold text-accent-foreground">{initials}</AvatarFallback>
                    </Avatar>
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64 rounded-md">
                  <div className="px-3 py-2">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{roleLabel[user.role]} - {user.department}</p>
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
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-5 py-5">{children}</main>
      </div>
    </div>
  );
}
