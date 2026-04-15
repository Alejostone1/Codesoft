-- Reset contraseña admin a admin123 (bcrypt)
-- Usuario seed:
-- nombre_usuario = 'admin'
-- correo = 'codesoft26@gmail.com'
-- password plano = admin123

UPDATE administradores
SET contrasena_hash = '$2b$10$e0NRhP4M3A2M3V8aA7d4OeW5G1lD6gJwC0n/K6sR9bQx5vGxkM3o2'
WHERE nombre_usuario = 'admin'
   OR correo = 'codesoft26@gmail.com';

-- Verificación rápida:
-- SELECT id, nombre_usuario, correo, es_activo FROM administradores WHERE nombre_usuario='admin' OR correo='codesoft26@gmail.com';
