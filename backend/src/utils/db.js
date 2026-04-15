// backend/src/utils/db.js
// ============================================
// MÓDULO DE CONEXIÓN A BASE DE DATOS MYSQL
// ============================================
// Este módulo crea y exporta un pool de conexiones a MySQL
// usando las credenciales definidas en las variables de entorno

import mysql from 'mysql2';
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

// Crear pool de conexiones a MySQL
// Un pool permite reutilizar conexiones y manejar múltiples peticiones concurrentes
const pool = mysql.createPool({
  host: process.env.DB_HOST,           // localhost
  port: process.env.DB_PORT,           // 3306
  user: process.env.DB_USER,           // root
  password: process.env.DB_PASSWORD,   // Administrador01
  database: process.env.DB_NAME,       // codesoft_db
  waitForConnections: true,            // Esperar si no hay conexiones disponibles
  connectionLimit: 10,                 // Máximo 10 conexiones simultáneas
  queueLimit: 0                        // Sin límite de cola de espera
});

// Probar la conexión al iniciar
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Error conectando a MySQL:', err.message);
    console.error('   Verifica que MySQL esté corriendo y las credenciales sean correctas');
  } else {
    console.log('✅ Conectado exitosamente a MySQL');
    connection.release(); // Liberar la conexión de prueba
  }
});

// Exportar pool con soporte para Promises
// Esto permite usar async/await en lugar de callbacks
export default pool.promise();