import { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DevelopmentLayout } from "@/components/development/DevelopmentLayout";

export default function DevelopmentProjectForm() {
  return (
    <DevelopmentLayout>
      <div className="space-y-6">
        <div>
          <Badge>Novo projeto</Badge>
          <h2 className="mt-3 text-2xl font-semibold">Cadastrar projeto</h2>
          <p className="mt-1 text-sm text-muted-foreground">Disponivel para o perfil Analista.</p>
        </div>
        <Tabs defaultValue="info" className="space-y-4">
          <TabsList className="flex h-auto flex-wrap justify-start">
            <TabsTrigger value="info">Informacoes</TabsTrigger>
            <TabsTrigger value="team">Equipe</TabsTrigger>
            <TabsTrigger value="requirements">Requisitos</TabsTrigger>
            <TabsTrigger value="advanced">Avancado</TabsTrigger>
          </TabsList>
          <TabsContent value="info"><Panel><Field label="Titulo" /><Field label="Objetivo" /><Field label="Empresa" /><Field label="Departamento" /><Area label="Descricao detalhada" /><div className="grid gap-4 md:grid-cols-3"><SelectBox label="Status" values={["Planejamento", "Ativo", "Pausado"]} /><SelectBox label="Prioridade" values={["Baixa", "Media", "Alta", "Critica"]} /><SelectBox label="Fase" values={["Planning", "Analysis", "Development", "Testing"]} /></div><div className="grid gap-4 md:grid-cols-3"><Field label="Data de inicio" type="date" /><Field label="Data de termino" type="date" /><Field label="Custo estimado" /></div></Panel></TabsContent>
          <TabsContent value="team"><Panel><Field label="Focal point" /><Area label="Membros do time" /><Area label="Stakeholders" /></Panel></TabsContent>
          <TabsContent value="requirements"><Panel><Area label="Requisitos funcionais" /><Area label="Requisitos nao funcionais" /><Area label="User cases" /></Panel></TabsContent>
          <TabsContent value="advanced"><Panel><Area label="Tecnologias" /><Area label="Riscos" /><div className="grid gap-4 md:grid-cols-3"><SelectBox label="Visibilidade" values={["PUBLIC", "PRIVATE"]} /><Field label="Numero de sprints" /><Field label="Semanas por sprint" /></div><Button>Salvar projeto</Button></Panel></TabsContent>
        </Tabs>
      </div>
    </DevelopmentLayout>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return <div className="space-y-4 rounded-md border border-border bg-card p-5 shadow-sm">{children}</div>;
}

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return <div className="space-y-2"><Label>{label}</Label><Input type={type} /></div>;
}

function Area({ label }: { label: string }) {
  return <div className="space-y-2"><Label>{label}</Label><Textarea className="min-h-28" /></div>;
}

function SelectBox({ label, values }: { label: string; values: string[] }) {
  return <div className="space-y-2"><Label>{label}</Label><Select defaultValue={values[0]}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{values.map((value) => <SelectItem key={value} value={value}>{value}</SelectItem>)}</SelectContent></Select></div>;
}
