import prisma from '../../config/database.js';

export const serviciosService = {
  // Listar todos los servicios con paginación y filtros
  async getAll({ page = 1, limit = 10, search = '', estado = null, destacado = null }) {
    const skip = (page - 1) * limit;
    
    const where = {
      ...(search && {
        OR: [
          { titulo: { contains: search, mode: 'insensitive' } },
          { descripcion: { contains: search, mode: 'insensitive' } },
          { slug: { contains: search, mode: 'insensitive' } }
        ]
      }),
      ...(estado !== null && { es_activo: estado === 'activo' }),
      ...(destacado !== null && { es_destacado: destacado === 'destacado' })
    };

    const [servicios, total] = await Promise.all([
      prisma.servicios.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ orden: 'asc' }, { creado_en: 'desc' }],
        select: {
          id: true,
          slug: true,
          titulo: true,
          descripcion: true,
          precio_desde: true,
          duracion_est: true,
          orden: true,
          es_destacado: true,
          es_activo: true,
          creado_en: true,
          _count: {
            select: {
              proyectos: true,
              proyectos_cliente: true
            }
          }
        }
      }),
      prisma.servicios.count({ where })
    ]);

    return {
      data: servicios,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  },

  // Obtener un servicio por ID
  async getById(id) {
    const servicio = await prisma.servicios.findUnique({
      where: { id: parseInt(id) },
      include: {
        proyectos: {
          select: {
            id: true,
            slug: true,
            titulo: true,
            cliente_nombre: true,
            es_destacado: true,
            es_activo: true
          },
          where: { es_activo: true },
          orderBy: { orden: 'desc' },
          take: 5
        },
        proyectos_cliente: {
          select: {
            id: true,
            titulo: true,
            estado: true,
            avance: true,
            creado_en: true
          },
          orderBy: { creado_en: 'desc' },
          take: 5
        }
      }
    });

    if (!servicio) {
      throw new Error('Servicio no encontrado');
    }

    return servicio;
  },

  // Crear un nuevo servicio
  async create(data) {
    // Generar slug desde el título si no se proporciona
    if (!data.slug) {
      data.slug = data.titulo
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }

    // Verificar si el slug ya existe
    const existing = await prisma.servicios.findUnique({
      where: { slug: data.slug }
    });

    if (existing) {
      throw new Error('El slug ya está en uso');
    }

    const servicio = await prisma.servicios.create({
      data,
      select: {
        id: true,
        slug: true,
        titulo: true,
        descripcion: true,
        precio_desde: true,
        duracion_est: true,
        orden: true,
        es_destacado: true,
        es_activo: true,
        creado_en: true
      }
    });

    return servicio;
  },

  // Actualizar un servicio
  async update(id, data) {
    const servicioId = parseInt(id);
    
    // Verificar si el servicio existe
    const existing = await prisma.servicios.findUnique({
      where: { id: servicioId }
    });

    if (!existing) {
      throw new Error('Servicio no encontrado');
    }

    // Si se actualiza el slug, verificar que no exista
    if (data.slug && data.slug !== existing.slug) {
      const slugExists = await prisma.servicios.findUnique({
        where: { slug: data.slug }
      });

      if (slugExists) {
        throw new Error('El slug ya está en uso');
      }
    }

    const servicio = await prisma.servicios.update({
      where: { id: servicioId },
      data,
      select: {
        id: true,
        slug: true,
        titulo: true,
        descripcion: true,
        precio_desde: true,
        duracion_est: true,
        orden: true,
        es_destacado: true,
        es_activo: true
      }
    });

    return servicio;
  },

  // Eliminar un servicio
  async delete(id) {
    const servicioId = parseInt(id);
    
    // Verificar si tiene proyectos asociados
    const proyectosCount = await prisma.proyectos.count({
      where: { servicio_id: servicioId }
    });

    if (proyectosCount > 0) {
      throw new Error('No se puede eliminar el servicio porque tiene proyectos asociados');
    }

    const servicio = await prisma.servicios.delete({
      where: { id: servicioId },
      select: {
        id: true,
        titulo: true,
        slug: true
      }
    });

    return servicio;
  },

  // Activar/desactivar servicio
  async toggleActive(id) {
    const servicioId = parseInt(id);
    
    const servicio = await prisma.servicios.findUnique({
      where: { id: servicioId },
      select: { es_activo: true }
    });

    if (!servicio) {
      throw new Error('Servicio no encontrado');
    }

    const updated = await prisma.servicios.update({
      where: { id: servicioId },
      data: { es_activo: !servicio.es_activo },
      select: {
        id: true,
        titulo: true,
        slug: true,
        es_activo: true
      }
    });

    return updated;
  },

  // Marcar/desmarcar como destacado
  async toggleFeatured(id) {
    const servicioId = parseInt(id);
    
    const servicio = await prisma.servicios.findUnique({
      where: { id: servicioId },
      select: { es_destacado: true }
    });

    if (!servicio) {
      throw new Error('Servicio no encontrado');
    }

    const updated = await prisma.servicios.update({
      where: { id: servicioId },
      data: { es_destacado: !servicio.es_destacado },
      select: {
        id: true,
        titulo: true,
        slug: true,
        es_destacado: true
      }
    });

    return updated;
  },

  // Reordenar servicios
  async reorder(items) {
    const updates = items.map(item =>
      prisma.servicios.update({
        where: { id: item.id },
        data: { orden: item.orden }
      })
    );

    await Promise.all(updates);
    return { success: true };
  },

  // Obtener estadísticas de servicios
  async getStats() {
    const [total, activos, destacados] = await Promise.all([
      prisma.servicios.count(),
      prisma.servicios.count({ where: { es_activo: true } }),
      prisma.servicios.count({ where: { es_destacado: true } })
    ]);

    return { total, activos, inactivos: total - activos, destacados };
  }
};
