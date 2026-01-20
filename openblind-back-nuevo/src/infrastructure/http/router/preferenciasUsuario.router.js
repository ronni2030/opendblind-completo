const express = require('express');
const router = express.Router();
const preferenciasController = require('../controllers/shared/preferenciasUsuario.controller');

// Rutas para preferencias de usuario
router.get('/:idUser', preferenciasController.obtenerPreferenciasPorUsuario);
router.get('/usuario/:idUser', preferenciasController.obtenerPreferenciasPorUsuario); // Alias
router.post('/', preferenciasController.crearPreferencias);
router.put('/:idUser', preferenciasController.actualizarPreferencias);
router.post('/:idUser/resetear', preferenciasController.resetearPreferencias);
router.post('/resetear/:idUser', preferenciasController.resetearPreferencias); // Alias

module.exports = router;
