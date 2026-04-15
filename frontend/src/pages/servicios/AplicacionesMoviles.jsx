// ============================================
// PÁGINA: Aplicaciones Móviles
// ============================================
// Página individual del servicio de Aplicaciones Móviles

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiSmartphone, FiMonitor, FiCode, FiCheckCircle, FiArrowRight, FiZap, FiCpu, FiGlobe } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { publicService } from '../../services/api/publicService'

const AplicacionesMoviles = () => {
  const [serviceData, setServiceData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        setLoading(true)
        const servicesResponse = await publicService.getServices({ slug: 'aplicaciones-moviles' })
        const service = servicesResponse.data.find(s => s.slug === 'aplicaciones-moviles')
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
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Cargando información del servicio...</p>
          </div>
        </div>
      </div>
    )
  }

  const mobileServices = [
    {
      title: 'Apps iOS Nativas',
      description: 'Aplicaciones nativas para iPhone y iPad con Swift.',
      icon: <FiMonitor className="w-6 h-6" />,
      features: ['Swift/Objective-C', 'UIKit/SwiftUI', 'Core Data', 'Push notifications']
    },
    {
      title: 'Apps Android Nativas',
      description: 'Aplicaciones nativas para Android con Kotlin.',
      icon: <FiSmartphone className="w-6 h-6" />,
      features: ['Kotlin/Java', 'Jetpack Compose', 'Room Database', 'Material Design']
    },
    {
      title: 'React Native',
      description: 'Aplicaciones multiplataforma con React Native.',
      icon: <FiCode className="w-6 h-6" />,
      features: ['Cross-platform', 'Hot reload', 'Native modules', 'Redux']
    },
    {
      title: 'Flutter',
      description: 'Apps multiplataforma con Flutter de Google.',
      icon: <FiZap className="w-6 h-6" />,
      features: ['Dart language', 'Fast development', 'Expressive UI', 'Single codebase']
    },
    {
      title: 'PWA',
      description: 'Aplicaciones web progresivas.',
      icon: <FiGlobe className="w-6 h-6" />,
      features: ['Offline support', 'Installable', 'Push notifications', 'Responsive']
    },
    {
      title: 'UI/UX Mobile',
      description: 'Diseño de interfaces móviles.',
      icon: <FiCpu className="w-6 h-6" />,
      features: ['User research', 'Prototyping', 'Usability testing', 'Design systems']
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
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl mb-6"
            >
              <FiSmartphone className="w-10 h-10 text-white" />
            </motion.div>
            
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            >
              Aplicaciones Móviles
            </motion.h1>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              {serviceData?.description || 'Apps para Android e iOS con React Native o Flutter.'}
            </motion.p>

            {serviceData?.price_from && (
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-center mb-8"
              >
                <div className="inline-flex items-center gap-4 px-6 py-3 bg-purple-500/10 border border-purple-400/40 rounded-lg">
                  <span className="text-purple-400 font-semibold">Desde:</span>
                  <span className="text-2xl font-bold text-white">
                    ${new Intl.NumberFormat('es-CO').format(serviceData.price_from)}
                  </span>
                  <span className="text-gray-400">COP</span>
                </div>
                <div className="text-sm text-gray-400 mt-2">
                  Duración estimada: {serviceData.duration_est || '4-12 semanas'}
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
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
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

      {/* Mobile Services Grid */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Plataformas Móviles</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Desarrollamos para todas las plataformas móviles del mercado.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mobileServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400 group-hover:bg-purple-500/30 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-purple-400 transition-colors">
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
            className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Lista para llevar tu app al móvil?
            </h2>
            <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
              Desarrollamos aplicaciones móviles nativas y multiplataforma 
              con la mejor experiencia de usuario.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-purple-600 hover:bg-gray-100 rounded-lg transition-all duration-300 transform hover:scale-105"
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

export default AplicacionesMoviles
