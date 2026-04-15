import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
      <div className="flex items-center justify-between">
        
        <h1 className="text-xl font-bold">
          Panel de Administración
        </h1>

        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-400">
            {user?.nombre_completo || user?.nombre_usuario} ({user?.rol})
          </span>

          {showConfirm ? (
            <div className="flex gap-2">
              <button
                onClick={() => setShowConfirm(false)}
                className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  logout();
                  setShowConfirm(false);
                  navigate('/login');
                }}
                className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Confirmar
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowConfirm(true)}
              className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Cerrar sesión
            </button>
          )}
        </div>

      </div>
    </header>
  );
};

export default Header;