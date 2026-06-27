const { Op } = require('sequelize');
const { Curso, Inscricao } = require('../../models');
const { formatarDataBR, parseDataBR } = require('../utils/datas');

function montarCurso(curso, usuarioId = null, incluirCancelada = false) {
  const dadosCurso = curso.get ? curso.get({ plain: true }) : curso;
  const inscricoes = dadosCurso.inscricoes || [];
  const inscricoesAtivas = inscricoes.filter((inscricao) => !inscricao.canceladoEm);
  const inscricaoUsuario = usuarioId
    ? inscricoes.find((inscricao) => Number(inscricao.usuarioId) === Number(usuarioId))
    : null;

  const cursoFormatado = {
    id: String(dadosCurso.id),
    nome: dadosCurso.nome,
    descricao: dadosCurso.descricao,
    descrição: dadosCurso.descricao,
    capa: dadosCurso.capa,
    inscricoes: inscricoesAtivas.length,
    inicio: formatarDataBR(dadosCurso.inicio),
    inscrito: Boolean(inscricaoUsuario && !inscricaoUsuario.canceladoEm)
  };

  if (incluirCancelada) {
    cursoFormatado.inscricao_cancelada = Boolean(inscricaoUsuario?.canceladoEm);
  }

  return cursoFormatado;
}

async function listarCursos(req, res) {
  const filtro = req.body?.filtro || req.query?.filtro || '';
  const hoje = new Date().toISOString().slice(0, 10);

  const cursos = await Curso.findAll({
    where: {
      inicio: { [Op.gt]: hoje },
      ...(filtro
        ? {
            [Op.or]: [
              { nome: { [Op.like]: `%${filtro}%` } },
              { descricao: { [Op.like]: `%${filtro}%` } }
            ]
          }
        : {})
    },
    include: [{ model: Inscricao, as: 'inscricoes' }],
    order: [['inicio', 'ASC']]
  });

  return res.status(200).json(cursos.map((curso) => montarCurso(curso, req.usuario?.id)));
}

async function criarCurso(req, res) {
  const { nome, descricao, capa, inicio } = req.body;

  if (!nome || !descricao || !capa || !inicio) {
    return res.status(400).json({ mensagem: 'Nome, descricao, capa e inicio sao obrigatorios' });
  }

  const dataInicio = parseDataBR(inicio);
  if (!dataInicio) {
    return res.status(400).json({ mensagem: 'Inicio deve estar no formato dd/mm/aaaa' });
  }

  const curso = await Curso.create({
    nome,
    descricao,
    capa,
    inicio: dataInicio
  });

  return res.status(201).json(curso);
}

async function atualizarCurso(req, res) {
  const { idCurso } = req.params;
  const { nome, descricao, capa, inicio } = req.body;

  const cursoExistente = await Curso.findByPk(idCurso);
  if (!cursoExistente) {
    return res.status(404).json({ mensagem: 'Curso nao encontrado' });
  }

  const dados = {};
  if (nome) dados.nome = nome;
  if (descricao) dados.descricao = descricao;
  if (capa) dados.capa = capa;
  if (inicio) {
    const dataInicio = parseDataBR(inicio);
    if (!dataInicio) {
      return res.status(400).json({ mensagem: 'Inicio deve estar no formato dd/mm/aaaa' });
    }
    dados.inicio = dataInicio;
  }

  await cursoExistente.update(dados);

  return res.status(200).json(cursoExistente);
}

async function removerCurso(req, res) {
  const { idCurso } = req.params;

  const cursoExistente = await Curso.findByPk(idCurso);
  if (!cursoExistente) {
    return res.status(404).json({ mensagem: 'Curso nao encontrado' });
  }

  await Inscricao.destroy({ where: { cursoId: idCurso } });
  await cursoExistente.destroy();

  return res.status(200).json({ mensagem: 'Curso removido com sucesso' });
}

async function inscrever(req, res) {
  const { idCurso } = req.params;
  const usuarioId = req.usuario.id;

  const curso = await Curso.findByPk(idCurso);

  if (!curso) {
    return res.status(404).json({ mensagem: 'Curso nao encontrado' });
  }

  if (curso.inicio <= new Date().toISOString().slice(0, 10)) {
    return res.status(400).json({ mensagem: 'Nao e possivel inscrever em curso ja iniciado' });
  }

  const inscricaoExistente = await Inscricao.findOne({
    where: { usuarioId, cursoId: idCurso }
  });

  if (inscricaoExistente) {
    if (inscricaoExistente.canceladoEm) {
      return res.status(400).json({ mensagem: 'Inscricao cancelada nao pode ser refeita' });
    }

    return res.status(400).json({ mensagem: 'Aluno ja inscrito neste curso' });
  }

  await Inscricao.create({
    usuarioId,
    cursoId: idCurso
  });

  return res.status(200).json({ mensagem: 'Inscricao realizada com sucesso' });
}

async function cancelarInscricao(req, res) {
  const { idCurso } = req.params;
  const usuarioId = req.usuario.id;

  const curso = await Curso.findByPk(idCurso);
  if (!curso) {
    return res.status(404).json({ mensagem: 'Curso nao encontrado' });
  }

  const inscricao = await Inscricao.findOne({
    where: { usuarioId, cursoId: idCurso }
  });

  if (!inscricao) {
    return res.status(400).json({ mensagem: 'Aluno nao possui inscricao neste curso' });
  }

  if (inscricao.canceladoEm) {
    return res.status(400).json({ mensagem: 'Inscricao ja esta cancelada' });
  }

  await inscricao.update({ canceladoEm: new Date() });

  return res.status(200).json({ mensagem: 'Inscricao cancelada com sucesso' });
}

async function listarCursosDoUsuario(req, res) {
  const { idUsuario } = req.params;

  if (Number(idUsuario) !== Number(req.usuario.id)) {
    return res.status(403).json({ mensagem: 'Acesso negado para este usuario' });
  }

  const cursos = await Curso.findAll({
    include: [
      {
        model: Inscricao,
        as: 'inscricoes',
        where: { usuarioId: idUsuario },
        required: true
      }
    ],
    order: [['inicio', 'ASC']]
  });

  return res.status(200).json(cursos.map((curso) => montarCurso(curso, idUsuario, true)));
}

module.exports = {
  listarCursos,
  criarCurso,
  atualizarCurso,
  removerCurso,
  inscrever,
  cancelarInscricao,
  listarCursosDoUsuario
};
