import { CurrentUser } from "@/domain/user/User.types";

export const mockUsers: CurrentUser[] = [
  {
    id: "user-1",
    name: "Andre Ventura",
    email: "andre.ventura@tasker.local",
    role: "USER",
    department: "Financeiro",
    location: "Predio Administrativo",
  },
  {
    id: "supervisor-1",
    name: "Marina Costa",
    email: "marina.costa@tasker.local",
    role: "SUPERVISOR",
    department: "Operacoes",
    location: "Predio Industrial",
  },
  {
    id: "technician-1",
    name: "Rafael Lima",
    email: "rafael.lima@tasker.local",
    role: "TECHNICIAN",
    department: "Suporte e Infraestrutura",
    location: "Predio Administrativo",
  },
  {
    id: "technician-2",
    name: "Bianca Reis",
    email: "bianca.reis@tasker.local",
    role: "TECHNICIAN",
    department: "Suporte e Infraestrutura",
    location: "Predio Administrativo",
  },
  {
    id: "developer-1",
    name: "Luana Costa",
    email: "luana.costa@tasker.local",
    role: "DEVELOPER",
    department: "Desenvolvimento",
    location: "Predio Administrativo",
  },
  {
    id: "owner-1",
    name: "Eduardo Brito",
    email: "eduardo.brito@tasker.local",
    role: "OWNER",
    department: "Analise de Sistemas",
    location: "Predio Administrativo",
  },
];
