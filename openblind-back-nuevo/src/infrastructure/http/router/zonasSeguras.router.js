const express = require('express');
const router = express.Router();
const zonasController = require('../controllers/admin/zonasSeguras.controller');

// Rutas para zonas seguras
router.get('/', zonasController.listarZonasSeguras);
router.get('/cercanas', zonasController.buscarZonasCercanas);
router.get('/:id', zonasController.obtenerZonaSegura);
router.post('/', zonasController.crearZonaSegura);
router.put('/:id', zonasController.actualizarZonaSegura);
router.delete('/:id', zonasController.eliminarZonaSegura);
router.post('/:id/verificar', zonasController.verificarZonaSegura);

module.exports = router;
