import { useEffect, useState } from 'react';
import Hero from '../../components/home/Hero';
import Projects from '../../components/home/Projects';
import Services from '../../components/home/Services';
import TechStack from '../../components/home/TechStack';
import { publicService } from '../../services/api/publicService';

export default function Home() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await publicService.getProyectos({ limit: 8 });
        setProjects(Array.isArray(response?.data) ? response.data : []);
      } catch (error) {
        console.error('No fue posible cargar proyectos desde backend:', error);
        setProjects([]);
      }
    };

    loadProjects();
  }, []);

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <Hero />
      <Projects projects={projects} />
      <Services />
      <TechStack />
    </main>
  );
}
