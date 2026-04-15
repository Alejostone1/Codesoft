import { useState, useEffect } from 'react';
import FormModal from '../../components/admin/FormModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { adminService } from '../../services/api/adminService';
import toast from 'react-hot-toast';

const Configuracion = () => {
  const [loading, setLoading] = useState(true);
  const [configuraciones, setConfiguraciones] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState(null);
  const [configToDelete, setConfigToDelete] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [activeCategory, setActiveCategory] = useState('general');

  const configFields = [
    { name: 'clave', label: 'Clave', type: 'text', required: true, helper: 'Nombre único para la configuración (ej: nombre_sitio)' },
    { name: 'valor', label: 'Valor', type: 'text', required: true },
    { name: 'tipo', label: 'Tipo', type: 'select', required: true, options: [
      { value: 'texto', label: 'Texto' },
      { value: 'numero', label: 'Número' },
      { value: 'booleano', label: 'Booleano' },
      { value: 'json', label: 'JSON' },
      { value: 'imagen', label: 'Imagen' }
    ], defaultValue: 'texto' },
    { name: 'categoria', label: 'Categoría', type: 'select', required: true, options: [
      { value: 'general', label: 'General' },
      { value: 'contacto', label: 'Contacto' },
      { value: 'redes', label: 'Redes Sociales' },
      { value: 'seo', label: 'SEO' },
      { value: 'sistema', label: 'Sistema' }
    ], defaultValue: 'general' },
    { name: 'descripcion', label: 'Descripción', type: 'textarea', rows: 2 }
  ];

  const categoryIcons = {
    general: '⚙️',
    contacto: '📞',
    redes: '🌐',
    seo: '🔍',
    sistema: '💻'
  };

  const categoryColors = {
    general: 'bg-blue-600/20 text-blue-400 border-blue-600/30',
    contacto: 'bg-green-600/20 text-green-400 border-green-600/30',
    redes: 'bg-purple-600/20 text-purple-400 border-purple-600/30',
    seo: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
    sistema: 'bg-red-600/20 text-red-400 border-red-600/30'
  };

  useEffect(() => {
    loadConfiguraciones();
  }, [activeCategory]);

  const loadConfiguraciones = async () => {
    try {
      setLoading(true);
      const params = activeCategory ? { categoria: activeCategory } : {};
      const response = await adminService.configuracion.getAll(params);
      // Asegurar que la respuesta sea un objeto con arrays
      const data = Array.isArray(response) ? {} : (response || {});
      setConfiguraciones(data);
    } catch (error) {
      toast.error('Error al cargar configuraciones');
      console.error(error);
      setConfiguraciones({});
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedConfig(null);
    setShowModal(true);
  };

  const handleView = (config) => {
    setSelectedConfig(config);
    setShowModal(true);
  };

  const handleEdit = (config) => {
    setSelectedConfig(config);
    setShowModal(true);
  };

  const handleDelete = (config) => {
    setConfigToDelete(config);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await adminService.configuracion.delete(configToDelete.id);
      toast.success('Configuración eliminada');
      setShowConfirm(false);
      setConfigToDelete(null);
      loadConfiguraciones();
    } catch (error) {
      toast.error('Error al eliminar configuración');
    }
  };

  const handleSubmit = async (data) => {
    try {
      setSubmitting(true);
      
      if (selectedConfig) {
        await adminService.configuracion.update(selectedConfig.id, data);
        toast.success('Configuración actualizada');
      } else {
        await adminService.configuracion.create(data);
        toast.success('Configuración creada');
      }
      setShowModal(false);
      setSelectedConfig(null);
      loadConfiguraciones();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al guardar configuración');
    } finally {
      setSubmitting(false);
    }
  };

  const renderValor = (config) => {
    switch (config.tipo) {
      case 'booleano':
        return config.valor === 'true' ? '✅ Verdadero' : '❌ Falso';
      case 'numero':
        return config.valor;
      case 'json':
        try {
          const parsed = JSON.parse(config.valor);
          return <code className="text-xs bg-gray-800 px-2 py-1 rounded">{JSON.stringify(parsed)}</code>;
        } catch {
          return config.valor;
        }
      case 'imagen':
        return <span className="text-blue-400">📁 URL de imagen</span>;
      default:
        return config.valor;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Configuración del Sitio</h1>
          <p className="text-gray-400">Gestión de configuraciones del sistema</p>
        </div>
        <button
          onClick={handleCreate}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition"
        >
          + Nueva Configuración
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 flex-wrap">
        {Object.entries(categoryIcons).map(([cat, icon]) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg border transition flex items-center gap-2 ${
              activeCategory === cat
                ? `${categoryColors[cat]}`
                : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750'
            }`}
          >
            <span>{icon}</span>
            <span className="capitalize">{cat}</span>
            {configuraciones[cat] && (
              <span className="text-xs bg-gray-800 px-2 py-0.5 rounded-full">
                {configuraciones[cat].length}
              </span>
            )}
          </button>
        ))}
        <button
          onClick={() => setActiveCategory('')}
          className={`px-4 py-2 rounded-lg border transition ${
            activeCategory === ''
              ? 'bg-gray-700 border-gray-600 text-white'
              : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750'
          }`}
        >
          Todas
        </button>
      </div>

      {/* Configuraciones List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      ) : Object.keys(configuraciones).length === 0 ? (
        <div className="text-center py-12">
          <span className="text-4xl">⚙️</span>
          <p className="text-gray-400 mt-2">No hay configuraciones</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(configuraciones).map(([categoria, configs]) => (
            <div key={categoria} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{categoryIcons[categoria] || '⚙️'}</span>
                <h2 className="text-xl font-semibold text-white capitalize">{categoria}</h2>
                <span className="text-sm text-gray-400">({configs.length})</span>
              </div>
              <div className="space-y-3">
                {Array.isArray(configs) ? configs.map((config) => (
                  <div
                    key={config.id}
                    className="bg-gray-800 rounded-lg p-4 flex items-center justify-between hover:bg-gray-750 transition"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-medium text-white">{config.clave}</p>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          config.tipo === 'booleano' ? 'bg-purple-600/20 text-purple-400' :
                          config.tipo === 'numero' ? 'bg-blue-600/20 text-blue-400' :
                          config.tipo === 'json' ? 'bg-yellow-600/20 text-yellow-400' :
                          'bg-gray-600/20 text-gray-400'
                        }`}>
                          {config.tipo}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400 text-sm">Valor:</span>
                        <span className="text-white text-sm">{renderValor(config)}</span>
                      </div>
                      {config.descripcion && (
                        <p className="text-xs text-gray-500 mt-1">{config.descripcion}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleView(config)}
                        className="p-2 rounded-lg bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 transition"
                        title="Ver detalles"
                      >
                        👁️
                      </button>
                      <button
                        onClick={() => handleEdit(config)}
                        className="p-2 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 transition"
                        title="Editar"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(config)}
                        className="p-2 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/30 transition"
                        title="Eliminar"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                )) : <p className="text-gray-400 text-sm">No hay configuraciones en esta categoría</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FormModal */}
      <FormModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedConfig(null);
        }}
        onSubmit={handleSubmit}
        title={selectedConfig ? 'Editar Configuración' : 'Nueva Configuración'}
        fields={configFields}
        initialData={selectedConfig || { categoria: activeCategory || 'general' }}
        loading={submitting}
      />

      {/* ConfirmDialog */}
      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => {
          setShowConfirm(false);
          setConfigToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Eliminar Configuración"
        message={`¿Estás seguro de que deseas eliminar la configuración "${configToDelete?.clave}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        type="danger"
      />
    </div>
  );
};

export default Configuracion;
