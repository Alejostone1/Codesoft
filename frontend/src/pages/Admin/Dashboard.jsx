import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/api/adminService';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const data = await adminService.dashboard();
      setStats(data);
    } catch (error) {
      toast.error('Error al cargar el dashboard');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const counts = stats?.counts || {};
  const views = stats?.views || {};

  const statCards = [
    { 
      label: 'Total Clientes', 
      value: counts.totalClientes || 0, 
      icon: '👥', 
      color: 'blue',
      link: '/admin/clientes',
      trend: '+12% este mes'
    },
    { 
      label: 'Mensajes Nuevos', 
      value: counts.totalMensajes || 0, 
      icon: '✉️', 
      color: 'green',
      link: '/admin/mensajes',
      trend: '+5% esta semana'
    },
    { 
      label: 'Cotizaciones', 
      value: counts.totalCotizaciones || 0, 
      icon: '💰', 
      color: 'yellow',
      link: '/admin/cotizaciones',
      trend: '+8% este mes'
    },
    { 
      label: 'Proyectos Activos', 
      value: counts.totalProyectos || 0, 
      icon: '📁', 
      color: 'purple',
      link: '/admin/proyectos',
      trend: 'En progreso'
    },
    { 
      label: 'Tickets Abiertos', 
      value: counts.totalTickets || 0, 
      icon: '🎫', 
      color: 'red',
      link: '/admin/tickets',
      trend: 'Prioridad alta'
    },
    { 
      label: 'Servicios', 
      value: counts.totalServicios || 0, 
      icon: '🛠️', 
      color: 'indigo',
      link: '/admin/servicios',
      trend: 'Todos activos'
    },
  ];

  const colorClasses = {
    blue: 'bg-gradient-to-br from-blue-600/20 to-blue-800/20 border-blue-600/30 hover:border-blue-500/50',
    green: 'bg-gradient-to-br from-green-600/20 to-green-800/20 border-green-600/30 hover:border-green-500/50',
    yellow: 'bg-gradient-to-br from-yellow-600/20 to-yellow-800/20 border-yellow-600/30 hover:border-yellow-500/50',
    purple: 'bg-gradient-to-br from-purple-600/20 to-purple-800/20 border-purple-600/30 hover:border-purple-500/50',
    red: 'bg-gradient-to-br from-red-600/20 to-red-800/20 border-red-600/30 hover:border-red-500/50',
    indigo: 'bg-gradient-to-br from-indigo-600/20 to-indigo-800/20 border-indigo-600/30 hover:border-indigo-500/50',
  };

  const iconColors = {
    blue: 'text-blue-400',
    green: 'text-green-400',
    yellow: 'text-yellow-400',
    purple: 'text-purple-400',
    red: 'text-red-400',
    indigo: 'text-indigo-400',
  };

  const quickActions = [
    { label: 'Nuevo Cliente', icon: '👤', link: '/admin/clientes', color: 'blue' },
    { label: 'Nuevo Servicio', icon: '🛠️', link: '/admin/servicios', color: 'green' },
    { label: 'Ver Mensajes', icon: '✉️', link: '/admin/mensajes', color: 'yellow' },
    { label: 'Ver Tickets', icon: '🎫', link: '/admin/tickets', color: 'red' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Panel de Control</h1>
          <p className="text-gray-400 mt-1">Bienvenido al panel administrativo de CodeSoft</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={loadDashboard}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 transition border border-gray-700"
          >
            🔄 Actualizar
          </button>
          <span className="text-sm text-gray-500 self-center">
            {new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card) => (
          <Link
            key={card.label}
            to={card.link}
            className={`bg-gray-900 border rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl ${colorClasses[card.color]}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <p className="text-sm text-gray-400 font-medium">{card.label}</p>
                <p className="text-4xl font-bold text-white mt-2">{card.value}</p>
                <p className="text-xs text-gray-500 mt-2">{card.trend}</p>
              </div>
              <span className={`text-5xl ${iconColors[card.color]}`}>{card.icon}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Ver detalles →</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Acciones Rápidas</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              to={action.link}
              className="flex flex-col items-center gap-3 p-4 rounded-xl bg-gray-800 hover:bg-gray-750 transition border border-gray-700 hover:border-gray-600"
            >
              <span className="text-4xl">{action.icon}</span>
              <span className="text-sm font-medium text-white">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mensajes Recientes */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">Mensajes Recientes</h2>
            <Link to="/admin/mensajes" className="text-sm text-blue-400 hover:text-blue-300">
              Ver todos →
            </Link>
          </div>
          {views.mensajesPendientes?.length > 0 ? (
            <div className="space-y-3">
              {views.mensajesPendientes.slice(0, 5).map((msg) => (
                <div key={msg.id} className="bg-gray-800 rounded-xl p-4 hover:bg-gray-750 transition">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-white">{msg.nombre_contacto}</p>
                    <span className="text-xs text-gray-500">
                      {new Date(msg.creado_en).toLocaleDateString('es-ES')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">{msg.asunto}</p>
                  {msg.empresa && (
                    <p className="text-xs text-gray-500 mt-1">🏢 {msg.empresa}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <span className="text-4xl">📭</span>
              <p className="text-gray-400 mt-2">No hay mensajes recientes</p>
            </div>
          )}
        </div>

        {/* Proyectos Activos */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">Proyectos Activos</h2>
            <Link to="/admin/proyectos" className="text-sm text-blue-400 hover:text-blue-300">
              Ver todos →
            </Link>
          </div>
          {views.proyectosActivos?.length > 0 ? (
            <div className="space-y-3">
              {views.proyectosActivos.slice(0, 5).map((proyecto) => (
                <div key={proyecto.id} className="bg-gray-800 rounded-xl p-4 hover:bg-gray-750 transition">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-white">{proyecto.titulo}</p>
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      proyecto.avance >= 80 ? 'bg-green-600/20 text-green-400' :
                      proyecto.avance >= 50 ? 'bg-yellow-600/20 text-yellow-400' :
                      'bg-red-600/20 text-red-400'
                    }`}>
                      {proyecto.avance}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        proyecto.avance >= 80 ? 'bg-green-500' :
                        proyecto.avance >= 50 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${proyecto.avance}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <span className="text-4xl">📁</span>
              <p className="text-gray-400 mt-2">No hay proyectos activos</p>
            </div>
          )}
        </div>
      </div>

      {/* Tickets Abiertos */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Tickets Abiertos</h2>
          <Link to="/admin/tickets" className="text-sm text-blue-400 hover:text-blue-300">
            Ver todos →
          </Link>
        </div>
        {views.ticketsAbiertos?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">Ticket</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">Asunto</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">Prioridad</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">Estado</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {views.ticketsAbiertos.slice(0, 5).map((ticket) => (
                  <tr key={ticket.id} className="border-b border-gray-800 hover:bg-gray-800 transition">
                    <td className="px-4 py-3 text-sm font-medium text-white">{ticket.numero_ticket}</td>
                    <td className="px-4 py-3 text-sm text-gray-300">{ticket.asunto}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                        ticket.prioridad === 'critica' ? 'bg-red-600/30 text-red-400' :
                        ticket.prioridad === 'alta' ? 'bg-orange-600/30 text-orange-400' :
                        ticket.prioridad === 'media' ? 'bg-yellow-600/30 text-yellow-400' :
                        'bg-gray-600/30 text-gray-400'
                      }`}>
                        {ticket.prioridad}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-3 py-1 rounded-full bg-blue-600/30 text-blue-400 font-medium">
                        {ticket.estado}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-400">
                      {new Date(ticket.creado_en).toLocaleDateString('es-ES')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8">
            <span className="text-4xl">🎫</span>
            <p className="text-gray-400 mt-2">No hay tickets abiertos</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
