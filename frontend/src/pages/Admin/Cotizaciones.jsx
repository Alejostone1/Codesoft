import { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import FormModal from '../../components/admin/FormModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { adminService } from '../../services/api/adminService';
import toast from 'react-hot-toast';

const Cotizaciones = () => {
  const [loading, setLoading] = useState(true);
  const [cotizaciones, setCotizaciones] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedCotizacion, setSelectedCotizacion] = useState(null);
  const [cotizacionToDelete, setCotizacionToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const cotizacionFields = [
    { name: 'numero_cotizacion', label: 'Número Cotización', type: 'text', helper: 'Ej: COT-2026-0001 (se genera automáticamente)' },
    { name: 'cliente_id', label: 'ID Cliente', type: 'number', helper: 'Opcional - ID del cliente registrado' },
    { name: 'nombre_solicitante', label: 'Nombre Solicitante', type: 'text', required: true },
    { name: 'correo_solicitante', label: 'Correo Solicitante', type: 'email', required: true },
    { name: 'telefono_solicitante', label: 'Teléfono', type: 'text' },
    { name: 'empresa_solicitante', label: 'Empresa', type: 'text' },
    { name: 'descripcion', label: 'Descripción', type: 'textarea', rows: 3, required: true },
    { name: 'tipo_servicio', label: 'Tipo de Servicio', type: 'text' },
    { name: 'descuento_pct', label: 'Descuento %', type: 'number', step: 0.1, defaultValue: 0 },
    { name: 'validez_dias', label: 'Validez (días)', type: 'number', defaultValue: 30 },
    { name: 'notas', label: 'Notas', type: 'textarea', rows: 2 },
    { name: 'estado', label: 'Estado', type: 'select', options: [
      { value: 'recibida', label: 'Recibida' },
      { value: 'en_revision', label: 'En Revisión' },
      { value: 'enviada', label: 'Enviada' },
      { value: 'aprobada', label: 'Aprobada' },
      { value: 'rechazada', label: 'Rechazada' },
      { value: 'vencida', label: 'Vencida' }
    ], defaultValue: 'recibida' },
  ];

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'numero_cotizacion', label: 'Número', sortable: true },
    { key: 'nombre_solicitante', label: 'Solicitante', sortable: true },
    { key: 'empresa_solicitante', label: 'Empresa', sortable: true },
    { key: 'total', label: 'Total', sortable: true, render: (val) => val ? `$${Number(val).toLocaleString()}` : '$0' },
    { key: 'estado', label: 'Estado', sortable: true, render: (val) => (
      <span className={`px-2 py-1 rounded text-xs font-medium ${
        val === 'aprobada' ? 'bg-green-600/20 text-green-400' :
        val === 'enviada' ? 'bg-blue-600/20 text-blue-400' :
        val === 'en_revision' ? 'bg-purple-600/20 text-purple-400' :
        val === 'recibida' ? 'bg-yellow-600/20 text-yellow-400' :
        val === 'rechazada' ? 'bg-red-600/20 text-red-400' :
        'bg-gray-600/20 text-gray-400'
      }`}>
        {val}
      </span>
    )},
    { key: '_count', label: 'Detalles', sortable: false, render: (val) => val?.detalles || 0 },
    { key: 'creado_en', label: 'Creado', sortable: true, render: (val) => new Date(val).toLocaleDateString() },
  ];

  useEffect(() => {
    loadCotizaciones();
  }, [searchTerm, filterEstado]);

  const loadCotizaciones = async (page = 1) => {
    try {
      setLoading(true);
      const params = { page, limit: 10 };
      if (searchTerm) params.search = searchTerm;
      if (filterEstado) params.estado = filterEstado;
      
      const response = await adminService.cotizaciones.getAll(params);
      setCotizaciones(response.data || []);
      setPagination(response.pagination);
    } catch (error) {
      toast.error('Error al cargar cotizaciones');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedCotizacion(null);
    setShowModal(true);
  };

  const handleView = (cotizacion) => {
    setSelectedCotizacion(cotizacion);
    setShowModal(true);
  };

  const handleEdit = (cotizacion) => {
    setSelectedCotizacion(cotizacion);
    setShowModal(true);
  };

  const handleDelete = (cotizacion) => {
    setCotizacionToDelete(cotizacion);
    setShowConfirm(true);
  };

  const handleUpdateEstado = async (id, estado) => {
    try {
      await adminService.cotizaciones.updateEstado(id, estado);
      toast.success('Estado actualizado');
      loadCotizaciones(pagination?.page || 1);
    } catch (error) {
      toast.error('Error al actualizar estado');
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await adminService.cotizaciones.delete(cotizacionToDelete.id);
      toast.success('Cotización eliminada');
      setShowConfirm(false);
      setCotizacionToDelete(null);
      loadCotizaciones(pagination?.page || 1);
    } catch (error) {
      toast.error('Error al eliminar cotización');
    }
  };

  const handleSubmit = async (data) => {
    try {
      setSubmitting(true);
      // Por ahora enviamos solo los datos básicos, sin detalles
      const cotizacionData = {
        ...data,
        detalles: [] // Se implementará gestión de detalles en versión mejorada
      };
      
      if (selectedCotizacion) {
        await adminService.cotizaciones.update(selectedCotizacion.id, cotizacionData);
        toast.success('Cotización actualizada');
      } else {
        await adminService.cotizaciones.create(cotizacionData);
        toast.success('Cotización creada');
      }
      setShowModal(false);
      setSelectedCotizacion(null);
      loadCotizaciones(pagination?.page || 1);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al guardar cotización');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Cotizaciones</h1>
          <p className="text-gray-400">Gestión de cotizaciones del sistema</p>
        </div>
        <button
          onClick={handleCreate}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition"
        >
          + Nueva Cotización
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex gap-4">
        <input
          type="text"
          placeholder="Buscar por número, nombre o empresa..."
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
          <option value="recibida">Recibida</option>
          <option value="en_revision">En Revisión</option>
          <option value="enviada">Enviada</option>
          <option value="aprobada">Aprobada</option>
          <option value="rechazada">Rechazada</option>
          <option value="vencida">Vencida</option>
        </select>
      </div>

      {/* DataTable */}
      <DataTable
        columns={columns}
        data={cotizaciones}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        pagination={pagination}
        onPageChange={loadCotizaciones}
      />

      {/* FormModal */}
      <FormModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedCotizacion(null);
        }}
        onSubmit={handleSubmit}
        title={selectedCotizacion ? 'Editar Cotización' : 'Nueva Cotización'}
        fields={cotizacionFields}
        initialData={selectedCotizacion || {}}
        loading={submitting}
      />

      {/* ConfirmDialog */}
      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => {
          setShowConfirm(false);
          setCotizacionToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Eliminar Cotización"
        message={`¿Estás seguro de que deseas eliminar la cotización ${cotizacionToDelete?.numero_cotizacion}? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        type="danger"
      />
    </div>
  );
};

export default Cotizaciones;
