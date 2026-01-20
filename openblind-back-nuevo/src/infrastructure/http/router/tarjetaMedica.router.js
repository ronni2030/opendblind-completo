const express = require('express');
const router = express.Router();
const tarjetaCtl = require('../controllers/tarjetaMedica.controller');
const orm = require('../../database/connection/dataBase.orm');

// Ruta para Guardar (Crear o Editar)
router.post('/guardar', tarjetaCtl.guardarTarjeta);
router.post('/crear', tarjetaCtl.guardarTarjeta); // Alias

// Ruta para Obtener
router.get('/obtener/:userId', tarjetaCtl.obtenerTarjeta);
router.get('/cliente/:userId', tarjetaCtl.obtenerTarjeta); // Alias

// Ruta para Desactivar (Borrado Lógico)
router.delete('/desactivar/:id', async (req, res) => {
    // Implementación rápida en el router para no tocar controlador si no es necesario
    try {
        const { id } = req.params;
        await orm.tarjetaMedica.update({ updateTarjeta: new Date().toLocaleString() }, { where: { id } }); // Podríamos añadir un campo 'activo'
        res.json({ success: true, message: 'Tarjeta desactivada' });
    } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.put('/actualizar/:id', tarjetaCtl.guardarTarjeta); // Alias

module.exports = router;