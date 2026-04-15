import { useAuth } from '../../context/AuthContext';

const Topbar = () => {
  const { user } = useAuth();

  return (
    <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Panel de Administración</h1>
          <p className="text-sm text-gray-400">
            Bienvenido, {user?.nombre_completo || user?.nombre_usuario}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-medium text-white">{user?.nombre_completo || user?.nombre_usuario}</p>
            <p className="text-xs text-gray-400 capitalize">{user?.rol?.replace('_', ' ')}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
            {user?.nombre_completo?.charAt(0) || user?.nombre_usuario?.charAt(0) || 'A'}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
