import { Router } from 'express';
import { verifyToken, verifyAdmin } from '../../middleware/auth.js';
import { adminController } from './admin.controller.js';

const router = Router();

router.use(verifyToken, verifyAdmin);

router.get('/dashboard', adminController.getDashboardStats);

router.get('/administradores', adminController.getAdministradores);
router.get('/clientes', adminController.getClientes);
router.get('/servicios', adminController.getServicios);
router.get('/proyectos', adminController.getProyectos);
router.get('/tecnologias', adminController.getTecnologias);
router.get('/mensajes-contacto', adminController.getMensajesContacto);
router.get('/cotizaciones', adminController.getCotizaciones);
router.get('/tickets-soporte', adminController.getTicketsSoporte);

export default router;
