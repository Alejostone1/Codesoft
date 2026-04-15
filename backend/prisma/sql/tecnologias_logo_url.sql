ALTER TABLE tecnologias
  ADD COLUMN logo_url VARCHAR(255) NULL AFTER nombre;

UPDATE tecnologias SET logo_url = 'react.svg' WHERE nombre = 'React';
UPDATE tecnologias SET logo_url = 'nextjs.svg' WHERE nombre = 'Next.js';
UPDATE tecnologias SET logo_url = 'typescript.svg' WHERE nombre = 'TypeScript';
UPDATE tecnologias SET logo_url = 'tailwindcss.svg' WHERE nombre = 'Tailwind CSS';
UPDATE tecnologias SET logo_url = 'nodejs.svg' WHERE nombre = 'Node.js';
UPDATE tecnologias SET logo_url = 'express.svg' WHERE nombre = 'Express';
UPDATE tecnologias SET logo_url = 'python.svg' WHERE nombre = 'Python';
UPDATE tecnologias SET logo_url = 'mysql.svg' WHERE nombre = 'MySQL';
UPDATE tecnologias SET logo_url = 'postgresql.svg' WHERE nombre = 'PostgreSQL';
UPDATE tecnologias SET logo_url = 'mongodb.svg' WHERE nombre = 'MongoDB';
UPDATE tecnologias SET logo_url = 'firebase.svg' WHERE nombre = 'Firebase';
UPDATE tecnologias SET logo_url = 'docker.svg' WHERE nombre = 'Docker';
UPDATE tecnologias SET logo_url = 'git.svg' WHERE nombre = 'Git';
UPDATE tecnologias SET logo_url = 'figma.svg' WHERE nombre = 'Figma';
UPDATE tecnologias SET logo_url = 'aws.svg' WHERE nombre = 'AWS';
UPDATE tecnologias SET logo_url = 'react-native.svg' WHERE nombre = 'React Native';
UPDATE tecnologias SET logo_url = 'flutter.svg' WHERE nombre = 'Flutter';
