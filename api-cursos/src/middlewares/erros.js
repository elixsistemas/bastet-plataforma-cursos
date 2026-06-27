function tratarErros(error, _req, res, _next) {
  if (error.name === 'SequelizeValidationError') {
    const mensagem = error.errors?.map((e) => e.message).join('; ') || 'Dados invalidos';
    return res.status(400).json({ mensagem });
  }

  if (error.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({ mensagem: 'Registro duplicado: valor unico ja cadastrado' });
  }

  if (error.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({ mensagem: 'Referencia invalida: registro relacionado nao existe' });
  }

  console.error(error);
  return res.status(500).json({ mensagem: 'Erro interno no servidor' });
}

// Middleware 404 para rotas nao mapeadas.
function naoEncontrado(_req, res) {
  return res.status(404).json({ mensagem: 'Rota nao encontrada' });
}

module.exports = { tratarErros, naoEncontrado };
