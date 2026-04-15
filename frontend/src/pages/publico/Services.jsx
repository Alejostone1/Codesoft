// ============================================
// PÁGINA: Services (Servicios)
// ============================================
// Página completa de servicios con datos del backend

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useNavigate } from 'react-router-dom'
import {
  FiCode, FiShield, FiDatabase, FiCloud,
  FiMonitor, FiSmartphone, FiSettings, FiLayers,
  FiArrowRight, FiCheckCircle, FiShoppingCart, FiCpu, FiEye, FiActivity
} from 'react-icons/fi'
import ParticleBackground from '../../components/ui/ParticleBackground'
import { publicService } from '../../services/api/publicService'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
}
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

// Icon mapping for services
const getIconForService = (slug) => {
  const iconMap = {
    'desarrollo-web': FiCode,
    'aplicaciones-moviles': FiSmartphone,
    'software-a-medida': FiCpu,
    'ecommerce': FiShoppingCart,
    'diseno-ui-ux': FiEye,
    'mantenimiento-soporte': FiSettings,
    'consultoria-ti': FiMonitor,
    'seo-posicionamiento': FiActivity
  }
  return iconMap[slug] || FiCode
}

// Color mapping for services
const getColorForService = (slug) => {
  const colorMap = {
    'desarrollo-web': 'from-blue-500 to-cyan-400',
    'aplicaciones-moviles': 'from-purple-500 to-pink-400',
    'software-a-medida': 'from-orange-500 to-red-400',
    'ecommerce': 'from-green-500 to-emerald-400',
    'diseno-ui-ux': 'from-indigo-500 to-purple-400',
    'mantenimiento-soporte': 'from-yellow-500 to-amber-400',
    'consultoria-ti': 'from-pink-500 to-rose-400',
    'seo-posicionamiento': 'from-teal-500 to-cyan-400'
  }
  return colorMap[slug] || 'from-blue-500 to-cyan-400'
}

// Features for each service
const getFeaturesForService = (slug) => {
  const featuresMap = {
    'desarrollo-web': ['Sitios web corporativos', 'Portales web', 'Landing pages', 'Web apps', 'Optimización web', 'Mantenimiento web'],
    'aplicaciones-moviles': ['Apps iOS nativas', 'Apps Android nativas', 'React Native', 'Flutter', 'PWA', 'UI/UX mobile'],
    'software-a-medida': ['Sistemas ERP', 'Sistemas CRM', 'Plataformas empresariales', 'Sistemas de gestión', 'Integraciones', 'Analytics'],
    'ecommerce': ['Carrito de compras', 'Pasarelas de pago', 'Panel administrativo', 'Gestión de inventario', 'Seguridad', 'Analytics'],
    'diseno-ui-ux': ['User research', 'Wireframing', 'Prototipos en Figma', 'UI design', 'Mobile design', 'Usability testing'],
    'mantenimiento-soporte': ['Soporte 24/7', 'Actualizaciones de seguridad', 'Backups automáticos', 'Monitoreo', 'Optimización', 'Documentación'],
    'consultoria-ti': ['Auditoría de infraestructura', 'Transformación digital', 'Optimización de procesos', 'Selección de tecnología', 'Gestión de proyectos', 'Capacitación'],
    'seo-posicionamiento': ['SEO local', 'SEO técnico', 'SEO on-page', 'SEO off-page', 'Analytics', 'Content SEO']
  }
  return featuresMap[slug] || []
}

export default function Services() {
  const navigate = useNavigate()
  const [gridRef, gridIn] = useInView({ triggerOnce: true, threshold: 0.05 })
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true)
        const response = await publicService.getServices()
        setServices(response.data || [])
      } catch (error) {
        console.error('Error fetching services:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])

  const handleServiceClick = (service) => {
    navigate(`/servicios/${service.slug}`)
  }

  if (loading) {
    return (
      <div className="bg-gray-950 text-white min-h-screen">
        <div className="flex items-center justify-center pt-32">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Cargando servicios...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-950 text-white">
      {/* === HERO === */}
      <section className="relative min-h-[60vh] flex items-center justify-center px-4 pt-24 overflow-hidden">
        <ParticleBackground particleCount={25} />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6">
            Servicios <span className="bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent">Especializados</span>
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3 }}
            className="w-16 h-1 bg-primary-500 mx-auto rounded-full mb-6" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto">
            Soluciones tecnológicas diseñadas para resolver problemas reales y aumentar la rentabilidad de tu empresa.
          </motion.p>
        </div>
      </section>

      {/* === GRID DE SERVICIOS === */}
      <section ref={gridRef} className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" animate={gridIn ? 'visible' : 'hidden'} variants={stagger}
            className="space-y-8">
            {services.map((service, i) => (
              <motion.div key={service.id} id={service.slug} variants={fadeUp}
                className="group p-8 rounded-2xl bg-gray-900/80 border border-gray-800 hover:border-primary-500/30 transition-all duration-300 cursor-pointer"
                onClick={() => handleServiceClick(service)}>
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Icono y título */}
                  <div className="lg:w-1/3">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${getColorForService(service.slug)} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      {React.createElement(getIconForService(service.slug), { className: "w-8 h-8 text-white" })}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-primary-300 transition-colors">{service.title}</h2>
                    <p className="text-gray-400 leading-relaxed mb-4">{service.description}</p>
                    {service.price_from && (
                      <div className="flex items-center gap-2">
                        <span className="text-primary-400 font-semibold">Desde:</span>
                        <span className="text-xl font-bold text-white">
                          ${new Intl.NumberFormat('es-CO').format(service.price_from)}
                        </span>
                        <span className="text-gray-400">COP</span>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="lg:w-2/3">
                    <div className="grid sm:grid-cols-2 gap-3">
                      {getFeaturesForService(service.slug).map((feat, j) => (
                        <div key={j} className="flex items-center gap-3 p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors">
                          <FiCheckCircle className="w-5 h-5 text-primary-400 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* === CTA === */}
      <section className="py-24 px-4 bg-gray-900/50">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Hablemos de tus necesidades de desarrollo
          </h2>
          <p className="text-gray-400 text-lg mb-8">¿Tienes un proyecto en mente? Nuestros expertos están listos para ayudarte.</p>
          <button onClick={() => navigate('/contacto')}
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-500/25">
            Habla con nuestros expertos <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </section>
    </div>
  )
}
