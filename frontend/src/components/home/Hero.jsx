import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
};

export default function Hero() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.16),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(99,102,241,0.16),transparent_42%)]" />
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-7">
          <motion.p
            variants={item}
            className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-gray-200"
          >
            {t('hero.tagline')}
          </motion.p>

          <motion.h1 variants={item} className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.08]">
            {t('hero.title_part1')} <span className="text-primary-400">{t('hero.title_highlight1')}</span> {t('hero.title_part2')} <span className="text-primary-400">{t('hero.title_highlight2')}</span>
          </motion.h1>

          <motion.p variants={item} className="text-gray-300 text-base md:text-xl max-w-3xl mx-auto leading-relaxed">
            {t('hero.description')}
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center pt-2">
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/login')}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-semibold shadow-[0_12px_30px_rgba(59,130,246,0.28)] transition-all"
            >
              {t('navbar.login')}
            </motion.button>

            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/registro')}
              className="w-full sm:w-auto px-7 py-3 rounded-xl border border-white/20 text-gray-100 hover:border-primary-300 hover:bg-primary-500/10 font-semibold transition-all"
            >
              {t('navbar.register') || 'Crear cuenta'}
            </motion.button>

            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/contacto')}
              className="w-full sm:w-auto px-7 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-[0_12px_30px_rgba(34,211,238,0.22)] transition-all inline-flex items-center justify-center gap-2"
            >
              {t('navbar.get_quote')}
              <FiArrowRight />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
