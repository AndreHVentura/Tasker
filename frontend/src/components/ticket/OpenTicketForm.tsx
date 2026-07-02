import { useMemo, useState } from "react";
import { FilePlus2, HardDrive, MonitorCog, Plus, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { TicketType } from "@/domain/ticket/Ticket.types";
import { useAuth } from "@/hooks/useAuth";
import { departmentOptions, equipmentOptions, locationOptions, systemOptions } from "@/data/ticketMockData";

export function OpenTicketForm() {
  const { user } = useAuth();
  const [ticketType, setTicketType] = useState<TicketType>("HARDWARE");

  const isSupervisor = user?.role === "SUPERVISOR";
  const requestOptions = useMemo<TicketType[]>(() => {
    if (!isSupervisor) return ["HARDWARE", "SOFTWARE"];
    return ["HARDWARE", "SOFTWARE", "SYSTEM_UPDATE", "NEW_SYSTEM"];
  }, [isSupervisor]);

  const showEquipment = ticketType === "HARDWARE";
  const showSystem = ticketType === "SOFTWARE" || ticketType === "SYSTEM_UPDATE";
  const showSystemRequest = isSupervisor && (ticketType === "SYSTEM_UPDATE" || ticketType === "NEW_SYSTEM");

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Como podemos te ajudar?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Abra um chamado com as informacoes essenciais para a equipe direcionar o atendimento.
          </p>
        </div>

        <div className="rounded-md border border-border bg-card p-5 shadow-sm">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Titulo do problema</Label>
              <Input id="title" placeholder="Ex: Impressora do setor fiscal nao imprime" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Relate o que esta acontecendo</Label>
              <Textarea
                id="description"
                className="min-h-36 resize-none"
                placeholder="Descreva o problema, quando comecou, mensagens de erro e impactos no trabalho."
              />
            </div>
          </div>
        </div>

        <div className="rounded-md border border-border bg-card p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <MonitorCog className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Tipo de problema</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex items-center gap-3 rounded-md border border-border p-3">
              <Checkbox checked={ticketType === "HARDWARE"} onCheckedChange={() => setTicketType("HARDWARE")} />
              <span className="text-sm font-medium">Problema de hardware</span>
            </label>
            <label className="flex items-center gap-3 rounded-md border border-border p-3">
              <Checkbox checked={ticketType === "SOFTWARE"} onCheckedChange={() => setTicketType("SOFTWARE")} />
              <span className="text-sm font-medium">Erro em software</span>
            </label>
            {showEquipment && (
              <Select defaultValue={equipmentOptions[0]}>
                <SelectTrigger>
                  <SelectValue placeholder="Equipamento defeituoso" />
                </SelectTrigger>
                <SelectContent>
                  {equipmentOptions.map((equipment) => (
                    <SelectItem key={equipment} value={equipment}>
                      {equipment}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            {showSystem && (
              <Select defaultValue={systemOptions[0]}>
                <SelectTrigger>
                  <SelectValue placeholder="Sistema com erro" />
                </SelectTrigger>
                <SelectContent>
                  {systemOptions.map((system) => (
                    <SelectItem key={system} value={system}>
                      {system}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>

        <div className="rounded-md border border-border bg-card p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <HardDrive className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Local</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Select defaultValue={user?.location}>
              <SelectTrigger>
                <SelectValue placeholder="Localizacao" />
              </SelectTrigger>
              <SelectContent>
                {locationOptions.map((location) => (
                  <SelectItem key={location} value={location}>
                    {location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select defaultValue={user?.department}>
              <SelectTrigger>
                <SelectValue placeholder="Departamento" />
              </SelectTrigger>
              <SelectContent>
                {departmentOptions.map((department) => (
                  <SelectItem key={department} value={department}>
                    {department}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {isSupervisor && (
          <div className="rounded-md border border-border bg-card p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Requisicao de sistema</h3>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {requestOptions.slice(2).map((type) => (
                <label key={type} className="flex items-center gap-3 rounded-md border border-border p-3">
                  <Checkbox checked={ticketType === type} onCheckedChange={() => setTicketType(type)} />
                  <span className="text-sm font-medium">
                    {type === "SYSTEM_UPDATE" ? "Atualizacao/manutencao" : "Novo sistema"}
                  </span>
                </label>
              ))}
            </div>
            {showSystemRequest && (
              <p className="mt-3 text-sm text-muted-foreground">
                Esta solicitacao sera encaminhada para a fila responsavel por desenvolvimento e gestao.
              </p>
            )}
          </div>
        )}

        <Button className="gap-2">
          <Send className="h-4 w-4" />
          Abrir chamado
        </Button>
      </section>

      <aside className="space-y-4 rounded-md border border-border bg-card p-5 shadow-sm lg:sticky lg:top-24 lg:h-fit">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Arquivos</h3>
          <Button variant="ghost" size="icon" aria-label="Adicionar arquivo">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-border bg-muted/40 px-5 text-center transition-colors hover:bg-muted">
          <FilePlus2 className="mb-3 h-9 w-9 text-muted-foreground" />
          <span className="text-sm font-medium">Adicione prints, imagens, documentos ou PDFs</span>
          <span className="mt-1 text-xs text-muted-foreground">Clique para anexar arquivos pertinentes ao chamado.</span>
          <input type="file" multiple className="sr-only" />
        </label>
      </aside>
    </div>
  );
}
