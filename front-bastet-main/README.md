# Front Bastet (Web)

Front-end da plataforma de cursos **Bastet**, construído em **Next.js 14 + React + TypeScript + Tailwind CSS**. Consome a [API de cursos](../api-cursos).

## ✨ Recursos

- Catálogo de cursos com **busca** por nome/descrição
- Cadastro e login de aluno (sessão via token)
- Inscrição e cancelamento com **notificações (toast)** e estados de carregamento
- Painel **"Meus cursos"** com estatísticas
- Menu dinâmico (mostra "Entrar" ou "Meus cursos / Sair" conforme a sessão)
- Layout responsivo e moderno

## 🚀 Executar

> Requer a API rodando (por padrão em `http://localhost:3000`).

```bash
npm install
cp .env.example .env.local
npm run dev -- -p 3001
```

Acesse `http://localhost:3001`.

## ⚙️ Configuração

O arquivo `.env.local` aponta para a API:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## 📁 Estrutura

```
src/
├── app/                 # Páginas (App Router): home, login, cadastro, usuario/[id]
├── components/
│   ├── curso/           # Card de curso (inscrição/cancelamento)
│   ├── menu/            # Menu do cabeçalho (sessão)
│   └── toast/           # Notificações
├── config/routes.ts     # Mapa de rotas da API
└── lib/methods.ts       # Funções de chamada à API
```
