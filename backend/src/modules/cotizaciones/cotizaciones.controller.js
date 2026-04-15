import { cotizacionesService } from './cotizaciones.service.js';

const safeExecute = async (res, fn) => {
  try {
    const data = await fn();
    return res.json({ success: true, data });
  } catch (error) {
    console.error('Cotizaciones module error:', error);
    return res.status(error.message.includes('no encontrado') ? 404 : 500).json({
      success: false,
      error: error.message || 'Error interno del servidor',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const cotizacionesController = {
  // GET /api/admin/v2/cotizaciones - Listar cotizaciones
  getAll: async (req, res) => {
    const { page = 1, limit = 10, search = '', estado = null } = req.query;
    safeExecute(res, () => cotizacionesService.getAll({ page, limit, search, estado }));
  },

  // GET /api/admin/v2/cotizaciones/:id - Obtener cotización por ID
  getById: async (req, res) => {
    safeExecute(res, () => cotizacionesService.getById(req.params.id));
  },

  // POST /api/admin/v2/cotizaciones - Crear cotización
  create: async (req, res) => {
    const adminId = req.user?.id;
    const data = { ...req.body, admin_id: adminId };
    safeExecute(res, () => cotizacionesService.create(data));
  },

  // PUT /api/admin/v2/cotizaciones/:id - Actualizar cotización
  update: async (req, res) => {
    safeExecute(res, () => cotizacionesService.update(req.params.id, req.body));
  },

  // DELETE /api/admin/v2/cotizaciones/:id - Eliminar cotización
  delete: async (req, res) => {
    safeExecute(res, () => cotizacionesService.delete(req.params.id));
  },

  // PATCH /api/admin/v2/cotizaciones/:id/estado - Actualizar estado
  updateEstado: async (req, res) => {
    const { estado } = req.body;
    const adminId = req.user?.id;
    safeExecute(res, () => cotizacionesService.updateEstado(req.params.id, estado, adminId));
  },

  // GET /api/admin/v2/cotizaciones/stats - Estadísticas
  getStats: async (req, res) => {
    safeExecute(res, () => cotizacionesService.getStats());
  }
};
