import { clientesService } from './clientes.service.js';

const safeExecute = async (res, fn) => {
  try {
    const data = await fn();
    return res.json({ success: true, data });
  } catch (error) {
    console.error('Clientes module error:', error);
    return res.status(error.message.includes('no encontrado') ? 404 : 500).json({
      success: false,
      error: error.message || 'Error interno del servidor',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const clientesController = {
  // GET /api/admin/v2/clientes - Listar clientes
  getAll: async (req, res) => {
    const { page = 1, limit = 10, search = '', estado = null } = req.query;
    safeExecute(res, () => clientesService.getAll({ page, limit, search, estado }));
  },

  // GET /api/admin/v2/clientes/:id - Obtener cliente por ID
  getById: async (req, res) => {
    safeExecute(res, () => clientesService.getById(req.params.id));
  },

  // POST /api/admin/v2/clientes - Crear cliente
  create: async (req, res) => {
    safeExecute(res, () => clientesService.create(req.body));
  },

  // PUT /api/admin/v2/clientes/:id - Actualizar cliente
  update: async (req, res) => {
    safeExecute(res, () => clientesService.update(req.params.id, req.body));
  },

  // DELETE /api/admin/v2/clientes/:id - Eliminar cliente (soft delete)
  delete: async (req, res) => {
    safeExecute(res, () => clientesService.delete(req.params.id));
  },

  // PATCH /api/admin/v2/clientes/:id/toggle - Activar/desactivar cliente
  toggleActive: async (req, res) => {
    safeExecute(res, () => clientesService.toggleActive(req.params.id));
  },

  // GET /api/admin/v2/clientes/stats - Estadísticas
  getStats: async (req, res) => {
    safeExecute(res, () => clientesService.getStats());
  }
};
