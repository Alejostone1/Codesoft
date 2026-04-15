-- CreateTable
CREATE TABLE `actualizaciones_proyecto` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `proyecto_id` INTEGER NOT NULL,
    `admin_id` INTEGER NULL,
    `titulo` VARCHAR(200) NOT NULL,
    `descripcion` TEXT NOT NULL,
    `tipo` ENUM('avance', 'entrega_parcial', 'revision', 'incidencia', 'nota') NOT NULL DEFAULT 'avance',
    `nuevo_avance` TINYINT NULL,
    `visible_cliente` BOOLEAN NOT NULL DEFAULT true,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `fk_actualizacion_admin`(`admin_id`),
    INDEX `idx_actualizacion_proy`(`proyecto_id`, `creado_en`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `administradores` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_usuario` VARCHAR(50) NOT NULL,
    `correo` VARCHAR(100) NOT NULL,
    `contrasena_hash` VARCHAR(255) NOT NULL,
    `nombre_completo` VARCHAR(100) NOT NULL,
    `cargo` VARCHAR(80) NULL,
    `rol` ENUM('super_admin', 'admin') NOT NULL DEFAULT 'admin',
    `es_activo` BOOLEAN NOT NULL DEFAULT true,
    `ultimo_acceso` TIMESTAMP(0) NULL,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `uq_admin_usuario`(`nombre_usuario`),
    UNIQUE INDEX `uq_admin_correo`(`correo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `clientes` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_completo` VARCHAR(120) NOT NULL,
    `nombre_empresa` VARCHAR(120) NULL,
    `nit_cedula` VARCHAR(20) NULL,
    `correo` VARCHAR(100) NOT NULL,
    `contrasena_hash` VARCHAR(255) NOT NULL,
    `telefono` VARCHAR(20) NULL,
    `ciudad` VARCHAR(60) NULL DEFAULT 'Pereira',
    `sector_empresa` VARCHAR(80) NULL,
    `es_activo` BOOLEAN NOT NULL DEFAULT true,
    `correo_verificado` BOOLEAN NOT NULL DEFAULT false,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `uq_cliente_nit`(`nit_cedula`),
    UNIQUE INDEX `uq_cliente_correo`(`correo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `configuracion_sitio` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `clave` VARCHAR(80) NOT NULL,
    `valor` TEXT NULL,
    `tipo` ENUM('texto', 'numero', 'booleano', 'json', 'imagen') NOT NULL DEFAULT 'texto',
    `categoria` VARCHAR(40) NOT NULL DEFAULT 'general',
    `descripcion` VARCHAR(200) NULL,

    UNIQUE INDEX `uq_clave`(`clave`),
    INDEX `idx_categoria`(`categoria`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cotizaciones` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `numero_cotizacion` VARCHAR(20) NOT NULL,
    `cliente_id` INTEGER NULL,
    `nombre_solicitante` VARCHAR(120) NOT NULL,
    `correo_solicitante` VARCHAR(100) NOT NULL,
    `telefono_solicitante` VARCHAR(20) NULL,
    `empresa_solicitante` VARCHAR(120) NULL,
    `descripcion` TEXT NOT NULL,
    `tipo_servicio` VARCHAR(80) NULL,
    `subtotal` DECIMAL(14, 2) NOT NULL DEFAULT 0.00,
    `descuento_pct` DECIMAL(5, 2) NOT NULL DEFAULT 0.00,
    `total` DECIMAL(14, 2) NOT NULL DEFAULT 0.00,
    `estado` ENUM('recibida', 'en_revision', 'enviada', 'aprobada', 'rechazada', 'vencida') NOT NULL DEFAULT 'recibida',
    `validez_dias` INTEGER NOT NULL DEFAULT 30,
    `notas` TEXT NULL,
    `admin_id` INTEGER NULL,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `enviada_en` TIMESTAMP(0) NULL,

    UNIQUE INDEX `uq_numero_cotizacion`(`numero_cotizacion`),
    INDEX `fk_cotizacion_admin`(`admin_id`),
    INDEX `idx_cotizacion_cliente`(`cliente_id`),
    INDEX `idx_cotizacion_estado`(`estado`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `detalle_cotizacion` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `cotizacion_id` INTEGER NOT NULL,
    `descripcion` VARCHAR(300) NOT NULL,
    `cantidad` INTEGER NOT NULL DEFAULT 1,
    `precio_unitario` DECIMAL(14, 2) NOT NULL,
    `subtotal` DECIMAL(14, 2) NOT NULL,
    `unidad` VARCHAR(30) NULL DEFAULT 'unidad',
    `orden` INTEGER NOT NULL DEFAULT 0,

    INDEX `idx_detalle_cotizacion`(`cotizacion_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `entradas_blog` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(160) NOT NULL,
    `titulo` VARCHAR(200) NOT NULL,
    `contenido` LONGTEXT NOT NULL,
    `resumen` VARCHAR(400) NULL,
    `categoria` VARCHAR(80) NULL DEFAULT 'General',
    `etiquetas` TEXT NULL,
    `tiempo_lectura` INTEGER NULL,
    `visitas` INTEGER NOT NULL DEFAULT 0,
    `admin_id` INTEGER NULL,
    `estado` ENUM('borrador', 'publicado', 'archivado') NOT NULL DEFAULT 'borrador',
    `publicado_en` TIMESTAMP(0) NULL,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `uq_blog_slug`(`slug`),
    INDEX `fk_blog_autor`(`admin_id`),
    INDEX `idx_blog_estado`(`estado`, `publicado_en`),
    FULLTEXT INDEX `ft_blog`(`titulo`, `resumen`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `intentos_login` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `correo` VARCHAR(100) NOT NULL,
    `tipo_usuario` ENUM('admin', 'cliente') NOT NULL DEFAULT 'cliente',
    `ip_address` VARCHAR(45) NULL,
    `exitoso` BOOLEAN NOT NULL DEFAULT false,
    `razon_fallo` VARCHAR(100) NULL,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `idx_login_correo`(`correo`, `creado_en`),
    INDEX `idx_login_ip`(`ip_address`, `creado_en`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mensajes_contacto` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_contacto` VARCHAR(120) NOT NULL,
    `nombre_empresa` VARCHAR(120) NULL,
    `correo` VARCHAR(100) NOT NULL,
    `telefono` VARCHAR(20) NULL,
    `asunto` VARCHAR(200) NOT NULL,
    `mensaje` TEXT NOT NULL,
    `tipo_servicio` VARCHAR(80) NULL DEFAULT 'otro',
    `presupuesto_aprox` ENUM('menos_1M', '1M_5M', '5M_20M', 'mas_20M', 'sin_definir') NULL DEFAULT 'sin_definir',
    `estado` ENUM('nuevo', 'leido', 'respondido', 'archivado') NOT NULL DEFAULT 'nuevo',
    `notas_admin` TEXT NULL,
    `es_spam` BOOLEAN NOT NULL DEFAULT false,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `idx_contacto_estado`(`estado`, `creado_en`),
    INDEX `idx_contacto_spam`(`es_spam`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `paginas_estaticas` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(100) NOT NULL,
    `titulo` VARCHAR(200) NOT NULL,
    `contenido` LONGTEXT NOT NULL,
    `meta_descripcion` VARCHAR(300) NULL,
    `es_activo` BOOLEAN NOT NULL DEFAULT true,
    `actualizado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `uq_pagina_slug`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `preguntas_frecuentes` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `pregunta` VARCHAR(300) NOT NULL,
    `respuesta` TEXT NOT NULL,
    `categoria` VARCHAR(80) NULL DEFAULT 'General',
    `orden` INTEGER NOT NULL DEFAULT 0,
    `es_activo` BOOLEAN NOT NULL DEFAULT true,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `idx_faq_categoria`(`categoria`, `orden`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `proyectos` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(120) NOT NULL,
    `titulo` VARCHAR(120) NOT NULL,
    `descripcion` TEXT NOT NULL,
    `cliente_nombre` VARCHAR(120) NULL,
    `sector_cliente` VARCHAR(80) NULL,
    `ciudad_cliente` VARCHAR(60) NULL DEFAULT 'Pereira',
    `tecnologias` TEXT NULL,
    `duracion` VARCHAR(60) NULL,
    `resultados` TEXT NULL,
    `url_proyecto` VARCHAR(255) NULL,
    `anio` YEAR NULL,
    `servicio_id` INTEGER NULL,
    `cliente_id` INTEGER NULL,
    `orden` INTEGER NOT NULL DEFAULT 0,
    `es_destacado` BOOLEAN NOT NULL DEFAULT true,
    `es_activo` BOOLEAN NOT NULL DEFAULT true,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `uq_proyecto_slug`(`slug`),
    INDEX `fk_proyecto_cliente`(`cliente_id`),
    INDEX `idx_proyecto_servicio`(`servicio_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `proyectos_cliente` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `cliente_id` INTEGER NOT NULL,
    `titulo` VARCHAR(200) NOT NULL,
    `descripcion` TEXT NULL,
    `servicio_id` INTEGER NULL,
    `cotizacion_id` INTEGER NULL,
    `admin_responsable_id` INTEGER NULL,
    `estado` ENUM('en_cotizacion', 'en_desarrollo', 'en_revision', 'entregado', 'pausado', 'cancelado') NOT NULL DEFAULT 'en_cotizacion',
    `avance` TINYINT NOT NULL DEFAULT 0,
    `fecha_inicio` DATE NULL,
    `fecha_entrega_est` DATE NULL,
    `fecha_entrega_real` DATE NULL,
    `valor_contrato` DECIMAL(14, 2) NULL,
    `tecnologias` TEXT NULL,
    `url_produccion` VARCHAR(255) NULL,
    `notas_privadas` TEXT NULL,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `actualizado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `fk_proycliente_admin`(`admin_responsable_id`),
    INDEX `fk_proycliente_cotizacion`(`cotizacion_id`),
    INDEX `fk_proycliente_servicio`(`servicio_id`),
    INDEX `idx_proycliente_cliente`(`cliente_id`),
    INDEX `idx_proycliente_estado`(`estado`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `recuperacion_contrasena` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `correo` VARCHAR(100) NOT NULL,
    `tipo_usuario` ENUM('admin', 'cliente') NOT NULL DEFAULT 'cliente',
    `token` VARCHAR(100) NOT NULL,
    `expira_en` TIMESTAMP(0) NOT NULL,
    `usado` BOOLEAN NOT NULL DEFAULT false,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `uq_token`(`token`),
    INDEX `idx_correo`(`correo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `registros_actividad` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `admin_id` INTEGER NULL,
    `cliente_id` INTEGER NULL,
    `tipo_usuario` ENUM('admin', 'cliente', 'sistema') NOT NULL DEFAULT 'admin',
    `accion` VARCHAR(80) NOT NULL,
    `tabla` VARCHAR(60) NULL,
    `registro_id` INTEGER NULL,
    `descripcion` VARCHAR(300) NULL,
    `ip_address` VARCHAR(45) NULL,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `fk_log_cliente`(`cliente_id`),
    INDEX `idx_log_accion`(`accion`, `creado_en`),
    INDEX `idx_log_admin`(`admin_id`, `creado_en`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `respuestas_ticket` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `ticket_id` INTEGER NOT NULL,
    `autor_tipo` ENUM('admin', 'cliente') NOT NULL,
    `autor_id` INTEGER NOT NULL,
    `mensaje` TEXT NOT NULL,
    `es_nota_interna` BOOLEAN NOT NULL DEFAULT false,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `idx_respuesta_ticket`(`ticket_id`, `creado_en`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `servicios` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(100) NOT NULL,
    `titulo` VARCHAR(120) NOT NULL,
    `descripcion` TEXT NOT NULL,
    `precio_desde` DECIMAL(12, 2) NULL,
    `duracion_est` VARCHAR(60) NULL,
    `orden` INTEGER NOT NULL DEFAULT 0,
    `es_destacado` BOOLEAN NOT NULL DEFAULT false,
    `es_activo` BOOLEAN NOT NULL DEFAULT true,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `uq_servicio_slug`(`slug`),
    INDEX `idx_servicio_orden`(`orden`, `es_activo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `suscripciones_newsletter` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `correo` VARCHAR(100) NOT NULL,
    `nombre` VARCHAR(120) NULL,
    `origen` VARCHAR(60) NULL DEFAULT 'sitio_web',
    `es_activo` BOOLEAN NOT NULL DEFAULT true,
    `token_baja` VARCHAR(100) NULL,
    `suscrito_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `uq_suscripcion_correo`(`correo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tecnologias` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(60) NOT NULL,
    `categoria` ENUM('frontend', 'backend', 'base_datos', 'devops', 'nube', 'herramientas', 'movil') NOT NULL,
    `nivel` TINYINT NOT NULL DEFAULT 5,
    `orden` INTEGER NOT NULL DEFAULT 0,
    `es_activo` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `uq_tech_nombre`(`nombre`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `testimonios` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_cliente` VARCHAR(120) NOT NULL,
    `empresa` VARCHAR(120) NOT NULL,
    `cargo` VARCHAR(100) NULL,
    `ciudad` VARCHAR(60) NULL DEFAULT 'Pereira',
    `contenido` TEXT NOT NULL,
    `calificacion` TINYINT NOT NULL DEFAULT 5,
    `resultado` VARCHAR(200) NULL,
    `proyecto_id` INTEGER NULL,
    `es_destacado` BOOLEAN NOT NULL DEFAULT false,
    `es_aprobado` BOOLEAN NOT NULL DEFAULT true,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `fk_testimonio_proyecto`(`proyecto_id`),
    INDEX `idx_testimonio_destacado`(`es_destacado`, `es_aprobado`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tickets_soporte` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `numero_ticket` VARCHAR(20) NOT NULL,
    `cliente_id` INTEGER NOT NULL,
    `proyecto_id` INTEGER NULL,
    `asunto` VARCHAR(200) NOT NULL,
    `descripcion` TEXT NOT NULL,
    `tipo` ENUM('error', 'mejora', 'consulta', 'acceso', 'otro') NOT NULL DEFAULT 'consulta',
    `prioridad` ENUM('baja', 'media', 'alta', 'critica') NOT NULL DEFAULT 'media',
    `estado` ENUM('abierto', 'en_proceso', 'en_espera_cliente', 'resuelto', 'cerrado') NOT NULL DEFAULT 'abierto',
    `admin_asignado_id` INTEGER NULL,
    `resuelto_en` TIMESTAMP(0) NULL,
    `creado_en` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `uq_numero_ticket`(`numero_ticket`),
    INDEX `fk_ticket_admin`(`admin_asignado_id`),
    INDEX `fk_ticket_proyecto`(`proyecto_id`),
    INDEX `idx_ticket_cliente`(`cliente_id`, `estado`),
    INDEX `idx_ticket_prioridad`(`prioridad`, `estado`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `actualizaciones_proyecto` ADD CONSTRAINT `fk_actualizacion_admin` FOREIGN KEY (`admin_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `actualizaciones_proyecto` ADD CONSTRAINT `fk_actualizacion_proyecto` FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos_cliente`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `cotizaciones` ADD CONSTRAINT `fk_cotizacion_admin` FOREIGN KEY (`admin_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `cotizaciones` ADD CONSTRAINT `fk_cotizacion_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `detalle_cotizacion` ADD CONSTRAINT `fk_detalle_cotizacion` FOREIGN KEY (`cotizacion_id`) REFERENCES `cotizaciones`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `entradas_blog` ADD CONSTRAINT `fk_blog_autor` FOREIGN KEY (`admin_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `proyectos` ADD CONSTRAINT `fk_proyecto_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `proyectos` ADD CONSTRAINT `fk_proyecto_servicio` FOREIGN KEY (`servicio_id`) REFERENCES `servicios`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `proyectos_cliente` ADD CONSTRAINT `fk_proycliente_admin` FOREIGN KEY (`admin_responsable_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `proyectos_cliente` ADD CONSTRAINT `fk_proycliente_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `proyectos_cliente` ADD CONSTRAINT `fk_proycliente_cotizacion` FOREIGN KEY (`cotizacion_id`) REFERENCES `cotizaciones`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `proyectos_cliente` ADD CONSTRAINT `fk_proycliente_servicio` FOREIGN KEY (`servicio_id`) REFERENCES `servicios`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `registros_actividad` ADD CONSTRAINT `fk_log_admin` FOREIGN KEY (`admin_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `registros_actividad` ADD CONSTRAINT `fk_log_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `respuestas_ticket` ADD CONSTRAINT `fk_respuesta_ticket` FOREIGN KEY (`ticket_id`) REFERENCES `tickets_soporte`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `testimonios` ADD CONSTRAINT `fk_testimonio_proyecto` FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `tickets_soporte` ADD CONSTRAINT `fk_ticket_admin` FOREIGN KEY (`admin_asignado_id`) REFERENCES `administradores`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `tickets_soporte` ADD CONSTRAINT `fk_ticket_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `tickets_soporte` ADD CONSTRAINT `fk_ticket_proyecto` FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos_cliente`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;
