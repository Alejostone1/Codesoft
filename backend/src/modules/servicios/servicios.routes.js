import { Router } from 'express';
import { verifyToken, verifyAdmin } from '../../middleware/auth.js';
import { serviciosController } from './servicios.controller.js';

const router = Router();

// Todas las rutas requieren autenticación y rol de admin
router.use(verifyToken, verifyAdmin);

// CRUD completo
router.get('/', serviciosController.getAll);
router.get('/stats', serviciosController.getStats);
router.get('/:id', serviciosController.getById);
router.post('/', serviciosController.create);
router.put('/:id', serviciosController.update);
router.delete('/:id', serviciosController.delete);
router.patch('/:id/toggle', serviciosController.toggleActive);
router.patch('/:id/featured', serviciosController.toggleFeatured);
router.put('/reorder', serviciosController.reorder);

export default router;
