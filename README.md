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

# ARQUITETURA

```text
Frontend (React)
  │
  ├── Auth
  ├── Tickets
  ├── Projects
  ├── Processes
  ├── Documentation
  ├── Reports

Backend (Node)
  │
  ├── Users
  ├── Tickets
  ├── Projects
  ├── Processes
  ├── Documentation
  ├── Reports
```

---

# ESTRUTURA DAS PASTAS

```text
frontend/
  src
  │
  ├── assets
  ├── components
  ├── layouts
  ├── pages
    │
    ├── Auth
    ├── Dashboard
    ├── Tickets
    ├── Projects
    ├── Processes
    ├── Documentation
    ├── Reports
  │
  ├── hooks
  ├── services
  ├── store
  ├── routes
  ├── styles
  └── utils

backend/
  src
  │
  ├── modules
    │
    ├── users
    ├── tickets
    ├── projects
    ├── processes
    ├── documentation
    ├── reports
  │
  ├── shared
    │
    ├── database
    ├── middlewares
    ├── errors
    ├── config
  │
  └── server.ts
```
---

# INSTALAÇÃO

## Backend

```bash
cd backend

npm install
```
## Frontend

```bash
cd frontend

npm install
```
---

# VARIÁVEIS DE AMBIENTE

## Backend
```ENV
PORT=5000

MONGO_URI=

JWT_SECRET=
```

## Frontend
```ENV
VITE_API_URL=http://localhost:5000
```
---

# EXECUÇÃO DO PROJETO 

## Backend
```bash
npm run dev
```

## Frontend
```bash
npm run dev
```
---
# ENDPOINTS DA API

## Autenticação

Base URL:
```http
POST /auth/login
POST /auth/register
```

## Chamados

Base URL:
```http
GET /tickets
POST /tickets
PUT /tickets/:id
DELETE /tickets/:id
```

## Projetos

Base URL:
```http
GET /projects
POST /projects
PUT /projects/:id
DELETE /projects/:id
```
---

# ENTIDADES

### USER
```typescript
interface User {
  id: string
  name: string
  email: string
  role: UserRole
  departmentId: string
  locationId: string
  active: boolean
}
```

### TICKET
```typescript
interface Ticket {
  id: string
  title: string
  description: string

  type:
    | "HARDWARE"
    | "SOFTWARE"
    | "SYSTEM_UPDATE"
    | "NEW_SYSTEM"

  requesterId: string

  assignedTo?: string

  departmentId: string
  locationId: string

  status: TicketStatus

  attachments: Attachment[]

  createdAt: Date
  updatedAt: Date
}
```

### PROJECT
```typescript
interface Project {
  id: string

  title: string

  objective: string

  company: string

  departmentId: string

  description: string

  status: ProjectStatus

  priority: Priority

  phase: ProjectPhase

  startDate: Date
  endDate: Date

  estimatedCost: number

  visibility:
    | "PUBLIC"
    | "PRIVATE"

  sprintCount: number

  sprintDurationWeeks: number

  ownerId: string

  teamMembers: string[]

  stakeholders: string[]
}
```

### PROCESS
```typescript
interface Process {
  id: string

  projectId: string

  title: string

  description: string

  backlog: Task[]

  bpmnDiagram: string

  flowchartDiagram: string

  umlUseCase: string

  umlClass: string

  umlSequence: string
}
```

### DOCUMENTATION
```typescript
interface Documentation {
  id: string

  projectId: string

  version: string

  overview: string

  executionGuide: string

  endpoints: Endpoint[]

  architectureDiagram: string

  infrastructureDiagram: string
}
```

### TASK
```typescript
interface Task {
  id: string

  title: string

  description: string

  assigneeId?: string

  priority: Priority

  status: TaskStatus

  sprint?: number
}
```
---

# PERFIS DE USUÁRIO

| Perfil | Descrição | Permissões |
|----------|----------|----------|
| USER | Usuário comum | Abrir chamados, Consultar chamados próprios, Consultar histórico próprio, Consultar arquivos enviados |
| SUPERVISOR | Solicita novos sistemas | Solicitar manutenção de sistemas, Solicitar criação de novos sistemas |
| TECHNICIAN | Equipe de suporte | Visualizar chamados, Assumir chamados, Atribuir chamados, Atualizar status, Gerenciar tarefas próprias, Consultar manuais, Emitir relatórios |
| DEVELOPER | Desenvolvedor | Visualizar projetos, Visualizar processos, Visualizar documentação, Criar tarefas, Assumir tarefas |
| OWNER | Líder técnico | Criar projetos, Editar projetos, Editar processos, Editar documentação |
| MANAGER | Gestor master | Todas as permissões anteriores, Criar usuários, Editar usuários, Inativar usuários, Alterar roles, Criar projetos, Excluir projetos, Gerenciar chamados, Gerenciar desenvolvimento |

---

# MATRIZ DE PERMISSÕES

| Recurso                      |	User | Supervisor | Technician | Developer | Owner | Manager  |
|------------------------------|-------|------------|------------|-----------|-------|----------|
| Criar chamado                |  ✅  |     ✅ 	  |     ✅	   |    ✅	   |  ✅	 |    ✅    | 
| Criar requisição             |  ❌  |     ✅	    |     ❌	   |    ❌	   |  ❌	 |    ✅    |
| Visualizar chamados próprios | 	✅  |     ✅	    |     ✅	   |    ✅	   |  ✅	 |    ✅    |
| Assumir chamado              |	❌  |     ❌	    |     ✅	   |    ❌	   |  ❌	 |    ✅    |
| Criar projeto                |	❌  |     ❌	    |     ❌	   |    ❌	   |  ✅	 |    ✅    |
| Editar projeto               |	❌  |     ❌	    |     ❌	   |    ❌	   |  ✅	 |    ✅    |
| Excluir projeto              |	❌  |     ❌	    |     ❌	   |    ❌	   |  ❌	 |    ✅    |
| Criar tarefa                 |	❌  |     ❌	    |     ✅	   |    ✅	   |  ✅	 |    ✅    |
| Editar processo              |	❌  |     ❌	    |     ❌	   |    ❌	   |  ✅	 |    ✅    |
| Editar documentação          |	❌  |     ❌	    |     ❌	   |    ❌	   |  ✅	 |    ✅    |
| Gerenciar usuários           |	❌  |     ❌	    |     ❌    |     ❌    |  ❌	 |    ✅    |

---

# REGRAS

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

# ROADMAP
### Fase 1
- Sistema de Chamados
- Gestão de Usuários
  
### Fase 2
- Gestão de Projetos
- Gestão de Processos
  
### Fase 3
- Documentação
- Relatórios
  
### Fase 4
- Dashboard Analítico
- Indicadores Avançados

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
</div
