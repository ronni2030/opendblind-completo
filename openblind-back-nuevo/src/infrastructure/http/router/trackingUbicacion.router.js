const express = require('express');
const router = express.Router();
const trackingController = require('../controllers/shared/trackingUbicacion.controller');

// Rutas para tracking de ubicación
router.post('/', trackingController.registrarUbicacion);
router.get('/ultima/:idUser', trackingController.obtenerUltimaPosicion);
router.get('/historial/:idUser', trackingController.obtenerHistorialUbicaciones);
router.get('/ruta/:idRuta', trackingController.obtenerTrackingPorRuta);

// Ruta admin
router.delete('/limpiar', trackingController.limpiarHistorialAntiguo);

module.exports = router;
