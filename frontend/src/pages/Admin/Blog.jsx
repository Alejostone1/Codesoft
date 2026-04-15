import { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import FormModal from '../../components/admin/FormModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { adminService } from '../../services/api/adminService';
import toast from 'react-hot-toast';

const Blog = () => {
  const [loading, setLoading] = useState(true);
  const [entradas, setEntradas] = useState([]);
  const [selectedEntrada, setSelectedEntrada] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [entradaToDelete, setEntradaToDelete] = useState(null);
  const [pagination, setPagination] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = () => {
    setSelectedEntrada(null);
    setShowModal(true);
  };

  const handleView = (entrada) => {
    setSelectedEntrada(entrada);
    setShowModal(true);
  };

  const handleEdit = (entrada) => {
    setSelectedEntrada(entrada);
    setShowModal(true);
  };

  const handleDelete = (entrada) => {
    setEntradaToDelete(entrada);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await adminService.blog.delete(entradaToDelete.id);
      toast.success('Entrada eliminada');
      setShowConfirm(false);
      setEntradaToDelete(null);
      loadBlog();
    } catch (error) {
      toast.error('Error al eliminar entrada');
    }
  };

  const handleSubmit = async (data) => {
    try {
      setSubmitting(true);
      if (selectedEntrada) {
        await adminService.blog.update(selectedEntrada.id, data);
        toast.success('Entrada actualizada');
      } else {
        await adminService.blog.create(data);
        toast.success('Entrada creada');
      }
      setShowModal(false);
      setSelectedEntrada(null);
      loadBlog();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al guardar entrada');
    } finally {
      setSubmitting(false);
    }
  };

  const blogFields = [
    { name: 'titulo', label: 'Título', type: 'text', required: true },
    { name: 'slug', label: 'Slug', type: 'text', required: true, helper: 'URL amigable (ej: mi-nueva-entrada)' },
    { name: 'resumen', label: 'Resumen', type: 'textarea', required: true, helper: 'Breve descripción para listados' },
    { name: 'contenido', label: 'Contenido', type: 'textarea', required: true, helper: 'Contenido completo de la entrada' },
    { name: 'categoria', label: 'Categoría', type: 'text', required: true },
    { name: 'etiquetas', label: 'Etiquetas', type: 'text', helper: 'Separadas por comas (ej: tecnologia, desarrollo, react)' },
    { name: 'tiempo_lectura', label: 'Tiempo de Lectura (min)', type: 'number' },
    { name: 'estado', label: 'Estado', type: 'select', required: true, options: [
      { value: 'borrador', label: 'Borrador' },
      { value: 'publicado', label: 'Publicado' }
    ]}
  ];

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'titulo', label: 'Título', sortable: true },
    { key: 'slug', label: 'Slug', sortable: true },
    { key: 'categoria', label: 'Categoría', sortable: true },
    { key: 'estado', label: 'Estado', sortable: true, render: (val) => (
      <span className={`px-2 py-1 rounded text-xs ${
        val === 'publicado' ? 'bg-green-600/20 text-green-400' :
        val === 'borrador' ? 'bg-yellow-600/20 text-yellow-400' :
        'bg-gray-600/20 text-gray-400'
      }`}>
        {val}
      </span>
    )},
    { key: 'visitas', label: 'Visitas', sortable: true },
    { key: 'publicado_en', label: 'Publicado', sortable: true, render: (val) => val ? new Date(val).toLocaleDateString() : '-' },
  ];

  useEffect(() => {
    loadBlog();
  }, []);

  const loadBlog = async () => {
    try {
      setLoading(true);
      // Usar el endpoint existente del servicio público
      const response = await fetch('/api/blog');
      const json = await response.json();
      const data = Array.isArray(json) ? json : json?.data || json?.entradas || [];
      setEntradas(data);
    } catch (error) {
      toast.error('Error al cargar blog');
      console.error(error);
      setEntradas([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Blog</h1>
          <p className="text-gray-400">Gestión de entradas del blog</p>
        </div>
        <button onClick={handleCreate} className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition">
          + Nueva Entrada
        </button>
      </div>

      <DataTable
        columns={columns}
        data={entradas}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* FormModal */}
      <FormModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedEntrada(null);
        }}
        title={selectedEntrada ? 'Editar Entrada' : 'Nueva Entrada'}
        fields={blogFields}
        initialData={selectedEntrada || { estado: 'borrador' }}
        onSubmit={handleSubmit}
        submitting={submitting}
      />

      {/* ConfirmDialog */}
      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => {
          setShowConfirm(false);
          setEntradaToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Eliminar Entrada"
        message={`¿Estás seguro de que deseas eliminar la entrada "${entradaToDelete?.titulo}"? Esta acción no se puede deshacer.`}
      />
    </div>
  );
};

export default Blog;
