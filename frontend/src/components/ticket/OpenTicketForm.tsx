import { useMemo, useState } from "react";
import { FilePlus2, HardDrive, MonitorCog, Plus, Send, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { TicketType, ticketTypeLabel } from "@/domain/ticket/Ticket.types";
import { useAuth } from "@/hooks/useAuth";
import { departmentOptions, equipmentOptions, locationOptions, systemOptions } from "@/data/ticketMockData";

const priorityOptions = [
  { value: "LOW", label: "Baixa" },
  { value: "MEDIUM", label: "Media" },
  { value: "HIGH", label: "Alta" },
  { value: "CRITICAL", label: "Critica" },
];

export function OpenTicketForm() {
  const { user } = useAuth();
  const [problemType, setProblemType] = useState<TicketType>("HARDWARE");
  const [systemRequestType, setSystemRequestType] = useState<"NONE" | "NEW_SYSTEM" | "SYSTEM_UPDATE">("NONE");

  const isSupervisor = user?.role === "SUPERVISOR";
  const requestOptions = useMemo<TicketType[]>(() => ["HARDWARE", "SOFTWARE"], []);
  const problemDisabled = isSupervisor && systemRequestType !== "NONE";

  const showEquipment = problemType === "HARDWARE";
  const showSystem = problemType === "SOFTWARE";

  const panelClass = "rounded-[1.5rem] border border-white/10 bg-tasker-panel p-5 text-white shadow-sm";
  const selectClass = "h-11 rounded-2xl border-white/10 bg-tasker-surface text-white ring-offset-tasker-panel focus:ring-tasker-orange [&>span]:text-white";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Como podemos te ajudar?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Abra um chamado com as informacoes essenciais para a equipe direcionar o atendimento.
          </p>
        </div>

        <div className={panelClass}>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-white">Titulo do problema</Label>
              <Input
                id="title"
                placeholder="Ex: Impressora do setor fiscal nao imprime"
                className="h-11 rounded-2xl border-white/10 bg-tasker-surface text-white placeholder:text-tasker-silver"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description" className="text-white">Relate o que esta acontecendo</Label>
              <Textarea
                id="description"
                className="min-h-36 resize-none rounded-2xl border-white/10 bg-tasker-surface text-white placeholder:text-tasker-silver"
                placeholder="Descreva o problema, quando comecou, mensagens de erro e impactos no trabalho."
              />
            </div>
          </div>
        </div>

        {isSupervisor && (
          <div className={panelClass}>
            <div className="mb-4 flex items-center gap-2">
              <Plus className="h-5 w-5 text-tasker-orange" />
              <h3 className="font-semibold">Requisicao de sistema</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-tasker-surface p-4 transition-colors hover:bg-tasker-black/40">
                <Checkbox
                  checked={systemRequestType === "NEW_SYSTEM"}
                  onCheckedChange={(checked) => setSystemRequestType(checked ? "NEW_SYSTEM" : "NONE")}
                />
                <span className="text-sm font-semibold text-white">Novo sistema</span>
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-tasker-surface p-4 transition-colors hover:bg-tasker-black/40">
                <Checkbox
                  checked={systemRequestType === "SYSTEM_UPDATE"}
                  onCheckedChange={(checked) => setSystemRequestType(checked ? "SYSTEM_UPDATE" : "NONE")}
                />
                <span className="text-sm font-semibold text-white">Atualizacao / manutencao</span>
              </label>
            </div>

            {systemRequestType === "SYSTEM_UPDATE" && (
              <div className="mt-4">
                <Select defaultValue={systemOptions[0]}>
                  <SelectTrigger className={selectClass}>
                    <SelectValue placeholder="Sistema para atualizacao/manutencao" />
                  </SelectTrigger>
                  <SelectContent>
                    {systemOptions.map((system) => (
                      <SelectItem key={system} value={system}>
                        {system}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {systemRequestType !== "NONE" && (
              <p className="mt-4 text-sm text-tasker-silver">
                O card de tipo de problema foi bloqueado porque esta solicitacao sera tratada como requisicao de sistema.
              </p>
            )}
          </div>
        )}

        <Button className="h-12 rounded-full bg-tasker-panel px-5 text-white hover:bg-tasker-surface">
          <Send className="h-4 w-4" />
          Abrir chamado
        </Button>
      </section>

      <aside className="space-y-4 lg:sticky lg:top-24 lg:h-fit">
        <div className={panelClass}>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Arquivos</h3>
          </div>
          <label className="mt-4 flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-[1.25rem] border border-dashed border-tasker-silver/60 bg-tasker-black/25 px-5 text-center transition-colors hover:bg-tasker-black/40">
            <FilePlus2 className="mb-3 h-9 w-9 text-tasker-silver" />
            <span className="text-sm font-semibold text-white">Adicione prints, imagens, documentos ou PDFs</span>
            <span className="mt-2 text-xs text-tasker-silver">Clique para anexar arquivos pertinentes ao chamado.</span>
            <input type="file" multiple className="sr-only" />
          </label>
        </div>

        <div className={`${panelClass} ${problemDisabled ? "pointer-events-none opacity-45 grayscale" : ""}`}>
          <div className="mb-4 flex items-center gap-2">
            <MonitorCog className="h-5 w-5 text-tasker-orange" />
            <h3 className="font-semibold">Tipo de problema</h3>
          </div>
          <div className="space-y-4">
            <Select value={problemType} onValueChange={(value) => setProblemType(value as TicketType)} disabled={problemDisabled}>
              <SelectTrigger className={selectClass}>
                <SelectValue placeholder="Selecione o tipo de requisicao" />
              </SelectTrigger>
              <SelectContent>
                {requestOptions.map((type) => (
                  <SelectItem key={type} value={type}>
                    {ticketTypeLabel[type]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {showEquipment && (
              <Select defaultValue={equipmentOptions[0]}>
                <SelectTrigger className={selectClass}>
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
                <SelectTrigger className={selectClass}>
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

        <div className={panelClass}>
          <div className="mb-4 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-tasker-orange" />
            <h3 className="font-semibold">Prioridade</h3>
          </div>
          <Select defaultValue="MEDIUM">
            <SelectTrigger className={selectClass}>
              <SelectValue placeholder="Nivel de urgencia" />
            </SelectTrigger>
            <SelectContent>
              {priorityOptions.map((priority) => (
                <SelectItem key={priority.value} value={priority.value}>
                  {priority.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className={panelClass}>
          <div className="mb-4 flex items-center gap-2">
            <HardDrive className="h-5 w-5 text-tasker-orange" />
            <h3 className="font-semibold">Local</h3>
          </div>
          <div className="space-y-4">
            <Select defaultValue={user?.location}>
              <SelectTrigger className={selectClass}>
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
              <SelectTrigger className={selectClass}>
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
      </aside>
    </div>
  );
}
