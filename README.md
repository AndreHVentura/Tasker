# TASKER

 <div align = center>
   <img src="./frontend/public/banner_tasker.png" width="800">
 </div>
<p align="center">
  Sistema para gerenciamento de chamados, projetos, processos e documentação da equipe de TI.
</p>

# SOBRE O PROJETO

O **TASKER** foi desenvolvido para centralizar os chamados de suporte alinhar requisições de sistemas e projetos de desenvolvimento mapeando processos corporativos e estruturando uma documentação técnica e fornecendo relatórios gerenciais.
Substituindo ferramentas externas como GLPI.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![Frontend](https://img.shields.io/badge/Frontend-React-blue?style=for-the-badge)
![Backend](https://img.shields.io/badge/Backend-Node.js-green?style=for-the-badge)
![Database](https://img.shields.io/badge/Database-MongoDB-darkgreen?style=for-the-badge)
![Authentication](https://img.shields.io/badge/Auth-JWT-black?style=for-the-badge)
![Documentation](https://img.shields.io/badge/Docs-SSD-orange?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Em_Desenvolvimento-yellow?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)
![Sprint](https://img.shields.io/badge/Sprint-1-purple?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

# OBJETIVOS

## Suporte
- Registrar chamados
- Acompanhar atendimento
- Gerenciar tarefas técnicas
  
## Desenvolvimento
- Gerenciar projetos
- Controlar backlog
- Monitorar sprints
- Documentar sistemas
  
## Gestão
- Acompanhar indicadores
- Gerenciar equipes
- Gerar relatórios

---

# REGRAS DE NEGÓCIO

### R001 
Usuário comum somente pode criar:

- HARDWARE
- SOFTWARE
  
### R002
Supervisor pode criar:
- HARDWARE
- SOFTWARE
- SYSTEM_UPDATE
- NEW_SYSTEM
    
### R003
Chamados HARDWARE e SOFTWARE devem ser enviados automaticamente para TECHNICIAN.

### R004
Chamados SYSTEM_UPDATE devem ser enviados automaticamente para OWNER.

### R005
Chamados NEW_SYSTEM devem ser enviados automaticamente para MANAGER.

### R006
Ao criar um projeto criar automaticamente:
```
Process
Documentation
```
vinculados ao projeto.

### R007
Todo processo deve possuir:

- Kanban
- Roadmap
- BPMN
- Fluxograma
- UML Caso de Uso
- UML Classe
- UML Sequência

### R008
Toda documentação deve possuir:

- Visão Geral
- Product Backlog
- Resumo das Sprints
- Endpoints
- Estrutura do Projeto
- Banco de Dados
  
---

# REGRAS - OBJECT CALISTHENICS

### R001
Um nível de indentação por método:
- Extrair loops e condições para métodos privados nomeados

### R002 
Não usar else: 
- Usar early return / guard clauses em todos os services e controllers

### R003 
Encapsular primitivos e strings:
- TicketId, UserId, ProjectId, Email, SprintCount são value objects — nunca string nua

### R004 
First-class collections:
- TicketList, TaskBoard, MemberList encapsulam arrays com comportamento próprio

### R005
Um ponto por linha:
- Proibido a.b.c.method() — queries encadeadas ficam em métodos intermediários

### R006
Não abreviar nomes:
- req → request, res → response, err → error, usr → user

### R007
Manter entidades pequenas:
- Máximo 50 linhas por classe/componente React folha; 150 linhas por módulo

### R008
Máximo 2 variáveis de instância por classe:
- Services usam repositórios injetados; lógica extra vai em helpers

### R009
Sem getters/setters:
- Comportamento via métodos semânticos: ticket.assign(technicianId) não ticket.setAssignee(id)

---

# ESTRUTURA DAS PASTAS

### Frontend

```typescript
frontend/src/
├── domain/                    ← espelha o domínio do backend
│   ├── ticket/
│   │   ├── Ticket.types.ts
│   │   └── TicketStatus.ts
│   ├── project/
│   └── user/
│
├── components/
│   ├── ui/                    ← componentes genéricos (Button, Modal, Badge)
│   ├── ticket/                ← componentes específicos de ticket
│   │   ├── TicketCard.tsx
│   │   ├── TicketModal.tsx
│   │   └── OpenTicketForm.tsx
│   ├── project/
│   ├── kanban/
│   │   ├── KanbanBoard.tsx
│   │   ├── KanbanColumn.tsx
│   │   └── KanbanCard.tsx
│   └── layout/
│       ├── Header.tsx
│       ├── Sidebar.tsx
│       └── WorkspaceLayout.tsx
│
├── pages/
│   ├── Auth/
│   ├── Dashboard/
│   ├── Tickets/
│   ├── Projects/
│   ├── Processes/
│   ├── Documentation/
│   └── Reports/
│
├── hooks/
│   ├── useTickets.ts
│   ├── useProjects.ts
│   └── useAuth.ts
│
├── services/
│   ├── api.ts                 ← instância Axios com interceptors
│   ├── ticketService.ts
│   ├── projectService.ts
│   └── authService.ts
│
├── store/
│   ├── authSlice.ts
│   ├── ticketSlice.ts
│   └── projectSlice.ts
│
└── routes/
    ├── PrivateRoute.tsx
    ├── RoleRoute.tsx          ← rota guardada por role
    └── AppRoutes.tsx
```
---
### Backend
```node
backend/src/
├── modules/
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.repository.ts
│   │   └── dto/
│   │       └── AuthCredentialsDTO.ts
│   ├── tickets/
│   │   ├── domain/
│   │   │   ├── Ticket.ts           ← entidade com comportamento
│   │   │   ├── TicketId.ts         ← value object
│   │   │   ├── TicketTitle.ts      ← value object
│   │   │   ├── TicketList.ts       ← first-class collection
│   │   │   └── TicketTransitions.ts
│   │   ├── tickets.controller.ts
│   │   ├── tickets.service.ts
│   │   ├── tickets.repository.ts
│   │   └── dto/
│   │       └── OpenTicketDTO.ts
│   ├── projects/
│   │   ├── domain/
│   │   │   ├── Project.ts
│   │   │   ├── ProjectId.ts
│   │   │   ├── MemberList.ts       ← first-class collection
│   │   │   ├── RequirementList.ts  ← first-class collection
│   │   │   └── SprintCount.ts
│   │   ├── projects.controller.ts
│   │   ├── projects.service.ts
│   │   └── projects.repository.ts
│   ├── processes/
│   │   ├── domain/
│   │   │   ├── Process.ts
│   │   │   ├── TaskBoard.ts        ← first-class collection
│   │   │   └── DiagramContent.ts
│   │   ├── processes.controller.ts
│   │   ├── processes.service.ts
│   │   └── processes.repository.ts
│   ├── documentation/
│   │   ├── domain/
│   │   │   ├── Documentation.ts
│   │   │   ├── SemanticVersion.ts
│   │   │   └── EndpointList.ts
│   │   ├── documentation.controller.ts
│   │   ├── documentation.service.ts
│   │   └── documentation.repository.ts
│   ├── users/
│   │   ├── domain/
│   │   │   ├── User.ts
│   │   │   ├── UserId.ts
│   │   │   └── Email.ts
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   └── users.repository.ts
│   └── reports/
│       ├── reports.controller.ts
│       └── reports.service.ts
│
└── shared/
    ├── domain/
    │   ├── DomainError.ts
    │   ├── errors/
    │   │   ├── InvalidTicketTransitionError.ts
    │   │   ├── UnauthorizedError.ts
    │   │   ├── UserNotFoundError.ts
    │   │   └── ...
    │   └── guards/
    │       └── RoleGuard.ts
    ├── database/
    │   └── connection.ts
    ├── middlewares/
    │   ├── auth.middleware.ts
    │   ├── error.middleware.ts
    │   └── role.middleware.ts
    └── config/
        └── env.ts
```

---

# MÓDULOS E TIPOS

## Autenticação

- types

```typescript
type UserRole =
  | 'USER'
  | 'SUPERVISOR'
  | 'TECHNICIAN'
  | 'DEVELOPER'
  | 'OWNER'
  | 'MANAGER';

interface AuthCredentials {
  email: Email;
  password: string;  // plain text na entrada; nunca persiste assim
}

interface AuthToken {
  accessToken: string;
  expiresAt: Date;
  userId: UserId;
  role: UserRole;
}
```

- service

```typescript
interface IAuthService {
  login(credentials: AuthCredentials): Promise<AuthToken>;
  validateToken(token: string): Promise<UserId>;
  changeRole(targetId: UserId, newRole: UserRole, requesterId: UserId): Promise<void>;
}
```

### Regras
- R-AUTH-01: Somente MANAGER pode chamar changeRole.
- R-AUTH-02: Token expira em 8 horas.
- R-AUTH-03: Senha deve ter mínimo 8 caracteres, 1 maiúscula, 1 número.
---

## Tickets

- types

```typescript
type TicketType =
  | 'HARDWARE'
  | 'SOFTWARE'
  | 'SYSTEM_UPDATE'
  | 'NEW_SYSTEM';

type TicketStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'PENDING'
  | 'DONE'
  | 'CLOSED';

interface Attachment {
  id: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  uploadedAt: Date;
  url: string;
}

interface Ticket {
  id: TicketId;
  title: TicketTitle;
  description: string;
  type: TicketType;
  requesterId: UserId;
  assignedTo?: UserId;
  departmentId: DepartmentId;
  locationId: LocationId;
  status: TicketStatus;
  attachments: AttachmentList;
  createdAt: Date;
  updatedAt: Date;
}
```

- Service

```typescript
interface ITicketService {
  open(data: OpenTicketDTO, requesterId: UserId): Promise<Ticket>;
  assign(ticketId: TicketId, technicianId: UserId, assignerId: UserId): Promise<void>;
  updateStatus(ticketId: TicketId, status: TicketStatus, actorId: UserId): Promise<void>;
  findByRequester(requesterId: UserId): Promise<TicketList>;
  findOpen(): Promise<TicketList>;
  findById(ticketId: TicketId): Promise<Ticket>;
}
```

- DTOs

```typescript
interface OpenTicketDTO {
  title: string;
  description: string;
  type: TicketType;
  departmentId: string;
  locationId: string;
  equipment?: string;       // obrigatório se type === 'HARDWARE'
  systemName?: string;      // obrigatório se type === 'SOFTWARE' | 'SYSTEM_UPDATE'
  attachments?: File[];
}
```
### Regras
- R001 — USER só pode criar HARDWARE | SOFTWARE.
- R002 — SUPERVISOR pode criar todos os tipos.
- R003 — Ao criar HARDWARE ou SOFTWARE → roteamento automático para fila de TECHNICIAN.
- R004 — Ao criar SYSTEM_UPDATE → roteamento automático para fila de OWNER.
- R005 — Ao criar NEW_SYSTEM → roteamento automático para fila de MANAGER.
- R-TICKET-06 — Transições válidas de status:
```text
OPEN → IN_PROGRESS
IN_PROGRESS → PENDING
PENDING → IN_PROGRESS
IN_PROGRESS → DONE
DONE → CLOSED
```
- R-TICKET-07 — Somente TECHNICIAN ou MANAGER podem chamar assign.
- R-TICKET-08 — equipment é obrigatório quando type === 'HARDWARE'; lança MissingEquipmentError se ausente.
- R-TICKET-09 — systemName é obrigatório quando type === 'SOFTWARE' | 'SYSTEM_UPDATE'.
---

## Projetos

- types

```typescript
type ProjectStatus =
  | 'DRAFT'
  | 'ACTIVE'
  | 'ON_HOLD'
  | 'COMPLETED'
  | 'CANCELLED';

type ProjectPhase =
  | 'PLANNING'
  | 'ANALYSIS'
  | 'DEVELOPMENT'
  | 'TESTING'
  | 'DEPLOYMENT'
  | 'COMPLETED';

type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

type Visibility = 'PUBLIC' | 'PRIVATE';

interface Project {
  id: ProjectId;
  title: ProjectTitle;
  objective: string;
  company: string;
  departmentId: DepartmentId;
  description: string;
  status: ProjectStatus;
  priority: Priority;
  phase: ProjectPhase;
  startDate: Date;
  endDate: Date;
  estimatedCost: EstimatedCost;
  visibility: Visibility;
  sprintCount: SprintCount;
  sprintDurationWeeks: SprintDurationWeeks;
  ownerId: UserId;
  teamMembers: MemberList;
  stakeholders: MemberList;
  technologies: TechnologyStack;
  risks: RiskList;
  requirements: RequirementList;
  versions: VersionList;
  createdAt: Date;
  updatedAt: Date;
}
```

- service

```typescript
interface IProjectService {
  create(data: CreateProjectDTO, ownerId: UserId): Promise<Project>;
  update(projectId: ProjectId, data: UpdateProjectDTO, actorId: UserId): Promise<Project>;
  delete(projectId: ProjectId, actorId: UserId): Promise<void>;
  findAll(filters: ProjectFilters, actorId: UserId): Promise<Project[]>;
  findById(projectId: ProjectId, actorId: UserId): Promise<Project>;
}
```

- DTOs

```typescript
interface CreateProjectDTO {
  title: string;
  objective: string;
  company: string;
  departmentId: string;
  description: string;
  status: ProjectStatus;
  priority: Priority;
  phase: ProjectPhase;
  startDate: string;   // ISO 8601
  endDate: string;     // ISO 8601
  estimatedCost: number;
  visibility: Visibility;
  sprintCount: number;
  sprintDurationWeeks: number;
  teamMembers: string[];
  stakeholders: string[];
  functionalRequirements: string[];
  nonFunctionalRequirements: string[];
  technologies: TechnologyStackDTO;
  risks: RiskDTO[];
}

interface ProjectFilters {
  status?: ProjectStatus;
  priority?: Priority;
  company?: string;
  search?: string;
}
```

Regras
- R-PROJ-01 — Somente OWNER ou MANAGER podem criar projetos.
- R-PROJ-02 — Somente MANAGER pode excluir projetos.
- R-PROJ-03 — Ao criar um projeto, criar automaticamente Process e Documentation vinculados (R006).
- R-PROJ-04 — Projeto PRIVATE só é visível para membros da equipe ou MANAGER.
- R-PROJ-05 — endDate deve ser posterior a startDate; lança InvalidDateRangeError se violado.
- R-PROJ-06 — sprintCount ∈ [1, 52]; sprintDurationWeeks ∈ [1, 12].
---

## Processos

- types
  
```typescript
interface Process {
  id: ProcessId;
  projectId: ProjectId;
  title: string;
  description: string;
  taskBoard: TaskBoard;         // first-class collection
  bpmnDiagram: DiagramContent;
  flowchartDiagram: DiagramContent;
  umlUseCase: DiagramContent;
  umlClass: DiagramContent;
  umlSequence: DiagramContent;
  roadmap: Roadmap;
  createdAt: Date;
  updatedAt: Date;
}

class DiagramContent {
  private constructor(private readonly xml: string) {}

  static empty(): DiagramContent {
    return new DiagramContent('');
  }

  static fromXml(xml: string): DiagramContent {
    if (!xml || xml.trim().length === 0) {
      throw new InvalidDiagramError();
    }
    return new DiagramContent(xml);
  }

  isEmpty(): boolean {
    return this.xml.length === 0;
  }

  toXml(): string {
    return this.xml;
  }
}
```

### Regras
- R007 — Todo Process deve possuir: Kanban, Roadmap, BPMN, Fluxograma, UML Caso de Uso, UML Classe, UML Sequência.
- R-PROC-02 — Process é criado automaticamente ao criar Project e vinculado via projectId.
- R-PROC-03 — DEVELOPER e OWNER podem criar e editar tarefas no TaskBoard.
- R-PROC-04 — Transições de Task no kanban:
```text
BACKLOG → SPRINT_BACKLOG → IN_PROGRESS → IN_REVIEW → DONE
```
---

## Documentação

- types

```typescript
interface Documentation {
  id: DocumentationId;
  projectId: ProjectId;
  version: SemanticVersion;
  overview: OverviewSection;
  endpoints: EndpointList;
  architectureDiagram: DiagramContent;
  infrastructureDiagram: DiagramContent;
  fileStructure: FileStructure;
  database: DatabaseSchema;
  productBacklog: ProductBacklog;
  sprintSummaries: SprintSummaryList;
  createdAt: Date;
  updatedAt: Date;
}

class SemanticVersion {
  private constructor(
    private readonly major: number,
    private readonly minor: number,
    private readonly patch: number,
  ) {}

  static initial(): SemanticVersion {
    return new SemanticVersion(1, 0, 0);
  }

  static parse(raw: string): SemanticVersion {
    const pattern = /^(\d+)\.(\d+)\.(\d+)$/;
    const match = raw.match(pattern);
    if (!match) {
      throw new InvalidVersionError(raw);
    }
    return new SemanticVersion(
      Number(match[1]),
      Number(match[2]),
      Number(match[3]),
    );
  }

  toString(): string {
    return `${this.major}.${this.minor}.${this.patch}`;
  }
}
```

Regras
- R008 — Toda Documentation deve possuir: Visão Geral, Product Backlog, Resumo das Sprints, Endpoints, Estrutura do Projeto, Banco de Dados.
- R-DOC-02 — Documentation é criada automaticamente ao criar Project.
- R-DOC-03 — Somente OWNER ou MANAGER podem editar Documentation.
---

## Usuários

- types

```typescript
interface User {
  id: UserId;
  name: string;
  email: Email;
  role: UserRole;
  departmentId: DepartmentId;
  locationId: LocationId;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

- service

```typescript
interface IUserService {
  create(data: CreateUserDTO, managerId: UserId): Promise<User>;
  update(userId: UserId, data: UpdateUserDTO, managerId: UserId): Promise<User>;
  deactivate(userId: UserId, managerId: UserId): Promise<void>;
  changeRole(userId: UserId, newRole: UserRole, managerId: UserId): Promise<void>;
  findAll(): Promise<User[]>;
  findById(userId: UserId): Promise<User>;
}
```

### Regras
- R-USER-01 — Somente MANAGER pode criar, editar, inativar e alterar role de usuários.
- R-USER-02 — MANAGER não pode inativar a si mesmo.
- R-USER-03 — Mudança de role é registrada com changedBy, previousRole e timestamp para auditoria.
- R-USER-04 — email é único no sistema; lança DuplicateEmailError em cadastro duplicado.
---

# ENDPOINTS DA API

## Auth

Base URL:
```http
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/refresh
```
---
## Tickets

Base URL:
```http
GET    /api/tickets                     → findOpen() [TECHNICIAN, MANAGER]
GET    /api/tickets/mine                → findByRequester() [todos]
GET    /api/tickets/:id                 → findById()
POST   /api/tickets                     → open()
PUT    /api/tickets/:id/assign          → assign() [TECHNICIAN, MANAGER]
PATCH  /api/tickets/:id/status          → updateStatus() [TECHNICIAN, MANAGER]
DELETE /api/tickets/:id                 → somente [MANAGER]
```
---
## Projects

Base URL:
```http
GET    /api/projects                    → findAll() com filtros
GET    /api/projects/:id                → findById()
POST   /api/projects                    → create() [OWNER, MANAGER]
PUT    /api/projects/:id                → update() [OWNER, MANAGER]
DELETE /api/projects/:id                → delete() [MANAGER]
```
---
## Processes

Base URL:
```http
GET    /api/processes/:projectId        → findByProject()
PUT    /api/processes/:id               → update() [DEVELOPER, OWNER, MANAGER]
POST   /api/processes/:id/tasks         → addTask()
PATCH  /api/processes/:id/tasks/:taskId → moveTask()
```
---
## Documentation

Base URL:
```http
GET    /api/docs/:projectId             → findByProject()
PUT    /api/docs/:id                    → update() [OWNER, MANAGER]
```
---
## Users

Base URL:
```http
GET    /api/users                       → findAll() [MANAGER]
GET    /api/users/:id                   → findById() [MANAGER]
POST   /api/users                       → create() [MANAGER]
PUT    /api/users/:id                   → update() [MANAGER]
PATCH  /api/users/:id/role              → changeRole() [MANAGER]
PATCH  /api/users/:id/deactivate        → deactivate() [MANAGER]
```
---
## Reports

Base URL:
```http
GET    /api/reports/support             → supportReport() [TECHNICIAN, MANAGER]
GET    /api/reports/development         → developmentReport() [OWNER, MANAGER]
```
---

# PERFIS DE USUÁRIO

| Perfil     | Descrição               | Permissões                                                                                                                                                                        |
|------------|-------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| USER       | Usuário comum           | Abrir chamados, Consultar chamados próprios, Consultar histórico próprio, Consultar arquivos enviados                                                                             |
| SUPERVISOR | Solicita novos sistemas | Solicitar manutenção de sistemas, Solicitar criação de novos sistemas                                                                                                             |
| TECHNICIAN | Equipe de suporte       | Visualizar chamados, Assumir chamados, Atribuir chamados, Atualizar status, Gerenciar tarefas próprias, Consultar manuais, Emitir relatórios                                      |
| DEVELOPER  | Desenvolvedor           | Visualizar projetos, Visualizar processos, Visualizar documentação, Criar tarefas, Assumir tarefas                                                                                |
| OWNER      | Líder técnico           | Criar projetos, Editar projetos, Editar processos, Editar documentação                                                                                                            |
| MANAGER    | Gestor master           | Todas as permissões anteriores, Criar usuários, Editar usuários, Inativar usuários, Alterar roles, Criar projetos, Excluir projetos, Gerenciar chamados, Gerenciar desenvolvimento|

---

# MATRIZ DE PERMISSÕES

| Recurso                      |	Usuário | Supervisor | Técnico | Desenvolvedor | Owner | Manager |
|------------------------------|---------|------------|---------|---------------|-------|---------|
| Criar chamado                | ✅      | ✅        | ✅      | ✅           | ✅    | ✅     | 
| Criar requisição             | ❌      | ✅        | ❌      | ❌           | ❌    | ✅     |
| Visualizar chamados próprios | ✅      | ✅        | ✅      | ✅           | ✅    | ✅     |
| Assumir chamado              | ❌      | ❌        | ✅      | ❌           | ❌    | ✅     |
| Criar projeto                | ❌      | ❌        | ❌      | ❌           | ✅    | ✅     |
| Editar projeto               | ❌      | ❌        | ❌      | ❌           | ✅    | ✅     |
| Excluir projeto              | ❌      | ❌        | ❌      | ❌           | ❌    | ✅     |
| Criar tarefa                 | ❌      | ❌        | ✅      | ✅           | ✅    | ✅     |
| Editar processo              | ❌      | ❌        | ❌      | ❌           | ✅    | ✅     |
| Editar documentação          | ❌      | ❌        | ❌      | ❌           | ✅    | ✅     |
| Gerenciar usuários           | ❌      | ❌        | ❌      | ❌           | ❌    | ✅     |

---

# FLUXO DE TAREFAS

## SUPORTE

Estados permitidos:
```
TODO
IN_PROGRESS
PENDING
DONE
```
Transições:
```
TODO → IN_PROGRESS
IN_PROGRESS → PENDING
PENDING → IN_PROGRESS
IN_PROGRESS → DONE
```
Fluxograma:
<div align="center">
  <img src="./frontend/public/fluxo_suporte.png" width="700">
</div>


## Desenvolvimento

Estados:
```
PLANNING
ANALYSIS
DEVELOPMENT
TESTING
DEPLOYMENT
COMPLETED
```
Backlog:
```
BACKLOG
SPRINT_BACKLOG
IN_PROGRESS
IN_REVIEW
DONE
```
Transições:
```
BACKLOG
↓
SPRINT_BACKLOG
↓
IN_PROGRESS
↓
IN_REVIEW
↓
DONE
```
Fluxograma:
<div align = center>
   <img src="./frontend/public/fluxo_desenvolvimento.png" width="700">
</div>

---

# ROADMAP

| Fase          | Entregas                                            | Regras SSD cobertas             |
|---------------|-----------------------------------------------------|---------------------------------|
| 1 — Core      | Auth, Users, Tickets (HARDWARE/SOFTWARE)            | R001, R002, R003, R-AUTH-01..03 |
| 2 — Routing   | Ticket routing automático, Supervisor flow          | R004, R005, R-TICKET-07..09     |
| 3 — Projects  | CRUD de projetos, criação automática de Process+Doc | R006, R-PROJ-01..06             |
| 4 — Process   | TaskBoard Kanban, diagramas                         | R007, R-PROC-03..04             |
| 5 — Docs      | Documentation completa, versioning                  | R008, R-DOC-02..03              |
| 6 — Reports   | Relatórios de suporte e desenvolvimento             | —                               |
| 7 — Dashboard | KPIs analíticos, gráficos avançados                 | —                               |
