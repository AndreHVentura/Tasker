import { Edit, Power, UserPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ManagerLayout } from "@/components/manager/ManagerLayout";
import { roleLabel, UserRole } from "@/domain/user/User.types";
import { mockUsers } from "@/data/userMockData";

const roles: UserRole[] = ["USER", "SUPERVISOR", "TECHNICIAN", "DEVELOPER", "OWNER", "MANAGER"];

export default function ManagerUsers() {
  return (
    <ManagerLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">Usuarios</h2>
          <p className="mt-1 text-sm text-muted-foreground">Cadastre, edite, inative e altere roles seguindo o compliance do sistema.</p>
        </div>

        <section className="rounded-md border border-border bg-card p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2"><UserPlus className="h-5 w-5 text-primary" /><h3 className="font-semibold">Novo usuario</h3></div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Field label="Nome" />
            <Field label="Email" />
            <Field label="Departamento" />
            <div className="space-y-2"><Label>Role</Label><RoleSelect defaultRole="USER" /></div>
          </div>
          <Button className="mt-4">Cadastrar usuario</Button>
        </section>

        <section className="rounded-md border border-border bg-card shadow-sm">
          <Table>
            <TableHeader><TableRow><TableHead>Usuario</TableHead><TableHead>Email</TableHead><TableHead>Departamento</TableHead><TableHead>Role</TableHead><TableHead>Acoes</TableHead></TableRow></TableHeader>
            <TableBody>
              {mockUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.department}</TableCell>
                  <TableCell><RoleSelect defaultRole={user.role} /></TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon"><Edit className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon"><Power className="h-4 w-4" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="px-4 pb-4"><Badge variant="outline">Mudancas de role devem gerar auditoria: changedBy, previousRole e timestamp.</Badge></div>
        </section>
      </div>
    </ManagerLayout>
  );
}

function Field({ label }: { label: string }) {
  return <div className="space-y-2"><Label>{label}</Label><Input /></div>;
}

function RoleSelect({ defaultRole }: { defaultRole: UserRole }) {
  return <Select defaultValue={defaultRole}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{roles.map((role) => <SelectItem key={role} value={role}>{roleLabel[role]}</SelectItem>)}</SelectContent></Select>;
}
