import { Router } from 'express';
import { verifyToken, verifyAdmin } from '../../middleware/auth.js';
import { clientesController } from './clientes.controller.js';

const router = Router();

// Todas las rutas requieren autenticación y rol de admin
router.use(verifyToken, verifyAdmin);

// CRUD completo
router.get('/', clientesController.getAll);
router.get('/stats', clientesController.getStats);
router.get('/:id', clientesController.getById);
router.post('/', clientesController.create);
router.put('/:id', clientesController.update);
router.delete('/:id', clientesController.delete);
router.patch('/:id/toggle', clientesController.toggleActive);

export default router;
