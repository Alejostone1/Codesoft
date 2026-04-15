// ============================================
// COMPONENTE: ServicesDropdown
// ============================================
// Menú desplegable de servicios con categorías y sub-servicios

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown, FiCode, FiServer, FiShield, FiDatabase, FiCheckSquare, FiCloud, FiSmartphone, FiMonitor, FiCpu, FiGitBranch, FiActivity } from 'react-icons/fi'

const ServicesDropdown = () => {
  const [isOpen, setIsOpen] = useState(false)

  const servicesCategories = [
    {
      title: 'Desarrollo de Software',
      description: 'Arquitectura de software a medida para optimizar procesos específicos de tu negocio.',
      icon: <FiCode className="w-5 h-5" />,
      color: 'blue',
      services: [
        'Desarrollo Full Stack',
        'Desarrollo de Portales Web',
        'Comercio Electrónico',
        'Desarrollo de CMS',
        'Soluciones Empresariales Web',
        'Desarrollo Web Personalizado'
      ]
    },
    {
      title: 'Consultoría TI',
      description: 'Asesoría estratégica para la transformación digital y optimización de procesos.',
      icon: <FiCpu className="w-5 h-5" />,
      color: 'purple',
      services: [
        'Auditoría de infraestructura',
        'Plan de transformación digital',
        'Optimización de procesos',
        'Selección de tecnología',
        'Gestión de proyectos TI',
        'Capacitación técnica'
      ]
    },
    {
      title: 'Redes e Infraestructura',
      description: 'Diseño, implementación y mantenimiento de infraestructura de red empresarial.',
      icon: <FiServer className="w-5 h-5" />,
      color: 'green',
      services: [
        'Diseño de redes LAN/WAN',
        'Configuración de servidores',
        'VPN y acceso remoto',
        'Monitoreo 24/7',
        'Alta disponibilidad',
        'Soporte técnico'
      ]
    },
    {
      title: 'Ciberseguridad',
      description: 'Protección integral de tu infraestructura digital contra amenazas.',
      icon: <FiShield className="w-5 h-5" />,
      color: 'red',
      services: [
        'Auditorías de seguridad',
        'Pentesting',
        'Protección de datos',
        'Cumplimiento normativo',
        'Respuesta a incidentes',
        'Capacitación en seguridad'
      ]
    },
    {
      title: 'Bases de Datos',
      description: 'Diseño y optimización de estructuras PostgreSQL/MySQL para escalabilidad masiva.',
      icon: <FiDatabase className="w-5 h-5" />,
      color: 'orange',
      services: [
        'Diseño de esquemas',
        'Optimización de consultas',
        'Migración de datos',
        'Replicación y backups',
        'Administración de BD',
        'Análisis de datos'
      ]
    },
    {
      title: 'Pruebas de Software QA',
      description: 'Garantía de calidad con pruebas funcionales, no funcionales y automatizadas.',
      icon: <FiCheckSquare className="w-5 h-5" />,
      color: 'cyan',
      services: [
        'Pruebas funcionales',
        'Pruebas de rendimiento',
        'Pruebas de seguridad',
        'Pruebas de carga',
        'Automatización QA',
        'Revisión de código'
      ]
    },
    {
      title: 'Cloud Computing',
      description: 'Migración y gestión de infraestructura en la nube con AWS, Azure y GCP.',
      icon: <FiCloud className="w-5 h-5" />,
      color: 'indigo',
      services: [
        'Migración a la nube',
        'Arquitectura serverless',
        'DevOps / CI-CD',
        'Contenedores Docker',
        'Kubernetes',
        'Monitoreo y escalado'
      ]
    },
    {
      title: 'Desarrollo Móvil',
      description: 'Apps nativas e híbridas con experiencia de usuario fluida y de alto rendimiento.',
      icon: <FiSmartphone className="w-5 h-5" />,
      color: 'pink',
      services: [
        'Apps iOS Nativas',
        'Apps Android Nativas',
        'Apps React Native',
        'Apps Flutter',
        'PWA (Progressive Web Apps)',
        'UI/UX Mobile'
      ]
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      blue: 'from-blue-500 to-blue-600',
      purple: 'from-purple-500 to-purple-600',
      green: 'from-green-500 to-green-600',
      red: 'from-red-500 to-red-600',
      orange: 'from-orange-500 to-orange-600',
      cyan: 'from-cyan-500 to-cyan-600',
      indigo: 'from-indigo-500 to-indigo-600',
      pink: 'from-pink-500 to-pink-600'
    }
    return colors[color] || 'from-gray-500 to-gray-600'
  }

  const getHoverColorClasses = (color) => {
    const colors = {
      blue: 'hover:bg-blue-500/10 hover:border-blue-400/40',
      purple: 'hover:bg-purple-500/10 hover:border-purple-400/40',
      green: 'hover:bg-green-500/10 hover:border-green-400/40',
      red: 'hover:bg-red-500/10 hover:border-red-400/40',
      orange: 'hover:bg-orange-500/10 hover:border-orange-400/40',
      cyan: 'hover:bg-cyan-500/10 hover:border-cyan-400/40',
      indigo: 'hover:bg-indigo-500/10 hover:border-indigo-400/40',
      pink: 'hover:bg-pink-500/10 hover:border-pink-400/40'
    }
    return colors[color] || 'hover:bg-gray-500/10 hover:border-gray-400/40'
  }

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Trigger Button */}
      <button
        className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm transition ${
          isOpen 
            ? 'text-primary-300 bg-primary-500/10 border border-primary-400/40' 
            : 'text-gray-200 hover:text-white hover:bg-white/5'
        }`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        Servicios
        <FiChevronDown 
          size={14} 
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute top-full left-0 mt-2 w-[800px] bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] overflow-hidden"
            style={{ zIndex: 50 }}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-white/10">
              <h3 className="text-lg font-semibold text-white mb-2">
                Servicios Especializados
              </h3>
              <p className="text-sm text-gray-400">
                Soluciones tecnológicas diseñadas para resolver problemas reales y aumentar la rentabilidad de tu empresa.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-4 gap-2 p-4 max-h-[500px] overflow-y-auto">
              {servicesCategories.map((category, index) => (
                <div
                  key={index}
                  className={`group p-3 rounded-lg border border-white/5 transition-all duration-200 ${getHoverColorClasses(category.color)}`}
                >
                  {/* Icon and Title */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`p-1.5 rounded-lg bg-gradient-to-r ${getColorClasses(category.color)} text-white`}>
                      {category.icon}
                    </div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-primary-300 transition-colors">
                      {category.title}
                    </h4>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-gray-400 mb-3 line-clamp-2">
                    {category.description}
                  </p>

                  {/* Services List */}
                  <ul className="space-y-1">
                    {category.services.map((service, serviceIndex) => (
                      <li key={serviceIndex}>
                        <Link
                          to={`/servicios/${category.title.toLowerCase().replace(/\s+/g, '-').replace(/[áéíóúñ]/g, (c) => {
                            const map = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ñ': 'n' }
                            return map[c] || c
                          })}`}
                          className="text-xs text-gray-300 hover:text-primary-400 transition-colors block py-0.5 hover:translate-x-1 transform duration-150"
                        >
                          {service}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-white/10 bg-gray-800/50">
              <Link
                to="/servicios"
                className="inline-flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300 transition-colors"
              >
                Ver todos los servicios
                <FiChevronDown size={14} className="rotate-90" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ServicesDropdown
