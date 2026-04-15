import { motion } from 'framer-motion';

const fallbackImage = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80';

const categoryColors = {
  'ecommerce': 'from-emerald-500/20 to-emerald-600/20 border-emerald-500/30',
  'web': 'from-blue-500/20 to-blue-600/20 border-blue-500/30',
  'movil': 'from-purple-500/20 to-purple-600/20 border-purple-500/30',
  'sistema': 'from-orange-500/20 to-orange-600/20 border-orange-500/30',
  'default': 'from-gray-500/20 to-gray-600/20 border-gray-500/30'
};

export default function ProjectCard({ project, index = 0 }) {
  const title = project?.nombre || project?.titulo || 'Proyecto';
  const description =
    project?.descripcion_corta ||
    project?.descripcion ||
    'Solución digital desarrollada con arquitectura escalable y enfoque de negocio.';
  const image = project?.imagen_url || project?.image || fallbackImage;
  const categoria = project?.categoria || project?.tipo || 'default';
  const estado = project?.estado || 'activo';
  const precioDesde = project?.precio_desde;
  const duracion = project?.duracion_est;

  const colorClass = categoryColors[categoria] || categoryColors.default;

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group rounded-2xl overflow-hidden border border-white/10 bg-gray-900/80 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.35)] hover:shadow-[0_18px_45px_rgba(14,165,233,0.16)] transition-all duration-300"
    >
      {/* Image section with gradient overlay */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          onError={(e) => {
            e.currentTarget.src = fallbackImage;
          }}
        />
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

      {/* Content section */}
      <div className="p-6 space-y-4">
        {/* Title */}
        <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-300 leading-relaxed text-sm line-clamp-3">
          {description}
        </p>

        {/* Metadata */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          {precioDesde && (
            <div className="flex flex-col">
              <span className="text-xs text-gray-500">Desde</span>
              <span className="text-sm font-semibold text-white">
                ${new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(precioDesde)}
              </span>
            </div>
          )}
          {duracion && (
            <div className="flex flex-col text-right">
              <span className="text-xs text-gray-500">Duración</span>
              <span className="text-sm font-semibold text-white">{duracion}</span>
            </div>
          )}
        </div>

        {/* Action indicator */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-gray-500 group-hover:text-blue-400 transition-colors">
            Ver detalles
          </span>
          <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500 group-hover:scale-110 transition-all">
            <svg className="w-4 h-4 text-blue-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
