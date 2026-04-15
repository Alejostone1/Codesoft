import prisma from '../../config/database.js';

export const tecnologiasService = {
  // Listar tecnologías con paginación y filtros
  async getAll({ page = 1, limit = 10, search = '', categoria = null, es_activo = null }) {
    const skip = (page - 1) * limit;
    
    const where = {
      ...(search && {
        nombre: { contains: search, mode: 'insensitive' }
      }),
      ...(categoria && { categoria }),
      ...(es_activo !== null && { es_activo: es_activo === 'true' ? 1 : 0 })
    };

    const [tecnologias, total] = await Promise.all([
      prisma.tecnologias.findMany({
        where,
        skip,
        take: limit,
        orderBy: { orden: 'asc' }
      }),
      prisma.tecnologias.count({ where })
    ]);

    return {
      data: tecnologias,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  },

  // Obtener tecnología por ID
  async getById(id) {
    const tecnologia = await prisma.tecnologias.findUnique({
      where: { id: parseInt(id) }
    });

    if (!tecnologia) {
      throw new Error('Tecnología no encontrada');
    }

    return tecnologia;
  },

  // Crear tecnología
  async create(data) {
    // Verificar si el nombre ya existe
    const existing = await prisma.tecnologias.findUnique({
      where: { nombre: data.nombre }
    });

    if (existing) {
      throw new Error('El nombre de la tecnología ya existe');
    }

    // Validar nivel (1-5)
    if (data.nivel < 1 || data.nivel > 5) {
      throw new Error('El nivel debe estar entre 1 y 5');
    }

    const tecnologia = await prisma.tecnologias.create({
      data: {
        nombre: data.nombre,
        categoria: data.categoria,
        nivel: parseInt(data.nivel),
        orden: data.orden || 0,
        es_activo: data.es_activo !== undefined ? (data.es_activo ? 1 : 0) : 1
      }
    });

    return tecnologia;
  },

  // Actualizar tecnología
  async update(id, data) {
    const tecnologiaId = parseInt(id);
    
    // Verificar si existe
    const existing = await prisma.tecnologias.findUnique({
      where: { id: tecnologiaId }
    });

    if (!existing) {
      throw new Error('Tecnología no encontrada');
    }

    // Si se actualiza el nombre, verificar que no exista
    if (data.nombre && data.nombre !== existing.nombre) {
      const nombreExists = await prisma.tecnologias.findUnique({
        where: { nombre: data.nombre }
      });

      if (nombreExists) {
        throw new Error('El nombre de la tecnología ya existe en uso');
      }
    }

    // Validar nivel si se actualiza
    if (data.nivel !== undefined) {
      if (data.nivel < 1 || data.nivel > 5) {
        throw new Error('El nivel debe estar entre 1 y 5');
      }
      data.nivel = parseInt(data.nivel);
    }

    const tecnologia = await prisma.tecnologias.update({
      where: { id: tecnologiaId },
      data
    });

    return tecnologia;
  },

  // Eliminar tecnología
  async delete(id) {
    const tecnologiaId = parseInt(id);
    
    const tecnologia = await prisma.tecnologias.delete({
      where: { id: tecnologiaId },
      select: {
        id: true,
        nombre: true
      }
    });

    return tecnologia;
  },

  // Toggle activo/inactivo
  async toggleActive(id) {
    const tecnologiaId = parseInt(id);
    
    const tecnologia = await prisma.tecnologias.findUnique({
      where: { id: tecnologiaId }
    });

    if (!tecnologia) {
      throw new Error('Tecnología no encontrada');
    }

    const updated = await prisma.tecnologias.update({
      where: { id: tecnologiaId },
      data: { es_activo: tecnologia.es_activo ? 0 : 1 }
    });

    return updated;
  },

  // Reordenar tecnologías
  async reorder(items) {
    await prisma.$transaction(
      items.map((item) =>
        prisma.tecnologias.update({
          where: { id: item.id },
          data: { orden: item.orden }
        })
      )
    );

    return { success: true };
  },

  // Obtener estadísticas
  async getStats() {
    const [total, activas, porCategoria] = await Promise.all([
      prisma.tecnologias.count(),
      prisma.tecnologias.count({ where: { es_activo: 1 } }),
      prisma.tecnologias.groupBy({
        by: ['categoria'],
        _count: true
      })
    ]);

    const categoriaCounts = porCategoria.reduce((acc, item) => {
      acc[item.categoria] = item._count;
      return acc;
    }, {});

    return { 
      total, 
      activas, 
      porCategoria: categoriaCounts 
    };
  }
};
