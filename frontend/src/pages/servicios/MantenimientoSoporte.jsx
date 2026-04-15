// ============================================
// PÁGINA: Mantenimiento y Soporte
// ============================================
// Página individual del servicio de Mantenimiento y Soporte

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiSettings, FiShield, FiActivity, FiCheckCircle, FiArrowRight, FiClock, FiDatabase, FiMonitor } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { publicService } from '../../services/api/publicService'

const MantenimientoSoporte = () => {
  const [serviceData, setServiceData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        setLoading(true)
        const servicesResponse = await publicService.getServices({ slug: 'mantenimiento-soporte' })
        const service = servicesResponse.data.find(s => s.slug === 'mantenimiento-soporte')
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
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Cargando información del servicio...</p>
          </div>
        </div>
      </div>
    )
  }

  const supportServices = [
    {
      title: 'Soporte Continuo',
      description: 'Asistencia técnica 24/7 para tu aplicación.',
      icon: <FiActivity className="w-6 h-6" />,
      features: ['24/7 monitoring', 'Incident response', 'Technical support', 'Emergency fixes']
    },
    {
      title: 'Actualizaciones de Seguridad',
      description: 'Mantenimiento de seguridad y parches.',
      icon: <FiShield className="w-6 h-6" />,
      features: ['Security patches', 'Vulnerability fixes', 'Security audits', 'Compliance']
    },
    {
      title: 'Backups Automáticos',
      description: 'Respaldo regular de tus datos.',
      icon: <FiDatabase className="w-6 h-6" />,
      features: ['Daily backups', 'Cloud storage', 'Data recovery', 'Backup testing']
    },
    {
      title: 'Monitoreo 24/7',
      description: 'Supervisión constante del rendimiento.',
      icon: <FiMonitor className="w-6 h-6" />,
      features: ['Performance monitoring', 'Uptime tracking', 'Error logging', 'Alerts']
    },
    {
      title: 'Optimización',
      description: 'Mejora continua del rendimiento.',
      icon: <FiSettings className="w-6 h-6" />,
      features: ['Performance tuning', 'Database optimization', 'Code review', 'Load testing']
    },
    {
      title: 'Documentación',
      description: 'Mantenimiento de documentación técnica.',
      icon: <FiClock className="w-6 h-6" />,
      features: ['Technical docs', 'User guides', 'API documentation', 'Knowledge base']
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
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-2xl mb-6"
            >
              <FiSettings className="w-10 h-10 text-white" />
            </motion.div>
            
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent"
            >
              Mantenimiento y Soporte
            </motion.h1>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              {serviceData?.description || 'Soporte continuo, actualizaciones de seguridad, backups y monitoreo 24/7.'}
            </motion.p>

            {serviceData?.price_from && (
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-center mb-8"
              >
                <div className="inline-flex items-center gap-4 px-6 py-3 bg-yellow-500/10 border border-yellow-400/40 rounded-lg">
                  <span className="text-yellow-400 font-semibold">Desde:</span>
                  <span className="text-2xl font-bold text-white">
                    ${new Intl.NumberFormat('es-CO').format(serviceData.price_from)}
                  </span>
                  <span className="text-gray-400">COP</span>
                </div>
                <div className="text-sm text-gray-400 mt-2">
                  Plan: {serviceData.duration_est || 'Mensual'}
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
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-yellow-600 to-amber-500 hover:from-yellow-500 hover:to-amber-400 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Contratar Soporte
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

      {/* Support Services Grid */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Servicios de Mantenimiento</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Mantenemos tu aplicación funcionando perfectamente.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-yellow-500/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-yellow-500/20 rounded-lg text-yellow-400 group-hover:bg-yellow-500/30 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-yellow-400 transition-colors">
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

      {/* Support Plans */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-yellow-900/20 to-amber-900/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Planes de Soporte</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Elige el plan que mejor se adapte a tus necesidades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Básico',
                price: '$300,000',
                period: '/mes',
                features: ['Monitoreo básico', 'Backups diarios', 'Soporte email', 'Actualizaciones mensuales']
              },
              {
                name: 'Profesional',
                price: '$600,000',
                period: '/mes',
                features: ['Monitoreo avanzado', 'Backups en tiempo real', 'Soporte 24/7', 'Actualizaciones semanales', 'Optimización mensual']
              },
              {
                name: 'Empresarial',
                price: 'Personalizado',
                period: '',
                features: ['Monitoreo premium', 'Backups múltiples', 'Soporte dedicado', 'Actualizaciones inmediatas', 'Optimización continua', 'SLA garantizado']
              }
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-yellow-500/50 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-yellow-400 mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-300">
                      <FiCheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contacto"
                  className="block w-full text-center px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-white rounded-lg transition-colors"
                >
                  Contratar Plan
                </Link>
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
            className="bg-gradient-to-r from-yellow-600 to-amber-500 rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Necesitas soporte técnico continuo?
            </h2>
            <p className="text-yellow-100 mb-8 max-w-2xl mx-auto">
              Ofrecemos mantenimiento y soporte profesional para mantener 
              tu aplicación funcionando perfectamente 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-yellow-600 hover:bg-gray-100 rounded-lg transition-all duration-300 transform hover:scale-105"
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

export default MantenimientoSoporte
