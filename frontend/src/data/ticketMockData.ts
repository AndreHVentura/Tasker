import { Ticket } from "@/domain/ticket/Ticket.types";

export const mockTickets: Ticket[] = [
  {
    id: "TK-1048",
    title: "Computador do financeiro reiniciando sozinho",
    description: "A maquina reinicia durante o fechamento de planilhas grandes.",
    type: "HARDWARE",
    requesterId: "user-1",
    requesterName: "Andre Ventura",
    department: "Financeiro",
    location: "Predio Administrativo",
    equipment: "Desktop",
    assignedTo: "technician-1",
    assignedToName: "Rafael Lima",
    status: "IN_PROGRESS",
    attachments: [
      {
        id: "att-1",
        fileName: "erro-tela-azul.png",
        mimeType: "image/png",
        uploadedAt: "2026-07-01",
      },
    ],
    createdAt: "2026-07-01",
  },
  {
    id: "TK-1041",
    title: "Erro ao emitir relatorio no ERP",
    description: "O ERP mostra timeout ao gerar o relatorio mensal.",
    type: "SOFTWARE",
    requesterId: "user-1",
    requesterName: "Andre Ventura",
    department: "Financeiro",
    location: "Predio Administrativo",
    systemName: "ERP Corporativo",
    assignedTo: "technician-2",
    assignedToName: "Bianca Reis",
    status: "PENDING",
    attachments: [
      {
        id: "att-2",
        fileName: "relatorio-timeout.pdf",
        mimeType: "application/pdf",
        uploadedAt: "2026-06-29",
      },
    ],
    createdAt: "2026-06-29",
  },
  {
    id: "TK-1052",
    title: "Notebook sem acesso a rede cabeada",
    description: "O equipamento nao obtem IP quando conectado na tomada de rede da sala de reuniao 2.",
    type: "HARDWARE",
    requesterId: "user-2",
    requesterName: "Camila Rocha",
    department: "Comercial",
    location: "Filial Norte",
    equipment: "Rede",
    status: "OPEN",
    attachments: [
      {
        id: "att-4",
        fileName: "tomada-rede.jpeg",
        mimeType: "image/jpeg",
        uploadedAt: "2026-07-02",
      },
    ],
    createdAt: "2026-07-02",
  },
  {
    id: "TK-1050",
    title: "Impressora travando documentos",
    description: "A impressora do RH prende papel ao imprimir contratos com mais de 10 paginas.",
    type: "HARDWARE",
    requesterId: "user-3",
    requesterName: "Juliana Martins",
    department: "Recursos Humanos",
    location: "Predio Administrativo",
    equipment: "Impressora",
    status: "OPEN",
    attachments: [],
    createdAt: "2026-07-02",
  },
  {
    id: "TK-1049",
    title: "Portal RH apresenta erro ao anexar atestado",
    description: "Ao enviar PDF do atestado, o sistema mostra erro 500 e remove o arquivo anexado.",
    type: "SOFTWARE",
    requesterId: "user-4",
    requesterName: "Paulo Sergio",
    department: "Operacoes",
    location: "Predio Industrial",
    systemName: "Portal RH",
    status: "OPEN",
    attachments: [
      {
        id: "att-5",
        fileName: "erro-upload-rh.png",
        mimeType: "image/png",
        uploadedAt: "2026-07-02",
      },
    ],
    createdAt: "2026-07-02",
  },
  {
    id: "TK-1036",
    title: "Manutencao no painel de indicadores",
    description: "Adicionar filtro por centro de custo no dashboard de indicadores.",
    type: "SYSTEM_UPDATE",
    requesterId: "supervisor-1",
    requesterName: "Marina Costa",
    department: "Operacoes",
    location: "Predio Industrial",
    systemName: "Painel BI",
    status: "DONE",
    attachments: [],
    createdAt: "2026-06-26",
  },
  {
    id: "TK-1029",
    title: "Novo sistema para controle de EPIs",
    description: "Solicitacao para centralizar entrega, devolucao e validade de EPIs.",
    type: "NEW_SYSTEM",
    requesterId: "supervisor-1",
    requesterName: "Marina Costa",
    department: "Operacoes",
    location: "Predio Industrial",
    status: "OPEN",
    attachments: [
      {
        id: "att-3",
        fileName: "processo-atual.docx",
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        uploadedAt: "2026-06-24",
      },
    ],
    createdAt: "2026-06-24",
  },
];

export const equipmentOptions = ["Desktop", "Notebook", "Impressora", "Monitor", "Rede", "Periferico"];

export const systemOptions = ["ERP Corporativo", "Painel BI", "Portal RH", "Sistema Fiscal", "CRM"];

export const locationOptions = ["Predio Administrativo", "Predio Industrial", "Filial Norte", "Filial Sul"];

export const departmentOptions = ["Financeiro", "Operacoes", "Recursos Humanos", "Compras", "Comercial", "TI"];
