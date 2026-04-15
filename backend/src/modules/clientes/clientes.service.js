import prisma from '../../config/database.js';

export const clientesService = {
  // Listar todos los clientes con paginación y filtros
  async getAll({ page = 1, limit = 10, search = '', estado = null }) {
    const skip = (page - 1) * limit;
    
    const where = {
      ...(search && {
        OR: [
          { nombre_completo: { contains: search, mode: 'insensitive' } },
          { correo: { contains: search, mode: 'insensitive' } },
          { nombre_empresa: { contains: search, mode: 'insensitive' } },
          { nit_cedula: { contains: search, mode: 'insensitive' } }
        ]
      }),
      ...(estado !== null && { es_activo: estado === 'activo' })
    };

    const [clientes, total] = await Promise.all([
      prisma.clientes.findMany({
        where,
        skip,
        take: limit,
        orderBy: { creado_en: 'desc' },
        select: {
          id: true,
          nombre_completo: true,
          nombre_empresa: true,
          nit_cedula: true,
          correo: true,
          telefono: true,
          ciudad: true,
          sector_empresa: true,
          es_activo: true,
          correo_verificado: true,
          creado_en: true
        }
      }),
      prisma.clientes.count({ where })
    ]);

    return {
      data: clientes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  },

  // Obtener un cliente por ID
  async getById(id) {
    const cliente = await prisma.clientes.findUnique({
      where: { id: parseInt(id) },
      select: {
        id: true,
        nombre_completo: true,
        nombre_empresa: true,
        nit_cedula: true,
        correo: true,
        telefono: true,
        ciudad: true,
        sector_empresa: true,
        es_activo: true,
        correo_verificado: true,
        creado_en: true,
        cotizaciones: {
          select: {
            id: true,
            numero_cotizacion: true,
            total: true,
            estado: true,
            creado_en: true
          },
          orderBy: { creado_en: 'desc' },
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

    if (!cliente) {
      throw new Error('Cliente no encontrado');
    }

    return cliente;
  },

  // Crear un nuevo cliente
  async create(data) {
    const { nombre_completo, correo, contrasena, ...rest } = data;
    
    // Verificar si el correo ya existe
    const existing = await prisma.clientes.findUnique({
      where: { correo }
    });

    if (existing) {
      throw new Error('El correo ya está registrado');
    }

    // Hash de la contraseña
    const bcrypt = await import('bcryptjs');
    const contrasena_hash = await bcrypt.hash(contrasena, 10);

    const cliente = await prisma.clientes.create({
      data: {
        nombre_completo,
        correo,
        contrasena_hash,
        ...rest
      },
      select: {
        id: true,
        nombre_completo: true,
        correo: true,
        telefono: true,
        ciudad: true,
        creado_en: true
      }
    });

    return cliente;
  },

  // Actualizar un cliente
  async update(id, data) {
    const clienteId = parseInt(id);
    
    // Verificar si el cliente existe
    const existing = await prisma.clientes.findUnique({
      where: { id: clienteId }
    });

    if (!existing) {
      throw new Error('Cliente no encontrado');
    }

    // Si se actualiza el correo, verificar que no exista
    if (data.correo && data.correo !== existing.correo) {
      const emailExists = await prisma.clientes.findUnique({
        where: { correo: data.correo }
      });

      if (emailExists) {
        throw new Error('El correo ya está en uso');
      }
    }

    // Si se actualiza la contraseña, hacer hash
    if (data.contrasena) {
      const bcrypt = await import('bcryptjs');
      data.contrasena_hash = await bcrypt.hash(data.contrasena, 10);
      delete data.contrasena;
    }

    const cliente = await prisma.clientes.update({
      where: { id: clienteId },
      data,
      select: {
        id: true,
        nombre_completo: true,
        correo: true,
        telefono: true,
        ciudad: true,
        sector_empresa: true,
        es_activo: true,
        actualizado_en: true
      }
    });

    return cliente;
  },

  // Eliminar un cliente (soft delete)
  async delete(id) {
    const clienteId = parseInt(id);
    
    const cliente = await prisma.clientes.update({
      where: { id: clienteId },
      data: { es_activo: false },
      select: {
        id: true,
        nombre_completo: true,
        correo: true
      }
    });

    return cliente;
  },

  // Activar/desactivar cliente
  async toggleActive(id) {
    const clienteId = parseInt(id);
    
    const cliente = await prisma.clientes.findUnique({
      where: { id: clienteId },
      select: { es_activo: true }
    });

    if (!cliente) {
      throw new Error('Cliente no encontrado');
    }

    const updated = await prisma.clientes.update({
      where: { id: clienteId },
      data: { es_activo: !cliente.es_activo },
      select: {
        id: true,
        nombre_completo: true,
        correo: true,
        es_activo: true
      }
    });

    return updated;
  },

  // Obtener estadísticas de clientes
  async getStats() {
    const [total, activos, nuevosMes] = await Promise.all([
      prisma.clientes.count(),
      prisma.clientes.count({ where: { es_activo: true } }),
      prisma.clientes.count({
        where: {
          creado_en: {
            gte: new Date(new Date().setDate(new Date().getDate() - 30))
          }
        }
      })
    ]);

    return { total, activos, inactivos: total - activos, nuevosMes };
  }
};
