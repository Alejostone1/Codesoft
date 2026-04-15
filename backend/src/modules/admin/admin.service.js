import prisma from '../../config/database.js';

export const adminDashboardService = {
  async getStats() {
    const [
      totalAdmins,
      totalClientes,
      totalServicios,
      totalProyectos,
      totalTecnologias,
      totalMensajes,
      totalCotizaciones,
      totalTickets
    ] = await Promise.all([
      prisma.administradores.count(),
      prisma.clientes.count(),
      prisma.servicios.count(),
      prisma.proyectos.count(),
      prisma.tecnologias.count(),
      prisma.mensajes_contacto.count(),
      prisma.cotizaciones.count(),
      prisma.tickets_soporte.count()
    ]);

    return {
      totalAdmins,
      totalClientes,
      totalServicios,
      totalProyectos,
      totalTecnologias,
      totalMensajes,
      totalCotizaciones,
      totalTickets
    };
  },

  async getDashboardViews() {
    // Obtener mensajes recientes (no leídos o pendientes)
    const mensajesPendientes = await prisma.mensajes_contacto.findMany({
      where: {
        OR: [
          { estado: 'nuevo' },
          { estado: null }
        ]
      },
      orderBy: { creado_en: 'desc' },
      take: 10,
      select: {
        id: true,
        nombre_contacto: true,
        correo: true,
        asunto: true,
        empresa: true,
        creado_en: true
      }
    });

    // Obtener proyectos activos (no entregados)
    const proyectosActivos = await prisma.proyectos.findMany({
      where: {
        estado: {
          not: 'entregado'
        }
      },
      orderBy: { creado_en: 'desc' },
      take: 10,
      select: {
        id: true,
        titulo: true,
        estado: true,
        avance: true,
        creado_en: true
      }
    });

    // Obtener tickets abiertos o en proceso
    const ticketsAbiertos = await prisma.tickets_soporte.findMany({
      where: {
        estado: {
          in: ['abierto', 'en_proceso']
        }
      },
      orderBy: { creado_en: 'desc' },
      take: 10,
      select: {
        id: true,
        numero_ticket: true,
        asunto: true,
        prioridad: true,
        estado: true,
        creado_en: true
      }
    });

    return {
      estadisticas: null, // Ya no usamos la vista, los counts están en getStats
      mensajesPendientes,
      proyectosActivos,
      ticketsAbiertos
    };
  },

  async listAdministradores() {
    return prisma.administradores.findMany({
      orderBy: { id: 'desc' },
      select: {
        id: true,
        nombre_usuario: true,
        correo: true,
        nombre_completo: true,
        cargo: true,
        rol: true,
        es_activo: true,
        ultimo_acceso: true,
        creado_en: true
      }
    });
  },

  async listClientes() {
    return prisma.clientes.findMany({
      orderBy: { id: 'desc' }
    });
  },

  async listServicios() {
    return prisma.servicios.findMany({
      orderBy: { orden: 'asc' }
    });
  },

  async listProyectos() {
    return prisma.proyectos.findMany({
      orderBy: { creado_en: 'desc' }
    });
  },

  async listTecnologias() {
    return prisma.tecnologias.findMany({
      orderBy: { orden: 'asc' }
    });
  },

  async listMensajesContacto() {
    return prisma.mensajes_contacto.findMany({
      orderBy: { creado_en: 'desc' }
    });
  },

  async listCotizaciones() {
    return prisma.cotizaciones.findMany({
      orderBy: { creado_en: 'desc' }
    });
  },

  async listTicketsSoporte() {
    return prisma.tickets_soporte.findMany({
      orderBy: { creado_en: 'desc' }
    });
  }
};
