-- Script de configuración inicial para OpenBlind
-- Ejecutar en phpMyAdmin de XAMPP

-- Crear base de datos si no existe
CREATE DATABASE IF NOT EXISTS openblind CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE openblind;

-- Las tablas se crearán automáticamente con Sequelize cuando arranques el backend
-- Solo necesitas ejecutar este script para crear la base de datos

-- Verificar que la base de datos fue creada
SHOW DATABASES LIKE 'openblind';
