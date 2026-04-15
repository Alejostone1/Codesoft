import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import apiClient from '../../services/api/client';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.42 } }
};

const backendUploadsBase = 'http://localhost:5000/uploads/tecnologias';

const CDN_ICON_BY_NAME = {
  'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Express': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'MySQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  'PostgreSQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  'MongoDB': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'Firebase': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  'Docker': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  'AWS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
  'Git': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  'Figma': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
  'React Native': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Flutter': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg'
};

const resolveLogoSrc = (item) => {
  const logoUrl = item?.logo_url;
  const techName = item?.nombre || item?.tecnologia || '';

  // 1) Si DB trae URL absoluta, usarla
  if (logoUrl && /^https?:\/\//i.test(logoUrl)) return logoUrl;

  // 2) Si DB trae ruta relativa (uploads), usar backend
  if (logoUrl) return `${backendUploadsBase}/${logoUrl}`;

  // 3) Fallback robusto por nombre de tecnología (CDN)
  return CDN_ICON_BY_NAME[techName] || '';
};

export default function TechStack() {
  const [loading, setLoading] = useState(true);
  const [stack, setStack] = useState([]);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.18 });

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await apiClient.get('/tecnologias', { params: { limit: 20 } });
        setStack(Array.isArray(data?.data) ? data.data : []);
      } catch (error) {
        console.error('Error cargando tecnologías:', error);
        setStack([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section className="pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-8"
        >
          <h2 className="text-3xl md:text-5xl font-semibold">Tecnologías</h2>
          <p className="text-gray-300 mt-3 text-lg">Stack técnico real conectado con tu backend.</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-20 rounded-lg bg-white/5 border border-white/10 animate-pulse" />
            ))}
          </div>
        ) : (
          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3"
          >
            {stack.map((item, idx) => {
              const logoSrc = resolveLogoSrc(item);
              return (
                <motion.div
                  key={item.id || idx}
                  variants={fadeUp}
                  whileHover={{ y: -3, scale: 1.02 }}
                  className="px-3 py-3 rounded-lg border border-white/10 bg-white/5 text-center text-sm text-gray-200 hover:border-primary-400/40 transition flex flex-col items-center gap-2"
                >
                  {logoSrc ? (
                    <img
                      src={logoSrc}
                      alt={item.nombre || 'Logo tecnología'}
                      className="w-8 h-8 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-md bg-white/10" />
                  )}
                  <span>{item.nombre || item.tecnologia || 'Tech'}</span>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
