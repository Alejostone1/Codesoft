import apiClient from './client';

const ensureSuccess = (response) => {
  if (!response?.success) {
    throw new Error(response?.error || 'Respuesta inválida del backend');
  }
  return response;
};

export const publicService = {
  async getProyectos(params = {}) {
    const { data } = await apiClient.get('/proyectos', { params });
    return ensureSuccess(data);
  },

  async getTecnologias(params = {}) {
    const { data } = await apiClient.get('/tecnologias', { params });
    return ensureSuccess(data);
  },

  async getTestimonios(params = {}) {
    const { data } = await apiClient.get('/testimonios', { params });
    return ensureSuccess(data);
  },

  async getFaq(params = {}) {
    const { data } = await apiClient.get('/faq', { params });
    return ensureSuccess(data);
  },

  async getConfiguracion(params = {}) {
    const { data } = await apiClient.get('/configuracion', { params });
    return ensureSuccess(data);
  },

  async getBlog(params = {}) {
    const { data } = await apiClient.get('/blog', { params });
    return ensureSuccess(data);
  },

  async getServices(params = {}) {
    const { data } = await apiClient.get('/services', { params });
    return ensureSuccess(data);
  },

  async crearCotizacion(payload) {
    const { data } = await apiClient.post('/cotizaciones', payload);
    return ensureSuccess(data);
  }
};
