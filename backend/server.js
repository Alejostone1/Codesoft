// backend/server.js
// ============================================
// SERVIDOR PRINCIPAL DE CODESOFT API
// ============================================
// Este es el punto de entrada del backend
// Configura Express, middlewares de seguridad y rutas

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import morgan from 'morgan';
import path from 'path';

// Importar base de datos Prisma
import { connectDB } from './src/config/database.js';

// Importar rutas
import adminRoutes from './src/routes/Admin.js';
import messageRoutes from './src/routes/Message.js';
import servicesRoutes from './src/routes/Services.js';
import publicRoutes from './src/routes/Public.js';
import authRoutes from './src/routes/Auth.js';
import adminV2Routes from './src/modules/admin/admin.routes.js';
import clientesRoutes from './src/modules/clientes/clientes.routes.js';
import serviciosRoutes from './src/modules/servicios/servicios.routes.js';
import cotizacionesRoutes from './src/modules/cotizaciones/cotizaciones.routes.js';
import configuracionRoutes from './src/modules/configuracion/configuracion.routes.js';
import tecnologiasRoutes from './src/modules/tecnologias/tecnologias.routes.js';

// Cargar variables de entorno
dotenv.config();

// Conectar a la base de datos
connectDB();

// Crear aplicación Express
const app = express();

// ============================================
// MIDDLEWARES DE SEGURIDAD
// ============================================

// Helmet: Añade headers de seguridad HTTP
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'https:', 'http://localhost:5000'],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        connectSrc: ["'self'", process.env.CORS_ORIGIN || 'http://localhost:3000']
      }
    },
    crossOriginEmbedderPolicy: false
  })
);

// Rate Limiting: Previene ataques de fuerza bruta y DoS
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutos
  max: process.env.NODE_ENV === 'development' ? 1000 : 100,  // Más alto en desarrollo
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Demasiadas peticiones, por favor intenta más tarde'
  }
});
app.use(limiter);

// CORS: Permitir peticiones desde el frontend
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// ============================================
// MIDDLEWARES DE PARSEO
// ============================================

// Parsear JSON en el body de las peticiones
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ============================================
// LOGGER
// ============================================

// Morgan: Logger de peticiones HTTP
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));  // Formato corto para desarrollo
} else {
  app.use(morgan('combined'));  // Formato Apache para producción
}

// Archivos estáticos (logos, assets subidos)
// Disponible en: http://localhost:5000/uploads/<archivo>
app.use('/uploads', express.static(path.join(process.cwd(), 'Uploads')));

// ============================================
// HEALTH CHECK
// ============================================

// Endpoint para verificar que el servidor está funcionando
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'Codesoft API',
    version: process.env.APP_VERSION || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString()
  });
});

// ============================================
// RUTAS DE LA API
// ============================================

// Rutas de administradores
app.use('/api/admin', adminRoutes);
app.use('/api/admin/v2', adminV2Routes);
app.use('/api/admin/v2/clientes', clientesRoutes);
app.use('/api/admin/v2/servicios', serviciosRoutes);
app.use('/api/admin/v2/cotizaciones', cotizacionesRoutes);
app.use('/api/admin/v2/configuracion', configuracionRoutes);
app.use('/api/admin/v2/tecnologias', tecnologiasRoutes);

// Rutas de mensajes de contacto
app.use('/api/message', messageRoutes);

// Rutas de servicios
app.use('/api/services', servicesRoutes);

// Rutas públicas (sitio web)
app.use('/api', publicRoutes);

// Rutas de autenticación unificada
app.use('/api/auth', authRoutes);

// ============================================
// ENDPOINT DE PRUEBA
// ============================================

app.get('/api/', (req, res) => {
  res.json({
    success: true,
    message: 'Codesoft API v1.0.0',
    docs: '/api/test',
    endpoints: {
      health: '/health',
      admin: '/api/admin',
      messages: '/api/message',
      services: '/api/services',
      auth: '/api/auth'
    },
    frontend: process.env.FRONTEND_URL || 'http://localhost:3000'
  });
});

app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'Codesoft API está funcionando correctamente',
    endpoints: {
      health: '/health',
      auth: {
        login: 'POST /api/auth/login',
        register: 'POST /api/auth/register',
        me: 'GET /api/auth/me'
      },
      admin: {
        login_legacy: 'POST /api/admin/login'
      },
      messages: {
        create: 'POST /api/message',
        list: 'GET /api/message',
        get: 'GET /api/message/:id'
      },
      services: {
        list: 'GET /api/services?lang=es&featured=true',
        get: 'GET /api/services/:id?lang=es'
      },
      public: {
        proyectos: 'GET /api/proyectos',
        tecnologias: 'GET /api/tecnologias',
        testimonios: 'GET /api/testimonios',
        faq: 'GET /api/faq',
        configuracion: 'GET /api/configuracion',
        blog: 'GET /api/blog',
        cotizaciones: 'POST /api/cotizaciones'
      }
    }
  });
});

// Root redirect to frontend
app.get('/', (req, res) => {
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  res.redirect(frontendUrl);
});

// ============================================
// MANEJADOR DE RUTAS NO ENCONTRADAS (404)

// ============================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada',
    path: req.originalUrl,
    method: req.method
  });
});

// ============================================
// MANEJADOR GLOBAL DE ERRORES
// ============================================

app.use((err, req, res, next) => {
  console.error('❌ Error del servidor:', err);

  res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// ============================================
// INICIAR SERVIDOR
// ============================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║     🚀 CODESOFT API INICIADO 🚀           ║
╠════════════════════════════════════════════╣
║  Entorno:    ${process.env.NODE_ENV || 'development'}          ║
║  Puerto:     ${PORT}                               ║
║  URL:        http://localhost:${PORT}           ║
║                                            ║
║  Endpoints:                                ║
║  ✓ Health:   http://localhost:${PORT}/health    ║
║  ✓ API Test: http://localhost:${PORT}/api/test  ║
║  ✓ Admin:    http://localhost:${PORT}/api/admin ║
║  ✓ Messages: http://localhost:${PORT}/api/message ║
║  ✓ Services: http://localhost:${PORT}/api/services ║
╚════════════════════════════════════════════╝
  `);
});

export default app;