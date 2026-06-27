const jwt = require('jsonwebtoken');

function obterToken(req) {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.replace('Bearer ', '');
  }

  const cookies = req.headers.cookie || '';
  const tokenCookie = cookies
    .split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith('token='));

  return tokenCookie ? decodeURIComponent(tokenCookie.replace('token=', '')) : null;
}

function autenticar(req, res, next) {
  const token = obterToken(req);

  if (!token) {
    return res.status(403).json({ mensagem: 'Usuario nao autenticado' });
  }

  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (error) {
    return res.status(403).json({ mensagem: 'Token invalido ou expirado' });
  }
}

function autenticarOpcional(req, _res, next) {
  const token = obterToken(req);

  if (token) {
    try {
      req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      req.usuario = null;
    }
  }

  next();
}

module.exports = {
  autenticar,
  autenticarOpcional
};
