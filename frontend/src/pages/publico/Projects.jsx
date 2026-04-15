// ============================================
// PÁGINA: Projects (Proyectos)
// ============================================
// Muestra el portafolio de proyectos de CodeSoft

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiExternalLink, FiGithub, FiCalendar, FiTag, FiLoader, FiAlertCircle } from 'react-icons/fi'
import { publicService } from '../../services/api/publicService'

const Projects = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true)
        const response = await publicService.getProyectos()
        setProjects(response.data || [])
        setError(null)
      } catch (err) {
        console.error('Error fetching projects:', err)
        setError('No se pudieron cargar los proyectos. Por favor, intenta más tarde.')
        setProjects([])
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <FiLoader className="animate-spin text-4xl text-blue-400 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">Cargando proyectos...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-950 text-white pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <FiAlertCircle className="text-4xl text-red-400 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Nuestros Proyectos
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Descubre algunos de los proyectos en los que hemos trabajado, 
            demostrando nuestra experiencia y compromiso con la excelencia.
          </p>
        </motion.div>

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          >
            {projects.map((project, index) => (
              <ProjectCard key={project.id || index} project={project} variants={itemVariants} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-12 max-w-2xl mx-auto border border-gray-800">
              <h3 className="text-2xl font-semibold text-white mb-4">
                No hay proyectos disponibles
              </h3>
              <p className="text-gray-400 mb-8">
                Pronto estaremos compartiendo nuestros proyectos más recientes. 
                Mientras tanto, ¡contáctanos para hablar sobre tu próximo proyecto!
              </p>
              <a
                href="/contacto"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Contactar
                <FiExternalLink size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

const ProjectCard = ({ project, variants }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  // Parse technologies from string or array
  const parseTecnologias = (tecnologias) => {
    if (!tecnologias) return []
    if (typeof tecnologias === 'string') {
      try {
        return JSON.parse(tecnologias)
      } catch {
        // If it's a comma-separated string
        return tecnologias.split(',').map(t => t.trim()).filter(t => t)
      }
    }
    if (Array.isArray(tecnologias)) {
      return tecnologias
    }
    return []
  }

  const tecnologiasArray = parseTecnologias(project.tecnologias)
  const categoria = project.categoria || project.tipo || 'default'

  const categoryColors = {
    'ecommerce': 'from-emerald-500/20 to-emerald-600/20 border-emerald-500/30',
    'web': 'from-blue-500/20 to-blue-600/20 border-blue-500/30',
    'movil': 'from-purple-500/20 to-purple-600/20 border-purple-500/30',
    'sistema': 'from-orange-500/20 to-orange-600/20 border-orange-500/30',
    'default': 'from-gray-500/20 to-gray-600/20 border-gray-500/30'
  }

  const colorClass = categoryColors[categoria] || categoryColors.default

  return (
    <motion.div
      ref={ref}
      variants={variants}
      className="group bg-gray-900/80 backdrop-blur-xl rounded-2xl overflow-hidden border border-gray-800 hover:border-blue-500/30 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(59,130,246,0.15)]"
    >
      {/* Project Image */}
      <div className="relative h-56 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 overflow-hidden">
        {project.imagen ? (
          <img
            src={project.imagen}
            alt={project.titulo || project.nombre}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-blue-500/20">
              <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
          </div>
        )}
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-transparent" />
        
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1.5 rounded-full text-xs font-medium text-white/90 backdrop-blur-sm border ${colorClass}`}>
            {categoria.charAt(0).toUpperCase() + categoria.slice(1)}
          </span>
        </div>

        {/* Status indicator */}
        <div className="absolute top-4 right-4">
          <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
          {project.titulo || project.nombre || 'Proyecto sin nombre'}
        </h3>
        
        <p className="text-gray-300 leading-relaxed text-sm line-clamp-3">
          {project.descripcion || 'No hay descripción disponible para este proyecto.'}
        </p>

        {/* Technologies */}
        {tecnologiasArray.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tecnologiasArray.slice(0, 4).map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-full border border-blue-500/20"
              >
                {tech}
              </span>
            ))}
            {tecnologiasArray.length > 4 && (
              <span className="px-3 py-1 bg-gray-700/50 text-gray-400 text-xs rounded-full">
                +{tecnologiasArray.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Metadata */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          {project.anio && (
            <div className="flex flex-col">
              <span className="text-xs text-gray-500">Año</span>
              <span className="text-sm font-semibold text-white">{project.anio}</span>
            </div>
          )}
          {project.duracion && (
            <div className="flex flex-col text-right">
              <span className="text-xs text-gray-500">Duración</span>
              <span className="text-sm font-semibold text-white">{project.duracion}</span>
            </div>
          )}
        </div>

        {/* Action indicator */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-gray-500 group-hover:text-blue-400 transition-colors">
            Ver detalles
          </span>
          {project.url_proyecto ? (
            <a
              href={project.url_proyecto}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500 group-hover:scale-110 transition-all"
            >
              <svg className="w-4 h-4 text-blue-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          ) : (
            <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500 group-hover:scale-110 transition-all">
              <svg className="w-4 h-4 text-blue-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default Projects
