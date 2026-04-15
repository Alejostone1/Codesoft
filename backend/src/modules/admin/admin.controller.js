import { adminDashboardService } from './admin.service.js';

const safeExecute = async (res, fn) => {
  try {
    const data = await fn();
    return res.json({ success: true, data });
  } catch (error) {
    console.error('Admin module error:', error);
    return res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const adminController = {
  getDashboardStats: async (req, res) =>
    safeExecute(res, async () => {
      const [counts, views] = await Promise.all([
        adminDashboardService.getStats(),
        adminDashboardService.getDashboardViews().catch(() => ({
          estadisticas: null,
          mensajesPendientes: [],
          proyectosActivos: [],
          ticketsAbiertos: []
        }))
      ]);

      return { counts, views };
    }),

  getAdministradores: async (req, res) =>
    safeExecute(res, () => adminDashboardService.listAdministradores()),

  getClientes: async (req, res) =>
    safeExecute(res, () => adminDashboardService.listClientes()),

  getServicios: async (req, res) =>
    safeExecute(res, () => adminDashboardService.listServicios()),

  getProyectos: async (req, res) =>
    safeExecute(res, () => adminDashboardService.listProyectos()),

  getTecnologias: async (req, res) =>
    safeExecute(res, () => adminDashboardService.listTecnologias()),

  getMensajesContacto: async (req, res) =>
    safeExecute(res, () => adminDashboardService.listMensajesContacto()),

  getCotizaciones: async (req, res) =>
    safeExecute(res, () => adminDashboardService.listCotizaciones()),

  getTicketsSoporte: async (req, res) =>
    safeExecute(res, () => adminDashboardService.listTicketsSoporte())
};
