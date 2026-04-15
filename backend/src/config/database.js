// ============================================
// CONFIGURACIÓN DE BASE DE DATOS - PRISMA
// ============================================
// Cliente Prisma para conectar con MySQL

import { PrismaClient } from '../generated/prisma/index.js'

// Crear instancia de Prisma Client
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
  errorFormat: 'pretty'
})

// Función para conectar a la base de datos
export const connectDB = async () => {
  try {
    await prisma.$connect()
    console.log('✅ Conectado a la base de datos MySQL via Prisma')
  } catch (error) {
    console.error('❌ Error al conectar a la base de datos:', error)
    process.exit(1)
  }
}

// Función para desconectar de la base de datos
export const disconnectDB = async () => {
  try {
    await prisma.$disconnect()
    console.log('🔴 Desconectado de la base de datos')
  } catch (error) {
    console.error('❌ Error al desconectar de la base de datos:', error)
  }
}

// Exportar el cliente Prisma
export default prisma

// Manejo de cierre graceful
process.on('beforeExit', async () => {
  await disconnectDB()
})

process.on('SIGINT', async () => {
  await disconnectDB()
  process.exit(0)
})

process.on('SIGTERM', async () => {
  await disconnectDB()
  process.exit(0)
})
