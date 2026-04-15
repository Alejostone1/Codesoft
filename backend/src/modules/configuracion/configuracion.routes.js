import { Router } from 'express';
import { verifyToken, verifyAdmin } from '../../middleware/auth.js';
import { configuracionController } from './configuracion.controller.js';

const router = Router();

// Rutas públicas (sin auth) para configuración del sitio
router.get('/public', configuracionController.getPublicConfig);

// Rutas protegidas (requieren auth y admin)
router.use(verifyToken, verifyAdmin);

// CRUD completo
router.get('/', configuracionController.getAll);
router.get('/:id', configuracionController.getById);
router.get('/clave/:clave', configuracionController.getByClave);
router.post('/', configuracionController.create);
router.put('/:id', configuracionController.update);
router.delete('/:id', configuracionController.delete);

export default router;
