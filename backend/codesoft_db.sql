-- ============================================================
--  BASE DE DATOS SIMPLIFICADA - EMPRENDIMIENTO DE SOFTWARE
--  Versión resumida | MySQL | InnoDB | utf8mb4
-- ============================================================

SET FOREIGN_KEY_CHECKS = 0;
SET NAMES utf8mb4;
SET time_zone = '-05:00';

DROP DATABASE IF EXISTS `codesoft_db`;
CREATE DATABASE `codesoft_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `codesoft_db`;

-- ============================================================
-- MÓDULO 1: USUARIOS Y ACCESO
-- ============================================================

CREATE TABLE `administradores` (
  `id`              INT          NOT NULL AUTO_INCREMENT,
  `nombre_usuario`  VARCHAR(50)  NOT NULL,
  `correo`          VARCHAR(100) NOT NULL,
  `contrasena_hash` VARCHAR(255) NOT NULL,
  `nombre_completo` VARCHAR(100) NOT NULL,
  `cargo`           VARCHAR(80)  DEFAULT NULL,
  `rol`             ENUM('super_admin','admin') NOT NULL DEFAULT 'admin',
  `es_activo`       TINYINT(1)   NOT NULL DEFAULT 1,
  `ultimo_acceso`   TIMESTAMP    NULL DEFAULT NULL,
  `creado_en`       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admin_usuario` (`nombre_usuario`),
  UNIQUE KEY `uq_admin_correo`  (`correo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `administradores`
  (`nombre_usuario`, `correo`, `contrasena_hash`, `nombre_completo`, `cargo`, `rol`)
VALUES
  ('admin', 'codesoft26@gmail.com',
   '$2b$10$3O8j2WDJAjiy8OYyaxegxeog1PVbZTAjGqVSnB3gc5K66jBJ3.N.S',
   'Administrador Principal', 'Gerente General', 'super_admin');


CREATE TABLE `clientes` (
  `id`                INT          NOT NULL AUTO_INCREMENT,
  `nombre_completo`   VARCHAR(120) NOT NULL,
  `nombre_empresa`    VARCHAR(120) DEFAULT NULL,
  `nit_cedula`        VARCHAR(20)  DEFAULT NULL,
  `correo`            VARCHAR(100) NOT NULL,
  `contrasena_hash`   VARCHAR(255) NOT NULL,
  `telefono`          VARCHAR(20)  DEFAULT NULL,
  `ciudad`            VARCHAR(60)  DEFAULT 'Pereira',
  `sector_empresa`    VARCHAR(80)  DEFAULT NULL,
  `es_activo`         TINYINT(1)   NOT NULL DEFAULT 1,
  `correo_verificado` TINYINT(1)   NOT NULL DEFAULT 0,
  `creado_en`         TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_cliente_correo` (`correo`),
  UNIQUE KEY `uq_cliente_nit`    (`nit_cedula`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `clientes`
  (`nombre_completo`, `nombre_empresa`, `correo`, `contrasena_hash`, `telefono`, `ciudad`, `sector_empresa`)
VALUES
  ('Juan Pérez',       'Empresa Demo SAS',  'cliente1@empresa.com', '$2b$10$hash1', '+57 311 000 0001', 'Pereira',       'Tecnología'),
  ('María González',   'Luna Oscura Café',  'cliente2@empresa.com', '$2b$10$hash2', '+57 312 000 0002', 'Pereira',       'Agroindustria'),
  ('Pedro Rodríguez',  'Datatec Colombia',  'cliente3@empresa.com', '$2b$10$hash3', '+57 313 000 0003', 'Dosquebradas',  'Tecnología');


CREATE TABLE `recuperacion_contrasena` (
  `id`           INT          NOT NULL AUTO_INCREMENT,
  `correo`       VARCHAR(100) NOT NULL,
  `tipo_usuario` ENUM('admin','cliente') NOT NULL DEFAULT 'cliente',
  `token`        VARCHAR(100) NOT NULL,
  `expira_en`    TIMESTAMP    NOT NULL,
  `usado`        TINYINT(1)   NOT NULL DEFAULT 0,
  `creado_en`    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_token` (`token`),
  KEY `idx_correo` (`correo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- MÓDULO 2: CONTENIDO DEL SITIO
-- ============================================================

CREATE TABLE `configuracion_sitio` (
  `id`          INT         NOT NULL AUTO_INCREMENT,
  `clave`       VARCHAR(80) NOT NULL,
  `valor`       TEXT        DEFAULT NULL,
  `tipo`        ENUM('texto','numero','booleano','json','imagen') NOT NULL DEFAULT 'texto',
  `categoria`   VARCHAR(40) NOT NULL DEFAULT 'general',
  `descripcion` VARCHAR(200) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_clave` (`clave`),
  KEY `idx_categoria` (`categoria`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `configuracion_sitio` (`clave`, `valor`, `tipo`, `categoria`, `descripcion`) VALUES
  ('nombre_sitio',          'CodeSoft',                                          'texto',    'general',   'Nombre de la empresa'),
  ('eslogan',               'Tecnología que impulsa tu futuro',                  'texto',    'general',   'Eslogan principal'),
  ('correo_contacto',       'codesoft26@gmail.com',                              'texto',    'contacto',  'Email de contacto'),
  ('telefono',              '+57 300 000 0000',                                  'texto',    'contacto',  'Teléfono principal'),
  ('whatsapp',              '+573000000000',                                     'texto',    'contacto',  'WhatsApp'),
  ('direccion',             'Pereira, Risaralda - Colombia',                     'texto',    'contacto',  'Dirección'),
  ('horario_atencion',      'Lunes a Viernes: 8:00 AM - 6:00 PM',               'texto',    'contacto',  'Horario de atención'),
  ('instagram_url',         'https://instagram.com/codesoftco',                  'texto',    'redes',     'Instagram'),
  ('facebook_url',          'https://facebook.com/codesoftco',                   'texto',    'redes',     'Facebook'),
  ('linkedin_url',          'https://linkedin.com/company/codesoftco',           'texto',    'redes',     'LinkedIn'),
  ('modo_mantenimiento',    'false',                                             'booleano', 'sistema',   'Modo mantenimiento'),
  ('meta_titulo',           'CodeSoft | Desarrollo de Software en Pereira',     'texto',    'seo',       'Título SEO'),
  ('meta_descripcion',      'Desarrollo web, apps y software a medida en Pereira.', 'texto','seo',       'Descripción SEO'),
  ('smtp_host',             'smtp.gmail.com',                                    'texto',    'sistema',   'Servidor SMTP'),
  ('smtp_puerto',           '587',                                               'numero',   'sistema',   'Puerto SMTP'),
  ('smtp_usuario',          'codesoft26@gmail.com',                              'texto',    'sistema',   'Usuario SMTP');


CREATE TABLE `servicios` (
  `id`            INT           NOT NULL AUTO_INCREMENT,
  `slug`          VARCHAR(100)  NOT NULL,
  `titulo`        VARCHAR(120)  NOT NULL,
  `descripcion`   TEXT          NOT NULL,
  `precio_desde`  DECIMAL(12,2) DEFAULT NULL COMMENT 'Precio en COP',
  `duracion_est`  VARCHAR(60)   DEFAULT NULL,
  `orden`         INT           NOT NULL DEFAULT 0,
  `es_destacado`  TINYINT(1)    NOT NULL DEFAULT 0,
  `es_activo`     TINYINT(1)    NOT NULL DEFAULT 1,
  `creado_en`     TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_servicio_slug` (`slug`),
  KEY `idx_servicio_orden` (`orden`, `es_activo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `servicios` (`slug`, `titulo`, `descripcion`, `precio_desde`, `duracion_est`, `orden`, `es_destacado`) VALUES
  ('desarrollo-web',        'Desarrollo Web',             'Sitios y portales web modernos, rápidos y responsivos a medida.',                       1500000, '2-8 semanas',   1, 1),
  ('aplicaciones-moviles',  'Aplicaciones Móviles',       'Apps para Android e iOS con React Native o Flutter.',                                   3000000, '4-12 semanas',  2, 1),
  ('software-a-medida',     'Software a Medida',          'Sistemas ERP, CRM y plataformas empresariales personalizadas.',                         5000000, '8-20 semanas',  3, 1),
  ('ecommerce',             'Tiendas en Línea',           'E-commerce con carrito, pasarela de pagos (PSE, Wompi) y panel administrativo.',        2500000, '4-10 semanas',  4, 1),
  ('diseno-ui-ux',          'Diseño UI/UX',               'Interfaces centradas en el usuario. Prototipos en Figma y sistemas de diseño.',          800000, '1-3 semanas',   5, 0),
  ('mantenimiento-soporte', 'Mantenimiento y Soporte',    'Soporte continuo, actualizaciones de seguridad, backups y monitoreo 24/7.',              300000, 'Mensual',        6, 0),
  ('consultoria-ti',        'Consultoría TI',             'Asesoría en transformación digital, arquitectura de software y selección tecnológica.',  200000, 'Flexible',       7, 0),
  ('seo-posicionamiento',   'SEO y Posicionamiento Web',  'Posicionamiento en Google para tu negocio en Pereira y Colombia.',                       400000, 'Mensual',        8, 0);


CREATE TABLE `proyectos` (
  `id`               INT           NOT NULL AUTO_INCREMENT,
  `slug`             VARCHAR(120)  NOT NULL,
  `titulo`           VARCHAR(120)  NOT NULL,
  `descripcion`      TEXT          NOT NULL,
  `cliente_nombre`   VARCHAR(120)  DEFAULT NULL,
  `sector_cliente`   VARCHAR(80)   DEFAULT NULL,
  `ciudad_cliente`   VARCHAR(60)   DEFAULT 'Pereira',
  `tecnologias`      TEXT          DEFAULT NULL COMMENT 'JSON array: ["React","Node.js"]',
  `duracion`         VARCHAR(60)   DEFAULT NULL,
  `resultados`       TEXT          DEFAULT NULL,
  `url_proyecto`     VARCHAR(255)  DEFAULT NULL,
  `anio`             YEAR          DEFAULT NULL,
  `servicio_id`      INT           DEFAULT NULL,
  `cliente_id`       INT           DEFAULT NULL,
  `orden`            INT           NOT NULL DEFAULT 0,
  `es_destacado`     TINYINT(1)    NOT NULL DEFAULT 1,
  `es_activo`        TINYINT(1)    NOT NULL DEFAULT 1,
  `creado_en`        TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_proyecto_slug` (`slug`),
  KEY `idx_proyecto_servicio`   (`servicio_id`),
  CONSTRAINT `fk_proyecto_servicio`
    FOREIGN KEY (`servicio_id`) REFERENCES `servicios`(`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_proyecto_cliente`
    FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `proyectos`
  (`slug`, `titulo`, `descripcion`, `cliente_nombre`, `sector_cliente`, `ciudad_cliente`, `tecnologias`, `duracion`, `resultados`, `anio`, `orden`) VALUES
  ('veterilab',         'VeteriLab',           'Sistema de laboratorio veterinario: gestión de exámenes, historial de pacientes y reportes diagnósticos.',  'VeteriLab',         'Veterinaria',        'Pereira',       '["React","Node.js","MySQL","Express"]',          '4 meses', 'Reducción del 60% en tiempo de entrega de resultados',     2025, 1),
  ('luna-oscura-cafe',  'Luna Oscura Café',    'Plataforma de trazabilidad de café de origen desde la finca hasta el consumidor.',                          'Luna Oscura Café',  'Agroindustria',      'Pereira',       '["React","Node.js","MySQL","Firebase"]',          '5 meses', 'Aumento del 40% en ventas directas al consumidor',         2025, 2),
  ('datatec-ecommerce', 'Datatec E-commerce',  'Tienda online de tecnología con +500 productos, carrito de compras y pasarela de pagos.',                   'Datatec',           'Tecnología',         'Dosquebradas',  '["React","Node.js","MySQL","Stripe"]',            '3 meses', '35% de ingresos generados por canal online',               2025, 3),
  ('adiestilos',        'Adiestilos',          'Tienda online de moda con catálogo visual, sistema de tallas y gestión de pedidos.',                         'Adiestilos',        'Moda / Retail',      'Pereira',       '["React","Node.js","MySQL","Tailwind CSS"]',      '3 meses', 'Tasa de conversión mejorada en un 45%',                    2026, 4);


CREATE TABLE `tecnologias` (
  `id`          INT         NOT NULL AUTO_INCREMENT,
  `nombre`      VARCHAR(60) NOT NULL,
  `categoria`   ENUM('frontend','backend','base_datos','devops','nube','herramientas','movil') NOT NULL,
  `nivel`       TINYINT     NOT NULL DEFAULT 5 COMMENT '1=Básico, 5=Experto',
  `orden`       INT         NOT NULL DEFAULT 0,
  `es_activo`   TINYINT(1)  NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_tech_nombre` (`nombre`),
  CONSTRAINT `chk_nivel` CHECK (`nivel` BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `tecnologias` (`nombre`, `categoria`, `nivel`, `orden`) VALUES
  ('React',        'frontend',     5,  1),
  ('Next.js',      'frontend',     4,  2),
  ('TypeScript',   'frontend',     4,  3),
  ('Tailwind CSS', 'frontend',     5,  4),
  ('Node.js',      'backend',      5,  5),
  ('Express',      'backend',      5,  6),
  ('Python',       'backend',      4,  7),
  ('MySQL',        'base_datos',   5,  8),
  ('PostgreSQL',   'base_datos',   4,  9),
  ('MongoDB',      'base_datos',   4, 10),
  ('Firebase',     'base_datos',   4, 11),
  ('Docker',       'devops',       4, 12),
  ('Git',          'herramientas', 5, 13),
  ('Figma',        'herramientas', 4, 14),
  ('AWS',          'nube',         4, 15),
  ('React Native', 'movil',        4, 16),
  ('Flutter',      'movil',        3, 17);


CREATE TABLE `testimonios` (
  `id`             INT          NOT NULL AUTO_INCREMENT,
  `nombre_cliente` VARCHAR(120) NOT NULL,
  `empresa`        VARCHAR(120) NOT NULL,
  `cargo`          VARCHAR(100) DEFAULT NULL,
  `ciudad`         VARCHAR(60)  DEFAULT 'Pereira',
  `contenido`      TEXT         NOT NULL,
  `calificacion`   TINYINT      NOT NULL DEFAULT 5 COMMENT '1 a 5',
  `resultado`      VARCHAR(200) DEFAULT NULL,
  `proyecto_id`    INT          DEFAULT NULL,
  `es_destacado`   TINYINT(1)   NOT NULL DEFAULT 0,
  `es_aprobado`    TINYINT(1)   NOT NULL DEFAULT 1,
  `creado_en`      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_testimonio_destacado` (`es_destacado`, `es_aprobado`),
  CONSTRAINT `chk_calificacion` CHECK (`calificacion` BETWEEN 1 AND 5),
  CONSTRAINT `fk_testimonio_proyecto`
    FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `testimonios`
  (`nombre_cliente`, `empresa`, `cargo`, `ciudad`, `contenido`, `calificacion`, `resultado`, `proyecto_id`, `es_destacado`) VALUES
  ('Dr. Alejandro Ríos', 'VeteriLab',        'Director Médico',  'Pereira',      'CodeSoft transformó nuestra operación. El sistema redujo los tiempos de entrega de resultados en un 60% y manejamos cientos de pacientes sin problemas.',  5, 'Reducción del 60% en tiempos de entrega', 1, 1),
  ('Camila Londoño',     'Luna Oscura Café', 'Fundadora',        'Pereira',      'Nuestros clientes ahora pueden escanear un código y ver toda la historia de su café. Las ventas directas aumentaron un 40%.',                              5, 'Aumento del 40% en ventas directas',      2, 1),
  ('Carlos Betancur',    'Datatec',          'Gerente Comercial','Dosquebradas', 'En menos de 3 meses teníamos +500 productos en línea. Las ventas online representan hoy el 35% de nuestros ingresos.',                                    5, '35% de ingresos por canal online',        3, 1),
  ('Valentina Restrepo', 'Adiestilos',       'Propietaria',      'Pereira',      'El diseño y experiencia de usuario es espectacular. Nuestras clientas disfrutan comprando y el proceso de pedido es muy sencillo.',                        5, 'Conversión mejorada en un 45%',           4, 1);


CREATE TABLE `entradas_blog` (
  `id`            INT          NOT NULL AUTO_INCREMENT,
  `slug`          VARCHAR(160) NOT NULL,
  `titulo`        VARCHAR(200) NOT NULL,
  `contenido`     LONGTEXT     NOT NULL,
  `resumen`       VARCHAR(400) DEFAULT NULL,
  `categoria`     VARCHAR(80)  DEFAULT 'General',
  `etiquetas`     TEXT         DEFAULT NULL COMMENT 'JSON array',
  `tiempo_lectura`INT          DEFAULT NULL COMMENT 'Minutos',
  `visitas`       INT          NOT NULL DEFAULT 0,
  `admin_id`      INT          DEFAULT NULL,
  `estado`        ENUM('borrador','publicado','archivado') NOT NULL DEFAULT 'borrador',
  `publicado_en`  TIMESTAMP    NULL DEFAULT NULL,
  `creado_en`     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_blog_slug` (`slug`),
  KEY `idx_blog_estado`     (`estado`, `publicado_en`),
  CONSTRAINT `fk_blog_autor`
    FOREIGN KEY (`admin_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL,
  FULLTEXT KEY `ft_blog` (`titulo`, `resumen`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `entradas_blog`
(`slug`, `titulo`, `contenido`, `resumen`, `categoria`, `etiquetas`, `tiempo_lectura`, `admin_id`, `estado`, `publicado_en`)
VALUES

(
'por-que-tu-empresa-necesita-una-pagina-web',
'¿Por qué tu empresa en Pereira necesita una página web en 2026?',
'En 2026, tener una página web no es un lujo, es una necesidad. Las empresas en Pereira que cuentan con presencia digital logran mayor visibilidad, credibilidad y ventas. Una web profesional permite mostrar tus servicios, captar clientes potenciales y posicionarte frente a la competencia en el Eje Cafetero.',
'Cómo una página web profesional puede aumentar las ventas y credibilidad de tu negocio en el Eje Cafetero.',
'Noticias',
'["pymes","pereira","ventas"]',
5,
1,
'publicado',
NOW()
),

(
'react-vs-vue-cual-elegir',
'React vs Vue.js: ¿Cuál framework elegir para tu proyecto?',
'React y Vue son dos de los frameworks frontend más populares. React ofrece mayor flexibilidad y un ecosistema robusto, mientras que Vue destaca por su facilidad de aprendizaje y simplicidad. La elección dependerá del tipo de proyecto, el equipo y la escalabilidad requerida.',
'Comparamos los dos frameworks frontend más populares para ayudarte a decidir.',
'Tecnología',
'["react","vue","javascript"]',
8,
1,
'publicado',
NOW()
),

(
'casos-de-exito-codesoft-2025',
'Casos de éxito CodeSoft 2025: proyectos que cambiaron empresas en Pereira',
'Durante 2025, CodeSoft desarrolló soluciones tecnológicas para múltiples empresas en Pereira, logrando optimizar procesos, aumentar ventas y mejorar la experiencia del cliente. Casos como VeteriLab, Luna Oscura Café, Datatec y Adiestilos reflejan el impacto de la transformación digital.',
'Cómo ayudamos a VeteriLab, Luna Oscura Café, Datatec y Adiestilos con tecnología.',
'Casos de Éxito',
'["portafolio","pereira","clientes"]',
6,
1,
'publicado',
NOW()
);


-- ============================================================
-- MÓDULO 3: COMUNICACIÓN Y COTIZACIONES
-- ============================================================

CREATE TABLE `mensajes_contacto` (
  `id`               INT          NOT NULL AUTO_INCREMENT,
  `nombre_contacto`  VARCHAR(120) NOT NULL,
  `nombre_empresa`   VARCHAR(120) DEFAULT NULL,
  `correo`           VARCHAR(100) NOT NULL,
  `telefono`         VARCHAR(20)  DEFAULT NULL,
  `asunto`           VARCHAR(200) NOT NULL,
  `mensaje`          TEXT         NOT NULL,
  `tipo_servicio`    VARCHAR(80)  DEFAULT 'otro',
  `presupuesto_aprox`ENUM('menos_1M','1M_5M','5M_20M','mas_20M','sin_definir') DEFAULT 'sin_definir',
  `estado`           ENUM('nuevo','leido','respondido','archivado') NOT NULL DEFAULT 'nuevo',
  `notas_admin`      TEXT         DEFAULT NULL,
  `es_spam`          TINYINT(1)   NOT NULL DEFAULT 0,
  `creado_en`        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_contacto_estado` (`estado`, `creado_en`),
  KEY `idx_contacto_spam`   (`es_spam`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE `cotizaciones` (
  `id`                  INT            NOT NULL AUTO_INCREMENT,
  `numero_cotizacion`   VARCHAR(20)    NOT NULL COMMENT 'COT-2026-0001',
  `cliente_id`          INT            DEFAULT NULL,
  `nombre_solicitante`  VARCHAR(120)   NOT NULL,
  `correo_solicitante`  VARCHAR(100)   NOT NULL,
  `telefono_solicitante`VARCHAR(20)    DEFAULT NULL,
  `empresa_solicitante` VARCHAR(120)   DEFAULT NULL,
  `descripcion`         TEXT           NOT NULL,
  `tipo_servicio`       VARCHAR(80)    DEFAULT NULL,
  `subtotal`            DECIMAL(14,2)  NOT NULL DEFAULT 0,
  `descuento_pct`       DECIMAL(5,2)   NOT NULL DEFAULT 0,
  `total`               DECIMAL(14,2)  NOT NULL DEFAULT 0,
  `estado`              ENUM('recibida','en_revision','enviada','aprobada','rechazada','vencida') NOT NULL DEFAULT 'recibida',
  `validez_dias`        INT            NOT NULL DEFAULT 30,
  `notas`               TEXT           DEFAULT NULL,
  `admin_id`            INT            DEFAULT NULL,
  `creado_en`           TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `enviada_en`          TIMESTAMP      NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_numero_cotizacion` (`numero_cotizacion`),
  KEY `idx_cotizacion_cliente` (`cliente_id`),
  KEY `idx_cotizacion_estado`  (`estado`),
  CONSTRAINT `fk_cotizacion_cliente`
    FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_cotizacion_admin`
    FOREIGN KEY (`admin_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE `detalle_cotizacion` (
  `id`              INT           NOT NULL AUTO_INCREMENT,
  `cotizacion_id`   INT           NOT NULL,
  `descripcion`     VARCHAR(300)  NOT NULL,
  `cantidad`        INT           NOT NULL DEFAULT 1,
  `precio_unitario` DECIMAL(14,2) NOT NULL,
  `subtotal`        DECIMAL(14,2) NOT NULL,
  `unidad`          VARCHAR(30)   DEFAULT 'unidad',
  `orden`           INT           NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_detalle_cotizacion` (`cotizacion_id`),
  CONSTRAINT `fk_detalle_cotizacion`
    FOREIGN KEY (`cotizacion_id`) REFERENCES `cotizaciones`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- MÓDULO 4: PORTAL DEL CLIENTE
-- ============================================================

CREATE TABLE `proyectos_cliente` (
  `id`                   INT           NOT NULL AUTO_INCREMENT,
  `cliente_id`           INT           NOT NULL,
  `titulo`               VARCHAR(200)  NOT NULL,
  `descripcion`          TEXT          DEFAULT NULL,
  `servicio_id`          INT           DEFAULT NULL,
  `cotizacion_id`        INT           DEFAULT NULL,
  `admin_responsable_id` INT           DEFAULT NULL,
  `estado`               ENUM('en_cotizacion','en_desarrollo','en_revision','entregado','pausado','cancelado')
                         NOT NULL DEFAULT 'en_cotizacion',
  `avance`               TINYINT       NOT NULL DEFAULT 0 COMMENT '0 a 100',
  `fecha_inicio`         DATE          DEFAULT NULL,
  `fecha_entrega_est`    DATE          DEFAULT NULL,
  `fecha_entrega_real`   DATE          DEFAULT NULL,
  `valor_contrato`       DECIMAL(14,2) DEFAULT NULL,
  `tecnologias`          TEXT          DEFAULT NULL COMMENT 'JSON array',
  `url_produccion`       VARCHAR(255)  DEFAULT NULL,
  `notas_privadas`       TEXT          DEFAULT NULL,
  `creado_en`            TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `actualizado_en`       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_proycliente_cliente` (`cliente_id`),
  KEY `idx_proycliente_estado`  (`estado`),
  CONSTRAINT `fk_proycliente_cliente`
    FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_proycliente_servicio`
    FOREIGN KEY (`servicio_id`) REFERENCES `servicios`(`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_proycliente_cotizacion`
    FOREIGN KEY (`cotizacion_id`) REFERENCES `cotizaciones`(`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_proycliente_admin`
    FOREIGN KEY (`admin_responsable_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL,
  CONSTRAINT `chk_avance` CHECK (`avance` BETWEEN 0 AND 100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE `actualizaciones_proyecto` (
  `id`                  INT          NOT NULL AUTO_INCREMENT,
  `proyecto_id`         INT          NOT NULL,
  `admin_id`            INT          DEFAULT NULL,
  `titulo`              VARCHAR(200) NOT NULL,
  `descripcion`         TEXT         NOT NULL,
  `tipo`                ENUM('avance','entrega_parcial','revision','incidencia','nota') NOT NULL DEFAULT 'avance',
  `nuevo_avance`        TINYINT      DEFAULT NULL,
  `visible_cliente`     TINYINT(1)   NOT NULL DEFAULT 1,
  `creado_en`           TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_actualizacion_proy` (`proyecto_id`, `creado_en`),
  CONSTRAINT `fk_actualizacion_proyecto`
    FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos_cliente`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_actualizacion_admin`
    FOREIGN KEY (`admin_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE `tickets_soporte` (
  `id`                INT          NOT NULL AUTO_INCREMENT,
  `numero_ticket`     VARCHAR(20)  NOT NULL COMMENT 'TKT-2026-0001',
  `cliente_id`        INT          NOT NULL,
  `proyecto_id`       INT          DEFAULT NULL,
  `asunto`            VARCHAR(200) NOT NULL,
  `descripcion`       TEXT         NOT NULL,
  `tipo`              ENUM('error','mejora','consulta','acceso','otro') NOT NULL DEFAULT 'consulta',
  `prioridad`         ENUM('baja','media','alta','critica') NOT NULL DEFAULT 'media',
  `estado`            ENUM('abierto','en_proceso','en_espera_cliente','resuelto','cerrado') NOT NULL DEFAULT 'abierto',
  `admin_asignado_id` INT          DEFAULT NULL,
  `resuelto_en`       TIMESTAMP    NULL DEFAULT NULL,
  `creado_en`         TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_numero_ticket`  (`numero_ticket`),
  KEY `idx_ticket_cliente`       (`cliente_id`, `estado`),
  KEY `idx_ticket_prioridad`     (`prioridad`, `estado`),
  CONSTRAINT `fk_ticket_cliente`
    FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_ticket_proyecto`
    FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos_cliente`(`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_ticket_admin`
    FOREIGN KEY (`admin_asignado_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE `respuestas_ticket` (
  `id`              INT          NOT NULL AUTO_INCREMENT,
  `ticket_id`       INT          NOT NULL,
  `autor_tipo`      ENUM('admin','cliente') NOT NULL,
  `autor_id`        INT          NOT NULL,
  `mensaje`         TEXT         NOT NULL,
  `es_nota_interna` TINYINT(1)   NOT NULL DEFAULT 0,
  `creado_en`       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_respuesta_ticket` (`ticket_id`, `creado_en`),
  CONSTRAINT `fk_respuesta_ticket`
    FOREIGN KEY (`ticket_id`) REFERENCES `tickets_soporte`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- MÓDULO 5: MARKETING Y AUDITORÍA
-- ============================================================

CREATE TABLE `suscripciones_newsletter` (
  `id`          INT          NOT NULL AUTO_INCREMENT,
  `correo`      VARCHAR(100) NOT NULL,
  `nombre`      VARCHAR(120) DEFAULT NULL,
  `origen`      VARCHAR(60)  DEFAULT 'sitio_web',
  `es_activo`   TINYINT(1)   NOT NULL DEFAULT 1,
  `token_baja`  VARCHAR(100) DEFAULT NULL,
  `suscrito_en` TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_suscripcion_correo` (`correo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `suscripciones_newsletter` (`correo`, `nombre`, `origen`) VALUES
  ('cliente1@empresa.com', 'Juan Pérez',      'sitio_web'),
  ('cliente2@empresa.com', 'María González',  'landing'),
  ('cliente3@empresa.com', 'Pedro Rodríguez', 'formulario_contacto');


CREATE TABLE `registros_actividad` (
  `id`           INT          NOT NULL AUTO_INCREMENT,
  `admin_id`     INT          DEFAULT NULL,
  `cliente_id`   INT          DEFAULT NULL,
  `tipo_usuario` ENUM('admin','cliente','sistema') NOT NULL DEFAULT 'admin',
  `accion`       VARCHAR(80)  NOT NULL COMMENT 'CREATE, UPDATE, DELETE, LOGIN, LOGOUT',
  `tabla`        VARCHAR(60)  DEFAULT NULL,
  `registro_id`  INT          DEFAULT NULL,
  `descripcion`  VARCHAR(300) DEFAULT NULL,
  `ip_address`   VARCHAR(45)  DEFAULT NULL,
  `creado_en`    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_log_admin`  (`admin_id`, `creado_en`),
  KEY `idx_log_accion` (`accion`, `creado_en`),
  CONSTRAINT `fk_log_admin`
    FOREIGN KEY (`admin_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_log_cliente`
    FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE `intentos_login` (
  `id`           INT          NOT NULL AUTO_INCREMENT,
  `correo`       VARCHAR(100) NOT NULL,
  `tipo_usuario` ENUM('admin','cliente') NOT NULL DEFAULT 'cliente',
  `ip_address`   VARCHAR(45)  DEFAULT NULL,
  `exitoso`      TINYINT(1)   NOT NULL DEFAULT 0,
  `razon_fallo`  VARCHAR(100) DEFAULT NULL,
  `creado_en`    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_login_correo` (`correo`, `creado_en`),
  KEY `idx_login_ip`     (`ip_address`, `creado_en`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================
-- MÓDULO 6: FAQ Y PÁGINAS ESTÁTICAS
-- ============================================================

CREATE TABLE `preguntas_frecuentes` (
  `id`         INT          NOT NULL AUTO_INCREMENT,
  `pregunta`   VARCHAR(300) NOT NULL,
  `respuesta`  TEXT         NOT NULL,
  `categoria`  VARCHAR(80)  DEFAULT 'General',
  `orden`      INT          NOT NULL DEFAULT 0,
  `es_activo`  TINYINT(1)   NOT NULL DEFAULT 1,
  `creado_en`  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_faq_categoria` (`categoria`, `orden`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `preguntas_frecuentes` (`pregunta`, `respuesta`, `categoria`, `orden`) VALUES
  ('¿Cuánto cuesta desarrollar una página web?',
   'Depende de la complejidad. Una landing page inicia desde $1.500.000 COP; un portal empresarial con panel administrativo puede costar entre $3.000.000 y $15.000.000 COP. Solicita una cotización gratuita.',
   'Precios', 1),
  ('¿Cuánto tarda el desarrollo de un proyecto?',
   'Una landing page: 1-2 semanas. Sitio corporativo: 3-6 semanas. Sistema a medida: 2-6 meses. Cada proyecto incluye un cronograma detallado.',
   'Procesos', 2),
  ('¿Trabajan con empresas de toda Colombia?',
   'Sí, trabajamos de forma 100% remota. Estamos en Pereira, Risaralda, pero atendemos clientes en Bogotá, Medellín, Cali y todo el país.',
   'General', 3),
  ('¿Ofrecen garantía en los proyectos?',
   'Sí, todos los proyectos incluyen 3 meses de garantía técnica gratuita tras la entrega, durante la cual corregimos errores de funcionamiento sin costo adicional.',
   'Precios', 4),
  ('¿Puedo actualizar el contenido de mi sitio yo mismo?',
   'Absolutamente. Todos nuestros proyectos incluyen un panel de administración para actualizar textos, imágenes y contenido sin conocimientos técnicos.',
   'Procesos', 5);


CREATE TABLE `paginas_estaticas` (
  `id`               INT          NOT NULL AUTO_INCREMENT,
  `slug`             VARCHAR(100) NOT NULL,
  `titulo`           VARCHAR(200) NOT NULL,
  `contenido`        LONGTEXT     NOT NULL,
  `meta_descripcion` VARCHAR(300) DEFAULT NULL,
  `es_activo`        TINYINT(1)   NOT NULL DEFAULT 1,
  `actualizado_en`   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_pagina_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `paginas_estaticas` (`slug`, `titulo`, `contenido`) VALUES
  ('politica-privacidad',   'Política de Privacidad',       '<h1>Política de Privacidad</h1><p>CodeSoft, con domicilio en Pereira, Risaralda, Colombia, en cumplimiento de la Ley 1581 de 2012, garantiza la protección de los datos personales de sus usuarios...</p>'),
  ('terminos-condiciones',  'Términos y Condiciones',       '<h1>Términos y Condiciones</h1><p>Al acceder a este sitio web usted acepta los presentes términos establecidos por CodeSoft. Aplican a todos los visitantes y usuarios del servicio...</p>');


-- ============================================================
-- TRIGGERS
-- ============================================================

DELIMITER $$

CREATE TRIGGER `trg_mensaje_insert`
AFTER INSERT ON `mensajes_contacto`
FOR EACH ROW
BEGIN
  INSERT INTO `registros_actividad`
    (`tipo_usuario`, `accion`, `tabla`, `registro_id`, `descripcion`)
  VALUES
    ('sistema', 'CREATE', 'mensajes_contacto', NEW.id,
     CONCAT('Nuevo mensaje de: ', NEW.nombre_contacto, ' | ', COALESCE(NEW.nombre_empresa, 'Sin empresa')));
END$$

CREATE TRIGGER `trg_cotizacion_insert`
AFTER INSERT ON `cotizaciones`
FOR EACH ROW
BEGIN
  INSERT INTO `registros_actividad`
    (`tipo_usuario`, `accion`, `tabla`, `registro_id`, `descripcion`)
  VALUES
    ('sistema', 'CREATE', 'cotizaciones', NEW.id,
     CONCAT('Nueva cotización: ', NEW.numero_cotizacion, ' - ', NEW.nombre_solicitante));
END$$

CREATE TRIGGER `trg_ticket_insert`
AFTER INSERT ON `tickets_soporte`
FOR EACH ROW
BEGIN
  INSERT INTO `registros_actividad`
    (`tipo_usuario`, `accion`, `tabla`, `registro_id`, `descripcion`)
  VALUES
    ('cliente', 'CREATE', 'tickets_soporte', NEW.id,
     CONCAT('Nuevo ticket: ', NEW.numero_ticket, ' - ', NEW.asunto));
END$$

DELIMITER ;


-- ============================================================
-- VISTAS DEL DASHBOARD
-- ============================================================

CREATE VIEW `v_mensajes_pendientes` AS
SELECT id, nombre_empresa, nombre_contacto, correo, telefono, asunto, tipo_servicio, creado_en
FROM `mensajes_contacto`
WHERE estado = 'nuevo' AND es_spam = 0
ORDER BY creado_en DESC;

CREATE VIEW `v_proyectos_activos` AS
SELECT
  pc.id, pc.titulo, pc.estado, pc.avance,
  pc.fecha_entrega_est,
  c.nombre_completo  AS cliente,
  c.nombre_empresa,
  a.nombre_completo  AS admin_responsable,
  s.titulo           AS servicio
FROM `proyectos_cliente` pc
LEFT JOIN `clientes`        c ON c.id = pc.cliente_id
LEFT JOIN `administradores` a ON a.id = pc.admin_responsable_id
LEFT JOIN `servicios`       s ON s.id = pc.servicio_id
WHERE pc.estado NOT IN ('entregado','cancelado');

CREATE VIEW `v_tickets_abiertos` AS
SELECT
  t.id, t.numero_ticket, t.asunto, t.prioridad, t.estado, t.creado_en,
  c.nombre_completo AS cliente,
  c.nombre_empresa,
  a.nombre_completo AS admin_asignado
FROM `tickets_soporte` t
LEFT JOIN `clientes`        c ON c.id = t.cliente_id
LEFT JOIN `administradores` a ON a.id = t.admin_asignado_id
WHERE t.estado IN ('abierto','en_proceso','en_espera_cliente')
ORDER BY FIELD(t.prioridad,'critica','alta','media','baja'), t.creado_en ASC;

CREATE VIEW `v_estadisticas_dashboard` AS
SELECT
  (SELECT COUNT(*) FROM `clientes`                WHERE es_activo = 1)           AS total_clientes,
  (SELECT COUNT(*) FROM `mensajes_contacto`        WHERE estado = 'nuevo')        AS mensajes_nuevos,
  (SELECT COUNT(*) FROM `cotizaciones`             WHERE estado = 'recibida')     AS cotizaciones_pendientes,
  (SELECT COUNT(*) FROM `proyectos_cliente`        WHERE estado = 'en_desarrollo')AS proyectos_activos,
  (SELECT COUNT(*) FROM `tickets_soporte`          WHERE estado = 'abierto')      AS tickets_abiertos,
  (SELECT COUNT(*) FROM `suscripciones_newsletter` WHERE es_activo = 1)           AS suscriptores,
  (SELECT COALESCE(SUM(total),0) FROM `cotizaciones` WHERE estado = 'aprobada')  AS valor_cotizaciones_aprobadas;


-- ============================================================
-- PROCEDIMIENTOS ALMACENADOS
-- ============================================================

DELIMITER $$

CREATE PROCEDURE `sp_generar_numero_cotizacion`(OUT p_numero VARCHAR(20))
BEGIN
  DECLARE v_anio CHAR(4);
  DECLARE v_seq INT;
  SET v_anio = YEAR(NOW());
  SELECT COALESCE(MAX(CAST(SUBSTRING_INDEX(numero_cotizacion,'-',-1) AS UNSIGNED)),0) + 1
    INTO v_seq
  FROM `cotizaciones`
  WHERE numero_cotizacion LIKE CONCAT('COT-', v_anio, '-%');
  SET p_numero = CONCAT('COT-', v_anio, '-', LPAD(v_seq, 4, '0'));
END$$

CREATE PROCEDURE `sp_generar_numero_ticket`(OUT p_numero VARCHAR(20))
BEGIN
  DECLARE v_anio CHAR(4);
  DECLARE v_seq INT;
  SET v_anio = YEAR(NOW());
  SELECT COALESCE(MAX(CAST(SUBSTRING_INDEX(numero_ticket,'-',-1) AS UNSIGNED)),0) + 1
    INTO v_seq
  FROM `tickets_soporte`
  WHERE numero_ticket LIKE CONCAT('TKT-', v_anio, '-%');
  SET p_numero = CONCAT('TKT-', v_anio, '-', LPAD(v_seq, 4, '0'));
END$$

DELIMITER ;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- FIN DEL SCRIPT - codesoft_db (versión simplificada)
-- ============================================================