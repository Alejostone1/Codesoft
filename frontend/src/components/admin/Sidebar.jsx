import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/clientes', label: 'Clientes', icon: '👥' },
    { path: '/admin/servicios', label: 'Servicios', icon: '🛠️' },
    { path: '/admin/proyectos', label: 'Proyectos', icon: '📁' },
    { path: '/admin/cotizaciones', label: 'Cotizaciones', icon: '💰' },
    { path: '/admin/mensajes', label: 'Mensajes', icon: '✉️' },
    { path: '/admin/tickets', label: 'Tickets', icon: '🎫' },
    { path: '/admin/blog', label: 'Blog', icon: '📝' },
    { path: '/admin/tecnologias', label: 'Tecnologías', icon: '⚡' },
    { path: '/admin/configuracion', label: 'Configuración', icon: '⚙️' },
  ];

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-gray-900 border-r border-gray-800 z-40 flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <Link to="/admin" className="flex items-center gap-3">
          <img src="/logo-codesoft-small.png" alt="CodeSoft" className="w-10 h-10" />
          <div>
            <h1 className="text-lg font-bold text-white">CodeSoft</h1>
            <p className="text-xs text-gray-400">Panel Admin</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive(item.path)
                ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 mb-4 px-4">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
            {user?.nombre_completo?.charAt(0) || user?.nombre_usuario?.charAt(0) || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {user?.nombre_completo || user?.nombre_usuario}
            </p>
            <p className="text-xs text-gray-400 truncate">{user?.correo}</p>
          </div>
        </div>
        {showLogoutConfirm ? (
          <div className="flex gap-2">
            <button
              onClick={() => setShowLogoutConfirm(false)}
              className="flex-1 px-3 py-2 rounded-lg text-sm font-medium bg-gray-700 text-gray-300 hover:bg-gray-600 transition"
            >
              Cancelar
            </button>
            <button
              onClick={handleLogout}
              className="flex-1 px-3 py-2 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-500 transition"
            >
              Confirmar
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-red-600/20 text-red-400 hover:bg-red-600/30 transition"
          >
            <span>🚪</span>
            Cerrar sesión
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
