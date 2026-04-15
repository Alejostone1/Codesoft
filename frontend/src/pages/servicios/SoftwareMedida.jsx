// ============================================
// PÁGINA: Software a Medida
// ============================================
// Página individual del servicio de Software a Medida

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCpu, FiServer, FiDatabase, FiCheckCircle, FiArrowRight, FiSettings, FiShield, FiTrendingUp } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { publicService } from '../../services/api/publicService'

const SoftwareMedida = () => {
  const [serviceData, setServiceData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        setLoading(true)
        const servicesResponse = await publicService.getServices({ slug: 'software-a-medida' })
        const service = servicesResponse.data.find(s => s.slug === 'software-a-medida')
        setServiceData(service)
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
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Cargando información del servicio...</p>
          </div>
        </div>
      </div>
    )
  }

  const softwareServices = [
    {
      title: 'Sistemas ERP',
      description: 'Sistemas de planificación de recursos empresariales.',
      icon: <FiServer className="w-6 h-6" />,
      features: ['Gestión financiera', 'Control de inventario', 'Recursos humanos', 'Reportes']
    },
    {
      title: 'Sistemas CRM',
      description: 'Gestión de relaciones con clientes.',
      icon: <FiDatabase className="w-6 h-6" />,
      features: ['Base de clientes', 'Seguimiento de ventas', 'Automatización', 'Analytics']
    },
    {
      title: 'Plataformas Empresariales',
      description: 'Soluciones completas para tu negocio.',
      icon: <FiCpu className="w-6 h-6" />,
      features: ['Multi-usuario', 'Roles y permisos', 'Integraciones', 'Escalable']
    },
    {
      title: 'Sistemas de Gestión',
      description: 'Software para procesos específicos.',
      icon: <FiSettings className="w-6 h-6" />,
      features: ['Procesos personalizados', 'Flujos de trabajo', 'Documentación', 'Auditoría']
    },
    {
      title: 'Integraciones',
      description: 'Conexión con sistemas existentes.',
      icon: <FiShield className="w-6 h-6" />,
      features: ['API development', 'Web services', 'Data migration', 'Synchronization']
    },
    {
      title: 'Analytics y Reportes',
      description: 'Dashboards y análisis de datos.',
      icon: <FiTrendingUp className="w-6 h-6" />,
      features: ['Business intelligence', 'KPIs', 'Real-time data', 'Exportación']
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
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl mb-6"
            >
              <FiCpu className="w-10 h-10 text-white" />
            </motion.div>
            
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent"
            >
              Software a Medida
            </motion.h1>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              {serviceData?.description || 'Sistemas ERP, CRM y plataformas empresariales personalizadas.'}
            </motion.p>

            {serviceData?.price_from && (
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-center mb-8"
              >
                <div className="inline-flex items-center gap-4 px-6 py-3 bg-orange-500/10 border border-orange-400/40 rounded-lg">
                  <span className="text-orange-400 font-semibold">Desde:</span>
                  <span className="text-2xl font-bold text-white">
                    ${new Intl.NumberFormat('es-CO').format(serviceData.price_from)}
                  </span>
                  <span className="text-gray-400">COP</span>
                </div>
                <div className="text-sm text-gray-400 mt-2">
                  Duración estimada: {serviceData.duration_est || '8-20 semanas'}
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
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-600 to-red-500 hover:from-orange-500 hover:to-red-400 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Solicitar Cotización
                <FiArrowRight size={16} />
              </Link>
              <Link
                to="/servicios"
                className="inline-flex items-center gap-2 px-8 py-3 border border-white/20 text-white hover:bg-white/10 rounded-lg transition-all duration-300"
              >
                Ver Otros Servicios
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Software Services Grid */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Soluciones Empresariales</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Desarrollamos software personalizado para optimizar tus procesos.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {softwareServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-orange-500/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-orange-500/20 rounded-lg text-orange-400 group-hover:bg-orange-500/30 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-orange-400 transition-colors">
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
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-900/20 to-red-900/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Tecnologías Empresariales</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Utilizamos tecnologías robustas y escalables.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              '.NET', 'Java', 'Python', 'Node.js',
              'React', 'Angular', 'Vue.js', 'PostgreSQL',
              'SQL Server', 'MySQL', 'MongoDB', 'Docker',
              'Kubernetes', 'AWS', 'Azure', 'Google Cloud'
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 border border-gray-800 text-center hover:border-orange-500/50 transition-all duration-300"
              >
                <div className="text-orange-400 font-semibold">{tech}</div>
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
            className="bg-gradient-to-r from-orange-600 to-red-500 rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Necesitas software empresarial personalizado?
            </h2>
            <p className="text-orange-100 mb-8 max-w-2xl mx-auto">
              Desarrollamos sistemas ERP, CRM y plataformas empresariales 
              que se adaptan perfectamente a tus necesidades.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-orange-600 hover:bg-gray-100 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Consultoría Gratuita
                <FiArrowRight size={16} />
              </Link>
              <Link
                to="/servicios"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white/20 text-white hover:bg-white/30 rounded-lg transition-all duration-300"
              >
                Ver Todos los Servicios
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}

export default SoftwareMedida
