import { tecnologiasService } from './tecnologias.service.js';

const safeExecute = async (res, fn) => {
  try {
    const data = await fn();
    return res.json({ success: true, data });
  } catch (error) {
    console.error('Tecnologías module error:', error);
    return res.status(error.message.includes('no encontrada') ? 404 : 500).json({
      success: false,
      error: error.message || 'Error interno del servidor',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const tecnologiasController = {
  // GET /api/admin/v2/tecnologias - Listar tecnologías
  getAll: async (req, res) => {
    const { page = 1, limit = 10, search = '', categoria = null, es_activo = null } = req.query;
    safeExecute(res, () => tecnologiasService.getAll({ page, limit, search, categoria, es_activo }));
  },

  // GET /api/admin/v2/tecnologias/:id - Obtener tecnología por ID
  getById: async (req, res) => {
    safeExecute(res, () => tecnologiasService.getById(req.params.id));
  },

  // POST /api/admin/v2/tecnologias - Crear tecnología
  create: async (req, res) => {
    safeExecute(res, () => tecnologiasService.create(req.body));
  },

  // PUT /api/admin/v2/tecnologias/:id - Actualizar tecnología
  update: async (req, res) => {
    safeExecute(res, () => tecnologiasService.update(req.params.id, req.body));
  },

  // DELETE /api/admin/v2/tecnologias/:id - Eliminar tecnología
  delete: async (req, res) => {
    safeExecute(res, () => tecnologiasService.delete(req.params.id));
  },

  // PATCH /api/admin/v2/tecnologias/:id/toggle - Toggle activo/inactivo
  toggleActive: async (req, res) => {
    safeExecute(res, () => tecnologiasService.toggleActive(req.params.id));
  },

  // PUT /api/admin/v2/tecnologias/reorder - Reordenar tecnologías
  reorder: async (req, res) => {
    safeExecute(res, () => tecnologiasService.reorder(req.body.items));
  },

  // GET /api/admin/v2/tecnologias/stats - Estadísticas
  getStats: async (req, res) => {
    safeExecute(res, () => tecnologiasService.getStats());
  }
};
