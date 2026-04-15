import jwt from 'jsonwebtoken';
import prisma from '../config/database.js';

const TOKEN_EXPIRY = '2h'; // Token expira en 2 horas

export const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Token no proporcionado'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const role = decoded.role;
    const userId = decoded.id;

    if (!role || !userId) {
      return res.status(401).json({
        success: false,
        error: 'Token inválido'
      });
    }

    if (role === 'admin' || role === 'super_admin') {
      const admin = await prisma.administradores.findUnique({
        where: { id: userId },
        select: {
          id: true,
          nombre_usuario: true,
          correo: true,
          nombre_completo: true,
          rol: true,
          es_activo: true
        }
      });

      if (!admin || !admin.es_activo) {
        return res.status(401).json({
          success: false,
          error: 'Administrador no autorizado'
        });
      }

      req.user = {
        id: admin.id,
        role: admin.rol,
        type: 'admin',
        correo: admin.correo,
        nombre: admin.nombre_completo
      };

      return next();
    }

    if (role === 'cliente') {
      const cliente = await prisma.clientes.findUnique({
        where: { id: userId },
        select: {
          id: true,
          correo: true,
          nombre_completo: true,
          es_activo: true
        }
      });

      if (!cliente || !cliente.es_activo) {
        return res.status(401).json({
          success: false,
          error: 'Cliente no autorizado'
        });
      }

      req.user = {
        id: cliente.id,
        role: 'cliente',
        type: 'cliente',
        correo: cliente.correo,
        nombre: cliente.nombre_completo
      };

      return next();
    }

    return res.status(401).json({
      success: false,
      error: 'Rol inválido'
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Token inválido o expirado'
    });
  }
};

export const authRequired = verifyToken;

export const verifyAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'No autenticado'
    });
  }

  if (req.user.role !== 'admin' && req.user.role !== 'super_admin') {
    return res.status(403).json({
      success: false,
      error: 'Acceso solo para administradores'
    });
  }

  next();
};

export const allowRoles = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'No autenticado'
    });
  }

  if (!roles.includes(req.user.role) && !roles.includes(req.user.type)) {
    return res.status(403).json({
      success: false,
      error: 'No tienes permisos para esta operación'
    });
  }

  next();
};
