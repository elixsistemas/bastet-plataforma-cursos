const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../../models');
const { parseDataBR } = require('../utils/datas');

async function criarUsuario(req, res) {
  const { nome, email, senha, nascimento } = req.body;

  if (!nome || !email || !senha || !nascimento) {
    return res.status(400).json({ mensagem: 'Nome, email, senha e nascimento sao obrigatorios' });
  }

  const dataNascimento = parseDataBR(nascimento);
  if (!dataNascimento) {
    return res.status(400).json({ mensagem: 'Nascimento deve estar no formato dd/mm/aaaa' });
  }

  const emailNormalizado = String(email).trim().toLowerCase();
  const usuarioExistente = await Usuario.findOne({
    where: { email: emailNormalizado }
  });

  if (usuarioExistente) {
    return res.status(400).json({ mensagem: 'Este email ja esta cadastrado' });
  }

  const usuario = await Usuario.create({
    nome,
    email: emailNormalizado,
    senha,
    nascimento: dataNascimento
  });

  return res.status(201).json({
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email
  });
}

async function login(req, res) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ mensagem: 'Email e senha sao obrigatorios' });
  }

  const usuario = await Usuario.findOne({
    where: { email: String(email).trim().toLowerCase() }
  });

  if (!usuario) {
    return res.status(400).json({ mensagem: 'Email ou senha invalidos' });
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha);

  if (!senhaValida) {
    return res.status(400).json({ mensagem: 'Email ou senha invalidos' });
  }

  const token = jwt.sign(
    { id: usuario.id, email: usuario.email, nome: usuario.nome },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );

  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'
  });

  return res.status(200).json({
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    token
  });
}

module.exports = {
  criarUsuario,
  login
};
