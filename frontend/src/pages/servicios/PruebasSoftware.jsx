// ============================================
// PÁGINA: Pruebas de Software QA
// ============================================
// Página individual del servicio de Pruebas de Software QA

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCheckSquare, FiShield, FiZap, FiCheckCircle, FiArrowRight, FiCpu, FiActivity, FiAlertTriangle } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { publicService } from '../../services/api/publicService'

const PruebasSoftware = () => {
  const [serviceData, setServiceData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        setLoading(true)
        const servicesResponse = await publicService.getServices({ slug: 'pruebas-software-qa' })
        const service = servicesResponse.data.find(s => s.slug === 'pruebas-software-qa')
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
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Cargando información del servicio...</p>
          </div>
        </div>
      </div>
    )
  }

  const qaServices = [
    {
      title: 'Pruebas Funcionales',
      description: 'Verificamos que el software cumpla con los requisitos especificados.',
      icon: <FiCheckSquare className="w-6 h-6" />,
      features: ['Test cases', 'User stories', 'Acceptance criteria', 'Manual testing']
    },
    {
      title: 'Pruebas de Rendimiento',
      description: 'Evaluamos el rendimiento bajo diferentes condiciones de carga.',
      icon: <FiZap className="w-6 h-6" />,
      features: ['Load testing', 'Stress testing', 'Scalability', 'Benchmarks']
    },
    {
      title: 'Pruebas de Seguridad',
      description: 'Identificamos vulnerabilidades y brechas de seguridad.',
      icon: <FiShield className="w-6 h-6" />,
      features: ['Security scanning', 'Penetration testing', 'Vulnerability assessment', 'Compliance']
    },
    {
      title: 'Pruebas de Carga',
      description: 'Simulamos usuarios concurrentes para probar la capacidad.',
      icon: <FiActivity className="w-6 h-6" />,
      features: ['Concurrent users', 'Peak load', 'Endurance testing', 'Capacity planning']
    },
    {
      title: 'Automatización QA',
      description: 'Implementamos suites de pruebas automáticas eficientes.',
      icon: <FiCpu className="w-6 h-6" />,
      features: ['Selenium', 'Cypress', 'Jenkins CI', 'Test frameworks']
    },
    {
      title: 'Revisión de Código',
      description: 'Análisis estático y dinámico del código fuente.',
      icon: <FiAlertTriangle className="w-6 h-6" />,
      features: ['Code review', 'Static analysis', 'Code coverage', 'Best practices']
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
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-2xl mb-6"
            >
              <FiCheckSquare className="w-10 h-10 text-white" />
            </motion.div>
            
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent"
            >
              Pruebas de Software QA
            </motion.h1>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              Garantía de calidad con pruebas funcionales, no funcionales y automatizadas. 
              Aseguramos que tu software funcione perfectamente antes del lanzamiento.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-500 hover:from-cyan-500 hover:to-blue-400 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Solicitar Pruebas QA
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

      {/* QA Services Grid */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Servicios de Control de Calidad</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Implementamos estrategias completas de aseguramiento de calidad.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {qaServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-cyan-500/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400 group-hover:bg-cyan-500/30 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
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

      {/* Testing Process */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-cyan-900/20 to-blue-900/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Proceso de Testing</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Metodología estructurada para garantizar la calidad del software.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Planificación', description: 'Definimos la estrategia de pruebas' },
              { step: '02', title: 'Diseño', description: 'Creamos casos de prueba' },
              { step: '03', title: 'Ejecución', description: 'Realizamos las pruebas' },
              { step: '04', title: 'Reporte', description: 'Documentamos resultados' }
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-cyan-400 mb-2">{phase.step}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{phase.title}</h3>
                <p className="text-gray-400">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testing Tools */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Herramientas y Tecnologías</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Utilizamos las mejores herramientas del mercado para QA.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              'Selenium', 'Cypress', 'Jest', 'Mocha',
              'JIRA', 'TestRail', 'Postman', 'JMeter',
              'GitLab CI', 'Jenkins', 'Docker', 'Kubernetes'
            ].map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 border border-gray-800 text-center hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="text-cyan-400 font-semibold">{tool}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Quality Metrics */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Métricas de Calidad</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Medimos y mejoramos continuamente la calidad del software.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { metric: '99%', description: 'Cobertura de pruebas' },
              { metric: '90%', description: 'Reducción de bugs' },
              { metric: '50%', description: 'Ahorro en tiempo' },
              { metric: '100%', description: 'Satisfacción del cliente' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-cyan-400 mb-2">{stat.metric}</div>
                <p className="text-gray-400">{stat.description}</p>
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
            className="bg-gradient-to-r from-cyan-600 to-blue-500 rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Necesitas garantizar la calidad de tu software?
            </h2>
            <p className="text-cyan-100 mb-8 max-w-2xl mx-auto">
              Nuestro equipo de QA está listo para asegurar que tu producto 
              cumpla con los más altos estándares de calidad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-cyan-600 hover:bg-gray-100 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Plan de QA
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

export default PruebasSoftware
