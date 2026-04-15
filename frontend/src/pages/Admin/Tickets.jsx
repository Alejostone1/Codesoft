import { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import { adminService } from '../../services/api/adminService';
import toast from 'react-hot-toast';

const Tickets = () => {
  const [loading, setLoading] = useState(true);
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [ticketToDelete, setTicketToDelete] = useState(null);
  const [pagination, setPagination] = useState(null);

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'numero_ticket', label: 'Ticket', sortable: true },
    { key: 'asunto', label: 'Asunto', sortable: true },
    { key: 'tipo', label: 'Tipo', sortable: true },
    { key: 'prioridad', label: 'Prioridad', sortable: true, render: (val) => (
      <span className={`px-2 py-1 rounded text-xs ${
        val === 'critica' ? 'bg-red-600/20 text-red-400' :
        val === 'alta' ? 'bg-orange-600/20 text-orange-400' :
        val === 'media' ? 'bg-yellow-600/20 text-yellow-400' :
        'bg-gray-600/20 text-gray-400'
      }`}>
        {val}
      </span>
    )},
    { key: 'estado', label: 'Estado', sortable: true, render: (val) => (
      <span className={`px-2 py-1 rounded text-xs ${
        val === 'resuelto' ? 'bg-green-600/20 text-green-400' :
        val === 'en_proceso' ? 'bg-blue-600/20 text-blue-400' :
        val === 'abierto' ? 'bg-yellow-600/20 text-yellow-400' :
        'bg-gray-600/20 text-gray-400'
      }`}>
        {val}
      </span>
    )},
    { key: 'creado_en', label: 'Creado', sortable: true, render: (val) => new Date(val).toLocaleDateString() },
  ];

  const handleCreate = () => {
    setSelectedTicket(null);
    setShowModal(true);
  };

  const handleView = (ticket) => {
    setSelectedTicket(ticket);
    setShowModal(true);
  };

  const handleEdit = (ticket) => {
    setSelectedTicket(ticket);
    setShowModal(true);
  };

  const handleDelete = (ticket) => {
    setTicketToDelete(ticket);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await adminService.tickets.delete(ticketToDelete.id);
      toast.success('Ticket eliminado');
      setShowConfirm(false);
      setTicketToDelete(null);
      loadTickets();
    } catch (error) {
      toast.error('Error al eliminar ticket');
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      setLoading(true);
      const response = await adminService.tickets();
      const data = Array.isArray(response) ? response : response?.data || [];
      setTickets(data);
    } catch (error) {
      toast.error('Error al cargar tickets');
      console.error(error);
      setTickets([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Tickets de Soporte</h1>
          <p className="text-gray-400">Gestión de tickets de soporte técnico</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition">
          + Nuevo Ticket
        </button>
      </div>

      <DataTable
        columns={columns}
        data={tickets}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Tickets;
