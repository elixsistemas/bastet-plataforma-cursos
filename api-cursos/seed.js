require('dotenv').config();

const db = require('./database/conn');
const { Usuario, Curso, Inscricao } = require('./models');

async function seed() {
  await db.sync({ force: true });

  await Usuario.create({
    nome: 'Aluno Teste',
    email: 'aluno@teste.com',
    senha: '123456',
    nascimento: '2000-01-15'
  });

  await Curso.bulkCreate([
    {
      nome: 'Introducao ao Desenvolvimento Web',
      descricao: 'Curso para iniciar em HTML, CSS, JavaScript e fundamentos de paginas web.',
      capa: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
      inicio: '2026-08-10'
    },
    {
      nome: 'Logica de Programacao',
      descricao: 'Aprenda variaveis, estruturas condicionais, repeticao e resolucao de problemas.',
      capa: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4',
      inicio: '2026-09-05'
    },
    {
      nome: 'Banco de Dados SQL',
      descricao: 'Modelagem relacional, comandos SQL, joins e boas praticas de persistencia.',
      capa: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d',
      inicio: '2026-10-20'
    }
  ]);

  console.log('Base inicializada com sucesso');
}

seed()
  .then(async () => db.close())
  .catch(async (error) => {
    console.error(error);
    await db.close();
    process.exit(1);
  });
