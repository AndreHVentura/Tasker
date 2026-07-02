# TASKER

 <div align = center>
   <img src="./frontend/public/banner_tasker.png" width="1000">
 </div>
<p align="center">
  Sistema para gerenciamento de chamados, projetos, processos e documentação da equipe de TI.
</p>

# SOBRE O PROJETO

O **TASKER** foi desenvolvido para centralizar os chamados de suporte alinhar requisições de sistemas e projetos de desenvolvimento mapeando processos corporativos e estruturando uma documentação técnica e fornecendo relatórios gerenciais.
Substituindo o uso de ferramentas externas.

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
  <img src="./frontend/public/fluxo_suporte.png" width="1000">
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
   <img src="./frontend/public/fluxo_desenvolvimento.png" width="1000">
</div>

## Ciclo de vida da requisição

<div align = center>
   <img src="./frontend/public/mapeamento_tasker1.png" width="1000">
</div>

---

# REGRAS DE NEGÓCIO

### R001 
Usuário comum somente pode criar chamados do tipo:

- HARDWARE
- SOFTWARE
  
### R002
Supervisor pode criar chamados do tipo:
- HARDWARE
- SOFTWARE
- SYSTEM_UPDATE
- NEW_SYSTEM
    
### R003
Chamados HARDWARE e SOFTWARE devem ser enviados automaticamente para TECHNICIAN (Técnico).

### R004
Chamados SYSTEM_UPDATE devem ser enviados automaticamente para OWNER (Proprietário).

### R005
Chamados NEW_SYSTEM devem ser enviados automaticamente para MANAGER (Gestor).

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

# ARQUITETURA SSD E PERSISTÊNCIA
```text
specs/
├── business-rules/          ← regras de negócio versionadas por código R-*
├── use-cases/               ← casos de uso por perfil e jornada
├── api-contracts/           ← endpoints, DTOs, respostas e erros
├── domain-models/           ← entidades, value objects e invariantes
├── persistence/             ← schemas PostgreSQL, schemas MongoDB e migrations
└── acceptance-tests/        ← critérios de aceite em linguagem de negócio
```
## Regras do fluxo

- Toda feature inicia por uma spec em specs/use-cases.
- Toda regra deve possuir identificador estável, exemplo: R-TICKET-08.
- Todo endpoint deve apontar para um caso de uso, um DTO e uma regra de autorização.
- Toda entidade deve concentrar comportamento de domínio e evitar modelo anêmico.
- Todo código gerado deve respeitar as regras de Object Calisthenics descritas neste README.
- Toda alteração de banco relacional deve possuir migration.
- Toda alteração de documento MongoDB deve possuir schema versionado e estratégia de migração quando necessário.
---

# BANCO DE DADOS

O sistema usa PostgreSQL para dados relacionais, transacionais e auditáveis, e MongoDB para conteúdos flexíveis, documentos técnicos, diagramas e estruturas que evoluem com frequência.


| Banco      | Responsabilidade                                                                             | Exemplos                                                            |
|------------|----------------------------------------------------------------------------------------------|---------------------------------------------------------------------|
| PostgreSQL | Identidade, permissões, chamados, projetos, vínculos, auditoria e relatórios transacionais   | users, tickets, projects, project_members, role_audits              |
| MongoDB    | Documentação, diagramas, anexos metadata-rich, snapshots de processos e estruturas flexíveis | documentation_documents, process_artifacts, knowledge_base_articles |

## Critérios de decisão

- Use PostgreSQL quando houver relacionamento forte, integridade referencial, filtros gerenciais ou necessidade de auditoria.
- Use MongoDB quando o conteúdo for semi-estruturado, versionado, rico em blocos ou composto por diagramas/documentos.
- Use IDs do PostgreSQL como referência dentro dos documentos MongoDB quando houver vínculo com entidade transacional.
- Não duplique regras de negócio no MongoDB; os documentos complementam o domínio transacional.
---
# ESTRUTURA DOS MÓDULOS DE PERSISTÊNCIA

### Backend com PostgreSQL e MongoDB

```node
backend/src/
├── modules/
│   ├── tickets/
│   │   ├── domain/
│   │   │   ├── Ticket.ts
│   │   │   ├── TicketId.ts
│   │   │   ├── TicketTitle.ts
│   │   │   └── TicketTransitions.ts
│   │   ├── application/
│   │   │   ├── OpenTicketUseCase.ts
│   │   │   ├── AssignTicketUseCase.ts
│   │   │   └── UpdateTicketStatusUseCase.ts
│   │   ├── infrastructure/
│   │   │   ├── postgres/
│   │   │   │   ├── TicketPostgresRepository.ts
│   │   │   │   ├── TicketMapper.ts
│   │   │   │   └── ticket.schema.ts
│   │   │   └── mongo/
│   │   │       ├── TicketAttachmentMongoRepository.ts
│   │   │       ├── TicketAttachmentMapper.ts
│   │   │       └── ticket-attachment.schema.ts
│   │   ├── dto/
│   │   ├── tickets.controller.ts
│   │   └── tickets.routes.ts
│   │
│   ├── projects/
│   │   ├── domain/
│   │   ├── application/
│   │   ├── infrastructure/
│   │   │   ├── postgres/
│   │   │   │   ├── ProjectPostgresRepository.ts
│   │   │   │   ├── ProjectMemberPostgresRepository.ts
│   │   │   │   └── project.schema.ts
│   │   │   └── mongo/
│   │   │       ├── ProjectSnapshotMongoRepository.ts
│   │   │       └── project-snapshot.schema.ts
│   │   ├── dto/
│   │   ├── projects.controller.ts
│   │   └── projects.routes.ts
│   │
│   ├── processes/
│   │   ├── domain/
│   │   ├── application/
│   │   ├── infrastructure/
│   │   │   ├── postgres/
│   │   │   │   ├── ProcessPostgresRepository.ts
│   │   │   │   ├── ProcessTaskPostgresRepository.ts
│   │   │   │   └── process.schema.ts
│   │   │   └── mongo/
│   │   │       ├── ProcessArtifactMongoRepository.ts
│   │   │       ├── DiagramMongoRepository.ts
│   │   │       └── process-artifact.schema.ts
│   │   ├── dto/
│   │   ├── processes.controller.ts
│   │   └── processes.routes.ts
│   │
│   ├── documentation/
│   │   ├── domain/
│   │   ├── application/
│   │   ├── infrastructure/
│   │   │   ├── postgres/
│   │   │   │   ├── DocumentationIndexPostgresRepository.ts
│   │   │   │   └── documentation-index.schema.ts
│   │   │   └── mongo/
│   │   │       ├── DocumentationMongoRepository.ts
│   │   │       ├── DocumentationVersionMongoRepository.ts
│   │   │       └── documentation.schema.ts
│   │   ├── dto/
│   │   ├── documentation.controller.ts
│   │   └── documentation.routes.ts
│   │
│   └── users/
│       ├── domain/
│       ├── application/
│       ├── infrastructure/
│       │   └── postgres/
│       │       ├── UserPostgresRepository.ts
│       │       ├── RoleAuditPostgresRepository.ts
│       │       └── user.schema.ts
│       ├── dto/
│       ├── users.controller.ts
│       └── users.routes.ts
│
└── shared/
    ├── database/
    │   ├── postgres/
    │   │   ├── postgres.client.ts
    │   │   ├── postgres.module.ts
    │   │   └── migrations/
    │   └── mongo/
    │       ├── mongo.client.ts
    │       ├── mongo.module.ts
    │       └── schemas/
    ├── domain/
    ├── middlewares/
    └── config/
```

### Convenções dos módulos
- domain: entidades, value objects, first-class collections e regras invariantes.
- application: casos de uso orientados pela spec SSD.
- infrastructure/postgres: repositórios relacionais, mappers e schemas transacionais.
- infrastructure/mongo: repositórios documentais, schemas flexíveis e versionamento de documentos.
- dto: contratos de entrada e saída da API.
- *.controller.ts: adaptação HTTP, validação de autenticação e delegação para casos de uso.
- *.routes.ts: mapeamento explícito das rotas do módulo.
---
# MODELO DE DADOS

## PostgreSQL - Diagrama Entidade Relacionamento

<div align = center>
   <img src="./frontend/public/tasker_der1.png" width="1000">
</div>

## MongoDB - Coleções documentais

<div align = center>
   <img src="./frontend/public/tasker_dnr.png" width="1000">
</div>

## Relação entre PostgreSQL e MongoDB
- documentation_indexes.mongo_document_id aponta para documentation_documents._id.
- process_artifacts.processId aponta para processes.id.
- ticket_attachments.ticketId aponta para tickets.id.
- knowledge_base_articles não depende de uma tabela transacional obrigatória, mas registra createdBy e updatedBy com IDs de users.

### PostgreSQL - Schema Prisma

```prisma
// backend/src/shared/database/postgres/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ─── ENUMS ────────────────────────────────────────────────────

enum UserRole {
  USER
  SUPERVISOR
  TECHNICIAN
  DEVELOPER
  OWNER
  MANAGER
}

enum TicketType {
  HARDWARE
  SOFTWARE
  SYSTEM_UPDATE
  NEW_SYSTEM
}

enum TicketStatus {
  OPEN
  IN_PROGRESS
  PENDING
  DONE
  CLOSED
}

enum ProjectStatus {
  DRAFT
  ACTIVE
  ON_HOLD
  COMPLETED
  CANCELLED
}

enum ProjectPhase {
  PLANNING
  ANALYSIS
  DEVELOPMENT
  TESTING
  DEPLOYMENT
  COMPLETED
}

enum Priority {
  LOW
  MEDIUM
  HIGH
  CRITICAL
}

enum Visibility {
  PUBLIC
  PRIVATE
}

enum TaskStatus {
  BACKLOG
  SPRINT_BACKLOG
  IN_PROGRESS
  IN_REVIEW
  DONE
}

// ─── MODELS ───────────────────────────────────────────────────

model Department {
  id        String   @id @default(uuid())
  name      String   @unique
  code      String   @unique
  active    Boolean  @default(true)
  createdAt DateTime @default(now())

  users    User[]
  tickets  Ticket[]
  projects Project[]
}

model Location {
  id        String   @id @default(uuid())
  name      String   @unique
  building  String?
  floor     String?
  active    Boolean  @default(true)
  createdAt DateTime @default(now())

  users   User[]
  tickets Ticket[]
}

model User {
  id           String   @id @default(uuid())
  name         String
  email        String   @unique
  passwordHash String
  role         UserRole @default(USER)
  active       Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  departmentId String
  department   Department @relation(fields: [departmentId], references: [id])

  locationId String
  location   Location @relation(fields: [locationId], references: [id])

  ticketsOpened   Ticket[]        @relation("requester")
  ticketsAssigned Ticket[]        @relation("assignee")
  projectsOwned   Project[]       @relation("owner")
  projectMembers  ProjectMember[]
  tasksAssigned   ProcessTask[]   @relation("taskAssignee")
  roleAuditsAs    RoleAudit[]     @relation("auditTarget")
  roleAuditsBy    RoleAudit[]     @relation("auditActor")
}

model RoleAudit {
  id           String   @id @default(uuid())
  previousRole UserRole
  newRole      UserRole
  changedAt    DateTime @default(now())

  userId     String
  user       User   @relation("auditTarget", fields: [userId],     references: [id])
  changedById String
  changedBy  User   @relation("auditActor",  fields: [changedById], references: [id])
}

model Ticket {
  id          String       @id @default(uuid())
  title       String
  description String
  type        TicketType
  status      TicketStatus @default(OPEN)
  equipment   String?
  systemName  String?
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt

  requesterId  String
  requester    User   @relation("requester", fields: [requesterId],  references: [id])
  assignedToId String?
  assignedTo   User?  @relation("assignee",  fields: [assignedToId], references: [id])

  departmentId String
  department   Department @relation(fields: [departmentId], references: [id])
  locationId   String
  location     Location   @relation(fields: [locationId],   references: [id])
}

model Project {
  id                  String        @id @default(uuid())
  title               String
  objective           String
  company             String
  description         String
  status              ProjectStatus @default(DRAFT)
  priority            Priority      @default(MEDIUM)
  phase               ProjectPhase  @default(PLANNING)
  visibility          Visibility    @default(PUBLIC)
  sprintCount         Int
  sprintDurationWeeks Int
  estimatedCost       Decimal       @db.Decimal(12, 2)
  startDate           DateTime
  endDate             DateTime
  createdAt           DateTime      @default(now())
  updatedAt           DateTime      @updatedAt

  ownerId String
  owner   User   @relation("owner", fields: [ownerId], references: [id])

  departmentId String
  department   Department @relation(fields: [departmentId], references: [id])

  members      ProjectMember[]
  stakeholders ProjectStakeholder[]
  processes    Process[]
  docIndexes   DocumentationIndex[]
}

model ProjectMember {
  projectId   String
  userId      String
  memberRole  String?
  focalPoint  Boolean  @default(false)
  joinedAt    DateTime @default(now())

  project Project @relation(fields: [projectId], references: [id])
  user    User    @relation(fields: [userId],    references: [id])

  @@id([projectId, userId])
}

model ProjectStakeholder {
  id        String @id @default(uuid())
  name      String
  role      String
  sector    String
  projectId String
  project   Project @relation(fields: [projectId], references: [id])
}

model Process {
  id          String   @id @default(uuid())
  title       String
  description String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  projectId String
  project   Project       @relation(fields: [projectId], references: [id])
  tasks     ProcessTask[]
}

model ProcessTask {
  id          String     @id @default(uuid())
  title       String
  description String?
  status      TaskStatus @default(BACKLOG)
  priority    Priority   @default(MEDIUM)
  position    Int        @default(0)
  sprint      Int?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  processId  String
  process    Process @relation(fields: [processId],  references: [id])
  assigneeId String?
  assignee   User?   @relation("taskAssignee", fields: [assigneeId], references: [id])
}

model DocumentationIndex {
  id              String   @id @default(uuid())
  mongoDocumentId String
  version         String   @default("1.0.0")
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  projectId String
  project   Project @relation(fields: [projectId], references: [id])
}
```
---
### MongoDB - Schema Mongoose

```typescript
// backend/src/shared/database/mongo/schemas/

// ── process-artifact.schema.ts ────────────────────────────────
import { Schema, model } from 'mongoose';

const RoadmapItemSchema = new Schema({
  milestone : { type: String, required: true },
  dueDate   : { type: Date },
  done      : { type: Boolean, default: false },
}, { _id: false });

const ProcessArtifactSchema = new Schema({
  processId     : { type: String, required: true, unique: true, index: true },
  projectId     : { type: String, required: true, index: true },
  bpmnDiagram   : { type: String, default: '' },   // XML BPMN 2.0
  flowchart     : { type: String, default: '' },   // XML / JSON
  umlUseCase    : { type: String, default: '' },
  umlClass      : { type: String, default: '' },
  umlSequence   : { type: String, default: '' },
  roadmap       : { type: [RoadmapItemSchema], default: [] },
  schemaVersion : { type: Number, default: 1 },
}, { timestamps: true });

export const ProcessArtifact = model('ProcessArtifact', ProcessArtifactSchema);


// ── documentation.schema.ts ───────────────────────────────────
const SprintSummarySchema = new Schema({
  sprintNumber : { type: Number, required: true },
  summary      : { type: String },
  deliverables : { type: [String], default: [] },
}, { _id: false });

const EndpointSchema = new Schema({
  method      : { type: String, required: true },
  path        : { type: String, required: true },
  description : { type: String },
  auth        : { type: Boolean, default: true },
  roles       : { type: [String], default: [] },
}, { _id: false });

const DatabaseTableSchema = new Schema({
  table       : { type: String },
  primaryKey  : { type: String },
  description : { type: String },
}, { _id: false });

const DocumentationSchema = new Schema({
  projectId             : { type: String, required: true, index: true },
  documentationIndexId  : { type: String, required: true, index: true },
  version               : { type: String, default: '1.0.0' },
  overview              : { type: String, default: '' },
  executionGuide        : { type: String, default: '' },
  productBacklog        : { type: String, default: '' },
  sprintSummaries       : { type: [SprintSummarySchema],  default: [] },
  endpoints             : { type: [EndpointSchema],       default: [] },
  fileStructure         : { type: String, default: '' },
  architectureDiagram   : { type: String, default: '' },
  infrastructureDiagram : { type: String, default: '' },
  databaseSchema        : { type: [DatabaseTableSchema],  default: [] },
  schemaVersion         : { type: Number, default: 1 },
}, { timestamps: true });

export const Documentation = model('Documentation', DocumentationSchema);


// ── ticket-attachment.schema.ts ───────────────────────────────
const TicketAttachmentSchema = new Schema({
  ticketId    : { type: String, required: true, index: true },
  uploadedBy  : { type: String, required: true },
  fileName    : { type: String, required: true },
  mimeType    : { type: String, required: true },
  sizeBytes   : { type: Number, required: true },
  storageUrl  : { type: String, required: true },
}, { timestamps: true });

export const TicketAttachment = model('TicketAttachment', TicketAttachmentSchema);


// ── knowledge-base-article.schema.ts ─────────────────────────
const AttachmentSchema = new Schema({
  fileName : { type: String },
  url      : { type: String },
  mimeType : { type: String },
}, { _id: false });

const KnowledgeBaseArticleSchema = new Schema({
  title         : { type: String, required: true },
  category      : { type: String, index: true },   // ex: 'HARDWARE', 'NETWORK'
  content       : { type: String, required: true },
  tags          : { type: [String], default: [], index: true },
  createdBy     : { type: String, required: true },
  updatedBy     : { type: String },
  attachments   : { type: [AttachmentSchema], default: [] },
  schemaVersion : { type: Number, default: 1 },
}, { timestamps: true });

export const KnowledgeBaseArticle = model('KnowledgeBaseArticle', KnowledgeBaseArticleSchema);
```
---
# CONEXÃO COM BANCOS

## PostgreSQL

```typescript
// backend/src/shared/database/postgres/postgres.client.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;
```
---
## MongoDB
```typescript
// backend/src/shared/database/mongo/mongo.client.ts
import mongoose from 'mongoose';

export async function connectMongo(): Promise<void> {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI não definida');
  await mongoose.connect(uri);
}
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
