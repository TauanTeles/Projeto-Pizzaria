const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      error: 'Token não enviado'
    });
  }

  const token = authHeader.split(' ')[1];

  try {
const decoded = jwt.verify(
  token,
  'segredo_super_saas'
);

//console.log(decoded);

req.usuarioId = decoded.id;
req.empresaId = decoded.empresaId;

    next();

  } catch (error) {

    return res.status(401).json({
      error: 'Token inválido'
    });

  }

}

module.exports = authMiddleware;