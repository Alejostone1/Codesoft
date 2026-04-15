// ============================================
// PÁGINA: Desarrollo Web
// ============================================
// Página individual del servicio de Desarrollo Web

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCode, FiGlobe, FiMonitor, FiCheckCircle, FiArrowRight, FiZap, FiLayers, FiCpu } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { publicService } from '../../services/api/publicService'

const DesarrolloWeb = () => {
  const [serviceData, setServiceData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [projects, setProjects] = useState([])

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        setLoading(true)
        // Fetch service details
        const servicesResponse = await publicService.getServices({ slug: 'desarrollo-web' })
        const service = servicesResponse.data.find(s => s.slug === 'desarrollo-web')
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

  const webServices = [
    {
      title: 'Sitios Web Corporativos',
      description: 'Páginas web profesionales para tu empresa.',
      icon: <FiGlobe className="w-6 h-6" />,
      features: ['Diseño responsivo', 'SEO optimizado', 'CMS integrado', 'Analytics']
    },
    {
      title: 'Portales Web',
      description: 'Plataformas web complejas con múltiples funcionalidades.',
      icon: <FiLayers className="w-6 h-6" />,
      features: ['Gestión de usuarios', 'Sistemas de pago', 'Integraciones', 'Dashboards']
    },
    {
      title: 'Landing Pages',
      description: 'Páginas de conversión optimizadas para campañas.',
      icon: <FiMonitor className="w-6 h-6" />,
      features: ['Diseño centrado', 'Formularios', 'A/B testing', 'Conversion tracking']
    },
    {
      title: 'Web Apps',
      description: 'Aplicaciones web con funcionalidades avanzadas.',
      icon: <FiCpu className="w-6 h-6" />,
      features: ['React/Vue/Angular', 'APIs RESTful', 'Base de datos', 'Autenticación']
    },
    {
      title: 'Optimización Web',
      description: 'Mejora del rendimiento y velocidad de sitios existentes.',
      icon: <FiZap className="w-6 h-6" />,
      features: ['PageSpeed', 'Core Web Vitals', 'Lazy loading', 'Caching']
    },
    {
      title: 'Mantenimiento Web',
      description: 'Soporte continuo y actualizaciones de seguridad.',
      icon: <FiCheckCircle className="w-6 h-6" />,
      features: ['Backups', 'Actualizaciones', 'Monitoreo', 'Soporte técnico']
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
              Desarrollo Web
            </motion.h1>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              {serviceData?.description || 'Sitios y portales web modernos, rápidos y responsivos a medida.'}
            </motion.p>

            {serviceData?.price_from && (
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-center mb-8"
              >
                <div className="inline-flex items-center gap-4 px-6 py-3 bg-blue-500/10 border border-blue-400/40 rounded-lg">
                  <span className="text-blue-400 font-semibold">Desde:</span>
                  <span className="text-2xl font-bold text-white">
                    ${new Intl.NumberFormat('es-CO').format(serviceData.price_from)}
                  </span>
                  <span className="text-gray-400">COP</span>
                </div>
                <div className="text-sm text-gray-400 mt-2">
                  Duración estimada: {serviceData.duration_est || '2-8 semanas'}
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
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

      {/* Web Services Grid */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Nuestros Servicios Web</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Ofrecemos soluciones completas de desarrollo web para tu negocio.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {webServices.map((service, index) => (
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

      {/* Technologies */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-900/20 to-cyan-900/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Tecnologías Web</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Utilizamos las mejores tecnologías del mercado.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              'React', 'Vue.js', 'Angular', 'Next.js',
              'Node.js', 'PHP', 'Python', 'WordPress',
              'TailwindCSS', 'Bootstrap', 'SASS', 'TypeScript',
              'MySQL', 'PostgreSQL', 'MongoDB', 'Redis'
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 border border-gray-800 text-center hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="text-blue-400 font-semibold">{tech}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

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
              ¿Listo para crear tu sitio web?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Desarrollamos sitios web modernos, rápidos y responsivos 
              que impulsan tu negocio en línea.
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

export default DesarrolloWeb
