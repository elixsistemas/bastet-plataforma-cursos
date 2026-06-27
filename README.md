# 🎓 Bastet — Plataforma de Inscrição em Cursos

Projeto da disciplina **Back-end com JavaScript, Express e SQL**.
Uma aplicação completa (API REST + front-end web) onde alunos se cadastram,
fazem login, exploram cursos e gerenciam suas inscrições.

![Home](docs/screenshots/home.png)

---

## 🧩 Visão geral

O projeto é dividido em dois módulos:

| Módulo | Pasta | Stack |
| --- | --- | --- |
| **Back-end (API REST)** | [`api-cursos/`](api-cursos) | Node.js, Express, Sequelize, MariaDB/MySQL, JWT, bcryptjs |
| **Front-end (Web)** | [`front-bastet-main/`](front-bastet-main) | Next.js 14, React 18, TypeScript, Tailwind CSS |

> O front-end consome a API seguindo o contrato de rotas definido pela disciplina.

---

## ✨ Funcionalidades

- 👤 Cadastro de aluno (nome, e-mail único, senha, nascimento)
- 🔐 Login com **JWT** (token no JSON + cookie `httpOnly`)
- 🔒 Senhas com hash **bcryptjs**
- 📚 Listagem pública de cursos ainda não iniciados, com busca por nome/descrição
- ✅ Inscrição em curso (apenas autenticado) com bloqueio de duplicidade
- 🗂️ Cancelamento que preserva o histórico (`canceladoEm`)
- 📋 Painel "Meus cursos" com estatísticas
- 🛠️ CRUD administrativo de cursos
- 📖 Documentação interativa **Swagger** em `/docs`

---

## 🖼️ Telas

| Inscrição com feedback | Meus cursos |
| --- | --- |
| ![Inscrição](docs/screenshots/inscricao.png) | ![Meus cursos](docs/screenshots/meus-cursos.png) |

| Login | Documentação Swagger |
| --- | --- |
| ![Login](docs/screenshots/login.png) | ![Swagger](docs/screenshots/swagger.png) |

---

## 🚀 Como executar

> Pré-requisitos: **Node.js 18+** e um banco **MariaDB/MySQL** rodando.

### 1) Back-end

```bash
cd api-cursos
npm install
cp .env.example .env       # ajuste as credenciais do banco
npm run seed               # cria as tabelas e dados de exemplo
npm start                  # http://localhost:3000
```

### 2) Front-end

```bash
cd front-bastet-main
npm install
cp .env.example .env.local # NEXT_PUBLIC_API_URL=http://localhost:3000
npm run dev -- -p 3001     # http://localhost:3001
```

**Usuário de teste:** `aluno@teste.com` / `123456`

---

## 🗺️ Rotas da API

### Contrato do front-end

| Método | Rota | Objetivo |
| --- | --- | --- |
| POST | `/usuarios` | Criar conta de aluno |
| POST | `/login` | Autenticar e gerar JWT |
| GET | `/cursos` | Listar cursos disponíveis |
| POST | `/cursos/:idCurso` | Fazer inscrição |
| DELETE | `/cursos/:idCurso` | Cancelar inscrição |
| GET | `/:idUsuario` | Listar cursos do usuário autenticado |

### Rotas administrativas (CRUD de cursos)

| Método | Rota | Objetivo |
| --- | --- | --- |
| POST | `/admin/cursos` | Criar curso |
| PUT | `/admin/cursos/:idCurso` | Atualizar curso |
| DELETE | `/admin/cursos/:idCurso` | Remover curso |

📖 Detalhes e exemplos: veja o [README do back-end](api-cursos/README.md) ou acesse `http://localhost:3000/docs`.

---

## 🧱 Modelo relacional

- **Usuario** 1:N **Inscricao**
- **Curso** 1:N **Inscricao**
- `Inscricao` tem índice único `(usuarioId, cursoId)` impedindo inscrição duplicada
- `canceladoEm` preserva o histórico de cancelamento (a inscrição não é apagada)

---

## 📄 Documentação

- [README do back-end](api-cursos/README.md)
- [README do front-end](front-bastet-main/README.md)

---

## 👤 Autor

**Ednaldo** — Projeto acadêmico para fins didáticos.
