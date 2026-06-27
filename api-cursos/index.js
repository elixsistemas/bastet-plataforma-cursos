const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

const conn = require('./database/conn');
require('./models');

const routes = require('./src/routes');
const swaggerSpec = require('./src/docs/swagger');
const { tratarErros, naoEncontrado } = require('./src/middlewares/erros');

const app = express();
const porta = process.env.PORT || 3000;

app.use(morgan('dev'));

app.use(cors({
  origin: process.env.FRONTEND_URL || true,
  credentials: true
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (_req, res) => {
  res.status(200).json({
    mensagem: 'API Plataforma de Cursos',
    documentacao: '/docs',
    status: 'online'
  });
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(routes);

app.use(naoEncontrado);
app.use(tratarErros);

conn.sync({ force: false })
  .then(() => {
    app.listen(porta, () => {
      console.log(`Servidor iniciado na porta ${porta}`);
      console.log(`Documentacao disponivel em http://localhost:${porta}/docs`);
    });
  })
  .catch((error) => {
    console.error('Erro ao sincronizar o banco:', error);
  });
