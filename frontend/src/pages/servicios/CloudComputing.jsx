// ============================================
// PÁGINA: Cloud Computing
// ============================================
// Página individual del servicio de Cloud Computing

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCloud, FiServer, FiGitBranch, FiBox, FiCheckCircle, FiArrowRight, FiCpu, FiActivity } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { publicService } from '../../services/api/publicService'

const CloudComputing = () => {
  const [serviceData, setServiceData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        setLoading(true)
        const servicesResponse = await publicService.getServices({ slug: 'cloud-computing' })
        const service = servicesResponse.data.find(s => s.slug === 'cloud-computing')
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
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Cargando información del servicio...</p>
          </div>
        </div>
      </div>
    )
  }

  const cloudServices = [
    {
      title: 'Migración a la Nube',
      description: 'Transferencia segura de aplicaciones y datos a la nube.',
      icon: <FiCloud className="w-6 h-6" />,
      features: ['Cloud assessment', 'Migration strategy', 'Data transfer', 'Validation']
    },
    {
      title: 'Arquitectura Serverless',
      description: 'Diseño de aplicaciones sin gestión de servidores.',
      icon: <FiBox className="w-6 h-6" />,
      features: ['AWS Lambda', 'Azure Functions', 'Event-driven', 'Cost optimization']
    },
    {
      title: 'DevOps / CI-CD',
      description: 'Automatización del ciclo de vida del desarrollo.',
      icon: <FiGitBranch className="w-6 h-6" />,
      features: ['Pipeline automation', 'Continuous integration', 'Continuous deployment', 'Infrastructure as code']
    },
    {
      title: 'Contenedores Docker',
      description: 'Contenerización de aplicaciones para portabilidad.',
      icon: <FiServer className="w-6 h-6" />,
      features: ['Docker containers', 'Image optimization', 'Multi-stage builds', 'Security scanning']
    },
    {
      title: 'Kubernetes',
      description: 'Orquestación de contenedores a escala empresarial.',
      icon: <FiCpu className="w-6 h-6" />,
      features: ['Cluster management', 'Auto-scaling', 'Load balancing', 'Service mesh']
    },
    {
      title: 'Monitoreo y Escalado',
      description: 'Supervisión y ajuste automático de recursos.',
      icon: <FiActivity className="w-6 h-6" />,
      features: ['Real-time monitoring', 'Auto-scaling', 'Performance metrics', 'Alert management']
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
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-2xl mb-6"
            >
              <FiCloud className="w-10 h-10 text-white" />
            </motion.div>
            
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
            >
              Cloud Computing
            </motion.h1>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              Migración y gestión de infraestructura en la nube con AWS, Azure y GCP. 
              Escalabilidad, flexibilidad y optimización de costos para tu negocio.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-500 hover:from-indigo-500 hover:to-purple-400 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Migrar a la Nube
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

      {/* Cloud Services Grid */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Servicios Cloud</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Soluciones completas para tu transformación a la nube.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cloudServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-indigo-500/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-indigo-500/20 rounded-lg text-indigo-400 group-hover:bg-indigo-500/30 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-indigo-400 transition-colors">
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

      {/* Cloud Providers */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-900/20 to-purple-900/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Proveedores Cloud</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Trabajamos con los principales proveedores de servicios en la nube.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'AWS',
                description: 'Amazon Web Services - Líder mundial en cloud',
                services: ['EC2', 'S3', 'Lambda', 'RDS', 'VPC', 'CloudFormation']
              },
              {
                name: 'Azure',
                description: 'Microsoft Azure - Plataforma cloud enterprise',
                services: ['Virtual Machines', 'Blob Storage', 'Functions', 'SQL Database', 'DevOps', 'ARM Templates']
              },
              {
                name: 'Google Cloud',
                description: 'GCP - Innovación y machine learning',
                services: ['Compute Engine', 'Cloud Storage', 'Cloud Functions', 'Cloud SQL', 'GKE', 'Terraform']
              }
            ].map((provider, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-indigo-500/50 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-indigo-400 mb-3">{provider.name}</h3>
                <p className="text-gray-400 mb-4">{provider.description}</p>
                <div className="space-y-2">
                  {provider.services.map((service, serviceIndex) => (
                    <div key={serviceIndex} className="flex items-center gap-2 text-sm text-gray-300">
                      <FiCheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {service}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Benefits */}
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
            <h2 className="text-3xl font-bold text-white mb-4">Beneficios del Cloud Computing</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Transforma tu infraestructura con las ventajas de la nube.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Escalabilidad elástica',
              'Reducción de costos',
              'Alta disponibilidad',
              'Recursos globales',
              'Seguridad avanzada',
              'Innovación continua'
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
            className="bg-gradient-to-r from-indigo-600 to-purple-500 rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Listo para migrar a la nube?
            </h2>
            <p className="text-indigo-100 mb-8 max-w-2xl mx-auto">
              Nuestros expertos cloud están listos para diseñar la estrategia perfecta 
              para tu transformación digital.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-indigo-600 hover:bg-gray-100 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Evaluación Cloud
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

export default CloudComputing
