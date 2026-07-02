import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { format } from "date-fns";
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  X,
  AlertCircle,
  CheckCircle2,
  Users,
  Target,
  FileText,
  DollarSign,
  Calendar,
  Tag,
  GitBranch,
  Shield,
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import * as z from "zod";
import { useProjects } from "@/contexts/ProjectContext";
import {
  ProjectStatus,
  ProjectPriority,
  ProjectPhase,
  Company,
} from "@/types/project";

// Schema de validação com Zod
const projectFormSchema = z.object({
  // Informações Básicas
  title: z.string().min(3, "Título deve ter pelo menos 3 caracteres"),
  objective: z.string().min(10, "Objetivo deve ter pelo menos 10 caracteres"),
  description: z
    .string()
    .min(20, "Descrição deve ter pelo menos 20 caracteres"),
  status: z.enum([
    "completed",
    "in-progress",
    "pending",
    "interrupted",
  ] as const),
  priority: z.enum(["low", "medium", "high", "critical"] as const),
  phase: z.enum([
    "definition",
    "planning",
    "execution",
    "monitoring",
    "control",
    "closure",
  ] as const),
  company: z.enum(["Compbyte", "Aussel", "Memorial"] as const),

  // Equipe
  responsible: z.string().min(3, "Nome do responsável é obrigatório"),
  team: z.array(z.string()).min(1, "Adicione pelo menos um membro da equipe"),

  // Datas
  startDate: z.string().min(1, "Data de início é obrigatória"),
  endDate: z.string().min(1, "Data de término é obrigatória"),

  // Custos
  estimatedCost: z.number().min(1, "Custo estimado deve ser maior que 0"),
  actualCost: z.number().min(0, "Custo atual deve ser maior ou igual a 0"),

  // Escopo
  scope: z.string().min(10, "Escopo deve ter pelo menos 10 caracteres"),

  // Tecnologias
  technologies: z
    .array(z.string())
    .min(1, "Adicione pelo menos uma tecnologia"),

  // Riscos
  risks: z.array(z.string()),

  // Requisitos
  functionalRequirements: z.array(
    z.object({
      id: z.string().optional(),
      type: z.literal("functional"),
      description: z.string().min(5, "Descrição do requisito é obrigatória"),
      priority: z.enum(["low", "medium", "high", "critical"] as const),
    }),
  ),

  nonFunctionalRequirements: z.array(
    z.object({
      id: z.string().optional(),
      type: z.literal("non-functional"),
      description: z.string().min(5, "Descrição do requisito é obrigatória"),
      priority: z.enum(["low", "medium", "high", "critical"] as const),
    }),
  ),

  // Stakeholders
  stakeholders: z.array(
    z.object({
      id: z.string().optional(),
      name: z.string().min(3, "Nome do stakeholder é obrigatório"),
      role: z.string().min(2, "Cargo do stakeholder é obrigatório"),
      department: z.string().min(2, "Departamento é obrigatório"),
      email: z.string().email("Email inválido").optional(),
    }),
  ),
});

type ProjectFormValues = z.infer<typeof projectFormSchema>;

// Função para gerar número do projeto
const generateProjectNumber = () => {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");
  return `PRJ-${year}-${random}`;
};

export default function ProjectForm() {
  const navigate = useNavigate();
  const { addProject } = useProjects();
  const [activeTab, setActiveTab] = useState("basic");
  const [newTechnology, setNewTechnology] = useState("");
  const [newTeamMember, setNewTeamMember] = useState("");
  const [newRisk, setNewRisk] = useState("");

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      title: "",
      objective: "",
      description: "",
      status: "pending",
      priority: "medium",
      phase: "definition",
      company: "Compbyte",
      responsible: "",
      team: [],
      startDate: format(new Date(), "yyyy-MM-dd"),
      endDate: format(
        new Date(new Date().setMonth(new Date().getMonth() + 3)),
        "yyyy-MM-dd",
      ),
      estimatedCost: 0,
      actualCost: 0,
      scope: "",
      technologies: [],
      risks: [],
      functionalRequirements: [],
      nonFunctionalRequirements: [],
      stakeholders: [],
    },
  });

  // Field arrays para listas dinâmicas
  const {
    fields: teamFields,
    append: appendTeam,
    remove: removeTeam,
  } = useFieldArray({
    control: form.control,
    name: "team",
  });

  const {
    fields: techFields,
    append: appendTech,
    remove: removeTech,
  } = useFieldArray({
    control: form.control,
    name: "technologies",
  });

  const {
    fields: riskFields,
    append: appendRisk,
    remove: removeRisk,
  } = useFieldArray({
    control: form.control,
    name: "risks",
  });

  const {
    fields: funcReqFields,
    append: appendFuncReq,
    remove: removeFuncReq,
  } = useFieldArray({
    control: form.control,
    name: "functionalRequirements",
  });

  const {
    fields: nonFuncReqFields,
    append: appendNonFuncReq,
    remove: removeNonFuncReq,
  } = useFieldArray({
    control: form.control,
    name: "nonFunctionalRequirements",
  });

  const {
    fields: stakeholderFields,
    append: appendStakeholder,
    remove: removeStakeholder,
  } = useFieldArray({
    control: form.control,
    name: "stakeholders",
  });

  const onSubmit = (data: ProjectFormValues) => {
    // Gerar ID e número do projeto
    const newProject = {
      ...data,
      id: Date.now().toString(),
      projectNumber: generateProjectNumber(),
      currentVersion: "1.0.0",
      versions: [
        {
          id: Date.now().toString(),
          version: "1.0.0",
          createdAt: new Date(),
          notes: "Versão inicial do projeto",
          changes: ["Projeto criado"],
        },
      ],
      tasks: [],
      resources: [],
      qualityMetrics: [],
      communicationPlan: "",
      acquisitions: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Usar o contexto para adicionar o projeto
    addProject(newProject);

    toast.success(`Projeto ${newProject.projectNumber} criado com sucesso!`);

    // Redirecionar para a lista de projetos
    setTimeout(() => {
      navigate("/projects");
    }, 1500);
  };

  const addTechnology = () => {
    if (newTechnology.trim()) {
      appendTech(newTechnology.trim());
      setNewTechnology("");
    }
  };

  const addTeamMember = () => {
    if (newTeamMember.trim()) {
      appendTeam(newTeamMember.trim());
      setNewTeamMember("");
    }
  };

  const addRisk = () => {
    if (newRisk.trim()) {
      appendRisk(newRisk.trim());
      setNewRisk("");
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in pb-10">
        {/* Header */}
        <div className="flex items-start gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/projects">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground">Novo Projeto</h1>
            <p className="text-muted-foreground mt-1">
              Preencha os dados para criar um novo projeto
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="destructive" asChild>
              <Link to="/projects">Cancelar</Link>
            </Button>
            <Button onClick={form.handleSubmit(onSubmit)}>
              <Save className="h-4 w-4 mr-2" />
              Salvar Projeto
            </Button>
          </div>
        </div>

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="space-y-6"
            >
              <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
                <TabsTrigger value="basic">Informações</TabsTrigger>
                <TabsTrigger value="team">Equipe</TabsTrigger>
                <TabsTrigger value="requirements">Requisitos</TabsTrigger>
                <TabsTrigger value="advanced">Avançado</TabsTrigger>
              </TabsList>

              {/* Aba: Informações Básicas */}
              <TabsContent value="basic" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Informações Básicas
                    </CardTitle>
                    <CardDescription>
                      Dados principais do projeto
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid gap-6 lg:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Título do Projeto *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Ex: Sistema de Gestão de Estoque"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Empresa *</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecione a empresa" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Compbyte">
                                  Compbyte
                                </SelectItem>
                                <SelectItem value="Aussel">Aussel</SelectItem>
                                <SelectItem value="Memorial">
                                  Memorial
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="objective"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Objetivo do Projeto *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Ex: Desenvolver um sistema integrado para controle de estoque"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Descrição Detalhada *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Descreva o projeto em detalhes..."
                              className="min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid gap-6 lg:grid-cols-3">
                      <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Status</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecione o status" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="pending">
                                  Pendente
                                </SelectItem>
                                <SelectItem value="in-progress">
                                  Em Andamento
                                </SelectItem>
                                <SelectItem value="completed">
                                  Concluído
                                </SelectItem>
                                <SelectItem value="interrupted">
                                  Interrompido
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="priority"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Prioridade</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecione a prioridade" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="low">Baixa</SelectItem>
                                <SelectItem value="medium">Média</SelectItem>
                                <SelectItem value="high">Alta</SelectItem>
                                <SelectItem value="critical">
                                  Crítica
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phase"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Fase</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecione a fase" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="definition">
                                  Definição
                                </SelectItem>
                                <SelectItem value="planning">
                                  Planejamento
                                </SelectItem>
                                <SelectItem value="execution">
                                  Execução
                                </SelectItem>
                                <SelectItem value="monitoring">
                                  Monitoramento
                                </SelectItem>
                                <SelectItem value="control">
                                  Controle
                                </SelectItem>
                                <SelectItem value="closure">
                                  Encerramento
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Datas e Custos
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6 lg:grid-cols-4">
                      <FormField
                        control={form.control}
                        name="startDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Data de Início *</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="endDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Data de Término *</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="estimatedCost"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Custo Estimado (R$) *</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                {...field}
                                onChange={(e) =>
                                  field.onChange(parseFloat(e.target.value))
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="actualCost"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Custo Atual (R$)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                {...field}
                                onChange={(e) =>
                                  field.onChange(parseFloat(e.target.value))
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="mt-6">
                      <FormField
                        control={form.control}
                        name="scope"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Escopo do Projeto *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Ex: Sistema completo de gestão de estoque para 3 filiais"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Aba: Equipe */}
              <TabsContent value="team" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Responsável e Equipe
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <FormField
                      control={form.control}
                      name="responsible"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Responsável pelo Projeto *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Nome do responsável"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div>
                      <Label>Membros da Equipe *</Label>
                      <div className="flex gap-2 mt-2">
                        <Input
                          placeholder="Nome do membro"
                          value={newTeamMember}
                          onChange={(e) => setNewTeamMember(e.target.value)}
                          onKeyPress={(e) =>
                            e.key === "Enter" &&
                            (e.preventDefault(), addTeamMember())
                          }
                        />
                        <Button type="button" onClick={addTeamMember}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {teamFields.map((field, index) => (
                          <Badge
                            key={field.id}
                            variant="secondary"
                            className="px-3 py-1"
                          >
                            {form.watch(`team.${index}`)}
                            <button
                              type="button"
                              onClick={() => removeTeam(index)}
                              className="ml-2 hover:text-destructive"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                      {form.formState.errors.team && (
                        <p className="text-sm text-destructive mt-2">
                          {form.formState.errors.team.message}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Stakeholders
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {stakeholderFields.map((field, index) => (
                      <div
                        key={field.id}
                        className="p-4 border rounded-lg space-y-4"
                      >
                        <div className="flex justify-between items-center">
                          <h4 className="font-medium">
                            Stakeholder {index + 1}
                          </h4>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeStakeholder(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid gap-4 lg:grid-cols-2">
                          <FormField
                            control={form.control}
                            name={`stakeholders.${index}.name`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Nome</FormLabel>
                                <FormControl>
                                  <Input {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name={`stakeholders.${index}.role`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Cargo</FormLabel>
                                <FormControl>
                                  <Input {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name={`stakeholders.${index}.department`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Departamento</FormLabel>
                                <FormControl>
                                  <Input {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name={`stakeholders.${index}.email`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                  <Input type="email" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        appendStakeholder({
                          name: "",
                          role: "",
                          department: "",
                        })
                      }
                      className="w-full"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Adicionar Stakeholder
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Aba: Requisitos */}
              <TabsContent value="requirements" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5" />
                      Requisitos Funcionais
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {funcReqFields.map((field, index) => (
                      <div
                        key={field.id}
                        className="flex gap-4 items-start p-4 border rounded-lg"
                      >
                        <div className="flex-1">
                          <FormField
                            control={form.control}
                            name={`functionalRequirements.${index}.description`}
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Textarea
                                    placeholder="Descrição do requisito funcional"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <div className="w-40">
                          <FormField
                            control={form.control}
                            name={`functionalRequirements.${index}.priority`}
                            render={({ field }) => (
                              <FormItem>
                                <Select
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                >
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Prioridade" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="low">Baixa</SelectItem>
                                    <SelectItem value="medium">
                                      Média
                                    </SelectItem>
                                    <SelectItem value="high">Alta</SelectItem>
                                    <SelectItem value="critical">
                                      Crítica
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFuncReq(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        appendFuncReq({
                          type: "functional",
                          description: "",
                          priority: "medium",
                        })
                      }
                      className="w-full"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Adicionar Requisito Funcional
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Requisitos Não Funcionais
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {nonFuncReqFields.map((field, index) => (
                      <div
                        key={field.id}
                        className="flex gap-4 items-start p-4 border rounded-lg"
                      >
                        <div className="flex-1">
                          <FormField
                            control={form.control}
                            name={`nonFunctionalRequirements.${index}.description`}
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Textarea
                                    placeholder="Descrição do requisito não funcional"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <div className="w-40">
                          <FormField
                            control={form.control}
                            name={`nonFunctionalRequirements.${index}.priority`}
                            render={({ field }) => (
                              <FormItem>
                                <Select
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                >
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Prioridade" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="low">Baixa</SelectItem>
                                    <SelectItem value="medium">
                                      Média
                                    </SelectItem>
                                    <SelectItem value="high">Alta</SelectItem>
                                    <SelectItem value="critical">
                                      Crítica
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeNonFuncReq(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        appendNonFuncReq({
                          type: "non-functional",
                          description: "",
                          priority: "medium",
                        })
                      }
                      className="w-full"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Adicionar Requisito Não Funcional
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Aba: Avançado */}
              <TabsContent value="advanced" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Tag className="h-5 w-5" />
                      Tecnologias
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Ex: React, Node.js, PostgreSQL"
                        value={newTechnology}
                        onChange={(e) => setNewTechnology(e.target.value)}
                        onKeyPress={(e) =>
                          e.key === "Enter" &&
                          (e.preventDefault(), addTechnology())
                        }
                      />
                      <Button type="button" onClick={addTechnology}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {techFields.map((field, index) => (
                        <Badge
                          key={field.id}
                          variant="secondary"
                          className="px-3 py-1"
                        >
                          {form.watch(`technologies.${index}`)}
                          <button
                            type="button"
                            onClick={() => removeTech(index)}
                            className="ml-2 hover:text-destructive"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                    {form.formState.errors.technologies && (
                      <p className="text-sm text-destructive mt-2">
                        {form.formState.errors.technologies.message}
                      </p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5" />
                      Riscos
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Ex: Atraso na integração com sistemas legados"
                        value={newRisk}
                        onChange={(e) => setNewRisk(e.target.value)}
                        onKeyPress={(e) =>
                          e.key === "Enter" && (e.preventDefault(), addRisk())
                        }
                      />
                      <Button type="button" onClick={addRisk}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="space-y-2 mt-4">
                      {riskFields.map((field, index) => (
                        <div
                          key={field.id}
                          className="flex items-center justify-between p-2 bg-muted/30 rounded-lg"
                        >
                          <span className="text-sm">
                            {form.watch(`risks.${index}`)}
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeRisk(index)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </form>
        </Form>
      </div>
    </MainLayout>
  );
}
