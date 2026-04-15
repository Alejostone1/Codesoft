import { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import FormModal from '../../components/admin/FormModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { adminService } from '../../services/api/adminService';
import toast from 'react-hot-toast';

const Servicios = () => {
  const [loading, setLoading] = useState(true);
  const [servicios, setServicios] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedServicio, setSelectedServicio] = useState(null);
  const [servicioToDelete, setServicioToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('');
  const [filterDestacado, setFilterDestacado] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const servicioFields = [
    { name: 'titulo', label: 'Título', type: 'text', required: true },
    { name: 'slug', label: 'Slug (URL)', type: 'text', helper: 'Se genera automáticamente desde el título' },
    { name: 'descripcion', label: 'Descripción', type: 'textarea', rows: 4, required: true },
    { name: 'precio_desde', label: 'Precio Desde', type: 'number', step: 0.01, helper: 'En COP' },
    { name: 'duracion_est', label: 'Duración Estimada', type: 'text', helper: 'Ej: 4-8 semanas' },
    { name: 'orden', label: 'Orden', type: 'number', defaultValue: 0, helper: 'Menor número aparece primero' },
    { name: 'es_destacado', label: 'Destacado', type: 'checkbox', helper: 'Mostrar en sección destacada' },
    { name: 'es_activo', label: 'Activo', type: 'checkbox', helper: 'Visible en el sitio web' },
  ];

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'titulo', label: 'Título', sortable: true },
    { key: 'slug', label: 'Slug', sortable: true },
    { key: 'precio_desde', label: 'Precio Desde', sortable: true, render: (val) => val ? `$${Number(val).toLocaleString()}` : '-' },
    { key: 'duracion_est', label: 'Duración' },
    { key: 'orden', label: 'Orden', sortable: true },
    { key: 'es_destacado', label: 'Destacado', sortable: true, render: (val) => (
      <span className={`px-2 py-1 rounded text-xs ${val ? 'bg-yellow-600/20 text-yellow-400' : 'bg-gray-600/20 text-gray-400'}`}>
        {val ? '⭐ Sí' : 'No'}
      </span>
    )},
    { key: 'es_activo', label: 'Estado', sortable: true, render: (val) => (
      <span className={`px-2 py-1 rounded text-xs ${val ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
        {val ? 'Activo' : 'Inactivo'}
      </span>
    )},
    { key: '_count', label: 'Proyectos', sortable: false, render: (val) => val?.proyectos || 0 },
    { key: 'creado_en', label: 'Creado', sortable: true, render: (val) => new Date(val).toLocaleDateString() },
  ];

  useEffect(() => {
    loadServicios();
  }, [searchTerm, filterEstado, filterDestacado]);

  const loadServicios = async (page = 1) => {
    try {
      setLoading(true);
      const params = { page, limit: 10 };
      if (searchTerm) params.search = searchTerm;
      if (filterEstado) params.estado = filterEstado;
      if (filterDestacado) params.destacado = filterDestacado;
      
      const response = await adminService.servicios.getAll(params);
      setServicios(response.data);
      setPagination(response.pagination);
    } catch (error) {
      toast.error('Error al cargar servicios');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedServicio(null);
    setShowModal(true);
  };

  const handleView = (servicio) => {
    setSelectedServicio(servicio);
    setShowModal(true);
  };

  const handleEdit = (servicio) => {
    setSelectedServicio(servicio);
    setShowModal(true);
  };

  const handleDelete = (servicio) => {
    setServicioToDelete(servicio);
    setShowConfirm(true);
  };

  const handleToggleActive = async (id) => {
    try {
      await adminService.servicios.toggleActive(id);
      toast.success('Estado actualizado');
      loadServicios(pagination?.page || 1);
    } catch (error) {
      toast.error('Error al actualizar estado');
    }
  };

  const handleToggleFeatured = async (id) => {
    try {
      await adminService.servicios.toggleFeatured(id);
      toast.success('Destacado actualizado');
      loadServicios(pagination?.page || 1);
    } catch (error) {
      toast.error('Error al actualizar destacado');
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await adminService.servicios.delete(servicioToDelete.id);
      toast.success('Servicio eliminado');
      setShowConfirm(false);
      setServicioToDelete(null);
      loadServicios(pagination?.page || 1);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al eliminar servicio');
    }
  };

  const handleSubmit = async (data) => {
    try {
      setSubmitting(true);
      if (selectedServicio) {
        await adminService.servicios.update(selectedServicio.id, data);
        toast.success('Servicio actualizado');
      } else {
        await adminService.servicios.create(data);
        toast.success('Servicio creado');
      }
      setShowModal(false);
      setSelectedServicio(null);
      loadServicios(pagination?.page || 1);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al guardar servicio');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Servicios</h1>
          <p className="text-gray-400">Gestión de servicios del sistema</p>
        </div>
        <button
          onClick={handleCreate}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition"
        >
          + Nuevo Servicio
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex gap-4">
        <input
          type="text"
          placeholder="Buscar por título o descripción..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
        />
        <select
          value={filterEstado}
          onChange={(e) => setFilterEstado(e.target.value)}
          className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
        >
          <option value="">Todos los estados</option>
          <option value="activo">Activos</option>
          <option value="inactivo">Inactivos</option>
        </select>
        <select
          value={filterDestacado}
          onChange={(e) => setFilterDestacado(e.target.value)}
          className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
        >
          <option value="">Todos</option>
          <option value="destacado">Destacados</option>
          <option value="no-destacado">No destacados</option>
        </select>
      </div>

      {/* DataTable */}
      <DataTable
        columns={columns}
        data={servicios}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onToggleActive={handleToggleActive}
        pagination={pagination}
        onPageChange={loadServicios}
      />

      {/* FormModal */}
      <FormModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedServicio(null);
        }}
        onSubmit={handleSubmit}
        title={selectedServicio ? 'Editar Servicio' : 'Nuevo Servicio'}
        fields={servicioFields}
        initialData={selectedServicio || {}}
        loading={submitting}
      />

      {/* ConfirmDialog */}
      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => {
          setShowConfirm(false);
          setServicioToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Eliminar Servicio"
        message={`¿Estás seguro de que deseas eliminar el servicio "${servicioToDelete?.titulo}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        type="danger"
      />
    </div>
  );
};

export default Servicios;
