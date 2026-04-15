import { Router } from 'express';
import { verifyToken, verifyAdmin } from '../../middleware/auth.js';
import { tecnologiasController } from './tecnologias.controller.js';

const router = Router();

// Todas las rutas requieren autenticación y rol de admin
router.use(verifyToken, verifyAdmin);

// CRUD completo
router.get('/', tecnologiasController.getAll);
router.get('/stats', tecnologiasController.getStats);
router.get('/:id', tecnologiasController.getById);
router.post('/', tecnologiasController.create);
router.put('/:id', tecnologiasController.update);
router.delete('/:id', tecnologiasController.delete);
router.patch('/:id/toggle', tecnologiasController.toggleActive);
router.put('/reorder', tecnologiasController.reorder);

export default router;
