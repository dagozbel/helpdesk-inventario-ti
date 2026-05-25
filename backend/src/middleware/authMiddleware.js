const jwt = require('jsonwebtoken');

/**
 * Middleware de autenticacion: verifica el token JWT en el header Authorization.
 */
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded; // { id, email, rol }
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token invalido o expirado' });
  }
};

/**
 * Middleware de autorizacion por roles.
 * @param {...string} roles - Roles permitidos para acceder a la ruta.
 */
const autorizar = (...roles) => (req, res, next) => {
  if (!roles.includes(req.usuario.rol)) {
    return res.status(403).json({
      error: `Acceso denegado. Se requiere rol: ${roles.join(' o ')}`,
    });
  }
  next();
};

module.exports = { authMiddleware, autorizar };
