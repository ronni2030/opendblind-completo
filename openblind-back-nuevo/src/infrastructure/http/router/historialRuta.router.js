const express = require('express');
const router = express.Router();
const { guardarRuta, obtenerHistorial, toggleFavorita, eliminarRuta, getAllRutas, getEstadisticas, getZonasFrecuentes } = require('../controllers/historialRuta.controller');

// Obtener todas las rutas (Admin)
router.get('/', getAllRutas);

// Obtener zonas frecuentes (Admin)
router.get('/zonas-frecuentes', getZonasFrecuentes);

// Obtener estadísticas (Admin)
router.get('/estadisticas', getEstadisticas);

// Ruta para Guardar nueva ruta
router.post('/guardar', guardarRuta);

// Ruta para Obtener historial de un usuario
router.get('/historial/:userId', obtenerHistorial);

// Ruta para Marcar/Desmarcar favorita
router.put('/favorita/:idRuta', toggleFavorita);

// Ruta para Eliminar del historial
router.delete('/eliminar/:idRuta', eliminarRuta);

module.exports = router;
