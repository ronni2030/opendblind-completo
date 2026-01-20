const express = require('express');
const router = express.Router();
const puntosController = require('../controllers/admin/puntosCriticos.controller');

// Rutas para puntos críticos
router.get('/', puntosController.listarPuntosCriticos);
router.get('/cercanos', puntosController.buscarPuntosCercanos);
router.get('/:id', puntosController.obtenerPuntoCritico);
router.post('/', puntosController.crearPuntoCritico);
router.put('/:id', puntosController.actualizarPuntoCritico);
router.delete('/:id', puntosController.eliminarPuntoCritico);
router.post('/:id/resolver', puntosController.marcarComoResuelto);
router.post('/:id/verificar', puntosController.verificarPuntoCritico);

module.exports = router;
