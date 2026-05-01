-- Script de Base de Datos: ventas_db
-- Tabla: distritos

CREATE DATABASE IF NOT EXISTS ventas_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ventas_db;

DROP TABLE IF EXISTS distritos;

CREATE TABLE distritos (
  id_dis     INT AUTO_INCREMENT PRIMARY KEY,
  nom_dis    VARCHAR(100) NOT NULL,
  cod_postal VARCHAR(10)  NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Datos de prueba: 30 distritos del Perú
INSERT INTO distritos (nom_dis, cod_postal) VALUES
('Miraflores',              'PE15048'),
('San Isidro',              'PE15073'),
('Barranco',                'PE15063'),
('Santiago de Surco',       'PE15038'),
('La Molina',               'PE15026'),
('San Borja',               'PE15041'),
('Lince',                   'PE15046'),
('Jesús María',             'PE15072'),
('Pueblo Libre',            'PE15084'),
('Magdalena del Mar',       'PE15076'),
('Ate Vitarte',             'PE15022'),
('Santa Anita',             'PE15008'),
('La Victoria',             'PE15033'),
('El Agustino',             'PE15007'),
('San Luis',                'PE15021'),
('Breña',                   'PE15004'),
('Rímac',                   'PE15016'),
('San Martín de Porres',    'PE15102'),
('Los Olivos',              'PE15304'),
('Independencia',           'PE15311'),
('Comas',                   'PE15314'),
('Carabayllo',              'PE15301'),
('Puente Piedra',           'PE15318'),
('Chorrillos',              'PE15061'),
('Villa María del Triunfo', 'PE15056'),
('Villa El Salvador',       'PE15054'),
('San Juan de Miraflores',  'PE15051'),
('Surquillo',               'PE15048'),
('San Miguel',              'PE15086'),
('Callao',                  'PE07001');
