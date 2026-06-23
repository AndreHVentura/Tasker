# SGTI

<p align="left">
  Sistema para gerenciamento de chamados, projetos, processos e documentação da equipe de TI.
</p>

# SOBRE O PROJETO

O **SGTI** foi desenvolvido para centralizar os chamados de suporte alinhar requisições de sistemas e projetos de desenvolvimento mapeando processos corporativos e estruturando uma documentação técnica e fornecendo relatórios gerenciais.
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

# PERFIS DE USUÁRIO

| Perfil | Descrição | Permissões |
|----------|----------|----------|
| USER | Usuário comum | Abrir chamados Consultar chamados próprios Consultar histórico próprio Consultar arquivos enviados |
| SUPERVISOR | Solicita novos sistemas | Solicitar manutenção de sistemas Solicitar criação de novos sistemas |
| TECHNICIAN | Equipe de suporte | Visualizar chamados Assumir chamados Atribuir chamados Atualizar status Gerenciar tarefas próprias Consultar manuais Emitir relatórios |
| DEVELOPER | Desenvolvedor | Visualizar projetos Visualizar processos Visualizar documentação Criar tarefas Assumir tarefas |
| OWNER | Líder técnico | Criar projetos Editar projetos Editar processos Editar documentação |
| MANAGER | Gestor master | Todas as permissões anteriores Criar usuários Editar usuários Inativar usuários Alterar roles Criar projetos Excluir projetos Gerenciar chamados Gerenciar desenvolvimento |

---

# REGRAS


# ROADMAP

## Fase 1
- Sistema de Chamados
- Gestão de Usuários
  
## Fase 2
- Gestão de Projetos
- Gestão de Processos
  
## Fase 3
- Documentação
- Relatórios
  
## Fase 4
- Dashboard Analítico
- Indicadores Avançados
