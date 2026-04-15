// ============================================
// PÁGINA: Consultoría TI
// ============================================
// Página individual del servicio de Consultoría TI

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCpu, FiTrendingUp, FiSettings, FiUsers, FiCheckCircle, FiArrowRight, FiTarget, FiBarChart } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { publicService } from '../../services/api/publicService'

const ConsultoriaTI = () => {
  const [serviceData, setServiceData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        setLoading(true)
        const servicesResponse = await publicService.getServices({ slug: 'consultoria-ti' })
        const service = servicesResponse.data.find(s => s.slug === 'consultoria-ti')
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

  const consultingServices = [
    {
      title: 'Auditoría de Infraestructura',
      description: 'Evaluación completa de tu infraestructura tecnológica actual.',
      icon: <FiSettings className="w-6 h-6" />,
      benefits: ['Identificación de vulnerabilidades', 'Optimización de recursos', 'Plan de mejoras', 'Reducción de costos']
    },
    {
      title: 'Plan de Transformación Digital',
      description: 'Estrategia integral para digitalizar tus procesos de negocio.',
      icon: <FiTrendingUp className="w-6 h-6" />,
      benefits: ['Roadmap digital', 'Adopción de tecnologías', 'Capacitación del equipo', 'Medición de resultados']
    },
    {
      title: 'Optimización de Procesos',
      description: 'Mejora continua de tus procesos tecnológicos y operativos.',
      icon: <FiBarChart className="w-6 h-6" />,
      benefits: ['Análisis de eficiencia', 'Automatización', 'Reducción de tiempos', 'Mejora de calidad']
    },
    {
      title: 'Selección de Tecnología',
      description: 'Asesoramiento experto en la elección de tecnologías adecuadas.',
      icon: <FiCpu className="w-6 h-6" />,
      benefits: ['Evaluación de opciones', 'Análisis de costos', 'Compatibilidad', 'Escalabilidad']
    },
    {
      title: 'Gestión de Proyectos TI',
      description: 'Administración profesional de proyectos tecnológicos.',
      icon: <FiTarget className="w-6 h-6" />,
      benefits: ['Planificación', 'Control de calidad', 'Gestión de riesgos', 'Entrega a tiempo']
    },
    {
      title: 'Capacitación Técnica',
      description: 'Formación especializada para tu equipo técnico.',
      icon: <FiUsers className="w-6 h-6" />,
      benefits: ['Cursos personalizados', 'Workshops', 'Mentoría', 'Certificaciones']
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
              <FiCpu className="w-10 h-10 text-white" />
            </motion.div>
            
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            >
              Consultoría TI
            </motion.h1>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              Asesoría estratégica para la transformación digital y optimización de procesos. 
              Te ayudamos a tomar las decisiones tecnológicas correctas para impulsar tu negocio.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Solicitar Consultoría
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

      {/* Consulting Services Grid */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Nuestros Servicios de Consultoría</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Ofrecemos servicios integrales de consultoría para optimizar tu infraestructura tecnológica.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {consultingServices.map((service, index) => (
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
                  {service.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center gap-2 text-sm text-gray-300">
                      <FiCheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {benefit}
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
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-900/20 to-pink-900/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Nuestra Metodología de Consultoría</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Seguimos un proceso estructurado para garantizar resultados óptimos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Diagnóstico', description: 'Análisis completo de tu situación actual' },
              { step: '02', title: 'Estrategia', description: 'Desarrollo de plan de acción personalizado' },
              { step: '03', title: 'Implementación', description: 'Ejecución con acompañamiento experto' },
              { step: '04', title: 'Seguimiento', description: 'Monitoreo y ajustes continuos' }
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-purple-400 mb-2">{phase.step}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{phase.title}</h3>
                <p className="text-gray-400">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Benefits Section */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Beneficios de Nuestra Consultoría</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Transforma tu negocio con nuestra experiencia y conocimiento.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Reducción de costos operativos',
              'Mejora en eficiencia de procesos',
              'Toma de decisiones informada',
              'Mitigación de riesgos tecnológicos',
              'Alineación tecnológica con objetivos',
              'Competitividad en el mercado'
            ].map((benefit, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-center gap-3 p-4 bg-gray-900/50 rounded-lg border border-gray-800"
              >
                <FiCheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="text-gray-300">{benefit}</span>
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
              ¿Listo para optimizar tu infraestructura tecnológica?
            </h2>
            <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
              Nuestros expertos están listos para ayudarte a transformar tu negocio 
              con soluciones tecnológicas estratégicas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-purple-600 hover:bg-gray-100 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Agendar Consultoría
                <FiArrowRight size={16} />
              </Link>
              <Link
                to="/servicios"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white/20 text-white hover:bg-white/30 rounded-lg transition-all duration-300"
              >
                Explorar Servicios
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}

export default ConsultoriaTI
