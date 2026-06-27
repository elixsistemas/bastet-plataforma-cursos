const Usuario = require('./Usuario');
const Curso = require('./Curso');
const Inscricao = require('./Inscricao');

Usuario.hasMany(Inscricao, { foreignKey: 'usuarioId', as: 'inscricoes' });
Inscricao.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

Curso.hasMany(Inscricao, { foreignKey: 'cursoId', as: 'inscricoes' });
Inscricao.belongsTo(Curso, { foreignKey: 'cursoId', as: 'curso' });

module.exports = {
  Usuario,
  Curso,
  Inscricao
};
