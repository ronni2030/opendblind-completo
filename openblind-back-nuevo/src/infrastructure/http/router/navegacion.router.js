/**
 * Router de Navegación
 * Rutas para cálculo de rutas accesibles y navegación en tiempo real
 */

const express = require('express');
const router = express.Router();

const navegacionController = require('../controllers/shared/navegacion.controller');

/**
 * POST /api/navegacion/calcular-ruta
 * Calcula una ruta accesible entre dos puntos
 * Body: { idUsuario, origen: {latitud, longitud}, destino: {latitud, longitud} }
 */
router.post('/calcular-ruta', navegacionController.calcularRuta);

/**
 * POST /api/navegacion/rutas-alternativas
 * Calcula múltiples rutas alternativas ordenadas por seguridad
 * Body: { idUsuario, origen: {latitud, longitud}, destino: {latitud, longitud} }
 */
router.post('/rutas-alternativas', navegacionController.calcularRutasAlternativas);

/**
 * POST /api/navegacion/iniciar
 * Inicia una sesión de navegación en tiempo real
 * Body: { idUsuario, origen: {latitud, longitud}, destino: {latitud, longitud} }
 */
router.post('/iniciar', navegacionController.iniciarNavegacion);

/**
 * PUT /api/navegacion/actualizar-posicion
 * Actualiza la posición GPS del usuario durante la navegación
 * Body: { idUsuario, latitud, longitud, precision }
 */
router.put('/actualizar-posicion', navegacionController.actualizarPosicion);

/**
 * POST /api/navegacion/recalcular
 * Recalcula la ruta desde la posición actual (cuando se desvía)
 * Body: { idUsuario, latitud, longitud }
 */
router.post('/recalcular', navegacionController.recalcularRuta);

/**
 * POST /api/navegacion/finalizar
 * Finaliza la navegación activa
 * Body: { idUsuario, completada: boolean }
 */
router.post('/finalizar', navegacionController.finalizarNavegacion);

/**
 * GET /api/navegacion/estado/:idUsuario
 * Obtiene el estado actual de la navegación
 */
router.get('/estado/:idUsuario', navegacionController.obtenerEstado);

/**
 * CONFIGURACIÓN DE NAVEGACIÓN (Admin)
 */
router.get('/configuracion', navegacionController.getConfiguracion);
router.put('/configuracion', navegacionController.updateConfiguracion);

module.exports = router;
