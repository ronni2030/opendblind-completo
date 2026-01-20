const express = require('express');
const router = express.Router();

const { dashboard, reporteCalificaciones, reporteUsuarios } = require('../controllers/reporte.controller');
// 🔧 AGREGAR ESTA IMPORTACIÓN:
const incidenciasController = require('../controllers/admin/incidencias.controller');

// RUTAS EXISTENTES
router.get('/dashboard', dashboard);
router.get('/calificaciones', reporteCalificaciones);
router.get('/usuarios', reporteUsuarios);

// 🔧 AGREGAR ESTAS RUTAS DE INCIDENCIAS (PARA CLIENTE):
router.post('/incidencias', incidenciasController.create);        // Crear incidencia
router.get('/incidencias', incidenciasController.getAll);         // Listar incidencias (propias)
router.get('/incidencias/:id', incidenciasController.getById);    // Ver una incidencia
router.put('/incidencias/:id', incidenciasController.update);     // Actualizar incidencia
router.delete('/incidencias/:id', incidenciasController.delete);  // Eliminar incidencia
router.get('/incidencias/usuario/:idUsuario', incidenciasController.getByUsuario); // 🔧 PARA CLIENTE

module.exports = router;