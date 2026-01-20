// src/infrastructure/http/router/configPantallas.router.js
'use strict';

const express = require('express');
const router = express.Router();
const configPantallasController = require('../controllers/configPantallas.controller');
const configuracionGlobalController = require('../controllers/admin/configuracionGlobal.controller');

/**
 * Router para Configuración de Pantallas
 * 
 * Endpoints:
 * GET    /api/config/pantallas           - Obtener configuración completa
 * PUT    /api/config/pantallas           - Actualizar configuración
 * PATCH  /api/config/pantallas/field     - Actualizar campo específico
 * POST   /api/config/pantallas/reset     - Resetear configuración
 */

// GET /api/config/pantallas
router.get('/pantallas', configPantallasController.getConfiguracion);
router.get('/tarjeta-id', configPantallasController.getConfiguracion); // Alias

// PUT /api/config/pantallas
router.put('/pantallas', configPantallasController.updateConfiguracion);
router.put('/tarjeta-id', configPantallasController.updateConfiguracion); // Alias

// PATCH /api/config/pantallas/field
router.patch('/pantallas/field', configPantallasController.updateConfigField);

// POST /api/config/pantallas/reset
router.post('/pantallas/reset', configPantallasController.resetConfiguracion);

// 🔔 NOTIFICACIONES (ADMIN)
router.get('/notificaciones', configPantallasController.getNotificaciones);
router.put('/notificaciones', configPantallasController.updateNotificaciones);

// 🌐 COMPATIBILIDAD CON ADMIN FRONT (Mapeo a Configuración Global)
router.get('/accesibilidad', configuracionGlobalController.get);
router.get('/navegacion', configuracionGlobalController.get);
router.get('/privacidad', configuracionGlobalController.get);

module.exports = router;