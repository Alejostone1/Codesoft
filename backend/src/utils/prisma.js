// ============================================
// UTILIDADES PRISMA
// ============================================
// Funciones helper para operaciones comunes con Prisma

import prisma from '../config/database.js';

// Función para manejar errores de Prisma
export const handlePrismaError = (error) => {
  console.error('❌ Error de Prisma:', error)
  
  // Mapeo de errores comunes
  if (error.code === 'P2002') {
    return {
      success: false,
      error: 'Registro duplicado',
      details: 'Ya existe un registro con estos datos únicos'
    }
  }
  
  if (error.code === 'P2025') {
    return {
      success: false,
      error: 'Registro no encontrado',
      details: 'El registro que intentas actualizar o eliminar no existe'
    }
  }
  
  if (error.code === 'P2003') {
    return {
      success: false,
      error: 'Error de clave foránea',
      details: 'La referencia a otro registro no es válida'
    }
  }
  
  // Error genérico
  return {
    success: false,
    error: 'Error en la base de datos',
    details: process.env.NODE_ENV === 'development' ? error.message : 'Error interno del servidor'
  }
}

// Función para paginación
export const getPaginationParams = (page = 1, limit = 10) => {
  const skip = (page - 1) * limit
  return {
    skip,
    take: limit
  }
}

// Función para construir respuesta paginada
export const buildPaginatedResponse = (data, total, page, limit) => {
  const totalPages = Math.ceil(total / limit)
  
  return {
    success: true,
    data,
    pagination: {
      currentPage: page,
      totalPages,
      totalItems: total,
      itemsPerPage: limit,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  }
}

// Función para validar si un registro existe
export const checkRecordExists = async (model, where) => {
  try {
    const record = await prisma[model].findFirst({
      where
    })
    return !!record
  } catch (error) {
    return false
  }
}

// Función para ejecutar transacciones
export const executeTransaction = async (operations) => {
  try {
    return await prisma.$transaction(operations)
  } catch (error) {
    throw error
  }
}

export default prisma
