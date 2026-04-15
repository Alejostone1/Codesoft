import prisma from '../../config/database.js';

export const configuracionService = {
  // Listar todas las configuraciones
  async getAll({ categoria = null }) {
    const where = categoria ? { categoria } : {};
    
    const configuraciones = await prisma.configuracion_sitio.findMany({
      where,
      orderBy: [
        { categoria: 'asc' },
        { clave: 'asc' }
      ]
    });

    // Agrupar por categoría
    const grouped = configuraciones.reduce((acc, config) => {
      if (!acc[config.categoria]) {
        acc[config.categoria] = [];
      }
      acc[config.categoria].push(config);
      return acc;
    }, {});

    return grouped;
  },

  // Obtener configuración por clave
  async getByClave(clave) {
    const config = await prisma.configuracion_sitio.findUnique({
      where: { clave }
    });

    if (!config) {
      throw new Error('Configuración no encontrada');
    }

    // Parsear valor según tipo
    return this.parseValor(config);
  },

  // Obtener configuración por ID
  async getById(id) {
    const config = await prisma.configuracion_sitio.findUnique({
      where: { id: parseInt(id) }
    });

    if (!config) {
      throw new Error('Configuración no encontrada');
    }

    return config;
  },

  // Crear configuración
  async create(data) {
    // Verificar si la clave ya existe
    const existing = await prisma.configuracion_sitio.findUnique({
      where: { clave: data.clave }
    });

    if (existing) {
      throw new Error('La clave ya existe');
    }

    // Parsear valor según tipo
    const valor = this.parseValorToDB(data.valor, data.tipo);

    const config = await prisma.configuracion_sitio.create({
      data: {
        ...data,
        valor
      }
    });

    return config;
  },

  // Actualizar configuración
  async update(id, data) {
    const configId = parseInt(id);
    
    // Verificar si existe
    const existing = await prisma.configuracion_sitio.findUnique({
      where: { id: configId }
    });

    if (!existing) {
      throw new Error('Configuración no encontrada');
    }

    // Si se actualiza la clave, verificar que no exista
    if (data.clave && data.clave !== existing.clave) {
      const claveExists = await prisma.configuracion_sitio.findUnique({
        where: { clave: data.clave }
      });

      if (claveExists) {
        throw new Error('La clave ya está en uso');
      }
    }

    // Parsear valor según tipo
    if (data.valor !== undefined) {
      data.valor = this.parseValorToDB(data.valor, data.tipo || existing.tipo);
    }

    const config = await prisma.configuracion_sitio.update({
      where: { id: configId },
      data
    });

    return config;
  },

  // Eliminar configuración
  async delete(id) {
    const configId = parseInt(id);
    
    const config = await prisma.configuracion_sitio.delete({
      where: { id: configId },
      select: {
        id: true,
        clave: true
      }
    });

    return config;
  },

  // Obtener configuraciones públicas (sin datos sensibles)
  async getPublicConfig() {
    const configs = await prisma.configuracion_sitio.findMany({
      where: {
        categoria: {
          notIn: ['sistema']
        }
      },
      select: {
        clave: true,
        valor: true,
        tipo: true
      }
    });

    // Convertir a objeto clave-valor
    const configObj = {};
    configs.forEach(config => {
      configObj[config.clave] = this.parseValor(config);
    });

    return configObj;
  },

  // Helper: Parsear valor desde DB
  parseValor(config) {
    switch (config.tipo) {
      case 'numero':
        return Number(config.valor);
      case 'booleano':
        return config.valor === 'true' || config.valor === true;
      case 'json':
        try {
          return JSON.parse(config.valor);
        } catch {
          return config.valor;
        }
      default:
        return config.valor;
    }
  },

  // Helper: Parsear valor para guardar en DB
  parseValorToDB(valor, tipo) {
    switch (tipo) {
      case 'numero':
        return String(valor);
      case 'booleano':
        return valor ? 'true' : 'false';
      case 'json':
        return JSON.stringify(valor);
      default:
        return valor;
    }
  }
};
