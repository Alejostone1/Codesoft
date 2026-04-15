import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Inicio', to: '/' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Proyectos', to: '/proyectos' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' }
];

export default function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.22 }}
          className="md:hidden fixed top-20 inset-x-0 z-40 border-b border-white/10 bg-gray-950/95 backdrop-blur-xl"
        >
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-primary-500/15 text-primary-300 border border-primary-400/40'
                      : 'text-gray-200 hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-2 grid grid-cols-1 gap-2">
              <Link
                to="/login"
                onClick={onClose}
                className="px-4 py-3 rounded-lg border border-white/15 text-center text-gray-100 hover:border-primary-300 hover:bg-primary-500/10 transition"
              >
                Ingresar
              </Link>
              <Link
                to="/registro"
                onClick={onClose}
                className="px-4 py-3 rounded-lg bg-primary-600 hover:bg-primary-500 text-center text-white transition"
              >
                Crear cuenta
              </Link>
              <Link
                to="/contacto"
                onClick={onClose}
                className="px-4 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-center text-white transition"
              >
                Cotizar Proyecto
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
