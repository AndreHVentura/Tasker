import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { CurrentUser, UserRole } from "@/domain/user/User.types";

interface AuthContextValue {
  user: CurrentUser | null;
  login: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const usersByRole: Record<UserRole, CurrentUser> = {
  USER: {
    id: "user-1",
    name: "Andre Ventura",
    email: "andre.ventura@tasker.local",
    role: "USER",
    department: "Financeiro",
    location: "Predio Administrativo",
  },
  SUPERVISOR: {
    id: "supervisor-1",
    name: "Marina Costa",
    email: "marina.costa@tasker.local",
    role: "SUPERVISOR",
    department: "Operacoes",
    location: "Predio Industrial",
  },
  TECHNICIAN: {
    id: "technician-1",
    name: "Rafael Lima",
    email: "rafael.lima@tasker.local",
    role: "TECHNICIAN",
    department: "Suporte e Infraestrutura",
    location: "Predio Administrativo",
  },
  DEVELOPER: {
    id: "developer-1",
    name: "Luana Costa",
    email: "luana.costa@tasker.local",
    role: "DEVELOPER",
    department: "Desenvolvimento",
    location: "Predio Administrativo",
  },
  OWNER: {
    id: "owner-1",
    name: "Eduardo Brito",
    email: "eduardo.brito@tasker.local",
    role: "OWNER",
    department: "Analise de Sistemas",
    location: "Predio Administrativo",
  },
  MANAGER: {
    id: "manager-1",
    name: "Carolina Mendes",
    email: "carolina.mendes@tasker.local",
    role: "MANAGER",
    department: "Gestao de TI",
    location: "Predio Administrativo",
  },
};

function readStoredUser(): CurrentUser | null {
  const storedRole = localStorage.getItem("tasker-role") as UserRole | null;
  if (!storedRole) return null;
  return usersByRole[storedRole] ?? null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(() => readStoredUser());

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      login(role) {
        localStorage.setItem("tasker-role", role);
        setUser(usersByRole[role]);
      },
      logout() {
        localStorage.removeItem("tasker-role");
        setUser(null);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }
  return context;
}
