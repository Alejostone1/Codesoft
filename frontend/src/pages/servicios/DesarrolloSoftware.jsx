// ============================================
// PÁGINA: Desarrollo de Software
// ============================================
// Página individual del servicio de Desarrollo de Software

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCode, FiServer, FiDatabase, FiCloud, FiCheckCircle, FiArrowRight, FiClock, FiUsers, FiTrendingUp } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { publicService } from '../../services/api/publicService'

const DesarrolloSoftware = () => {
  const [serviceData, setServiceData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [projects, setProjects] = useState([])

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        setLoading(true)
        // Fetch service details
        const servicesResponse = await publicService.getServices({ slug: 'desarrollo-software' })
        const service = servicesResponse.data.find(s => s.slug === 'desarrollo-software')
        setServiceData(service)

        // Fetch related projects
        const projectsResponse = await publicService.getProyectos({ limit: 6 })
        setProjects(projectsResponse.data || [])
      } catch (error) {
        console.error('Error fetching service data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchServiceData()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Cargando información del servicio...</p>
          </div>
        </div>
      </div>
    )
  }

  const subServices = [
    {
      title: 'Desarrollo Full Stack',
      description: 'Soluciones completas desde frontend hasta backend con las mejores tecnologías.',
      icon: <FiCode className="w-6 h-6" />,
      features: ['React/Vue/Angular', 'Node.js/Python', 'APIs RESTful', 'Bases de datos']
    },
    {
      title: 'Desarrollo de Portales Web',
      description: 'Portales corporativos y plataformas web escalables y seguras.',
      icon: <FiServer className="w-6 h-6" />,
      features: ['CMS personalizados', 'Gestión de usuarios', 'Contenido dinámico', 'SEO optimizado']
    },
    {
      title: 'Comercio Electrónico',
      description: 'Tiendas online con pasarelas de pago y gestión de inventario.',
      icon: <FiDatabase className="w-6 h-6" />,
      features: ['Carrito de compras', 'Pasarelas de pago', 'Gestión de productos', 'Panel de administración']
    },
    {
      title: 'Desarrollo de CMS',
      description: 'Sistemas de gestión de contenido a medida para tu negocio.',
      icon: <FiCloud className="w-6 h-6" />,
      features: ['Editor de contenido', 'Gestión de medios', 'Workflows', 'Multi-idioma']
    },
    {
      title: 'Soluciones Empresariales Web',
      description: 'Aplicaciones web empresariales con alta disponibilidad.',
      icon: <FiTrendingUp className="w-6 h-6" />,
      features: ['ERP/CRM', 'Dashboards', 'Reportes', 'Integraciones']
    },
    {
      title: 'Desarrollo Web Personalizado',
      description: 'Soluciones 100% personalizadas según tus necesidades.',
      icon: <FiCheckCircle className="w-6 h-6" />,
      features: ['Análisis de requisitos', 'Diseño UX/UI', 'Desarrollo ágil', 'Soporte continuo']
    }
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pt-24 pb-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl mb-6"
            >
              <FiCode className="w-10 h-10 text-white" />
            </motion.div>
            
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
            >
              Desarrollo de Software
            </motion.h1>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              Arquitectura de software a medida para optimizar procesos específicos de tu negocio. 
              Transformamos tus ideas en soluciones digitales robustas y escalables.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Solicitar Cotización
                <FiArrowRight size={16} />
              </Link>
              <Link
                to="/proyectos"
                className="inline-flex items-center gap-2 px-8 py-3 border border-white/20 text-white hover:bg-white/10 rounded-lg transition-all duration-300"
              >
                Ver Proyectos
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Sub-services Grid */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={itemVariants}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Nuestros Servicios Especializados</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Ofrecemos una gama completa de servicios de desarrollo para cubrir todas tus necesidades.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400 group-hover:bg-blue-500/30 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                </div>
                
                <p className="text-gray-400 mb-4">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-300">
                      <FiCheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Process Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-900/20 to-cyan-900/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Nuestro Proceso de Desarrollo</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Seguimos una metodología ágil para garantizar entregas de calidad y satisfacción del cliente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Análisis', description: 'Entendemos tus requisitos y objetivos' },
              { step: '02', title: 'Diseño', description: 'Creamos la arquitectura y UX/UI' },
              { step: '03', title: 'Desarrollo', description: 'Construimos la solución con código limpio' },
              { step: '04', title: 'Despliegue', description: 'Lanzamos y damos soporte continuo' }
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-blue-400 mb-2">{phase.step}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{phase.title}</h3>
                <p className="text-gray-400">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Related Projects */}
      {projects.length > 0 && (
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-16 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              variants={itemVariants}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-white mb-4">Proyectos Relacionados</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Conoce algunos de nuestros proyectos de desarrollo de software.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.slice(0, 3).map((project, index) => (
                <motion.div
                  key={project.id || index}
                  variants={itemVariants}
                  className="bg-gray-900/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-800 hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {project.titulo || 'Proyecto sin título'}
                    </h3>
                    <p className="text-gray-400 mb-4 line-clamp-2">
                      {project.descripcion || 'Sin descripción disponible'}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {project.anio || '2024'}
                      </span>
                      {project.url_proyecto && (
                        <a
                          href={project.url_proyecto}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          Ver Proyecto
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link
                to="/proyectos"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white hover:bg-white/10 rounded-lg transition-all duration-300"
              >
                Ver Todos los Proyectos
                <FiArrowRight size={16} />
              </Link>
            </div>
          </div>
        </motion.section>
      )}

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Listo para transformar tu ideas en realidad?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Contáctanos hoy mismo y descubre cómo podemos ayudarte a desarrollar 
              la solución perfecta para tu negocio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 hover:bg-gray-100 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Iniciar Proyecto
                <FiArrowRight size={16} />
              </Link>
              <Link
                to="/servicios"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white/20 text-white hover:bg-white/30 rounded-lg transition-all duration-300"
              >
                Ver Otros Servicios
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}

export default DesarrolloSoftware
