import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslation } from 'react-i18next';
import ProjectCard from './ProjectCard';

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

export default function Projects({ projects = [] }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.14 });
  const { t } = useTranslation();

  return (
    <section id="proyectos" className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
            {t('projects.title')}
          </h2>
          <p className="text-gray-300 mt-4 text-lg">
            {t('projects.description')}
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {projects.slice(0, 4).map((project, idx) => (
            <ProjectCard key={project?.id || idx} project={project} index={idx} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
