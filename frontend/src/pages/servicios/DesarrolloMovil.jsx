// ============================================
// PÁGINA: Desarrollo Móvil
// ============================================
// Página individual del servicio de Desarrollo Móvil

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiSmartphone, FiCode, FiCheckCircle, FiArrowRight, FiMonitor, FiGlobe } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { publicService } from '../../services/api/publicService'

const DesarrolloMovil = () => {
  const [serviceData, setServiceData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        setLoading(true)
        const servicesResponse = await publicService.getServices({ slug: 'desarrollo-movil' })
        const service = servicesResponse.data.find(s => s.slug === 'desarrollo-movil')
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
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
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
      title: 'Apps React Native',
      description: 'Aplicaciones multiplataforma con React Native.',
      icon: <FiCode className="w-6 h-6" />,
      features: ['React Native', 'Redux', 'Navigation', 'Native modules']
    },
    {
      title: 'Apps Flutter',
      description: 'Apps multiplataforma con Flutter de Google.',
      icon: <FiMonitor className="w-6 h-6" />,
      features: ['Dart', 'Flutter SDK', 'BLoC pattern', 'Material/Cupertino']
    },
    {
      title: 'PWA (Progressive Web Apps)',
      description: 'Aplicaciones web progresivas con experiencia nativa.',
      icon: <FiGlobe className="w-6 h-6" />,
      features: ['Service Workers', 'Web App Manifest', 'Offline support', 'Push API']
    },
    {
      title: 'UI/UX Mobile',
      description: 'Diseño de interfaces móviles intuitivas y atractivas.',
      icon: <FiSmartphone className="w-6 h-6" />,
      features: ['User research', 'Wireframing', 'Prototyping', 'Usability testing']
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
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-pink-500 to-pink-600 rounded-2xl mb-6"
            >
              <FiSmartphone className="w-10 h-10 text-white" />
            </motion.div>
            
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent"
            >
              Desarrollo Móvil
            </motion.h1>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              Apps nativas e híbridas con experiencia de usuario fluida y de alto rendimiento. 
              Llevamos tus ideas al móvil con las mejores tecnologías del mercado.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-pink-600 to-rose-500 hover:from-pink-500 hover:to-rose-400 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Desarrollar App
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
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-pink-500/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-pink-500/20 rounded-lg text-pink-400 group-hover:bg-pink-500/30 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-pink-400 transition-colors">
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

      {/* Development Process */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-900/20 to-rose-900/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Proceso de Desarrollo Móvil</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Metodología ágil para crear apps móviles exitosas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Descubrimiento', description: 'Analizamos tus requisitos y usuarios' },
              { step: '02', title: 'Diseño', description: 'Creamos UX/UI atractiva y funcional' },
              { step: '03', title: 'Desarrollo', description: 'Construimos la app con código limpio' },
              { step: '04', title: 'Lanzamiento', description: 'Publicamos y damos soporte continuo' }
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-pink-400 mb-2">{phase.step}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{phase.title}</h3>
                <p className="text-gray-400">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Technologies */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Tecnologías Móviles</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Dominamos las tecnologías más demandadas del desarrollo móvil.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              'Swift', 'Kotlin', 'React Native', 'Flutter',
              'Objective-C', 'Java', 'Dart', 'TypeScript',
              'Firebase', 'AWS Mobile', 'Azure Mobile', 'GraphQL',
              'Redux', 'MobX', 'SQLite', 'Realm'
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 border border-gray-800 text-center hover:border-pink-500/50 transition-all duration-300"
              >
                <div className="text-pink-400 font-semibold">{tech}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* App Store Deployment */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Publicación en App Stores</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Nos encargamos de todo el proceso de publicación.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                store: 'App Store',
                description: 'Publicación en la tienda de aplicaciones de Apple',
                services: ['App Review', 'Metadata optimization', 'Screenshots', 'App Store Optimization']
              },
              {
                store: 'Google Play',
                description: 'Publicación en la tienda de aplicaciones de Google',
                services: ['Play Console', 'APK signing', 'Feature graphics', 'Play Store Optimization']
              }
            ].map((store, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-pink-500/50 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-pink-400 mb-3">{store.store}</h3>
                <p className="text-gray-400 mb-4">{store.description}</p>
                <ul className="space-y-2">
                  {store.services.map((service, serviceIndex) => (
                    <li key={serviceIndex} className="flex items-center gap-2 text-sm text-gray-300">
                      <FiCheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {service}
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
            className="bg-gradient-to-r from-pink-600 to-rose-500 rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Lista para llevar tu idea al móvil?
            </h2>
            <p className="text-pink-100 mb-8 max-w-2xl mx-auto">
              Nuestro equipo de desarrollo móvil está listo para crear la aplicación 
              que tus usuarios merecen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-pink-600 hover:bg-gray-100 rounded-lg transition-all duration-300 transform hover:scale-105"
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

export default DesarrolloMovil
