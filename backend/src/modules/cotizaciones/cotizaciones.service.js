import prisma from '../../config/database.js';

export const cotizacionesService = {
  // Listar cotizaciones con paginación y filtros
  async getAll({ page = 1, limit = 10, search = '', estado = null }) {
    const skip = (page - 1) * limit;
    
    const where = {
      ...(search && {
        OR: [
          { numero_cotizacion: { contains: search, mode: 'insensitive' } },
          { nombre_solicitante: { contains: search, mode: 'insensitive' } },
          { correo_solicitante: { contains: search, mode: 'insensitive' } },
          { empresa_solicitante: { contains: search, mode: 'insensitive' } }
        ]
      }),
      ...(estado && { estado })
    };

    const [cotizaciones, total] = await Promise.all([
      prisma.cotizaciones.findMany({
        where,
        skip,
        take: limit,
        orderBy: { creado_en: 'desc' },
        include: {
          cliente: {
            select: {
              id: true,
              nombre_completo: true,
              correo: true
            }
          },
          admin: {
            select: {
              id: true,
              nombre_completo: true
            }
          },
          detalles: {
            orderBy: { orden: 'asc' }
          },
          _count: {
            select: {
              detalles: true
            }
          }
        }
      }),
      prisma.cotizaciones.count({ where })
    ]);

    return {
      data: cotizaciones,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  },

  // Obtener cotización por ID
  async getById(id) {
    const cotizacion = await prisma.cotizaciones.findUnique({
      where: { id: parseInt(id) },
      include: {
        cliente: {
          select: {
            id: true,
            nombre_completo: true,
            correo: true,
            telefono: true
          }
        },
        admin: {
          select: {
            id: true,
            nombre_completo: true,
            correo: true
          }
        },
        detalles: {
          orderBy: { orden: 'asc' }
        }
      }
    });

    if (!cotizacion) {
      throw new Error('Cotización no encontrada');
    }

    return cotizacion;
  },

  // Crear cotización
  async create(data) {
    const { detalles = [], ...cotizacionData } = data;

    // Generar número de cotización si no se proporciona
    if (!cotizacionData.numero_cotizacion) {
      const year = new Date().getFullYear();
      const count = await prisma.cotizaciones.count({
        where: {
          numero_cotizacion: {
            startsWith: `COT-${year}-`
          }
        }
      });
      const nextNumber = String(count + 1).padStart(4, '0');
      cotizacionData.numero_cotizacion = `COT-${year}-${nextNumber}`;
    }

    // Verificar si el número ya existe
    const existing = await prisma.cotizaciones.findUnique({
      where: { numero_cotizacion: cotizacionData.numero_cotizacion }
    });

    if (existing) {
      throw new Error('El número de cotización ya existe');
    }

    // Calcular totales si no se proporcionan
    if (!cotizacionData.subtotal && detalles.length > 0) {
      const subtotal = detalles.reduce((sum, item) => {
        return sum + (item.cantidad * item.precio_unitario);
      }, 0);
      cotizacionData.subtotal = subtotal;
      
      const descuento = subtotal * (cotizacionData.descuento_pct || 0) / 100;
      cotizacionData.total = subtotal - descuento;
    }

    const cotizacion = await prisma.cotizaciones.create({
      data: {
        ...cotizacionData,
        detalles: {
          create: detalles.map(det => ({
            descripcion: det.descripcion,
            cantidad: det.cantidad,
            precio_unitario: det.precio_unitario,
            subtotal: det.cantidad * det.precio_unitario,
            unidad: det.unidad || 'unidad',
            orden: det.orden || 0
          }))
        }
      },
      include: {
        detalles: true,
        cliente: true
      }
    });

    return cotizacion;
  },

  // Actualizar cotización
  async update(id, data) {
    const cotizacionId = parseInt(id);
    
    // Verificar si la cotización existe
    const existing = await prisma.cotizaciones.findUnique({
      where: { id: cotizacionId }
    });

    if (!existing) {
      throw new Error('Cotización no encontrada');
    }

    const { detalles, ...cotizacionData } = data;

    // Si se actualiza el número, verificar que no exista
    if (cotizacionData.numero_cotizacion && cotizacionData.numero_cotizacion !== existing.numero_cotizacion) {
      const numeroExists = await prisma.cotizaciones.findUnique({
        where: { numero_cotizacion: cotizacionData.numero_cotizacion }
      });

      if (numeroExists) {
        throw new Error('El número de cotización ya existe en uso');
      }
    }

    // Recalcular totales si se actualizan detalles
    if (detalles && detalles.length > 0) {
      const subtotal = detalles.reduce((sum, item) => {
        return sum + (item.cantidad * item.precio_unitario);
      }, 0);
      cotizacionData.subtotal = subtotal;
      
      const descuento = subtotal * (cotizacionData.descuento_pct || 0) / 100;
      cotizacionData.total = subtotal - descuento;
    }

    // Actualizar detalles si se proporcionan
    if (detalles) {
      // Eliminar detalles existentes
      await prisma.detalle_cotizacion.deleteMany({
        where: { cotizacion_id: cotizacionId }
      });

      // Crear nuevos detalles
      await prisma.detalle_cotizacion.createMany({
        data: detalles.map(det => ({
          cotizacion_id: cotizacionId,
          descripcion: det.descripcion,
          cantidad: det.cantidad,
          precio_unitario: det.precio_unitario,
          subtotal: det.cantidad * det.precio_unitario,
          unidad: det.unidad || 'unidad',
          orden: det.orden || 0
        }))
      });
    }

    const cotizacion = await prisma.cotizaciones.update({
      where: { id: cotizacionId },
      data: cotizacionData,
      include: {
        detalles: true,
        cliente: true
      }
    });

    return cotizacion;
  },

  // Eliminar cotización
  async delete(id) {
    const cotizacionId = parseInt(id);
    
    const cotizacion = await prisma.cotizaciones.delete({
      where: { id: cotizacionId },
      select: {
        id: true,
        numero_cotizacion: true
      }
    });

    return cotizacion;
  },

  // Actualizar estado de cotización
  async updateEstado(id, estado, adminId) {
    const cotizacionId = parseInt(id);
    
    const cotizacion = await prisma.cotizaciones.update({
      where: { id: cotizacionId },
      data: {
        estado,
        admin_id: adminId,
        ...(estado === 'enviada' && { enviada_en: new Date() })
      },
      include: {
        cliente: true,
        admin: true
      }
    });

    return cotizacion;
  },

  // Obtener estadísticas
  async getStats() {
    const [total, pendientes, aprobadas, totalValor] = await Promise.all([
      prisma.cotizaciones.count(),
      prisma.cotizaciones.count({ where: { estado: 'recibida' } }),
      prisma.cotizaciones.count({ where: { estado: 'aprobada' } }),
      prisma.cotizaciones.aggregate({
        _sum: { total: true }
      })
    ]);

    return { 
      total, 
      pendientes, 
      aprobadas, 
      totalValor: totalValor._sum.total || 0 
    };
  }
};
