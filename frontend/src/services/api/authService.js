import apiClient from './client';

export const authService = {
  async login(identifier, password) {
    console.log('DEBUG - authService.login - Sending request:', { identifier, password });
    const { data } = await apiClient.post('/auth/login', { identifier, password });
    console.log('DEBUG - authService.login - Raw response:', data);
    console.log('DEBUG - authService.login - User object:', data?.user);
    console.log('DEBUG - authService.login - User role:', data?.user?.rol);
    return data;
  },

  async register(payload) {
    const { data } = await apiClient.post('/auth/register', payload);
    return data;
  },

  async me() {
    const { data } = await apiClient.get('/auth/me');
    return data;
  }
};
