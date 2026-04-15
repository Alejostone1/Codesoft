import { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import { adminService } from '../../services/api/adminService';
import toast from 'react-hot-toast';

const Proyectos = () => {
  const [loading, setLoading] = useState(true);
  const [proyectos, setProyectos] = useState([]);
  const [selectedProyecto, setSelectedProyecto] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [proyectoToDelete, setProyectoToDelete] = useState(null);
  const [pagination, setPagination] = useState(null);

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'titulo', label: 'Título', sortable: true },
    { key: 'cliente_nombre', label: 'Cliente', sortable: true },
    { key: 'estado', label: 'Estado', sortable: true, render: (val) => (
      <span className={`px-2 py-1 rounded text-xs ${
        val === 'entregado' ? 'bg-green-600/20 text-green-400' :
        val === 'en_desarrollo' ? 'bg-blue-600/20 text-blue-400' :
        val === 'en_revision' ? 'bg-yellow-600/20 text-yellow-400' :
        'bg-gray-600/20 text-gray-400'
      }`}>
        {val}
      </span>
    )},
    { key: 'avance', label: 'Avance', sortable: true, render: (val) => `${val}%` },
    { key: 'creado_en', label: 'Creado', sortable: true, render: (val) => new Date(val).toLocaleDateString() },
  ];

  const handleView = (proyecto) => {
    setSelectedProyecto(proyecto);
    setShowModal(true);
  };

  const handleEdit = (proyecto) => {
    setSelectedProyecto(proyecto);
    setShowModal(true);
  };

  const handleDelete = (proyecto) => {
    setProyectoToDelete(proyecto);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await adminService.proyectos.delete(proyectoToDelete.id);
      toast.success('Proyecto eliminado');
      setShowConfirm(false);
      setProyectoToDelete(null);
      loadProyectos();
    } catch (error) {
      toast.error('Error al eliminar proyecto');
    }
  };

  useEffect(() => {
    loadProyectos();
  }, []);

  const loadProyectos = async () => {
    try {
      setLoading(true);
      const response = await adminService.proyectos();
      const data = Array.isArray(response) ? response : response?.data || [];
      setProyectos(data);
    } catch (error) {
      toast.error('Error al cargar proyectos');
      console.error(error);
      setProyectos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Proyectos</h1>
          <p className="text-gray-400">Gestión de proyectos del sistema</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition">
          + Nuevo Proyecto
        </button>
      </div>

      <DataTable
        columns={columns}
        data={proyectos}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Proyectos;
