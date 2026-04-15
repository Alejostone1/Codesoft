// ============================================
// COMPONENTE: AnimatedLogo
// ============================================
// Logo SVG animado de CodeSoft con efectos de hover,
// brillo y rotación sutil. Conserva los colores originales.

import { motion } from 'framer-motion'

const AnimatedLogo = ({ size = 40, showText = true, className = '', textColor = 'white' }) => {
  return (
    <motion.div
      className={`flex items-center gap-3 group cursor-pointer ${className}`}
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {/* Icono del logo - SVG basado en el diseño original */}
      <motion.div
        className="relative"
        initial={{ rotate: 0 }}
        whileHover={{ rotate: 10 }}
        transition={{ type: 'spring', stiffness: 200 }}
      >
        <div
          className="relative flex items-center justify-center"
          style={{ width: size, height: size }}
        >
          {/* Círculo con flechas y código - simplificado del logo original */}
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            {/* Círculo exterior con flechas */}
            <motion.path
              d="M50 8 A42 42 0 0 1 85 30"
              stroke={textColor === 'white' ? "#60A5FA" : "#3B82F6"}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
            />
            <motion.path
              d="M85 30 L78 25 M85 30 L80 37"
              stroke={textColor === 'white' ? "#60A5FA" : "#3B82F6"}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            />
            <motion.path
              d="M50 92 A42 42 0 0 1 15 70"
              stroke={textColor === 'white' ? "#60A5FA" : "#3B82F6"}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.5 }}
            />
            <motion.path
              d="M15 70 L22 75 M15 70 L20 63"
              stroke={textColor === 'white' ? "#60A5FA" : "#3B82F6"}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            />

            {/* Símbolo de código </> en el centro */}
            <motion.path
              d="M38 38 L25 50 L38 62"
              stroke={textColor === 'white' ? "#F3F4F6" : "#1F2937"}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            />
            <motion.path
              d="M62 38 L75 50 L62 62"
              stroke={textColor === 'white' ? "#F3F4F6" : "#1F2937"}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            />
            <motion.path
              d="M55 32 L45 68"
              stroke={textColor === 'white' ? "#9CA3AF" : "#6B7280"}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            />
          </svg>

          {/* Efecto de brillo al hover */}
          <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-tr from-primary-400 to-primary-600 blur-md" />
        </div>
      </motion.div>

      {/* Texto del logo */}
      {showText && (
        <motion.div
          className="flex flex-col"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-xl font-bold tracking-tight">
            <span className={textColor === 'white' ? "text-white" : "text-gray-900 dark:text-white"}>Code</span>
            <span className={textColor === 'white' ? "text-blue-400" : "text-gray-500 dark:text-gray-400"}>Soft</span>
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}

export default AnimatedLogo
