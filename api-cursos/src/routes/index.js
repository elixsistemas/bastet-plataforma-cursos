const express = require('express');
const { criarUsuario, login } = require('../controllers/usuariosController');
const {
  listarCursos,
  criarCurso,
  atualizarCurso,
  removerCurso,
  inscrever,
  cancelarInscricao,
  listarCursosDoUsuario
} = require('../controllers/cursosController');
const { autenticar, autenticarOpcional } = require('../middlewares/auth');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router.post('/usuarios', asyncHandler(criarUsuario));
router.post('/login', asyncHandler(login));

router.get('/cursos', autenticarOpcional, asyncHandler(listarCursos));
router.post('/cursos/listar', autenticarOpcional, asyncHandler(listarCursos));

router.post('/admin/cursos', asyncHandler(criarCurso));
router.put('/admin/cursos/:idCurso', asyncHandler(atualizarCurso));
router.delete('/admin/cursos/:idCurso', asyncHandler(removerCurso));

router.post('/cursos/:idCurso', autenticar, asyncHandler(inscrever));
router.delete('/cursos/:idCurso', autenticar, asyncHandler(cancelarInscricao));

router.get('/:idUsuario', autenticar, asyncHandler(listarCursosDoUsuario));

module.exports = router;
