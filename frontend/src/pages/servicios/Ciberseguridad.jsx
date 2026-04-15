// ============================================
// PÁGINA: Ciberseguridad
// ============================================
// Página individual del servicio de Ciberseguridad

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiShield, FiLock, FiEye, FiAlertTriangle, FiCheckCircle, FiArrowRight, FiKey, FiDatabase } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { publicService } from '../../services/api/publicService'

const Ciberseguridad = () => {
  const [serviceData, setServiceData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        setLoading(true)
        const servicesResponse = await publicService.getServices({ slug: 'ciberseguridad' })
        const service = servicesResponse.data.find(s => s.slug === 'ciberseguridad')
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
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Cargando información del servicio...</p>
          </div>
        </div>
      </div>
    )
  }

  const securityServices = [
    {
      title: 'Auditorías de Seguridad',
      description: 'Evaluación completa de la seguridad de tus sistemas.',
      icon: <FiEye className="w-6 h-6" />,
      features: ['Análisis de vulnerabilidades', 'Testing de infraestructura', 'Reportes detallados', 'Recomendaciones']
    },
    {
      title: 'Pentesting',
      description: 'Pruebas de penetración éticas para identificar debilidades.',
      icon: <FiLock className="w-6 h-6" />,
      features: ['Testing ético', 'Simulación de ataques', 'Identificación de brechas', 'Plan de remediación']
    },
    {
      title: 'Protección de Datos',
      description: 'Seguridad integral para tu información crítica.',
      icon: <FiDatabase className="w-6 h-6" />,
      features: ['Encriptación', 'Control de acceso', 'Backup seguro', 'GDPR compliance']
    },
    {
      title: 'Cumplimiento Normativo',
      description: 'Aseguramos el cumplimiento de regulaciones de seguridad.',
      icon: <FiCheckCircle className="w-6 h-6" />,
      features: ['ISO 27001', 'PCI DSS', 'HIPAA', 'SOX']
    },
    {
      title: 'Respuesta a Incidentes',
      description: 'Equipo listo para responder ante incidentes de seguridad.',
      icon: <FiAlertTriangle className="w-6 h-6" />,
      features: ['24/7 monitoring', 'Response team', 'Forensic analysis', 'Recovery plan']
    },
    {
      title: 'Capacitación en Seguridad',
      description: 'Formación para tu equipo en mejores prácticas de seguridad.',
      icon: <FiKey className="w-6 h-6" />,
      features: ['Concientización', 'Phishing training', 'Best practices', 'Certificaciones']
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
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl mb-6"
            >
              <FiShield className="w-10 h-10 text-white" />
            </motion.div>
            
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent"
            >
              Ciberseguridad
            </motion.h1>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              Protección integral de tu infraestructura digital contra amenazas. 
              Defendemos tu negocio con las mejores prácticas y tecnologías de seguridad.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Solicitar Auditoría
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

      {/* Security Services Grid */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Servicios de Seguridad</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Protegemos cada aspecto de tu infraestructura digital.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {securityServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-red-500/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-red-500/20 rounded-lg text-red-400 group-hover:bg-red-500/30 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-red-400 transition-colors">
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

      {/* Threat Protection */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-red-900/20 to-orange-900/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Protección Contra Amenazas</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Nos defendemos contra las amenazas más comunes del panorama digital actual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Malware y Ransomware',
              'Phishing y Social Engineering',
              'DDoS Attacks',
              'Data Breaches',
              'Insider Threats',
              'Zero-day Exploits',
              'Advanced Persistent Threats',
              'Cloud Security Issues'
            ].map((threat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 border border-gray-800 text-center hover:border-red-500/50 transition-all duration-300"
              >
                <FiShield className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <div className="text-white font-medium">{threat}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Security Framework */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Framework de Seguridad</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Implementamos las mejores prácticas y estándares de la industria.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Identificación',
                description: 'Identificamos activos y riesgos críticos',
                items: ['Asset management', 'Risk assessment', 'Business impact']
              },
              {
                title: 'Protección',
                description: 'Implementamos controles de seguridad',
                items: ['Access control', 'Data security', 'Network security']
              },
              {
                title: 'Detección',
                description: 'Monitoreamos y detectamos amenazas',
                items: ['SIEM', 'Threat hunting', 'Anomaly detection']
              },
              {
                title: 'Respuesta',
                description: 'Respondemos rápidamente a incidentes',
                items: ['Incident response', 'Containment', 'Recovery']
              },
              {
                title: 'Recuperación',
                description: 'Restauramos sistemas y datos',
                items: ['Backup', 'Disaster recovery', 'Business continuity']
              },
              {
                title: 'Mejora',
                description: 'Optimizamos continuamente la seguridad',
                items: ['Lessons learned', 'Process improvement', 'Training']
              }
            ].map((phase, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-red-500/50 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-red-400 mb-3">{phase.title}</h3>
                <p className="text-gray-400 mb-4">{phase.description}</p>
                <ul className="space-y-2">
                  {phase.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-2 text-sm text-gray-300">
                      <FiCheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {item}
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
            className="bg-gradient-to-r from-red-600 to-orange-500 rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Tu empresa está protegida contra ciberamenazas?
            </h2>
            <p className="text-red-100 mb-8 max-w-2xl mx-auto">
              No esperes a que ocurra un incidente. Protege tu negocio hoy mismo 
              con nuestras soluciones de ciberseguridad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-red-600 hover:bg-gray-100 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Evaluación de Seguridad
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

export default Ciberseguridad
