import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const logoUrl = 'http://localhost:5000/uploads/logo-codesoft.png';

export default function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/10 bg-gray-950/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <motion.img
            whileHover={{ scale: 1.03 }}
            src={logoUrl}
            alt="CodeSoft"
            className="h-10 sm:h-12 w-auto object-contain"
            onError={(e) => {
              e.currentTarget.src = '/logo-codesoft.png';
            }}
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <a href="#hero" className="hover:text-white transition-colors">Inicio</a>
          <a href="#proyectos" className="hover:text-white transition-colors">Proyectos</a>
          <a href="#contacto" className="hover:text-white transition-colors">Contacto</a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/login"
            className="px-4 py-2 rounded-lg border border-white/15 text-gray-100 hover:border-primary-400/70 hover:bg-primary-500/10 transition-all"
          >
            Ingresar
          </Link>
          <Link
            to="/registro"
            className="px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white shadow-lg shadow-primary-700/25 transition-all"
          >
            Crear cuenta
          </Link>
        </div>
      </div>
    </header>
  );
}
