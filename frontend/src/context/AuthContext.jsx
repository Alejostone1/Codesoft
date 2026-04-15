import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/api/authService';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

const TOKEN_KEY = 'codesoft_token';
const USER_KEY = 'codesoft_user';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(sessionStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => {
    const raw = sessionStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const savedToken = sessionStorage.getItem(TOKEN_KEY);
      const savedUser = sessionStorage.getItem(USER_KEY);
      
      if (savedToken && savedUser) {
        // Si ya hay token y usuario guardado, usarlos directamente
        try {
          const user = JSON.parse(savedUser);
          setUser(user);
          setLoading(false);
        } catch (error) {
          logout();
        }
      } else {
        // No hay sesión, limpiar estado
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const saveSession = (newToken, newUser) => {
    console.log('DEBUG - saveSession called with:', { token: newToken, user: newUser });
    console.log('DEBUG - User role in saveSession:', newUser?.rol);
    
    setToken(newToken);
    setUser(newUser);
    sessionStorage.setItem(TOKEN_KEY, newToken);
    sessionStorage.setItem(USER_KEY, JSON.stringify(newUser));
    
    console.log('DEBUG - Session saved to sessionStorage');
  };

  const login = async (identifier, password) => {
    console.log('DEBUG - Sending login request with:', { identifier, password });
    const res = await authService.login(identifier, password);
    console.log('DEBUG - Raw backend response:', JSON.stringify(res, null, 2));
    console.log('DEBUG - User object:', JSON.stringify(res?.user, null, 2));
    console.log('DEBUG - User role value:', res?.user?.rol);
    if (res?.success) {
      console.log('DEBUG - Saving session with user:', res.user);
      saveSession(res.token, res.user);
    }
    return res;
  };

  const register = async (payload) => {
    const res = await authService.register(payload);
    if (res?.success) {
      saveSession(res.token, res.user);
    }
    return res;
  };

  const logout = () => {
    console.log('DEBUG - Logging out...');
    setToken(null);
    setUser(null);
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
    console.log('DEBUG - Logout completed, sessionStorage cleared');
    toast.success('Sesión cerrada correctamente');
  };

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token && user),
      login,
      register,
      logout
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return ctx;
};
