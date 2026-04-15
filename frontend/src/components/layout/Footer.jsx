import { Link } from 'react-router-dom';
import { FiMail, FiMapPin, FiUsers, FiCode } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const year = new Date().getFullYear();
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <FiCode className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">CodeSoft</span>
            </Link>
            <p className="text-gray-400">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.quick_links')}</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">{t('navbar.home')}</Link></li>
              <li><Link to="/servicios" className="hover:text-primary-400 transition-colors">{t('navbar.services')}</Link></li>
              <li><Link to="/proyectos" className="hover:text-primary-400 transition-colors">{t('navbar.projects')}</Link></li>
              <li><Link to="/contacto" className="hover:text-primary-400 transition-colors">{t('navbar.contact')}</Link></li>
              <li><Link to="/login" className="hover:text-primary-400 transition-colors">{t('navbar.login')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.team')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FiUsers className="mt-0.5 text-primary-400" />
                <span>Daniel Felipe Colorado</span>
              </li>
              <li className="flex items-start gap-2">
                <FiUsers className="mt-0.5 text-primary-400" />
                <span>John Alejandro Piedrahita</span>
              </li>
              <li className="text-gray-400">
                {t('footer.team_description')}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.contact_info')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FiMapPin className="mt-0.5 text-primary-400" />
                <span>{t('footer.location')}</span>
              </li>
              <li className="flex items-start gap-2">
                <FiMail className="mt-0.5 text-primary-400" />
                <span>{t('footer.email')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-sm text-gray-400 flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
          <p>© {year} CodeSoft. {t('footer.rights')}</p>
          <p>{t('footer.tagline')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
