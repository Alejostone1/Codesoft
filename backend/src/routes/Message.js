// backend/src/routes/message.js
import { Router } from 'express';
import prisma from '../config/database.js';
import { handlePrismaError } from '../utils/prisma.js';
const router = Router();

// POST /api/message
router.post('/', async (req, res) => {
  const { 
    nombre_empresa: nombreEmpresa, 
    nombre_contacto: nombreContacto, 
    correo, 
    telefono, 
    asunto, 
    mensaje,
    tipo_servicio
  } = req.body;
  
  if (!nombreContacto || !correo || !mensaje) {
    return res.status(400).json({ 
      success: false,
      error: 'Faltan campos requeridos: nombre, email, mensaje' 
    });
  }
  
  try {
    const nuevoMensaje = await prisma.mensajesContacto.create({
      data: {
        nombre_empresa: nombreEmpresa || null,
        nombre_contacto: nombreContacto,
        correo,
        telefono: telefono || null,
        asunto: asunto || 'Mensaje de contacto',
        mensaje,
        tipo_servicio: tipo_servicio || 'otro',
        estado: 'nuevo',
        es_spam: false
      }
    });
    
    res.json({ 
      success: true, 
      message: 'Mensaje enviado correctamente',
      data: {
        id: nuevoMensaje.id,
        creado_en: nuevoMensaje.creado_en
      }
    });
  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al guardar mensaje:', error);
    res.status(500).json(errorResponse);
  }
});

// GET /api/message - Obtener todos los mensajes (para admin)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, estado } = req.query;
    const skip = (page - 1) * limit;
    
    const where = estado ? { estado } : {};
    
    const [mensajes, total] = await Promise.all([
      prisma.mensajesContacto.findMany({
        where,
        skip,
        take: parseInt(limit),
        orderBy: { creado_en: 'desc' }
      }),
      prisma.mensajesContacto.count({ where })
    ]);
    
    res.json({
      success: true,
      data: mensajes,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al obtener mensajes:', error);
    res.status(500).json(errorResponse);
  }
});

// GET /api/message/:id - Obtener un mensaje específico
router.get('/:id', async (req, res) => {
  try {
    const mensaje = await prisma.mensajesContacto.findUnique({
      where: { id: parseInt(req.params.id) }
    });
    
    if (!mensaje) {
      return res.status(404).json({
        success: false,
        error: 'Mensaje no encontrado'
      });
    }
    
    res.json({
      success: true,
      data: mensaje
    });
  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al obtener mensaje:', error);
    res.status(500).json(errorResponse);
  }
});

// PUT /api/message/:id - Actualizar estado de mensaje
router.put('/:id', async (req, res) => {
  try {
    const { estado, notas_admin, es_spam } = req.body;
    
    const mensajeActualizado = await prisma.mensajesContacto.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(estado && { estado }),
        ...(notas_admin !== undefined && { notas_admin }),
        ...(es_spam !== undefined && { es_spam })
      }
    });
    
    res.json({
      success: true,
      message: 'Mensaje actualizado correctamente',
      data: mensajeActualizado
    });
  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al actualizar mensaje:', error);
    res.status(500).json(errorResponse);
  }
});

export default router;
