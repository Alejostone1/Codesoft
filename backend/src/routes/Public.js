// backend/src/routes/Public.js
// ============================================
// RUTAS PÚBLICAS DEL SITIO
// ============================================

import { Router } from 'express';
import prisma from '../config/database.js';
import { handlePrismaError } from '../utils/prisma.js';

const router = Router();

// GET /api/proyectos
router.get('/proyectos', async (req, res) => {
  try {
    const destacados = req.query.destacados === 'true';
    const limit = parseInt(req.query.limit || '12', 10);

    const data = await prisma.proyectos.findMany({
      where: {
        es_activo: true,
        ...(destacados ? { es_destacado: true } : {})
      },
      include: {
        servicios: true,
        testimonios: {
          where: { es_aprobado: true },
          orderBy: { creado_en: 'desc' }
        }
      },
      orderBy: [{ orden: 'asc' }, { creado_en: 'desc' }],
      take: limit
    });

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json(handlePrismaError(error));
  }
});

// GET /api/tecnologias
router.get('/tecnologias', async (req, res) => {
  try {
    const categoria = req.query.categoria;

    const data = await prisma.tecnologias.findMany({
      where: {
        es_activo: true,
        ...(categoria ? { categoria } : {})
      },
      orderBy: [{ categoria: 'asc' }, { orden: 'asc' }, { nombre: 'asc' }]
    });

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json(handlePrismaError(error));
  }
});

// GET /api/testimonios
router.get('/testimonios', async (req, res) => {
  try {
    const destacados = req.query.destacados === 'true';
    const limit = parseInt(req.query.limit || '20', 10);

    const data = await prisma.testimonios.findMany({
      where: {
        es_aprobado: true,
        ...(destacados ? { es_destacado: true } : {})
      },
      include: {
        proyectos: true
      },
      orderBy: [{ es_destacado: 'desc' }, { creado_en: 'desc' }],
      take: limit
    });

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json(handlePrismaError(error));
  }
});

// GET /api/faq
router.get('/faq', async (req, res) => {
  try {
    const categoria = req.query.categoria;

    const data = await prisma.preguntas_frecuentes.findMany({
      where: {
        es_activo: true,
        ...(categoria ? { categoria } : {})
      },
      orderBy: [{ categoria: 'asc' }, { orden: 'asc' }, { creado_en: 'desc' }]
    });

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json(handlePrismaError(error));
  }
});

// GET /api/configuracion
router.get('/configuracion', async (req, res) => {
  try {
    const categoria = req.query.categoria;

    const rows = await prisma.configuracion_sitio.findMany({
      where: categoria ? { categoria } : undefined,
      orderBy: [{ categoria: 'asc' }, { clave: 'asc' }]
    });

    const data = rows.reduce((acc, item) => {
      acc[item.clave] = item.valor;
      return acc;
    }, {});

    res.json({ success: true, data, raw: rows });
  } catch (error) {
    res.status(500).json(handlePrismaError(error));
  }
});

// GET /api/blog
router.get('/blog', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit || '10', 10);

    const data = await prisma.entradas_blog.findMany({
      where: { estado: 'publicado' },
      include: {
        administradores: {
          select: {
            id: true,
            nombre_completo: true,
            nombre_usuario: true
          }
        }
      },
      orderBy: { publicado_en: 'desc' },
      take: limit
    });

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json(handlePrismaError(error));
  }
});

// POST /api/cotizaciones
router.post('/cotizaciones', async (req, res) => {
  try {
    const {
      nombre_solicitante,
      correo_solicitante,
      telefono_solicitante,
      empresa_solicitante,
      descripcion,
      tipo_servicio,
      notas
    } = req.body;

    if (!nombre_solicitante || !correo_solicitante || !descripcion) {
      return res.status(400).json({
        success: false,
        error: 'nombre_solicitante, correo_solicitante y descripcion son requeridos'
      });
    }

    const consecutivo = Date.now().toString().slice(-8);
    const numero_cotizacion = `COT-${consecutivo}`;

    const data = await prisma.cotizaciones.create({
      data: {
        numero_cotizacion,
        nombre_solicitante,
        correo_solicitante,
        telefono_solicitante,
        empresa_solicitante,
        descripcion,
        tipo_servicio,
        notas
      }
    });

    res.status(201).json({
      success: true,
      message: 'Cotización registrada correctamente',
      data
    });
  } catch (error) {
    res.status(500).json(handlePrismaError(error));
  }
});

export default router;
