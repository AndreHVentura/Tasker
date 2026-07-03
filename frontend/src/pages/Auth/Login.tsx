import { FormEvent, useState } from "react";
import { Navigate } from "react-router-dom";
import { Lock, Mail, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserRole } from "@/domain/user/User.types";
import { useAuth } from "@/hooks/useAuth";

export default function Login() {
  const { user, login } = useAuth();
  const [role, setRole] = useState<UserRole>("USER");

  if (user) return <Navigate to="/" replace />;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login(role);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#eaf1f8] p-4">
      <section className="grid min-h-[560px] w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-[1.2fr_0.8fr]">
        <div className="relative hidden bg-tasker-surface md:block">
          <img src="/banner_tasker.png" alt="Tasker" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-tasker-surface/15" />
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col justify-center px-8 py-10 sm:px-14">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-tasker-surface">Bem-vindo de volta!</h1>
            <h2 className="mt-2 text-2xl font-semibold text-tasker-surface">Sign In</h2>
            <p className="mt-3 text-sm text-zinc-600">
              Acesse o TASKER para abrir chamados, consultar atendimentos e acompanhar suas solicitações.
            </p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <Input className="h-12 rounded-full pl-11" placeholder="Username or email" defaultValue="usuario@tasker.local" />
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <Input className="h-12 rounded-full pl-11" type="password" placeholder="Password" defaultValue="Tasker123" />
            </div>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                <SelectTrigger className="h-12 rounded-full pl-11">
                  <SelectValue placeholder="Perfil" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USER">Usuario comum</SelectItem>
                  <SelectItem value="SUPERVISOR">Supervisor</SelectItem>
                  <SelectItem value="TECHNICIAN">Tecnico</SelectItem>
                  <SelectItem value="DEVELOPER">Desenvolvedor</SelectItem>
                  <SelectItem value="OWNER">Analista</SelectItem>
                  <SelectItem value="MANAGER">Gestor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="h-3.5 w-3.5 rounded border-zinc-300" />
              Remember me
            </label>
            <button type="button" className="font-medium text-[#0f4884]">
              Forgot password?
            </button>
          </div>

          <Button type="submit" className="mt-8 h-12 rounded-full bg-tasker-orange text-white hover:bg-[#fe8f33]">
            Sign In
          </Button>
        </form>
      </section>
    </main>
  );
}
