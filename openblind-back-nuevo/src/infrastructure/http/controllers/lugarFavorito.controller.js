const lugarFavoritoCtl = {};
const sql = require('../../database/connection/dataBase.sql');

// Función auxiliar para asegurar que el cliente existe
async function asegurarClienteExiste(idCliente) {
    try {
        const [cliente] = await sql.query(
            'SELECT idClientes FROM clientes WHERE idClientes = ?',
            [idCliente]
        );
        if (cliente.length === 0) {
            await sql.query(
                'INSERT INTO clientes (idClientes) VALUES (?)',
                [idCliente]
            );
            console.log(`Cliente ${idCliente} creado automáticamente`);
        }
    } catch (error) {
        console.error('Error al asegurar cliente:', error);
        throw error;
    }
}

// Mostrar todos los lugares favoritos de un cliente (Original)
lugarFavoritoCtl.obtenerLugares = async (req, res) => {
    try {
        const { idCliente } = req.params;
        const [lugares] = await sql.query(
            'SELECT * FROM lugares_favoritos WHERE idCliente = ? ORDER BY createLugarFavorito DESC',
            [idCliente]
        );
        return res.json({ success: true, data: lugares });
    } catch (error) {
        console.error('Error al obtener lugares favoritos:', error);
        return res.status(500).json({ message: 'Error al obtener lugares favoritos', error: error.message });
    }
};

// Obtener un lugar favorito específico (Original)
lugarFavoritoCtl.obtenerLugar = async (req, res) => {
    try {
        const { id } = req.params;
        const lugar = await sql.query(
            'SELECT * FROM lugares_favoritos WHERE id_lugar = ?',
            [id]
        );
        if (lugar.length === 0) {
            return res.status(404).json({ message: 'Lugar no encontrado' });
        }
        return res.json({ success: true, data: lugar[0] });
    } catch (error) {
        console.error('Error al obtener lugar:', error);
        return res.status(500).json({ message: 'Error al obtener lugar', error: error.message });
    }
};

// Crear nuevo lugar favorito (Original)
lugarFavoritoCtl.crearLugar = async (req, res) => {
    try {
        const { idCliente, nombreLugar, direccion, latitud, longitud, icono } = req.body;
        if (!idCliente || !nombreLugar || !direccion) {
            return res.status(400).json({ message: 'idCliente, nombreLugar y direccion son obligatorios' });
        }
        await asegurarClienteExiste(idCliente);
        const [result] = await sql.query(
            `INSERT INTO lugares_favoritos
            (idCliente, nombre, direccion, latitud, longitud, icono, stateLugarFavorito, createLugarFavorito, updateLugarFavorito)
            VALUES (?, ?, ?, ?, ?, ?, 'activo', NOW(), NOW())`,
            [idCliente, nombreLugar, direccion, latitud || null, longitud || null, icono || 'place']
        );
        return res.status(201).json({ success: true, message: 'Lugar favorito creado exitosamente', data: { idLugarFavorito: result.insertId } });
    } catch (error) {
        console.error('Error al crear lugar favorito:', error);
        return res.status(500).json({ message: 'Error al crear lugar favorito', error: error.message });
    }
};

// Actualizar lugar favorito (Original)
lugarFavoritoCtl.actualizarLugar = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombreLugar, direccion, latitud, longitud, icono } = req.body;
        if (!nombreLugar || !direccion) {
            return res.status(400).json({ message: 'nombreLugar y direccion son obligatorios' });
        }
        const [result] = await sql.query(
            `UPDATE lugares_favoritos SET
                nombre = ?,
                direccion = ?,
                latitud = ?,
                longitud = ?,
                icono = ?,
                updateLugarFavorito = NOW()
            WHERE id_lugar = ?`,
            [nombreLugar, direccion, latitud || null, longitud || null, icono || 'place', id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Lugar no encontrado' });
        }
        return res.json({ success: true, message: 'Lugar actualizado exitosamente' });
    } catch (error) {
        console.error('Error al actualizar lugar:', error);
        return res.status(500).json({ message: 'Error al actualizar lugar', error: error.message });
    }
};

// Eliminar lugar favorito (Original)
lugarFavoritoCtl.eliminarLugar = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await sql.query('DELETE FROM lugares_favoritos WHERE id_lugar = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Lugar no encontrado' });
        }
        return res.json({ success: true, message: 'Lugar eliminado exitosamente' });
    } catch (error) {
        console.error('Error al eliminar lugar:', error);
        return res.status(500).json({ message: 'Error al eliminar lugar', error: error.message });
    }
};

// ===== MÉTODOS PARA FRONT EXTERNO / ADMIN =====

// GET todos los lugares
lugarFavoritoCtl.getAllLugares = async (req, res) => {
    try {
        const userId = req.query.userId || 1;
        const [lugares] = await sql.query(
            `SELECT 
                id_lugar as id, 
                id_lugar as id_lugar, 
                nombre as nombre, 
                direccion as direccion, 
                latitud as latitud, 
                longitud as longitud, 
                icono as icono 
            FROM lugares_favoritos 
            WHERE idCliente = ? AND stateLugarFavorito = 'activo'
            ORDER BY createLugarFavorito DESC`,
            [userId]
        );
        return res.apiResponse ? res.apiResponse(lugares) : res.json({ success: true, data: lugares });
    } catch (error) {
        console.error('Error al obtener lugares:', error);
        return res.apiError ? res.apiError('Error al obtener lugares favoritos', 500, error.message) : res.status(500).json({ success: false, message: error.message });
    }
};

// POST crear lugar
lugarFavoritoCtl.createLugar = async (req, res) => {
    try {
        const { nombre, direccion, icono, latitud, longitud, userId } = req.body;
        const ID_CLIENTE = userId || 1;
        if (!nombre || !direccion) {
            return res.apiError ? res.apiError('Nombre y dirección son obligatorios', 400) : res.status(400).json({ success: false, message: 'Faltan datos' });
        }
        await asegurarClienteExiste(ID_CLIENTE);
        const [result] = await sql.query(
            `INSERT INTO lugares_favoritos
            (idCliente, nombre, direccion, latitud, longitud, icono, stateLugarFavorito, createLugarFavorito, updateLugarFavorito)
            VALUES (?, ?, ?, ?, ?, ?, 'activo', NOW(), NOW())`,
            [ID_CLIENTE, nombre, direccion, latitud || null, longitud || null, icono || 'place']
        );
        const nuevoLugar = { id: result.insertId, id_lugar: result.insertId, nombre, direccion, latitud, longitud, icono: icono || 'place' };
        return res.apiResponse ? res.apiResponse(nuevoLugar, 201, 'Lugar favorito creado') : res.status(201).json({ success: true, data: nuevoLugar });
    } catch (error) {
        console.error('Error al crear lugar:', error);
        return res.apiError ? res.apiError('Error al crear lugar favorito', 500, error.message) : res.status(500).json({ success: false, message: error.message });
    }
};

// PUT actualizar lugar
lugarFavoritoCtl.updateLugar = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, direccion, icono, latitud, longitud } = req.body;
        if (!nombre || !direccion) {
            return res.apiError ? res.apiError('Nombre y dirección son obligatorios', 400) : res.status(400).json({ success: false, message: 'Faltan datos' });
        }
        const [result] = await sql.query(
            `UPDATE lugares_favoritos SET
                nombre = ?,
                direccion = ?,
                latitud = ?,
                longitud = ?,
                icono = ?,
                updateLugarFavorito = NOW()
            WHERE id_lugar = ?`,
            [nombre, direccion, latitud || null, longitud || null, icono || 'place', id]
        );
        if (result.affectedRows === 0) {
            return res.apiError ? res.apiError('Lugar no encontrado', 404) : res.status(404).json({ success: false, message: '404' });
        }
        const lugarActualizado = { id, id_lugar: id, nombre, direccion, latitud, longitud, icono: icono || 'place' };
        return res.apiResponse ? res.apiResponse(lugarActualizado, 200, 'Lugar favorito actualizado') : res.json({ success: true, data: lugarActualizado });
    } catch (error) {
        console.error('Error al actualizar lugar:', error);
        return res.apiError ? res.apiError('Error al actualizar lugar favorito', 500, error.message) : res.status(500).json({ success: false, message: error.message });
    }
};

// DELETE eliminar lugar
lugarFavoritoCtl.removeLugar = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await sql.query('DELETE FROM lugares_favoritos WHERE id_lugar = ?', [id]);
        if (result.affectedRows === 0) {
            return res.apiError ? res.apiError('Lugar no encontrado', 404) : res.status(404).json({ success: false, message: '404' });
        }
        return res.apiResponse ? res.apiResponse(null, 200, 'Lugar favorito eliminado') : res.json({ success: true, message: 'Eliminado' });
    } catch (error) {
        console.error('Error al eliminar lugar:', error);
        return res.apiError ? res.apiError('Error al eliminar lugar favorito', 500, error.message) : res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = lugarFavoritoCtl;
