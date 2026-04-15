import { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import FormModal from '../../components/admin/FormModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { adminService } from '../../services/api/adminService';
import toast from 'react-hot-toast';

const Clientes = () => {
  const [loading, setLoading] = useState(true);
  const [clientes, setClientes] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState(null);
  const [clienteToDelete, setClienteToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const clienteFields = [
    { name: 'nombre_completo', label: 'Nombre Completo', type: 'text', required: true },
    { name: 'correo', label: 'Correo Electrónico', type: 'email', required: true },
    { name: 'contrasena', label: 'Contraseña', type: 'password', required: true, helper: 'Mínimo 6 caracteres' },
    { name: 'telefono', label: 'Teléfono', type: 'text' },
    { name: 'nombre_empresa', label: 'Nombre Empresa', type: 'text' },
    { name: 'nit_cedula', label: 'NIT/Cédula', type: 'text' },
    { name: 'ciudad', label: 'Ciudad', type: 'text', defaultValue: 'Pereira' },
    { name: 'sector_empresa', label: 'Sector Empresa', type: 'text' },
  ];

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'nombre_completo', label: 'Nombre', sortable: true },
    { key: 'correo', label: 'Correo', sortable: true },
    { key: 'nombre_empresa', label: 'Empresa', sortable: true },
    { key: 'telefono', label: 'Teléfono' },
    { key: 'ciudad', label: 'Ciudad' },
    { key: 'es_activo', label: 'Estado', sortable: true, render: (val) => (
      <span className={`px-2 py-1 rounded text-xs ${val ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
        {val ? 'Activo' : 'Inactivo'}
      </span>
    )},
    { key: 'creado_en', label: 'Creado', sortable: true, render: (val) => new Date(val).toLocaleDateString() },
  ];

  useEffect(() => {
    loadClientes();
  }, [searchTerm, filterEstado]);

  const loadClientes = async (page = 1) => {
    try {
      setLoading(true);
      const params = { page, limit: 10 };
      if (searchTerm) params.search = searchTerm;
      if (filterEstado) params.estado = filterEstado;
      
      const response = await adminService.clientes.getAll(params);
      setClientes(response.data);
      setPagination(response.pagination);
    } catch (error) {
      toast.error('Error al cargar clientes');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedCliente(null);
    setShowModal(true);
  };

  const handleView = (cliente) => {
    setSelectedCliente(cliente);
    setShowModal(true);
  };

  const handleEdit = (cliente) => {
    setSelectedCliente(cliente);
    setShowModal(true);
  };

  const handleDelete = (cliente) => {
    setClienteToDelete(cliente);
    setShowConfirm(true);
  };

  const handleToggleActive = async (id) => {
    try {
      await adminService.clientes.toggleActive(id);
      toast.success('Estado actualizado');
      loadClientes(pagination?.page || 1);
    } catch (error) {
      toast.error('Error al actualizar estado');
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await adminService.clientes.delete(clienteToDelete.id);
      toast.success('Cliente eliminado');
      setShowConfirm(false);
      setClienteToDelete(null);
      loadClientes(pagination?.page || 1);
    } catch (error) {
      toast.error('Error al eliminar cliente');
    }
  };

  const handleSubmit = async (data) => {
    try {
      setSubmitting(true);
      if (selectedCliente) {
        await adminService.clientes.update(selectedCliente.id, data);
        toast.success('Cliente actualizado');
      } else {
        await adminService.clientes.create(data);
        toast.success('Cliente creado');
      }
      setShowModal(false);
      setSelectedCliente(null);
      loadClientes(pagination?.page || 1);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al guardar cliente');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Clientes</h1>
          <p className="text-gray-400">Gestión de clientes del sistema</p>
        </div>
        <button
          onClick={handleCreate}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition"
        >
          + Nuevo Cliente
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex gap-4">
        <input
          type="text"
          placeholder="Buscar por nombre, correo o empresa..."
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
      </div>

      {/* DataTable */}
      <DataTable
        columns={columns}
        data={clientes}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onToggleActive={handleToggleActive}
        pagination={pagination}
        onPageChange={loadClientes}
      />

      {/* FormModal */}
      <FormModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedCliente(null);
        }}
        onSubmit={handleSubmit}
        title={selectedCliente ? 'Editar Cliente' : 'Nuevo Cliente'}
        fields={clienteFields}
        initialData={selectedCliente || {}}
        loading={submitting}
      />

      {/* ConfirmDialog */}
      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => {
          setShowConfirm(false);
          setClienteToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Eliminar Cliente"
        message={`¿Estás seguro de que deseas eliminar a ${clienteToDelete?.nombre_completo}? Esta acción desactivará el cliente.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        type="danger"
      />
    </div>
  );
};

export default Clientes;
