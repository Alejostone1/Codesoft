import { Router } from 'express';
import { verifyToken, verifyAdmin } from '../../middleware/auth.js';
import { cotizacionesController } from './cotizaciones.controller.js';

const router = Router();

// Todas las rutas requieren autenticación y rol de admin
router.use(verifyToken, verifyAdmin);

// CRUD completo
router.get('/', cotizacionesController.getAll);
router.get('/stats', cotizacionesController.getStats);
router.get('/:id', cotizacionesController.getById);
router.post('/', cotizacionesController.create);
router.put('/:id', cotizacionesController.update);
router.delete('/:id', cotizacionesController.delete);
router.patch('/:id/estado', cotizacionesController.updateEstado);

export default router;
