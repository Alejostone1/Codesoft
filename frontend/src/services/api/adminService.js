import apiClient from './client';

export const adminService = {
  dashboard: async () => {
    const response = await apiClient.get('/admin/v2/dashboard');
    return response.data?.data || response.data || {};
  },
  administradores: async () => {
    const { data } = await apiClient.get('/admin/v2/administradores');
    return data;
  },
  
  // Clientes CRUD
  clientes: {
    getAll: async (params = {}) => {
      const { data } = await apiClient.get('/admin/v2/clientes', { params });
      return data;
    },
    getById: async (id) => {
      const { data } = await apiClient.get(`/admin/v2/clientes/${id}`);
      return data;
    },
    create: async (payload) => {
      const { data } = await apiClient.post('/admin/v2/clientes', payload);
      return data;
    },
    update: async (id, payload) => {
      const { data } = await apiClient.put(`/admin/v2/clientes/${id}`, payload);
      return data;
    },
    delete: async (id) => {
      const { data } = await apiClient.delete(`/admin/v2/clientes/${id}`);
      return data;
    },
    toggleActive: async (id) => {
      const { data } = await apiClient.patch(`/admin/v2/clientes/${id}/toggle`);
      return data;
    },
    getStats: async () => {
      const { data } = await apiClient.get('/admin/v2/clientes/stats');
      return data;
    }
  },

  // Servicios CRUD
  servicios: {
    getAll: async (params = {}) => {
      const { data } = await apiClient.get('/admin/v2/servicios', { params });
      return data;
    },
    getById: async (id) => {
      const { data } = await apiClient.get(`/admin/v2/servicios/${id}`);
      return data;
    },
    create: async (payload) => {
      const { data } = await apiClient.post('/admin/v2/servicios', payload);
      return data;
    },
    update: async (id, payload) => {
      const { data } = await apiClient.put(`/admin/v2/servicios/${id}`, payload);
      return data;
    },
    delete: async (id) => {
      const { data } = await apiClient.delete(`/admin/v2/servicios/${id}`);
      return data;
    },
    toggleActive: async (id) => {
      const { data } = await apiClient.patch(`/admin/v2/servicios/${id}/toggle`);
      return data;
    },
    toggleFeatured: async (id) => {
      const { data } = await apiClient.patch(`/admin/v2/servicios/${id}/featured`);
      return data;
    },
    reorder: async (items) => {
      const { data } = await apiClient.put('/admin/v2/servicios/reorder', { items });
      return data;
    },
    getStats: async () => {
      const { data } = await apiClient.get('/admin/v2/servicios/stats');
      return data;
    }
  },

  // Cotizaciones CRUD
  cotizaciones: {
    getAll: async (params = {}) => {
      const { data } = await apiClient.get('/admin/v2/cotizaciones', { params });
      return data;
    },
    getById: async (id) => {
      const { data } = await apiClient.get(`/admin/v2/cotizaciones/${id}`);
      return data;
    },
    create: async (payload) => {
      const { data } = await apiClient.post('/admin/v2/cotizaciones', payload);
      return data;
    },
    update: async (id, payload) => {
      const { data } = await apiClient.put(`/admin/v2/cotizaciones/${id}`, payload);
      return data;
    },
    delete: async (id) => {
      const { data } = await apiClient.delete(`/admin/v2/cotizaciones/${id}`);
      return data;
    },
    updateEstado: async (id, estado) => {
      const { data } = await apiClient.patch(`/admin/v2/cotizaciones/${id}/estado`, { estado });
      return data;
    },
    getStats: async () => {
      const { data } = await apiClient.get('/admin/v2/cotizaciones/stats');
      return data;
    }
  },

  // Configuración CRUD
  configuracion: {
    getAll: async (params = {}) => {
      const response = await apiClient.get('/admin/v2/configuracion', { params });
      return response.data?.data || response.data || {};
    },
    getById: async (id) => {
      const response = await apiClient.get(`/admin/v2/configuracion/${id}`);
      return response.data?.data || response.data;
    },
    create: async (payload) => {
      const response = await apiClient.post('/admin/v2/configuracion', payload);
      return response.data?.data || response.data;
    },
    update: async (id, payload) => {
      const response = await apiClient.put(`/admin/v2/configuracion/${id}`, payload);
      return response.data?.data || response.data;
    },
    delete: async (id) => {
      const response = await apiClient.delete(`/admin/v2/configuracion/${id}`);
      return response.data?.data || response.data;
    }
  },

  // Tecnologías CRUD
  tecnologias: {
    getAll: async (params = {}) => {
      const response = await apiClient.get('/admin/v2/tecnologias', { params });
      const data = response.data?.data || response.data;
      const pagination = response.data?.pagination || null;
      
      // Si data es un array, devolver el objeto completo
      if (Array.isArray(data)) {
        return { data, pagination };
      }
      return data || { data: [], pagination: null };
    },
    getById: async (id) => {
      const response = await apiClient.get(`/admin/v2/tecnologias/${id}`);
      return response.data?.data || response.data;
    },
    create: async (payload) => {
      const response = await apiClient.post('/admin/v2/tecnologias', payload);
      return response.data?.data || response.data;
    },
    update: async (id, payload) => {
      const response = await apiClient.put(`/admin/v2/tecnologias/${id}`, payload);
      return response.data?.data || response.data;
    },
    delete: async (id) => {
      const response = await apiClient.delete(`/admin/v2/tecnologias/${id}`);
      return response.data?.data || response.data;
    },
    toggleActive: async (id) => {
      const response = await apiClient.patch(`/admin/v2/tecnologias/${id}/toggle`);
      return response.data?.data || response.data;
    },
    reorder: async (items) => {
      const response = await apiClient.put('/admin/v2/tecnologias/reorder', { items });
      return response.data?.data || response.data;
    },
    getStats: async () => {
      const response = await apiClient.get('/admin/v2/tecnologias/stats');
      return response.data?.data || response.data;
    }
  },

  proyectos: async () => {
    const response = await apiClient.get('/admin/v2/proyectos');
    return response.data?.data || response.data;
  },
  mensajes: async () => {
    const response = await apiClient.get('/admin/v2/mensajes-contacto');
    return response.data?.data || response.data;
  },
  tickets: async () => {
    const response = await apiClient.get('/admin/v2/tickets-soporte');
    return response.data?.data || response.data;
  },

  // Blog CRUD
  blog: {
    getAll: async (params = {}) => {
      const response = await apiClient.get('/api/blog', { params });
      return response.data?.data || response.data || [];
    },
    getById: async (id) => {
      const response = await apiClient.get(`/api/blog/${id}`);
      return response.data?.data || response.data;
    },
    create: async (payload) => {
      const response = await apiClient.post('/api/blog', payload);
      return response.data?.data || response.data;
    },
    update: async (id, payload) => {
      const response = await apiClient.put(`/api/blog/${id}`, payload);
      return response.data?.data || response.data;
    },
    delete: async (id) => {
      const response = await apiClient.delete(`/api/blog/${id}`);
      return response.data?.data || response.data;
    }
  }
};
