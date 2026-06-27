// Documentacao OpenAPI da API, servida em /docs via swagger-ui-express.
// Descreve as rotas do contrato do front e as rotas administrativas de CRUD.
const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'API Plataforma de Cursos',
    version: '1.0.0',
    description:
      'API de inscricao em cursos (Node.js + Express + Sequelize + JWT). Projeto de disciplina integrado ao front-end front-bastet.'
  },
  servers: [{ url: 'http://localhost:3000', description: 'Servidor local' }],
  tags: [
    { name: 'Usuarios', description: 'Cadastro e autenticacao' },
    { name: 'Cursos', description: 'Listagem e inscricao em cursos' },
    { name: 'Admin', description: 'CRUD de cursos' }
  ],
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
    },
    schemas: {
      Erro: {
        type: 'object',
        properties: { mensagem: { type: 'string', example: 'Mensagem de erro' } }
      },
      NovoUsuario: {
        type: 'object',
        required: ['nome', 'email', 'senha', 'nascimento'],
        properties: {
          nome: { type: 'string', example: 'Ednaldo' },
          email: { type: 'string', example: 'ednaldo@email.com' },
          senha: { type: 'string', example: '123456' },
          nascimento: { type: 'string', example: '15/01/2000', description: 'Formato dd/mm/aaaa' }
        }
      },
      Login: {
        type: 'object',
        required: ['email', 'senha'],
        properties: {
          email: { type: 'string', example: 'aluno@teste.com' },
          senha: { type: 'string', example: '123456' }
        }
      },
      NovoCurso: {
        type: 'object',
        required: ['nome', 'descricao', 'capa', 'inicio'],
        properties: {
          nome: { type: 'string', example: 'Node.js para Iniciantes' },
          descricao: { type: 'string', example: 'Curso introdutorio de APIs com Node.js' },
          capa: { type: 'string', example: 'https://exemplo.com/capa.jpg' },
          inicio: { type: 'string', example: '30/08/2026', description: 'Formato dd/mm/aaaa' }
        }
      }
    }
  },
  paths: {
    '/usuarios': {
      post: {
        tags: ['Usuarios'],
        summary: 'Criar conta de aluno',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/NovoUsuario' } } }
        },
        responses: {
          201: { description: 'Usuario criado' },
          400: { description: 'Dados invalidos', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } }
        }
      }
    },
    '/login': {
      post: {
        tags: ['Usuarios'],
        summary: 'Autenticar aluno e gerar JWT',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Login' } } }
        },
        responses: {
          200: { description: 'Autenticado (retorna token no JSON e cookie)' },
          400: { description: 'Credenciais invalidas', content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' } } } }
        }
      }
    },
    '/cursos': {
      get: {
        tags: ['Cursos'],
        summary: 'Listar cursos disponiveis (ainda nao iniciados)',
        parameters: [
          { name: 'filtro', in: 'query', required: false, schema: { type: 'string' }, description: 'Busca por nome ou descricao' }
        ],
        responses: { 200: { description: 'Lista de cursos' } }
      }
    },
    '/cursos/{idCurso}': {
      post: {
        tags: ['Cursos'],
        summary: 'Inscrever-se em um curso',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'idCurso', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Inscricao realizada' },
          400: { description: 'Inscricao invalida ou duplicada' },
          403: { description: 'Nao autenticado' },
          404: { description: 'Curso nao encontrado' }
        }
      },
      delete: {
        tags: ['Cursos'],
        summary: 'Cancelar inscricao em um curso',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'idCurso', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Inscricao cancelada' },
          400: { description: 'Sem inscricao ou ja cancelada' },
          403: { description: 'Nao autenticado' },
          404: { description: 'Curso nao encontrado' }
        }
      }
    },
    '/{idUsuario}': {
      get: {
        tags: ['Cursos'],
        summary: 'Listar cursos do usuario autenticado (inclui cancelados)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'idUsuario', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Lista de cursos do aluno' },
          403: { description: 'Acesso negado' }
        }
      }
    },
    '/admin/cursos': {
      post: {
        tags: ['Admin'],
        summary: 'Criar curso',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/NovoCurso' } } }
        },
        responses: { 201: { description: 'Curso criado' }, 400: { description: 'Dados invalidos' } }
      }
    },
    '/admin/cursos/{idCurso}': {
      put: {
        tags: ['Admin'],
        summary: 'Atualizar curso',
        parameters: [{ name: 'idCurso', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          content: { 'application/json': { schema: { $ref: '#/components/schemas/NovoCurso' } } }
        },
        responses: { 200: { description: 'Curso atualizado' }, 404: { description: 'Curso nao encontrado' } }
      },
      delete: {
        tags: ['Admin'],
        summary: 'Remover curso',
        parameters: [{ name: 'idCurso', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Curso removido' }, 404: { description: 'Curso nao encontrado' } }
      }
    }
  }
};

module.exports = swaggerSpec;
