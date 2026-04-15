// backend/src/routes/services.js
// ============================================
// RUTAS DE SERVICIOS
// ============================================
// Obtiene los servicios de la empresa usando Prisma ORM

import { Router } from 'express';
import prisma from '../config/database.js';
import { handlePrismaError } from '../utils/prisma.js';

const router = Router();

// ============================================
// GET /api/services
// ============================================
// Obtiene todos los servicios activos
// Query params:
// - lang: 'es', 'en', 'pt' (por defecto 'es')
// - featured: true/false (solo servicios destacados)
// - page: número de página (por defecto 1)
// - limit: límite de resultados (por defecto 10)
router.get('/', async (req, res) => {
  try {
    const { 
      lang = 'es', 
      featured, 
      page = 1, 
      limit = 10 
    } = req.query;
    
    const skip = (page - 1) * limit;
    
    // Construir filtro
    const where = {
      es_activo: true
    };
    
    if (featured === 'true') {
      where.es_destacado = true;
    }
    
    const [servicios, total] = await Promise.all([
      prisma.servicios.findMany({
        where,
        skip,
        take: parseInt(limit),
        orderBy: { orden: 'asc' }
      }),
      prisma.servicios.count({ where })
    ]);
    
    // Mapear los campos para compatibilidad con frontend
    const serviciosFormateados = servicios.map(servicio => ({
      id: servicio.id,
      slug: servicio.slug,
      title: servicio.titulo,
      description: servicio.descripcion,
      price_from: servicio.precio_desde,
      duration_est: servicio.duracion_est,
      display_order: servicio.orden,
      is_featured: servicio.es_destacado,
      is_active: servicio.es_activo,
      created_at: servicio.creado_en
    }));
    
    res.json({
      success: true,
      count: serviciosFormateados.length,
      total,
      language: lang,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        itemsPerPage: parseInt(limit)
      },
      data: serviciosFormateados
    });

  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al obtener servicios:', error);
    res.status(500).json(errorResponse);
  }
});

// ============================================
// GET /api/services/:id
// ============================================
// Obtiene un servicio específico por ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { lang = 'es' } = req.query;

    const servicio = await prisma.servicios.findFirst({
      where: { 
        id: parseInt(id),
        es_activo: true 
      }
    });

    if (!servicio) {
      return res.status(404).json({
        success: false,
        error: 'Servicio no encontrado'
      });
    }

    // Formatear respuesta para compatibilidad con frontend
    const servicioFormateado = {
      id: servicio.id,
      slug: servicio.slug,
      title: servicio.titulo,
      description: servicio.descripcion,
      price_from: servicio.precio_desde,
      duration_est: servicio.duracion_est,
      display_order: servicio.orden,
      is_featured: servicio.es_destacado,
      is_active: servicio.es_activo,
      created_at: servicio.creado_en
    };

    res.json({
      success: true,
      language: lang,
      data: servicioFormateado
    });

  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al obtener servicio:', error);
    res.status(500).json(errorResponse);
  }
});

// ============================================
// POST /api/services (Admin)
// ============================================
// Crear un nuevo servicio
router.post('/', async (req, res) => {
  try {
    const {
      slug,
      titulo,
      descripcion,
      precio_desde,
      duracion_est,
      orden = 0,
      es_destacado = false,
      es_activo = true
    } = req.body;

    if (!slug || !titulo || !descripcion) {
      return res.status(400).json({
        success: false,
        error: 'Faltan campos requeridos: slug, titulo, descripcion'
      });
    }

    const nuevoServicio = await prisma.servicios.create({
      data: {
        slug,
        titulo,
        descripcion,
        precio_desde: precio_desde ? parseFloat(precio_desde) : null,
        duracion_est,
        orden: parseInt(orden),
        es_destacado: Boolean(es_destacado),
        es_activo: Boolean(es_activo)
      }
    });

    res.status(201).json({
      success: true,
      message: 'Servicio creado correctamente',
      data: nuevoServicio
    });

  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al crear servicio:', error);
    res.status(500).json(errorResponse);
  }
});

// ============================================
// PUT /api/services/:id (Admin)
// ============================================
// Actualizar un servicio existente
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      slug,
      titulo,
      descripcion,
      precio_desde,
      duracion_est,
      orden,
      es_destacado,
      es_activo
    } = req.body;

    const servicioActualizado = await prisma.servicios.update({
      where: { id: parseInt(id) },
      data: {
        ...(slug && { slug }),
        ...(titulo && { titulo }),
        ...(descripcion && { descripcion }),
        ...(precio_desde !== undefined && { precio_desde: precio_desde ? parseFloat(precio_desde) : null }),
        ...(duracion_est !== undefined && { duracion_est }),
        ...(orden !== undefined && { orden: parseInt(orden) }),
        ...(es_destacado !== undefined && { es_destacado: Boolean(es_destacado) }),
        ...(es_activo !== undefined && { es_activo: Boolean(es_activo) })
      }
    });

    res.json({
      success: true,
      message: 'Servicio actualizado correctamente',
      data: servicioActualizado
    });

  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al actualizar servicio:', error);
    res.status(500).json(errorResponse);
  }
});

// ============================================
// DELETE /api/services/:id (Admin)
// ============================================
// Eliminar un servicio
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.servicios.delete({
      where: { id: parseInt(id) }
    });

    res.json({
      success: true,
      message: 'Servicio eliminado correctamente'
    });

  } catch (error) {
    const errorResponse = handlePrismaError(error);
    console.error('Error al eliminar servicio:', error);
    res.status(500).json(errorResponse);
  }
});

export default router;