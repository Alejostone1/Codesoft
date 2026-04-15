import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown, FiGlobe } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import MobileMenu from './MobileMenu';
import AnimatedLogo from '../ui/AnimatedLogo';
import SimpleServicesDropdown from './SimpleServicesDropdown';

const navItems = [
  { label: 'Inicio', to: '/' },
  { label: 'Proyectos', to: '/proyectos' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' }
];

const logoUrl = '/logo-codesoft.png';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const currentLang = i18n.language || 'es';

  const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' }
  ];

  const navItems = [
    { label: t('navbar.home'), to: '/' },
    { label: t('navbar.projects'), to: '/proyectos' },
    { label: t('navbar.about'), to: '/nosotros' },
    { label: t('navbar.contact'), to: '/contacto' }
  ];

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setLangOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-gray-950/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_28px_rgba(0,0,0,0.38)]'
            : 'bg-gray-950/65 backdrop-blur-md border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto h-20 px-4 sm:px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 min-w-0">
            <AnimatedLogo 
              size={44} 
              showText={false}
              className="text-white"
            />
            <div className="hidden sm:block min-w-0">
              <p className="text-white font-semibold leading-tight">Codesoft</p>
              <p className="text-xs text-gray-400 truncate">Ideas que inspiran, software que transforma</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm transition ${
                    isActive
                      ? 'text-primary-300 bg-primary-500/10 border border-primary-400/40'
                      : 'text-gray-200 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <SimpleServicesDropdown />
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 text-gray-200 hover:bg-white/5 transition text-sm"
              >
                <FiGlobe size={16} />
                <span>{currentLang.toUpperCase()}</span>
                <FiChevronDown size={14} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>

              {langOpen && (
                <div className="absolute top-full mt-2 right-0 w-40 bg-gray-900 border border-gray-700 rounded-lg shadow-xl overflow-hidden z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2 transition-colors ${
                        currentLang === lang.code
                          ? 'bg-primary-500/20 text-primary-300'
                          : 'text-gray-300 hover:bg-gray-800'
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <Link to="/login" className="px-5 py-2.5 rounded-lg border border-white/15 text-gray-100 hover:border-primary-300 hover:bg-primary-500/10 transition text-sm font-medium whitespace-nowrap">
              {t('navbar.login')}
            </Link>
            <Link to="/registro" className="px-5 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-500 text-white transition text-sm font-medium whitespace-nowrap">
              {t('navbar.register') || 'Crear cuenta'}
            </Link>
            <Link to="/contacto" className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white text-sm font-medium shadow-[0_10px_24px_rgba(34,211,238,0.2)] transition whitespace-nowrap">
              {t('navbar.get_quote')}
            </Link>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 text-gray-100 hover:bg-white/5 transition"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
