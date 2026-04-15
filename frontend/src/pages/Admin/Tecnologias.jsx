import { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import FormModal from '../../components/admin/FormModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { adminService } from '../../services/api/adminService';
import toast from 'react-hot-toast';

const Tecnologias = () => {
  const [loading, setLoading] = useState(true);
  const [tecnologias, setTecnologias] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedTecnologia, setSelectedTecnologia] = useState(null);
  const [tecnologiaToDelete, setTecnologiaToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategoria, setFilterCategoria] = useState('');
  const [submitting, setSubmitting] = useState(false);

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
    'GitHub': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    'Figma': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    'React Native': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    'Flutter': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg'
  };

  const resolveLogoSrc = (item) => {
    const logoUrl = item?.logo_url;
    const techName = item?.nombre || '';

    // 1) Si DB trae URL absoluta, usarla
    if (logoUrl && /^https?:\/\//i.test(logoUrl)) return logoUrl;

    // 2) Fallback por nombre de tecnología (CDN)
    return CDN_ICON_BY_NAME[techName] || '';
  };

  const tecnologiaFields = [
    { name: 'nombre', label: 'Nombre', type: 'text', required: true, helper: 'Ej: React, Node.js, Python' },
    { name: 'categoria', label: 'Categoría', type: 'select', required: true, options: [
      { value: 'frontend', label: 'Frontend' },
      { value: 'backend', label: 'Backend' },
      { value: 'base_datos', label: 'Base de Datos' },
      { value: 'devops', label: 'DevOps' },
      { value: 'nube', label: 'Nube' },
      { value: 'herramientas', label: 'Herramientas' },
      { value: 'movil', label: 'Móvil' }
    ] },
    { name: 'nivel', label: 'Nivel (1-5)', type: 'number', required: true, min: 1, max: 5, helper: '1=Básico, 5=Experto' },
    { name: 'orden', label: 'Orden', type: 'number', required: true, default: 0, helper: 'Orden de visualización' },
    { name: 'logo_url', label: 'URL del Logo', type: 'text', helper: 'Deja vacío para usar icono automático por nombre (React, GitHub, etc.)' },
    { name: 'es_activo', label: 'Activo', type: 'checkbox', default: true }
  ];

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'nombre', label: 'Nombre', sortable: true },
    { key: 'logo_url', label: 'Logo', render: (val, row) => {
      const logoSrc = resolveLogoSrc(row);
      return logoSrc ? (
        <img src={logoSrc} alt={row.nombre} className="w-8 h-8 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
      ) : <span className="text-gray-500">-</span>;
    }},
    { key: 'categoria', label: 'Categoría', sortable: true, render: (val) => (
      <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${
        val === 'frontend' ? 'bg-blue-600/20 text-blue-400' :
        val === 'backend' ? 'bg-green-600/20 text-green-400' :
        val === 'base_datos' ? 'bg-purple-600/20 text-purple-400' :
        val === 'devops' ? 'bg-orange-600/20 text-orange-400' :
        val === 'nube' ? 'bg-cyan-600/20 text-cyan-400' :
        val === 'herramientas' ? 'bg-pink-600/20 text-pink-400' :
        'bg-gray-600/20 text-gray-400'
      }`}>
        {val}
      </span>
    )},
    { key: 'nivel', label: 'Nivel', sortable: true, render: (val) => (
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className={`w-2 h-2 rounded-full ${
                n <= val ? 'bg-green-500' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-gray-400">({val}/5)</span>
      </div>
    )},
    { key: 'orden', label: 'Orden', sortable: true },
    { key: 'es_activo', label: 'Estado', sortable: true, render: (val) => (
      <span className={`px-2 py-1 rounded text-xs font-medium ${
        val ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'
      }`}>
        {val ? 'Activo' : 'Inactivo'}
      </span>
    )}
  ];

  useEffect(() => {
    loadTecnologias();
  }, [searchTerm, filterCategoria]);

  const loadTecnologias = async (page = 1) => {
    try {
      setLoading(true);
      const params = { page, limit: 10 };
      if (searchTerm) params.search = searchTerm;
      if (filterCategoria) params.categoria = filterCategoria;
      
      const response = await adminService.tecnologias.getAll(params);
      console.log('DEBUG - Response from adminService:', response);
      console.log('DEBUG - response.data:', response?.data);
      console.log('DEBUG - response.pagination:', response?.pagination);
      setTecnologias(response?.data || []);
      setPagination(response?.pagination || null);
    } catch (error) {
      toast.error('Error al cargar tecnologías');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedTecnologia(null);
    setShowModal(true);
  };

  const handleView = (tecnologia) => {
    setSelectedTecnologia(tecnologia);
    setShowModal(true);
  };

  const handleEdit = (tecnologia) => {
    setSelectedTecnologia(tecnologia);
    setShowModal(true);
  };

  const handleDelete = (tecnologia) => {
    setTecnologiaToDelete(tecnologia);
    setShowConfirm(true);
  };

  const handleToggleActive = async (tecnologia) => {
    try {
      await adminService.tecnologias.toggleActive(tecnologia.id);
      toast.success('Estado actualizado');
      loadTecnologias(pagination?.page || 1);
    } catch (error) {
      toast.error('Error al actualizar estado');
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await adminService.tecnologias.delete(tecnologiaToDelete.id);
      toast.success('Tecnología eliminada');
      setShowConfirm(false);
      setTecnologiaToDelete(null);
      loadTecnologias(pagination?.page || 1);
    } catch (error) {
      toast.error('Error al eliminar tecnología');
    }
  };

  const handleSubmit = async (data) => {
    try {
      setSubmitting(true);
      
      if (selectedTecnologia) {
        await adminService.tecnologias.update(selectedTecnologia.id, data);
        toast.success('Tecnología actualizada');
      } else {
        await adminService.tecnologias.create(data);
        toast.success('Tecnología creada');
      }
      setShowModal(false);
      setSelectedTecnologia(null);
      loadTecnologias(pagination?.page || 1);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al guardar tecnología');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Tecnologías</h1>
          <p className="text-gray-400">Gestión de tecnologías y stack técnico</p>
        </div>
        <button
          onClick={handleCreate}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition"
        >
          + Nueva Tecnología
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex gap-4">
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
        />
        <select
          value={filterCategoria}
          onChange={(e) => setFilterCategoria(e.target.value)}
          className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
        >
          <option value="">Todas las categorías</option>
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
          <option value="base_datos">Base de Datos</option>
          <option value="devops">DevOps</option>
          <option value="nube">Nube</option>
          <option value="herramientas">Herramientas</option>
          <option value="movil">Móvil</option>
        </select>
      </div>

      {/* DataTable */}
      <DataTable
        columns={columns}
        data={tecnologias}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onToggle={handleToggleActive}
        pagination={pagination}
        onPageChange={loadTecnologias}
      />

      {/* FormModal */}
      <FormModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedTecnologia(null);
        }}
        onSubmit={handleSubmit}
        title={selectedTecnologia ? 'Editar Tecnología' : 'Nueva Tecnología'}
        fields={tecnologiaFields}
        initialData={selectedTecnologia || { nivel: 5, es_activo: true }}
        loading={submitting}
      />

      {/* ConfirmDialog */}
      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => {
          setShowConfirm(false);
          setTecnologiaToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Eliminar Tecnología"
        message={`¿Estás seguro de que deseas eliminar la tecnología "${tecnologiaToDelete?.nombre}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        type="danger"
      />
    </div>
  );
};

export default Tecnologias;
