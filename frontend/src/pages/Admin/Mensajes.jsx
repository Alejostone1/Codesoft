import { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import { adminService } from '../../services/api/adminService';
import toast from 'react-hot-toast';

const Mensajes = () => {
  const [loading, setLoading] = useState(true);
  const [mensajes, setMensajes] = useState([]);
  const [selectedMensaje, setSelectedMensaje] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [mensajeToDelete, setMensajeToDelete] = useState(null);
  const [pagination, setPagination] = useState(null);

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'nombre_contacto', label: 'Nombre', sortable: true },
    { key: 'correo', label: 'Correo', sortable: true },
    { key: 'asunto', label: 'Asunto', sortable: true },
    { key: 'tipo_servicio', label: 'Servicio', sortable: true },
    { key: 'estado', label: 'Estado', sortable: true, render: (val) => (
      <span className={`px-2 py-1 rounded text-xs ${
        val === 'respondido' ? 'bg-green-600/20 text-green-400' :
        val === 'leido' ? 'bg-blue-600/20 text-blue-400' :
        val === 'nuevo' ? 'bg-yellow-600/20 text-yellow-400' :
        'bg-gray-600/20 text-gray-400'
      }`}>
        {val}
      </span>
    )},
    { key: 'creado_en', label: 'Creado', sortable: true, render: (val) => new Date(val).toLocaleDateString() },
  ];

  const handleView = (mensaje) => {
    setSelectedMensaje(mensaje);
    setShowModal(true);
  };

  const handleEdit = (mensaje) => {
    setSelectedMensaje(mensaje);
    setShowModal(true);
  };

  const handleDelete = (mensaje) => {
    setMensajeToDelete(mensaje);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await adminService.mensajes.delete(mensajeToDelete.id);
      toast.success('Mensaje eliminado');
      setShowConfirm(false);
      setMensajeToDelete(null);
      loadMensajes();
    } catch (error) {
      toast.error('Error al eliminar mensaje');
    }
  };

  useEffect(() => {
    loadMensajes();
  }, []);

  const loadMensajes = async () => {
    try {
      setLoading(true);
      const response = await adminService.mensajes();
      const data = Array.isArray(response) ? response : response?.data || [];
      setMensajes(data);
    } catch (error) {
      toast.error('Error al cargar mensajes');
      console.error(error);
      setMensajes([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Mensajes de Contacto</h1>
          <p className="text-gray-400">Gestión de mensajes del formulario de contacto</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={mensajes}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Mensajes;
