import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/database.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

const buildToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '2h'
  });

const getClientIp = (req) =>
  req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
  req.socket?.remoteAddress ||
  null;

const registerLoginAttempt = async ({
  identifier,
  type = 'admin',
  success = false,
  reason = null,
  ip = null
}) => {
  try {
    await prisma.intentos_login.create({
      data: {
        correo: String(identifier || '').slice(0, 100),
        tipo_usuario: type,
        ip_address: ip ? String(ip).slice(0, 45) : null,
        exitoso: success,
        razon_fallo: reason ? String(reason).slice(0, 100) : null
      }
    });
  } catch (error) {
    console.error('No se pudo registrar intento de login:', error.message);
  }
};

// Login unificado: admin o cliente (correo o nombre_usuario)
router.post('/login', async (req, res) => {
  try {
    const identifier =
      req.body?.identifier ||
      req.body?.correo ||
      req.body?.email ||
      req.body?.username ||
      req.body?.nombre_usuario;

    const password = req.body?.password;
    const ip = getClientIp(req);

    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        error: 'identifier (o correo/usuario) y password son requeridos'
      });
    }

    // 1) Buscar admin por correo o usuario (sin filtrar activo para dar error preciso)
    const admin = await prisma.administradores.findFirst({
      where: {
        OR: [{ correo: identifier }, { nombre_usuario: identifier }]
      }
    });

    console.log('DEBUG - Admin found:', admin);
    console.log('DEBUG - Admin rol:', admin?.rol);

    if (admin) {
      if (!admin.es_activo) {
        await registerLoginAttempt({
          identifier,
          type: 'admin',
          success: false,
          reason: 'Usuario inactivo',
          ip
        });
        return res.status(401).json({ success: false, error: 'Usuario inactivo' });
      }

      const valid = await bcrypt.compare(password, admin.contrasena_hash);
      if (!valid) {
        await registerLoginAttempt({
          identifier,
          type: 'admin',
          success: false,
          reason: 'Contraseña incorrecta',
          ip
        });
        return res.status(401).json({ success: false, error: 'Contraseña incorrecta' });
      }

      await prisma.administradores.update({
        where: { id: admin.id },
        data: { ultimo_acceso: new Date() }
      });

      await registerLoginAttempt({
        identifier,
        type: 'admin',
        success: true,
        reason: null,
        ip
      });

      const token = buildToken({
        id: admin.id,
        role: admin.rol,
        type: 'admin'
      });

      return res.json({
        success: true,
        token,
        user: {
          id: admin.id,
          nombre_usuario: admin.nombre_usuario,
          correo: admin.correo,
          rol: admin.rol
        }
      });
    }

    // 2) Buscar cliente por correo (para login unificado)
    const cliente = await prisma.clientes.findFirst({
      where: { correo: identifier }
    });

    if (!cliente) {
      await registerLoginAttempt({
        identifier,
        type: 'admin',
        success: false,
        reason: 'Usuario no encontrado',
        ip
      });
      return res.status(401).json({ success: false, error: 'Usuario no encontrado' });
    }

    if (!cliente.es_activo) {
      await registerLoginAttempt({
        identifier,
        type: 'cliente',
        success: false,
        reason: 'Usuario inactivo',
        ip
      });
      return res.status(401).json({ success: false, error: 'Usuario inactivo' });
    }

    const validCliente = await bcrypt.compare(password, cliente.contrasena_hash);
    if (!validCliente) {
      await registerLoginAttempt({
        identifier,
        type: 'cliente',
        success: false,
        reason: 'Contraseña incorrecta',
        ip
      });
      return res.status(401).json({ success: false, error: 'Contraseña incorrecta' });
    }

    await registerLoginAttempt({
      identifier,
      type: 'cliente',
      success: true,
      reason: null,
      ip
    });

    const token = buildToken({
      id: cliente.id,
      role: 'cliente',
      type: 'cliente'
    });

    return res.json({
      success: true,
      token,
      user: {
        id: cliente.id,
        nombre_usuario: null,
        correo: cliente.correo,
        rol: 'cliente'
      }
    });
  } catch (error) {
    console.error('Error en login:', error);
    return res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    });
  }
});

// Registro cliente
router.post('/register', async (req, res) => {
  try {
    const {
      nombre_completo,
      correo,
      password,
      telefono,
      ciudad,
      nombre_empresa,
      sector_empresa,
      nit_cedula
    } = req.body;

    if (!nombre_completo || !correo || !password) {
      return res.status(400).json({
        success: false,
        error: 'nombre_completo, correo y password son requeridos'
      });
    }

    const exists = await prisma.clientes.findUnique({ where: { correo } });
    if (exists) {
      return res.status(409).json({
        success: false,
        error: 'El correo ya está registrado'
      });
    }

    const hash = await bcrypt.hash(password, 10);

    const cliente = await prisma.clientes.create({
      data: {
        nombre_completo,
        correo,
        contrasena_hash: hash,
        telefono,
        ciudad,
        nombre_empresa,
        sector_empresa,
        nit_cedula
      }
    });

    const token = buildToken({
      id: cliente.id,
      role: 'cliente',
      type: 'cliente'
    });

    return res.status(201).json({
      success: true,
      message: 'Registro exitoso',
      token,
      user: {
        id: cliente.id,
        role: 'cliente',
        type: 'cliente',
        nombre: cliente.nombre_completo,
        correo: cliente.correo
      }
    });
  } catch (error) {
    console.error('Error en registro:', error);
    return res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    });
  }
});

// Perfil actual
router.get('/me', authRequired, async (req, res) => {
  return res.json({
    success: true,
    user: req.user
  });
});

export default router;
