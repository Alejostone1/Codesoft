import { useAuth } from '../../context/AuthContext';
import { adminService } from '../../services/api/adminService';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardAdmin = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="min-h-screen bg-gray-950 text-white pt-24 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <h1 className="text-3xl font-bold">Dashboard Administrativo</h1>
          <p className="text-gray-400 mt-2">
            Bienvenido, {user?.nombre || 'Administrador'} ({user?.rol})
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition">
            <h3 className="font-semibold text-lg">Mensajes</h3>
            <p className="text-gray-400 mt-2">
              Bandeja de contacto y seguimiento.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition">
            <h3 className="font-semibold text-lg">Cotizaciones</h3>
            <p className="text-gray-400 mt-2">
              Validación y respuesta comercial.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition">
            <h3 className="font-semibold text-lg">Proyectos</h3>
            <p className="text-gray-400 mt-2">
              Estado global y entregas.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition">
            <h3 className="font-semibold text-lg">Blog/FAQ</h3>
            <p className="text-gray-400 mt-2">
              Gestión de contenidos públicos.
            </p>
          </div>

        </div>

        {/* Logout */}
        {showConfirm ? (
          <div className="flex gap-2">
            <button
              onClick={() => setShowConfirm(false)}
              className="bg-gray-600 hover:bg-gray-500 rounded-lg px-4 py-2 font-semibold transition"
            >
              Cancelar
            </button>
            <button
              onClick={() => {
                logout();
                setShowConfirm(false);
                navigate('/login');
              }}
              className="bg-red-600 hover:bg-red-500 rounded-lg px-4 py-2 font-semibold transition"
            >
              Confirmar
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowConfirm(true)}
            className="bg-red-600 hover:bg-red-500 rounded-lg px-4 py-2 font-semibold transition"
          >
            Cerrar sesión
          </button>
        )}

      </div>
    </div>
  );
};

export default DashboardAdmin;