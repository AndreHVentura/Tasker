export type UserRole = "USER" | "SUPERVISOR" | "TECHNICIAN" | "DEVELOPER" | "OWNER" | "MANAGER";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  location: string;
}

export const roleLabel: Record<UserRole, string> = {
  USER: "Usuario comum",
  SUPERVISOR: "Supervisor",
  TECHNICIAN: "Tecnico de suporte",
  DEVELOPER: "Desenvolvedor",
  OWNER: "Analista",
  MANAGER: "Gestor",
};
