/**
 * Router de Contactos de Emergencia
 * Arquitectura Hexagonal
 */

const express = require('express');
const router = express.Router();

const {
  getAllContactos,
  obtenerContactos,
  obtenerContacto,
  createContacto,
  updateContacto,
  removeContacto,
  actualizarPrioridad,
  obtenerContactoPrincipal
} = require('../controllers/contactoEmergencia.controller');

router.get('/', getAllContactos);

/**
 * GET /api/contactos-emergencia/usuario/:idUsuario
 * Obtener todos los contactos de un usuario
 */
router.get('/usuario/:idUsuario', obtenerContactos);

/**
 * GET /api/contactos-emergencia/usuario/:idUsuario/principal
 * Obtener contacto principal (mayor prioridad)
 */
router.get('/usuario/:idUsuario/principal', obtenerContactoPrincipal);

/**
 * GET /api/contactos-emergencia/:id
 * Obtener un contacto específico
 */
router.get('/:id', obtenerContacto);

/**
 * POST /api/contactos-emergencia
 * Crear nuevo contacto de emergencia
 */
router.post('/', createContacto);

/**
 * PUT /api/contactos-emergencia/:id
 * Actualizar contacto
 */
router.put('/:id', updateContacto);

/**
 * PUT /api/contactos-emergencia/:id/prioridad
 * Actualizar solo la prioridad
 */
router.put('/:id/prioridad', actualizarPrioridad);

/**
 * DELETE /api/contactos-emergencia/:id
 * Eliminar contacto
 */
router.delete('/:id', removeContacto);

module.exports = router;
