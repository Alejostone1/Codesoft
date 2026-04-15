import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre_completo: '',
    correo: '',
    password: '',
    telefono: '',
    ciudad: 'Pereira',
    nombre_empresa: '',
    sector_empresa: '',
    nit_cedula: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.8 } }
  };

  const goByRole = (user) => {
    if (!user) return navigate('/');
    
    const isAdmin = user.rol === 'admin' || user.rol === 'super_admin' || user.type === 'admin';
    
    if (isAdmin) {
      return navigate('/admin');
    }
    
    return navigate('/dashboard/cliente');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await register(form);
      if (res?.success) {
        toast.success('Registro exitoso');
        goByRole(res.user);
      } else {
        toast.error(res?.error || 'No se pudo registrar');
      }
    } catch (error) {
      toast.error(error?.response?.data?.error || 'Error al registrar');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-purple-950 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 1 }}
        className="absolute top-20 left-20 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"
      />

      {/* Back to home button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute top-6 left-6"
      >
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg hover:bg-gray-700/50 transition group"
        >
          <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="text-gray-400 group-hover:text-white transition">Volver al inicio</span>
        </Link>
      </motion.div>

      {/* Register card */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeIn}
        className="flex items-center justify-center min-h-screen px-4 py-12"
      >
        <div className="w-full max-w-3xl bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-2xl p-8 shadow-2xl">
          {/* Logo and title */}
          <motion.div variants={fadeInUp} className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="inline-block mb-4"
            >
              <img
                src="/logo-codesoft.jpeg"
                alt="CodeSoft Logo"
                className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-gray-800 shadow-2xl"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </motion.div>
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              CodeSoft
            </h1>
            <p className="text-gray-400">Crea tu cuenta para comenzar</p>
          </motion.div>

          {/* Form */}
          <motion.form variants={fadeInUp} onSubmit={handleSubmit} className="space-y-6">
            {/* Información Personal */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-300 border-b border-gray-700 pb-2">Información Personal</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Nombre completo</label>
                  <input 
                    className="w-full rounded-lg bg-gray-800/50 border border-gray-700 px-4 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all placeholder-gray-500"
                    placeholder="Ingresa tu nombre completo"
                    value={form.nombre_completo} 
                    onChange={(e) => update('nombre_completo', e.target.value)} 
                    required 
                    maxLength={120}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Correo electrónico</label>
                  <input 
                    type="email" 
                    className="w-full rounded-lg bg-gray-800/50 border border-gray-700 px-4 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all placeholder-gray-500"
                    placeholder="Ingresa tu correo"
                    value={form.correo} 
                    onChange={(e) => update('correo', e.target.value)} 
                    required 
                    maxLength={100}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Contraseña</label>
                  <input 
                    type="password" 
                    className="w-full rounded-lg bg-gray-800/50 border border-gray-700 px-4 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all placeholder-gray-500"
                    placeholder="Mínimo 6 caracteres"
                    value={form.password} 
                    onChange={(e) => update('password', e.target.value)} 
                    required 
                    minLength={6}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Teléfono (opcional)</label>
                  <input 
                    className="w-full rounded-lg bg-gray-800/50 border border-gray-700 px-4 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all placeholder-gray-500"
                    placeholder="Tu número de teléfono"
                    value={form.telefono} 
                    onChange={(e) => update('telefono', e.target.value)} 
                    maxLength={20}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Ciudad</label>
                  <input 
                    className="w-full rounded-lg bg-gray-800/50 border border-gray-700 px-4 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all placeholder-gray-500"
                    placeholder="Ciudad de residencia"
                    value={form.ciudad} 
                    onChange={(e) => update('ciudad', e.target.value)} 
                    maxLength={60}
                  />
                </div>
              </div>
            </div>

            {/* Información Empresarial */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-300 border-b border-gray-700 pb-2">Información Empresarial (opcional)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Nombre de la empresa</label>
                  <input 
                    className="w-full rounded-lg bg-gray-800/50 border border-gray-700 px-4 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all placeholder-gray-500"
                    placeholder="Nombre de tu empresa"
                    value={form.nombre_empresa} 
                    onChange={(e) => update('nombre_empresa', e.target.value)} 
                    maxLength={120}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Sector</label>
                  <input 
                    className="w-full rounded-lg bg-gray-800/50 border border-gray-700 px-4 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all placeholder-gray-500"
                    placeholder="Sector de la empresa"
                    value={form.sector_empresa} 
                    onChange={(e) => update('sector_empresa', e.target.value)} 
                    maxLength={80}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">NIT o Cédula</label>
                  <input 
                    className="w-full rounded-lg bg-gray-800/50 border border-gray-700 px-4 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all placeholder-gray-500"
                    placeholder="NIT o cédula"
                    value={form.nit_cedula} 
                    onChange={(e) => update('nit_cedula', e.target.value)} 
                    maxLength={20}
                  />
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={submitting} 
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all rounded-lg py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/25" 
              type="submit"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Registrando...
                </span>
              ) : (
                'Crear cuenta'
              )}
            </motion.button>
          </motion.form>

          {/* Login link */}
          <motion.p variants={fadeInUp} className="text-sm text-gray-400 mt-6 text-center">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-purple-400 hover:text-purple-300 font-medium transition-colors">
              Inicia sesión
            </Link>
          </motion.p>

          {/* Footer info */}
          <motion.div variants={fadeIn} className="mt-8 pt-6 border-t border-gray-800 text-center">
            <p className="text-xs text-gray-500">
              Sistema de gestión CodeSoft © {new Date().getFullYear()}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
