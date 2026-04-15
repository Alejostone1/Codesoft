// ============================================
// PÁGINA: About (Nosotros)
// ============================================
// Información de la empresa, historia, valores,
// equipo y por qué elegir CodeSoft.

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useNavigate } from 'react-router-dom'
import { FiTarget, FiEye, FiHeart, FiAward, FiUsers, FiGlobe, FiArrowRight, FiCode, FiZap, FiShield, FiTrendingUp, FiCpu } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import AnimatedCounter from '../../components/ui/AnimatedCounter'
import ParticleBackground from '../../components/ui/ParticleBackground'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
}
const stagger = { visible: { transition: { staggerChildren: 0.15 } } }

// Timeline de la empresa
const timeline = [
  { year: '2020', title: 'Inicios en Pereira', desc: 'Fundamos CodeSoft en Pereira con 3 desarrolladores enfocados en soluciones locales.' },
  { year: '2021', title: 'Primer Proyecto', desc: 'Lanzamos nuestra primera aplicación web para un comercio local en Pereira.' },
  { year: '2022', title: 'Expansión Regional', desc: 'Comenzamos a atender clientes en Manizales y Armenia con soluciones a medida.' },
  { year: '2023', title: 'Equipo Creciente', desc: 'Nuestro equipo crece a 8 profesionales y abrimos oficinas en el centro de Pereira.' },
  { year: '2024', title: 'Transformación Digital', desc: 'Implementamos soluciones de IA y automatización para empresas del Eje Cafetero.' },
  { year: '2025', title: 'Líderes Regionales', desc: 'Consolidados como referentes tecnológicos en Colombia con más de 50 proyectos exitosos.' }
]

// Valores de la empresa
const values = [
  { icon: FiTarget, title: 'Innovación', desc: 'Buscamos constantemente nuevas formas de resolver problemas con tecnología.', color: 'text-blue-400' },
  { icon: FiHeart, title: 'Compromiso', desc: 'Nos involucramos profundamente con cada proyecto y cliente.', color: 'text-pink-400' },
  { icon: FiAward, title: 'Excelencia', desc: 'Cada línea de código refleja nuestros altos estándares de calidad.', color: 'text-yellow-400' },
  { icon: FiUsers, title: 'Colaboración', desc: 'Trabajamos como un equipo unido con nuestros clientes.', color: 'text-green-400' },
  { icon: FiEye, title: 'Transparencia', desc: 'Comunicación clara y honesta en cada etapa del proyecto.', color: 'text-purple-400' },
  { icon: FiGlobe, title: 'Impacto', desc: 'Creamos soluciones que generan un impacto positivo real.', color: 'text-cyan-400' }
]

export default function About() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [valRef, valIn] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [timeRef, timeIn] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div className="bg-gray-950 text-white">
      {/* === HERO === */}
      <section className="relative min-h-[70vh] flex items-center justify-center px-4 pt-24 overflow-hidden">
        <ParticleBackground particleCount={30} />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/20 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6">
            {t('about.hero_title')} <span className="bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent">CodeSoft</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {t('about.hero_description')}
          </motion.p>
        </div>
      </section>

      {/* === MISIÓN Y VISIÓN === */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="p-8 rounded-2xl bg-gray-900/80 border border-gray-800 hover:border-primary-500/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4">
              <FiTarget className="w-6 h-6 text-primary-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">{t('about.mission_title')}</h3>
            <p className="text-gray-400 leading-relaxed">
              {t('about.mission_description')}
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="p-8 rounded-2xl bg-gray-900/80 border border-gray-800 hover:border-cyan-500/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4">
              <FiEye className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">{t('about.vision_title')}</h3>
            <p className="text-gray-400 leading-relaxed">
              {t('about.vision_description')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* === VALORES === */}
      <section ref={valRef} className="py-24 px-4 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" animate={valIn ? 'visible' : 'hidden'} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Lo que nos <span className="bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent">impulsa</span></h2>
          </motion.div>
          <motion.div initial="hidden" animate={valIn ? 'visible' : 'hidden'} variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }}
                className="p-6 rounded-2xl bg-gray-900 border border-gray-800 hover:border-gray-700 transition-all duration-300">
                <v.icon className={`w-8 h-8 ${v.color} mb-4`} />
                <h3 className="text-xl font-semibold mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* === NUESTRA HISTORIA === */}
      <section ref={timeRef} className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" animate={timeIn ? 'visible' : 'hidden'} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestra <span className="bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent">Historia</span></h2>
          </motion.div>
          <div className="relative">
            {/* Línea vertical del timeline */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gray-800" />
            {timeline.map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-start gap-6 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} md:text-${i % 2 === 0 ? 'right' : 'left'}`}>
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary-500 border-2 border-gray-950 z-10" />
                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <span className="text-primary-400 font-mono text-sm">{item.year}</span>
                  <h3 className="text-xl font-bold mt-1 mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === NUESTRAS EXPERTISES === */}
      <section className="py-24 px-4 bg-gradient-to-br from-gray-900/50 to-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestras <span className="bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent">Expertise</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Dominamos las tecnologías más avanzadas para crear soluciones de vanguardia</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FiCode, title: 'Desarrollo Web', desc: 'React, Node.js, Next.js', color: 'from-blue-500 to-cyan-400' },
              { icon: FiCpu, title: 'Inteligencia Artificial', desc: 'Machine Learning, NLP', color: 'from-purple-500 to-pink-400' },
              { icon: FiShield, title: 'Ciberseguridad', desc: 'Protección de datos, Pentesting', color: 'from-green-500 to-emerald-400' },
              { icon: FiZap, title: 'Cloud Computing', desc: 'AWS, Azure, Docker', color: 'from-orange-500 to-red-400' }
            ].map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="group"
              >
                <div className="h-full p-6 rounded-2xl bg-gray-900/80 border border-gray-800 hover:border-gray-700 transition-all duration-300">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <tech.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{tech.title}</h3>
                  <p className="text-gray-400 text-sm">{tech.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === ESTADÍSTICAS === */}
      <section className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros <span className="bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent">Logros</span></h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 5, suffix: '+', label: 'Años transformando empresas' },
              { value: 50, suffix: '+', label: 'Proyectos exitosos' },
              { value: 12, suffix: '+', label: 'Expertos en tecnología' },
              { value: 30, suffix: '+', label: 'Clientes en el Eje Cafetero' }
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800 hover:border-primary-500/30 transition-all duration-300 group-hover:scale-105">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    <AnimatedCounter end={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-sm text-gray-500">{s.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === CTA MEJORADO === */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-cyan-900/20" />
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-primary-600/20 to-cyan-600/20 backdrop-blur-sm rounded-3xl p-12 border border-primary-500/30"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              {t('about.cta_title')}
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              {t('about.cta_description')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/contacto')}
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-500/25"
              >
                <FiTrendingUp className="w-5 h-5" />
                {t('about.cta_button_experts')}
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/servicios')}
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-gray-800/80 border border-gray-700 hover:bg-gray-700/80 transition-all"
              >
                <FiCode className="w-5 h-5" />
                {t('about.cta_button_services')}
              </motion.button>
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 flex items-center justify-center gap-8 text-sm text-gray-400"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>Respuesta en menos de 24h</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                <span>Consulta gratuita</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                <span>Sin compromiso</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
