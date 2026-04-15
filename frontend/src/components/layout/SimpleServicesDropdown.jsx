// ============================================
// COMPONENTE: SimpleServicesDropdown
// ============================================
// Menú desplegable simple de servicios

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown } from 'react-icons/fi'

const SimpleServicesDropdown = () => {
  const [isOpen, setIsOpen] = useState(false)

  const servicesList = [
    { name: 'Desarrollo Web', slug: 'desarrollo-web' },
    { name: 'Aplicaciones Móviles', slug: 'aplicaciones-moviles' },
    { name: 'Software a Medida', slug: 'software-a-medida' },
    { name: 'Tiendas en Línea', slug: 'ecommerce' },
    { name: 'Diseño UI/UX', slug: 'diseno-ui-ux' },
    { name: 'Mantenimiento y Soporte', slug: 'mantenimiento-soporte' },
    { name: 'Consultoría TI', slug: 'consultoria-ti' },
    { name: 'SEO y Posicionamiento', slug: 'seo-posicionamiento' }
  ]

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
            className="absolute top-full left-0 mt-2 w-64 bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.4)] overflow-hidden"
            style={{ zIndex: 50 }}
          >
            <div className="py-2">
              {servicesList.map((service, index) => (
                <Link
                  key={index}
                  to={`/servicios/${service.slug}`}
                  className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {service.name}
                </Link>
              ))}
            </div>
            
            {/* Footer */}
            <div className="px-4 py-2 border-t border-white/10 bg-gray-800/50">
              <Link
                to="/servicios"
                className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
              >
                Ver todos los servicios
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SimpleServicesDropdown
