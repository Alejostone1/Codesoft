// backend/src/routes/Admin.js
// ============================================
// RUTAS DE ADMINISTRADORES
// ============================================
// Autenticación y gestión de administradores usando Prisma

import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/database.js';
import { handlePrismaError } from '../utils/prisma.js';

const router = Router();

// ============================================
// POST /api/admin/login
// ============================================
// Inicio de sesión de administradores
// Body esperado:
// {
//   "nombre_usuario": "admin",
//   "contrasena": "password123"
// }
router.post('/login', async (req, res) => {
  try {
    const { nombre_usuario, contrasena } = req.body;

    if (!nombre_usuario || !contrasena) {
      return res.status(400).json({
        success: false,
        error: 'Usuario y contraseña son requeridos'
      });
    }

    // Buscar administrador por nombre de usuario
    const admin = await prisma.administradores.findFirst({
      where: {
        nombre_usuario,
        es_activo: true
      }
    });

    if (!admin) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas'
      });
    }

    // Verificar contraseña
    const contrasenaValida = await bcrypt.compare(contrasena, admin.contrasena_hash);
    
    if (!contrasenaValida) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas'
      });
    }

    // Actualizar último acceso
    await prisma.administradores.update({
      where: { id: admin.id },
      data: { ultimo_acceso: new Date() }
    });

    // Generar JWT
    const token = jwt.sign(
      { 
        id: admin.id,
        nombre_usuario: admin.nombre_usuario,
        rol: admin.rol
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '2h' }
    );

    res.json({
      success: true,
      message: 'Inicio de sesión exitoso',
      data: {
        token,
        admin: {
          id: admin.id,
          nombre_usuario: admin.nombre_usuario,
          nombre_completo: admin.nombre_completo,
          cargo: admin.cargo,
          rol: admin.rol
        }
      }
    });

  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error en login de admin:', error);
    res.status(500).json(errorResponse);
  }
});

// ============================================
// POST /api/admin/register
// ============================================
// Registro de nuevos administradores (solo super_admin)
router.post('/register', async (req, res) => {
  try {
    const {
      nombre_usuario,
      correo,
      contrasena,
      nombre_completo,
      cargo,
      rol = 'admin'
    } = req.body;

    if (!nombre_usuario || !correo || !contrasena || !nombre_completo) {
      return res.status(400).json({
        success: false,
        error: 'Faltan campos requeridos: nombre_usuario, correo, contrasena, nombre_completo'
      });
    }

    // Verificar si ya existe el usuario o correo
    const adminExistente = await prisma.administradores.findFirst({
      where: {
        OR: [
          { nombre_usuario },
          { correo }
        ]
      }
    });

    if (adminExistente) {
      return res.status(400).json({
        success: false,
        error: 'El nombre de usuario o correo ya está registrado'
      });
    }

    // Encriptar contraseña
    const contrasenaHash = await bcrypt.hash(contrasena, 10);

    // Crear nuevo administrador
    const nuevoAdmin = await prisma.administradores.create({
      data: {
        nombre_usuario,
        correo,
        contrasena_hash: contrasenaHash,
        nombre_completo,
        cargo,
        rol,
        es_activo: true
      }
    });

    res.status(201).json({
      success: true,
      message: 'Administrador creado correctamente',
      data: {
        id: nuevoAdmin.id,
        nombre_usuario: nuevoAdmin.nombre_usuario,
        correo: nuevoAdmin.correo,
        nombre_completo: nuevoAdmin.nombre_completo,
        rol: nuevoAdmin.rol
      }
    });

  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al registrar admin:', error);
    res.status(500).json(errorResponse);
  }
});

// ============================================
// GET /api/admin/profile
// ============================================
// Obtener perfil del administrador autenticado
router.get('/profile', async (req, res) => {
  try {
    // Aquí debería haber middleware de autenticación
    // Por ahora, vamos a obtener todos los admins para demostración
    const admins = await prisma.administradores.findMany({
      where: { es_activo: true },
      select: {
        id: true,
        nombre_usuario: true,
        correo: true,
        nombre_completo: true,
        cargo: true,
        rol: true,
        ultimo_acceso: true,
        creado_en: true
      }
    });

    res.json({
      success: true,
      data: admins
    });

  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al obtener perfil:', error);
    res.status(500).json(errorResponse);
  }
});

// ============================================
// PUT /api/admin/:id
// ============================================
// Actualizar administrador
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nombre_completo,
      cargo,
      rol,
      es_activo
    } = req.body;

    const adminActualizado = await prisma.administradores.update({
      where: { id: parseInt(id) },
      data: {
        ...(nombre_completo && { nombre_completo }),
        ...(cargo !== undefined && { cargo }),
        ...(rol && { rol }),
        ...(es_activo !== undefined && { es_activo: Boolean(es_activo) })
      }
    });

    res.json({
      success: true,
      message: 'Administrador actualizado correctamente',
      data: adminActualizado
    });

  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al actualizar admin:', error);
    res.status(500).json(errorResponse);
  }
});

// ============================================
// POST /api/admin/change-password
// ============================================
// Cambiar contraseña del administrador
router.post('/change-password', async (req, res) => {
  try {
    const { nombre_usuario, contrasena_actual, contrasena_nueva } = req.body;

    if (!nombre_usuario || !contrasena_actual || !contrasena_nueva) {
      return res.status(400).json({
        success: false,
        error: 'Todos los campos son requeridos'
      });
    }

    // Buscar administrador
    const admin = await prisma.administradores.findFirst({
      where: {
        nombre_usuario,
        es_activo: true
      }
    });

    if (!admin) {
      return res.status(404).json({
        success: false,
        error: 'Administrador no encontrado'
      });
    }

    // Verificar contraseña actual
    const contrasenaValida = await bcrypt.compare(contrasena_actual, admin.contrasena_hash);
    
    if (!contrasenaValida) {
      return res.status(401).json({
        success: false,
        error: 'Contraseña actual incorrecta'
      });
    }

    // Encriptar nueva contraseña
    const contrasenaHash = await bcrypt.hash(contrasena_nueva, 10);

    // Actualizar contraseña
    await prisma.administradores.update({
      where: { id: admin.id },
      data: { contrasena_hash: contrasenaHash }
    });

    res.json({
      success: true,
      message: 'Contraseña actualizada correctamente'
    });

  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al cambiar contraseña:', error);
    res.status(500).json(errorResponse);
  }
});

export default router;