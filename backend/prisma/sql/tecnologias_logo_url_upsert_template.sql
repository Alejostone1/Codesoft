-- Plantilla para mantener logo_url de tecnologias a futuro
-- Uso:
-- 1) Cambia NOMBRE_TECNOLOGIA y URL_LOGO
-- 2) Ejecuta:
--    cd backend
--    npx prisma db execute --schema prisma/schema.prisma --file prisma/sql/tecnologias_logo_url_upsert_template.sql

-- Si la tecnología ya existe, actualiza su logo_url.
UPDATE tecnologias
SET logo_url = 'URL_LOGO'
WHERE nombre = 'NOMBRE_TECNOLOGIA';

-- Si no existe, crea una nueva tecnología (ajusta categoria/nivel/orden según tu catálogo).
INSERT INTO tecnologias (nombre, categoria, nivel, orden, es_activo, logo_url)
SELECT 'NOMBRE_TECNOLOGIA', 'frontend', 80, 999, 1, 'URL_LOGO'
WHERE NOT EXISTS (
  SELECT 1 FROM tecnologias WHERE nombre = 'NOMBRE_TECNOLOGIA'
);

-- Ejemplos válidos de URL_LOGO:
-- 1) CDN (recomendado):
-- https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg
--
-- 2) Ruta backend relativa:
-- icons/go/go-original.svg
