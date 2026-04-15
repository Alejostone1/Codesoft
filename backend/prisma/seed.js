// ============================================
// SEED DATA PARA PRISMA
// ============================================
// Datos iniciales para la base de datos

import { PrismaClient } from '../src/generated/prisma/index.js'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed de datos...')

  try {
    // Limpiar datos existentes (en orden de dependencias)
    await prisma.registros_actividad.deleteMany()
    await prisma.intentos_login.deleteMany()
    await prisma.suscripciones_newsletter.deleteMany()
    await prisma.paginas_estaticas.deleteMany()
    await prisma.preguntas_frecuentes.deleteMany()
    await prisma.respuestas_ticket.deleteMany()
    await prisma.tickets_soporte.deleteMany()
    await prisma.actualizaciones_proyecto.deleteMany()
    await prisma.proyectos_cliente.deleteMany()
    await prisma.detalle_cotizacion.deleteMany()
    await prisma.cotizaciones.deleteMany()
    await prisma.mensajes_contacto.deleteMany()
    await prisma.entradas_blog.deleteMany()
    await prisma.testimonios.deleteMany()
    await prisma.proyectos.deleteMany()
    await prisma.tecnologias.deleteMany()
    await prisma.servicios.deleteMany()
    await prisma.clientes.deleteMany()
    await prisma.recuperacion_contrasena.deleteMany()
    await prisma.configuracion_sitio.deleteMany()
    await prisma.administradores.deleteMany()

    console.log('🧹 Datos existentes eliminados')

    // 1. Administradores
    const adminPassword = await bcrypt.hash('Codesoft123', 10)
    const admin = await prisma.administradores.create({
      data: {
        nombre_usuario: 'admin',
        correo: 'codesoft26@gmail.com',
        contrasena_hash: adminPassword,
        nombre_completo: 'Administrador Principal',
        cargo: 'Gerente General',
        rol: 'super_admin',
        es_activo: true
      }
    })

    console.log('?? Administrador creado:', admin.nombre_usuario, '| Correo:', admin.correo, '| Rol:', admin.rol)

    // 1.2 Clientes
    const clientePassword = await bcrypt.hash('Codesoft123', 10)
    const cliente = await prisma.clientes.create({
      data: {
        nombre_completo: 'Cliente Demo',
        correo: 'cliente@codesoft.com',
        contrasena_hash: clientePassword,
        telefono: '+57 300 123 4567',
        ciudad: 'Pereira',
        nombre_empresa: 'Empresa Demo S.A.S.',
        sector_empresa: 'Tecnología',
        nit_cedula: '900123456-7',
        es_activo: true,
        correo_verificado: true
      }
    })

    console.log('?? Cliente creado:', cliente.nombre_completo, '| Correo:', cliente.correo, '| Empresa:', cliente.nombre_empresa)

    // 2. Configuración del sitio
    const configuraciones = [
      { clave: 'nombre_sitio', valor: 'CodeSoft', tipo: 'texto', categoria: 'general', descripcion: 'Nombre de la empresa' },
      { clave: 'eslogan', valor: 'Tecnología que impulsa tu futuro', tipo: 'texto', categoria: 'general', descripcion: 'Eslogan principal' },
      { clave: 'correo_contacto', valor: 'codesoft26@gmail.com', tipo: 'texto', categoria: 'contacto', descripcion: 'Email de contacto' },
      { clave: 'telefono', valor: '+57 300 000 0000', tipo: 'texto', categoria: 'contacto', descripcion: 'Teléfono principal' },
      { clave: 'whatsapp', valor: '+573000000000', tipo: 'texto', categoria: 'contacto', descripcion: 'WhatsApp' },
      { clave: 'direccion', valor: 'Pereira, Risaralda - Colombia', tipo: 'texto', categoria: 'contacto', descripcion: 'Dirección' },
      { clave: 'horario_atencion', valor: 'Lunes a Viernes: 8:00 AM - 6:00 PM', tipo: 'texto', categoria: 'contacto', descripcion: 'Horario de atención' },
      { clave: 'instagram_url', valor: 'https://instagram.com/codesoftco', tipo: 'texto', categoria: 'redes', descripcion: 'Instagram' },
      { clave: 'facebook_url', valor: 'https://facebook.com/codesoftco', tipo: 'texto', categoria: 'redes', descripcion: 'Facebook' },
      { clave: 'linkedin_url', valor: 'https://linkedin.com/company/codesoftco', tipo: 'texto', categoria: 'redes', descripcion: 'LinkedIn' },
      { clave: 'modo_mantenimiento', valor: 'false', tipo: 'booleano', categoria: 'sistema', descripcion: 'Modo mantenimiento' },
      { clave: 'meta_titulo', valor: 'CodeSoft | Desarrollo de Software en Pereira', tipo: 'texto', categoria: 'seo', descripcion: 'Título SEO' },
      { clave: 'meta_descripcion', valor: 'Desarrollo web, apps y software a medida en Pereira.', tipo: 'texto', categoria: 'seo', descripcion: 'Descripción SEO' }
    ]

    for (const config of configuraciones) {
      await prisma.configuracion_sitio.create({ data: config })
    }

    console.log('⚙️ Configuración del sitio creada')

    // 3. Servicios
    const servicios = [
      {
        slug: 'desarrollo-web',
        titulo: 'Desarrollo Web',
        descripcion: 'Sitios y portales web modernos, rápidos y responsivos a medida.',
        precio_desde: 1500000,
        duracion_est: '2-8 semanas',
        orden: 1,
        es_destacado: true,
        es_activo: true
      },
      {
        slug: 'aplicaciones-moviles',
        titulo: 'Aplicaciones Móviles',
        descripcion: 'Apps para Android e iOS con React Native o Flutter.',
        precio_desde: 3000000,
        duracion_est: '4-12 semanas',
        orden: 2,
        es_destacado: true,
        es_activo: true
      },
      {
        slug: 'software-a-medida',
        titulo: 'Software a Medida',
        descripcion: 'Sistemas ERP, CRM y plataformas empresariales personalizadas.',
        precio_desde: 5000000,
        duracion_est: '8-20 semanas',
        orden: 3,
        es_destacado: true,
        es_activo: true
      },
      {
        slug: 'ecommerce',
        titulo: 'Tiendas en Línea',
        descripcion: 'E-commerce con carrito, pasarela de pagos (PSE, Wompi) y panel administrativo.',
        precio_desde: 2500000,
        duracion_est: '4-10 semanas',
        orden: 4,
        es_destacado: true,
        es_activo: true
      },
      {
        slug: 'diseno-ui-ux',
        titulo: 'Diseño UI/UX',
        descripcion: 'Interfaces centradas en el usuario. Prototipos en Figma y sistemas de diseño.',
        precio_desde: 800000,
        duracion_est: '1-3 semanas',
        orden: 5,
        es_destacado: false,
        es_activo: true
      },
      {
        slug: 'mantenimiento-soporte',
        titulo: 'Mantenimiento y Soporte',
        descripcion: 'Soporte continuo, actualizaciones de seguridad, backups y monitoreo 24/7.',
        precio_desde: 300000,
        duracion_est: 'Mensual',
        orden: 6,
        es_destacado: false,
        es_activo: true
      }
    ]

    for (const servicio of servicios) {
      const created = await prisma.servicios.create({ data: servicio })
      console.log('  ? Servicio creado:', created.titulo, '| Slug:', created.slug, '| Precio:', '$' + created.precio_desde.toLocaleString())
    }

    console.log('?? ' + servicios.length + ' Servicios creados')

    // 4. Tecnologías
    const tecnologias = [
      { nombre: 'React', categoria: 'frontend', nivel: 5, orden: 1 },
      { nombre: 'Next.js', categoria: 'frontend', nivel: 4, orden: 2 },
      { nombre: 'TypeScript', categoria: 'frontend', nivel: 4, orden: 3 },
      { nombre: 'Tailwind CSS', categoria: 'frontend', nivel: 5, orden: 4 },
      { nombre: 'Node.js', categoria: 'backend', nivel: 5, orden: 5 },
      { nombre: 'Express', categoria: 'backend', nivel: 5, orden: 6 },
      { nombre: 'Python', categoria: 'backend', nivel: 4, orden: 7 },
      { nombre: 'MySQL', categoria: 'base_datos', nivel: 5, orden: 8 },
      { nombre: 'PostgreSQL', categoria: 'base_datos', nivel: 4, orden: 9 },
      { nombre: 'MongoDB', categoria: 'base_datos', nivel: 4, orden: 10 },
      { nombre: 'Docker', categoria: 'devops', nivel: 4, orden: 11 },
      { nombre: 'Git', categoria: 'herramientas', nivel: 5, orden: 12 },
      { nombre: 'Figma', categoria: 'herramientas', nivel: 4, orden: 13 },
      { nombre: 'AWS', categoria: 'nube', nivel: 4, orden: 14 }
    ]

    for (const tech of tecnologias) {
      const created = await prisma.tecnologias.create({ data: tech })
      console.log('  ? Tecnología creada:', created.nombre, '| Categoría:', created.categoria, '| Nivel:', created.nivel)
    }

    console.log('?? ' + tecnologias.length + ' Tecnologías creadas')

    // 5. Proyectos
    const proyectos = [
      {
        slug: 'tienda-online-ropa',
        titulo: 'Tienda Online de Ropa',
        descripcion: 'E-commerce completo para tienda de moda con catálogo dinámico, carrito de compras y pasarela de pago.',
        cliente_nombre: 'Moda Express SAS',
        sector_cliente: 'Retail',
        ciudad_cliente: 'Pereira',
        tecnologias: 'React, Node.js, MySQL, Stripe',
        duracion: '8 semanas',
        resultados: 'Aumento del 300% en ventas online, integración con pasarela de pago segura',
        url_proyecto: 'https://demo.modaexpress.com',
        anio: 2024,
        es_destacado: true,
        es_activo: true,
        orden: 1
      },
      {
        slug: 'sistema-gestion-hotel',
        titulo: 'Sistema de Gestión Hotelera',
        descripcion: 'Sistema completo para gestión de reservas, check-in/check-out, y administración de habitaciones.',
        cliente_nombre: 'Hotel El Pereira',
        sector_cliente: 'Hotelería',
        ciudad_cliente: 'Pereira',
        tecnologias: 'Next.js, PostgreSQL, TypeScript, Docker',
        duracion: '12 semanas',
        resultados: 'Reducción del 50% en tiempo de check-in, sistema de reservas automatizado',
        url_proyecto: null,
        anio: 2024,
        es_destacado: true,
        es_activo: true,
        orden: 2
      },
      {
        slug: 'app-fitness',
        titulo: 'App de Fitness y Nutrición',
        descripcion: 'Aplicación móvil para seguimiento de rutinas de ejercicio y planes nutricionales personalizados.',
        cliente_nombre: 'FitLife Center',
        sector_cliente: 'Salud y Bienestar',
        ciudad_cliente: 'Manizales',
        tecnologias: 'React Native, Node.js, MongoDB, Firebase',
        duracion: '16 semanas',
        resultados: 'Más de 5,000 descargas, 4.8 estrellas en app stores',
        url_proyecto: null,
        anio: 2023,
        es_destacado: false,
        es_activo: true,
        orden: 3
      },
      {
        slug: 'portal-educativo',
        titulo: 'Portal Educativo Online',
        descripcion: 'Plataforma de e-learning con cursos interactivos, videos y sistema de evaluación.',
        cliente_nombre: 'Academia Digital',
        sector_cliente: 'Educación',
        ciudad_cliente: 'Armenia',
        tecnologias: 'Vue.js, Python, MySQL, AWS',
        duracion: '10 semanas',
        resultados: 'Más de 2,000 estudiantes activos, tasa de completion del 85%',
        url_proyecto: 'https://demo.academiacol.com',
        anio: 2023,
        es_destacado: false,
        es_activo: true,
        orden: 4
      }
    ]

    for (const proyecto of proyectos) {
      const created = await prisma.proyectos.create({ data: proyecto })
      console.log('  ? Proyecto creado:', created.titulo, '| Cliente:', created.cliente_nombre, '| Ciudad:', created.ciudad_cliente)
    }

    console.log('?? ' + proyectos.length + ' Proyectos creados')

    // 6. Preguntas frecuentes
    const faqs = [
      {
        pregunta: '¿Cuánto cuesta desarrollar una página web?',
        respuesta: 'Depende de la complejidad. Una landing page inicia desde $1.500.000 COP; un portal empresarial con panel administrativo puede costar entre $3.000.000 y $15.000.000 COP. Solicita una cotización gratuita.',
        categoria: 'Precios',
        orden: 1
      },
      {
        pregunta: '¿Cuánto tarda el desarrollo de un proyecto?',
        respuesta: 'Una landing page: 1-2 semanas. Sitio corporativo: 3-6 semanas. Sistema a medida: 2-6 meses. Cada proyecto incluye un cronograma detallado.',
        categoria: 'Procesos',
        orden: 2
      },
      {
        pregunta: '¿Trabajan con empresas de toda Colombia?',
        respuesta: 'Sí, trabajamos de forma 100% remota. Estamos en Pereira, Risaralda, pero atendemos clientes en Bogotá, Medellín, Cali y todo el país.',
        categoria: 'General',
        orden: 3
      }
    ]

    for (const faq of faqs) {
      await prisma.preguntas_frecuentes.create({ data: faq })
    }

    console.log('❓ Preguntas frecuentes creadas')

    // 6. Páginas estáticas
    const paginas = [
      {
        slug: 'politica-privacidad',
        titulo: 'Política de Privacidad',
        contenido: '<h1>Política de Privacidad</h1><p>CodeSoft, con domicilio en Pereira, Risaralda, Colombia, en cumplimiento de la Ley 1581 de 2012, garantiza la protección de los datos personales de sus usuarios...</p>',
        meta_descripcion: 'Política de privacidad de CodeSoft'
      },
      {
        slug: 'terminos-condiciones',
        titulo: 'Términos y Condiciones',
        contenido: '<h1>Términos y Condiciones</h1><p>Al acceder a este sitio web usted acepta los presentes términos establecidos por CodeSoft. Aplican a todos los visitantes y usuarios del servicio...</p>',
        meta_descripcion: 'Términos y condiciones de CodeSoft'
      }
    ]

    for (const pagina of paginas) {
      await prisma.paginas_estaticas.create({ data: pagina })
    }

    console.log('📄 Páginas estáticas creadas')

    console.log('✅ Seed completado exitosamente!')

  } catch (error) {
    console.error('❌ Error en el seed:', error)
    throw error
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
