import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiCloud, FiShield, FiDatabase } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import apiClient from '../../services/api/client';

const iconMap = {
  code: FiCode,
  cloud: FiCloud,
  shield: FiShield,
  database: FiDatabase
};

const serviceSlugs = {
  'desarrollo web': 'desarrollo-web',
  'desarrollo web moderno': 'desarrollo-web',
  'aplicaciones móviles': 'aplicaciones-moviles',
  'apps móviles': 'aplicaciones-moviles',
  'software a medida': 'software-a-medida',
  'sistemas personalizados': 'software-a-medida',
  'tiendas en línea': 'tiendas-en-linea',
  'ecommerce': 'tiendas-en-linea',
  'e-commerce': 'tiendas-en-linea',
  'diseño ui/ux': 'diseno-ui-ux',
  'diseño ux': 'diseno-ui-ux',
  'mantenimiento y soporte': 'mantenimiento-y-soporte',
  'soporte técnico': 'mantenimiento-y-soporte'
};

const getSlug = (title) => {
  const lowerTitle = title.toLowerCase().trim();
  return serviceSlugs[lowerTitle] || lowerTitle.replace(/\s+/g, '-').replace(/[^\w-]/g, '');
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } }
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } }
};

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 animate-pulse">
      <div className="w-10 h-10 rounded-lg bg-white/10 mb-4" />
      <div className="h-4 bg-white/10 rounded w-2/3 mb-3" />
      <div className="h-3 bg-white/10 rounded w-full mb-2" />
      <div className="h-3 bg-white/10 rounded w-5/6" />
    </div>
  );
}

export default function Services() {
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState([]);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.14 });
  const { t } = useTranslation();

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await apiClient.get('/services', {
          params: { page: 1, limit: 6 }
        });
        setServices(Array.isArray(data?.data) ? data.data : []);
      } catch (error) {
        console.error('Error cargando servicios:', error);
        setServices([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-10"
        >
          <h2 className="text-3xl md:text-5xl font-semibold">{t('navbar.services')}</h2>
          <p className="text-gray-300 mt-4 text-lg">
            {t('services.description')}
          </p>
        </motion.div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <motion.div
            ref={ref}
            variants={stagger}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((item, idx) => {
              const Icon = iconMap[item.icon] || FiCode;
              const slug = getSlug(item.title || item.name || '');
              return (
                <Link key={item.id || idx} to={`/servicios/${slug}`}>
                  <motion.article
                    variants={fadeUp}
                    whileHover={{ y: -6, scale: 1.01 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-primary-400/40 hover:shadow-[0_16px_40px_rgba(56,189,248,0.12)] transition-all h-full cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-500/15 border border-primary-400/30 flex items-center justify-center mb-4">
                      <Icon className="text-primary-300" />
                    </div>
                    <h3 className="text-xl font-semibold">{item.title || item.name || 'Servicio'}</h3>
                    <p className="text-gray-300 mt-3 text-sm leading-relaxed">
                      {item.description || 'Implementación profesional con enfoque de rendimiento y escalabilidad.'}
                    </p>
                  </motion.article>
                </Link>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
