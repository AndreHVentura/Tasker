import { useEffect, useState } from "react";
import type React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AlertCircle, ArrowLeft, Boxes, Calendar, Clock, Download, Edit, FileText, GitBranch, Link as LinkIcon, Save, Workflow, X, } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { toast } from "sonner";
import { MainLayout } from "@/components/layout/MainLayout";
import { BpmnEditor } from "@/components/bpmn/BpmnEditor";
import { ProjectWorkboard } from "@/components/projects/ProjectWorkboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useProcesses } from "@/contexts/ProcessContext";
import { useProjects } from "@/contexts/ProjectContext";
import { diagramTemplates } from "@/data/mockData";

const statusLabels = {
  completed: { label: "Concluido", color: "bg-green-100 text-green-700" },
  "in-progress": { label: "Em andamento", color: "bg-blue-100 text-blue-700" },
  pending: { label: "Pendente", color: "bg-yellow-100 text-yellow-700" },
  interrupted: { label: "Interrompido", color: "bg-red-100 text-red-700" },
};

export default function ProcessDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { processes, updateProcess, updateProcessDiagram } = useProcesses();
  const { projects, updateProject } = useProjects();
  const [isEditingBpmn, setIsEditingBpmn] = useState(false);
  const [currentBpmnXml, setCurrentBpmnXml] = useState<string | undefined>();
  const [systemFlowchart, setSystemFlowchart] = useState("");
  const [useCaseDiagram, setUseCaseDiagram] = useState("");
  const [classDiagram, setClassDiagram] = useState("");
  const [sequenceDiagram, setSequenceDiagram] = useState("");

  const process = processes.find((item) => item.id === id);
  const linkedProject = process?.projectId
    ? projects.find((project) => project.id === process.projectId)
    : null;

  useEffect(() => {
    setCurrentBpmnXml(process?.bpmnDiagram);
    setSystemFlowchart(process?.systemFlowchart || "");
    setUseCaseDiagram(process?.umlDiagrams?.useCase || "");
    setClassDiagram(process?.umlDiagrams?.classDiagram || "");
    setSequenceDiagram(process?.umlDiagrams?.sequence || "");
  }, [process]);

  if (!process) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center py-16">
          <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold">Processo nao encontrado</h2>
          <Button variant="link" onClick={() => navigate("/processes")}>
            Voltar para Processos
          </Button>
        </div>
      </MainLayout>
    );
  }

  const statusInfo = statusLabels[process.status];
  const hasBpmn = !!currentBpmnXml;

  const handleSaveBpmn = (xml: string) => {
    updateProcessDiagram(process.id, xml);
    setCurrentBpmnXml(xml);
    toast.success("Diagrama BPMN salvo com sucesso!");
    setIsEditingBpmn(false);
  };

  const handleExportBpmn = () => {
    if (!currentBpmnXml) {
      toast.error("Nenhum diagrama para exportar");
      return;
    }

    const blob = new Blob([currentBpmnXml], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${process.name}.bpmn`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Arquivo BPMN exportado!");
  };

  const saveFlowchart = () => {
    updateProcess(process.id, { systemFlowchart });
    toast.success("Fluxograma de sistemas salvo!");
  };

  const saveUml = (
    field: "useCase" | "classDiagram" | "sequence",
    value: string,
    label: string,
  ) => {
    updateProcess(process.id, {
      umlDiagrams: {
        ...process.umlDiagrams,
        [field]: value,
      },
    });
    toast.success(`${label} salvo!`);
  };

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in pb-10">
        <div className="flex items-start gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/processes")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge className={statusInfo.color}>{statusInfo.label}</Badge>
              {linkedProject && <Badge variant="outline">{linkedProject.title}</Badge>}
            </div>
            <h1 className="text-2xl font-bold text-foreground">{process.name}</h1>
            <p className="text-muted-foreground mt-1">{process.description}</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Criado em</p>
                  <p className="font-semibold">
                    {format(new Date(process.createdAt), "dd MMM yyyy", { locale: ptBR })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-warning/10">
                  <Clock className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Ultima atualizacao</p>
                  <p className="font-semibold">
                    {format(new Date(process.updatedAt), "dd MMM yyyy", { locale: ptBR })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-success/10">
                  <LinkIcon className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Projeto vinculado</p>
                  {linkedProject ? (
                    <Button variant="link" className="h-auto p-0 font-semibold" asChild>
                      <Link to={`/projects/${linkedProject.id}`}>{linkedProject.title}</Link>
                    </Button>
                  ) : (
                    <p className="font-semibold text-muted-foreground">Nenhum projeto</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

       <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Boxes className="h-5 w-5" />
              Backlog
            </CardTitle>
          </CardHeader>
          <CardContent>
            {linkedProject ? (
              <ProjectWorkboard
                project={linkedProject}
                onChange={(tasks) => updateProject(linkedProject.id, { tasks })}
              />
            ) : (
              <EmptyPanel
                title="Nenhum projeto vinculado"
                description="Vincule este processo a um projeto para acompanhar kanban, lista de tarefas e roadmap."
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Workflow className="h-5 w-5" />
              Mapeamento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="bpmn" className="space-y-4">
              <TabsList>
                <TabsTrigger value="bpmn">Diagrama BPMN</TabsTrigger>
                <TabsTrigger value="system-flow">Fluxograma de sistemas</TabsTrigger>
              </TabsList>

              <TabsContent value="bpmn">
                <div className="overflow-hidden rounded-lg border">
                  <div className="border-b border-border p-3 bg-card flex items-center justify-between">
                    <h3 className="font-medium">Diagrama BPMN</h3>
                    <div className="flex items-center gap-2">
                      {!isEditingBpmn && (
                        <Button variant="outline" size="sm" onClick={() => setIsEditingBpmn(true)}>
                          <Edit className="h-4 w-4 mr-2" />
                          {hasBpmn ? "Editar" : "Criar"}
                        </Button>
                      )}
                      {isEditingBpmn ? (
                        <Button variant="outline" size="sm" onClick={() => setIsEditingBpmn(false)}>
                          <X className="h-4 w-4 mr-2" />
                          Cancelar
                        </Button>
                      ) : (
                        hasBpmn && (
                          <Button variant="outline" size="sm" onClick={handleExportBpmn}>
                            <Download className="h-4 w-4 mr-2" />
                            Exportar
                          </Button>
                        )
                      )}
                    </div>
                  </div>
                  <div className="h-[560px]">
                    {isEditingBpmn ? (
                      <BpmnEditor xml={currentBpmnXml} onSave={handleSaveBpmn} />
                    ) : hasBpmn ? (
                      <BpmnEditor xml={currentBpmnXml} onSave={handleSaveBpmn} readOnly />
                    ) : (
                      <EmptyPanel
                        title="Nenhum diagrama BPMN"
                        description="Crie ou importe o fluxo BPMN deste processo."
                        action={
                          <Button onClick={() => setIsEditingBpmn(true)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Criar diagrama BPMN
                          </Button>
                        }
                      />
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="system-flow">
                <DiagramTextArea
                  icon={<Workflow className="h-5 w-5" />}
                  title="Fluxograma de sistemas"
                  description="Registre os sistemas envolvidos, entradas, saidas e dependencias do fluxo."
                  value={systemFlowchart}
                  placeholder="Ex.: Comercial -> CRM -> API -> Banco de Dados -> Dashboard"
                  onChange={setSystemFlowchart}
                  onSave={saveFlowchart}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              UML
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="use-case" className="space-y-4">
              <TabsList>
                <TabsTrigger value="use-case">Caso de uso</TabsTrigger>
                <TabsTrigger value="class">Classe</TabsTrigger>
                <TabsTrigger value="sequence">Sequencia</TabsTrigger>
              </TabsList>

              <TabsContent value="use-case">
                <DiagramTextArea
                  icon={<FileText className="h-5 w-5" />}
                  title="Diagrama de caso de uso"
                  description="Descreva atores, objetivos e fluxos principais do processo."
                  value={useCaseDiagram}
                   placeholder={diagramTemplates.useCase}
                  onChange={setUseCaseDiagram}
                  onSave={() => saveUml("useCase", useCaseDiagram, "Caso de uso")}
                />
              </TabsContent>

              <TabsContent value="class">
                <DiagramTextArea
                  icon={<Boxes className="h-5 w-5" />}
                  title="Diagrama de classe"
                  description="Liste classes, atributos e relacionamentos principais do sistema."
                  value={classDiagram}
                  placeholder={diagramTemplates.classDiagram}
                  onChange={setClassDiagram}
                  onSave={() => saveUml("classDiagram", classDiagram, "Diagrama de classe")}
                />
              </TabsContent>

              <TabsContent value="sequence">
                <DiagramTextArea
                  icon={<GitBranch className="h-5 w-5" />}
                  title="Diagrama de sequencia"
                  description="Registre os participantes e a ordem das mensagens do fluxo."
                  value={sequenceDiagram}
                  placeholder={diagramTemplates.sequence}
                  onChange={setSequenceDiagram}
                  onSave={() => saveUml("sequence", sequenceDiagram, "Diagrama de sequencia")}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
function EmptyPanel({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center text-muted-foreground">
      <GitBranch className="h-12 w-12 mb-4 opacity-50" />
      <p className="text-lg font-medium text-foreground">{title}</p>
      <p className="mt-1 max-w-xl text-sm">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

function DiagramTextArea({
  icon,
  title,
  description,
  value,
  placeholder,
  onChange,
  onSave,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  onSave: () => void;
}) {
  return (
    <div className="rounded-lg border">
      <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-primary/10 p-2 text-primary">{icon}</div>
          <div>
            <h3 className="font-medium">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        <Button onClick={onSave}>
          <Save className="h-4 w-4 mr-2" />
          Salvar
        </Button>
      </div>
      <div className="p-4">
        <Textarea
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-[320px] resize-y font-mono text-sm"
        />
      </div>
    </div>
  );
}