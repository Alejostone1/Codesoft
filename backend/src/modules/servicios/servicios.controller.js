import { serviciosService } from './servicios.service.js';

const safeExecute = async (res, fn) => {
  try {
    const data = await fn();
    return res.json({ success: true, data });
  } catch (error) {
    console.error('Servicios module error:', error);
    return res.status(error.message.includes('no encontrado') ? 404 : 500).json({
      success: false,
      error: error.message || 'Error interno del servidor',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const serviciosController = {
  // GET /api/admin/v2/servicios - Listar servicios
  getAll: async (req, res) => {
    const { page = 1, limit = 10, search = '', estado = null, destacado = null } = req.query;
    safeExecute(res, () => serviciosService.getAll({ page, limit, search, estado, destacado }));
  },

  // GET /api/admin/v2/servicios/:id - Obtener servicio por ID
  getById: async (req, res) => {
    safeExecute(res, () => serviciosService.getById(req.params.id));
  },

  // POST /api/admin/v2/servicios - Crear servicio
  create: async (req, res) => {
    safeExecute(res, () => serviciosService.create(req.body));
  },

  // PUT /api/admin/v2/servicios/:id - Actualizar servicio
  update: async (req, res) => {
    safeExecute(res, () => serviciosService.update(req.params.id, req.body));
  },

  // DELETE /api/admin/v2/servicios/:id - Eliminar servicio
  delete: async (req, res) => {
    safeExecute(res, () => serviciosService.delete(req.params.id));
  },

  // PATCH /api/admin/v2/servicios/:id/toggle - Activar/desactivar servicio
  toggleActive: async (req, res) => {
    safeExecute(res, () => serviciosService.toggleActive(req.params.id));
  },

  // PATCH /api/admin/v2/servicios/:id/featured - Marcar/desmarcar como destacado
  toggleFeatured: async (req, res) => {
    safeExecute(res, () => serviciosService.toggleFeatured(req.params.id));
  },

  // PUT /api/admin/v2/servicios/reorder - Reordenar servicios
  reorder: async (req, res) => {
    safeExecute(res, () => serviciosService.reorder(req.body.items));
  },

  // GET /api/admin/v2/servicios/stats - Estadísticas
  getStats: async (req, res) => {
    safeExecute(res, () => serviciosService.getStats());
  }
};
