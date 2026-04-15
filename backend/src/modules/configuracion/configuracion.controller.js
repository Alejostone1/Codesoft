import { configuracionService } from './configuracion.service.js';

const safeExecute = async (res, fn) => {
  try {
    const data = await fn();
    return res.json({ success: true, data });
  } catch (error) {
    console.error('Configuración module error:', error);
    return res.status(error.message.includes('no encontrada') ? 404 : 500).json({
      success: false,
      error: error.message || 'Error interno del servidor',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const configuracionController = {
  // GET /api/admin/v2/configuracion - Listar configuraciones
  getAll: async (req, res) => {
    const { categoria } = req.query;
    safeExecute(res, () => configuracionService.getAll({ categoria }));
  },

  // GET /api/admin/v2/configuracion/:id - Obtener por ID
  getById: async (req, res) => {
    safeExecute(res, () => configuracionService.getById(req.params.id));
  },

  // GET /api/admin/v2/configuracion/clave/:clave - Obtener por clave
  getByClave: async (req, res) => {
    safeExecute(res, () => configuracionService.getByClave(req.params.clave));
  },

  // POST /api/admin/v2/configuracion - Crear configuración
  create: async (req, res) => {
    safeExecute(res, () => configuracionService.create(req.body));
  },

  // PUT /api/admin/v2/configuracion/:id - Actualizar configuración
  update: async (req, res) => {
    safeExecute(res, () => configuracionService.update(req.params.id, req.body));
  },

  // DELETE /api/admin/v2/configuracion/:id - Eliminar configuración
  delete: async (req, res) => {
    safeExecute(res, () => configuracionService.delete(req.params.id));
  },

  // GET /api/admin/v2/configuracion/public - Configuración pública
  getPublicConfig: async (req, res) => {
    safeExecute(res, () => configuracionService.getPublicConfig());
  }
};
