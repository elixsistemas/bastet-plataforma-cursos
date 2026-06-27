# API Plataforma de Cursos

Projeto de disciplina desenvolvido em JavaScript + Node.js para atender o front-end `front-bastet`.

## Tecnologias

- Node.js
- Express
- Sequelize ORM
- Banco relacional MariaDB/MySQL
- JWT
- bcryptjs
- morgan (log de requisicoes)
- swagger-ui-express (documentacao interativa)

## Como executar

```bash
npm install
cp .env.example .env
npm run seed
npm start
```

A API inicia em `http://localhost:3000`.

## Documentacao interativa (Swagger)

Com a API rodando, acesse:

```txt
http://localhost:3000/docs
```

A pagina lista todas as rotas, permite testar requisicoes pelo navegador e
documenta o uso do token JWT (botao **Authorize**). Otimo para demonstrar a
API na apresentacao sem precisar do front.

## Robustez e logs

- Todos os controllers async sao envolvidos por um `asyncHandler`, garantindo
  que qualquer erro de banco vire uma resposta HTTP (a API nao trava na demo).
- Middleware central de erros traduz erros do Sequelize (validacao, valor
  unico, chave estrangeira) em respostas `400` claras.
- Rotas inexistentes retornam `404` com mensagem padronizada.
- O `morgan` registra cada requisicao no terminal (metodo, rota, status, tempo).

## Configuracao do banco

Crie um banco MariaDB/MySQL chamado `plataforma_cursos` ou ajuste o arquivo `.env`:

```env
DB_DIALECT=mariadb
DB_HOST=localhost
DB_PORT=3306
DB_NAME=plataforma_cursos
DB_USER=root
DB_PASSWORD=
JWT_SECRET=troque_este_segredo_em_producao
PORT=3000
FRONTEND_URL=http://localhost:3001
```

Tambem e possivel usar `DATABASE_URL` caso o provedor remoto forneca uma string completa.

## Rodando junto com o front-bastet

Com a API rodando em `http://localhost:3000`, rode o front em outra porta:

```bash
cd front-bastet-main
cp .env.example .env.local
npm install
npm run dev -- -p 3001
```

No front, o arquivo `.env.local` deve conter:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Usuario de teste

```txt
email: aluno@teste.com
senha: 123456
```

## Rotas exigidas pelo front

| Funcionalidade | Metodo | Rota |
| --- | --- | --- |
| Criar conta | POST | `/usuarios` |
| Login | POST | `/login` |
| Listar cursos | GET | `/cursos` |
| Fazer inscricao | POST | `/cursos/:idCurso` |
| Cancelar inscricao | DELETE | `/cursos/:idCurso` |
| Listar cursos inscritos | GET | `/:idUsuario` |

## Rotas adicionais para CRUD de cursos

Essas rotas demonstram criacao, leitura, atualizacao e remocao para a rubrica sem conflitar com o contrato do front.

| Funcionalidade | Metodo | Rota |
| --- | --- | --- |
| Criar curso | POST | `/admin/cursos` |
| Atualizar curso | PUT | `/admin/cursos/:idCurso` |
| Remover curso | DELETE | `/admin/cursos/:idCurso` |

## Exemplos de JSON

### Criar usuario

```json
{
  "nome": "Ednaldo",
  "email": "ednaldo@email.com",
  "senha": "123456",
  "nascimento": "15/01/2000"
}
```

### Login

```json
{
  "email": "aluno@teste.com",
  "senha": "123456"
}
```

O login retorna o JWT no JSON e tambem grava o cookie `token`.

### Criar curso

```json
{
  "nome": "Node.js para Iniciantes",
  "descricao": "Curso introdutorio de APIs com Node.js",
  "capa": "https://exemplo.com/capa.jpg",
  "inicio": "30/08/2026"
}
```

## Regras implementadas

- Email de aluno unico.
- Senha criptografada com bcryptjs.
- Autenticacao com JWT.
- Identificacao do usuario autenticado pelo token.
- Listagem publica de cursos somente com cursos ainda nao iniciados.
- Inscricao exige usuario autenticado.
- Aluno so pode se inscrever uma vez em cada curso.
- Cancelamento nao remove o registro, apenas grava data e hora em `canceladoEm`.
- Inscricao cancelada nao pode ser refeita.
- Listagem de cursos do aluno valida se o id da rota pertence ao usuario logado.
