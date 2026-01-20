const contactoEmergenciaCtl = {};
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

// Mostrar todos los contactos de emergencia de un cliente (Original)
contactoEmergenciaCtl.obtenerContactos = async (req, res) => {
    try {
        const { idCliente } = req.params;
        const [contactos] = await sql.query(
            'SELECT * FROM contactos_emergencia WHERE idCliente = ? ORDER BY createContactoEmergencia DESC',
            [idCliente]
        );
        return res.json({ success: true, data: contactos });
    } catch (error) {
        console.error('Error al obtener contactos de emergencia:', error);
        return res.status(500).json({ message: 'Error al obtener contactos de emergencia', error: error.message });
    }
};

// Obtener un contacto específico (Original)
contactoEmergenciaCtl.obtenerContacto = async (req, res) => {
    try {
        const { id } = req.params;
        const contacto = await sql.query(
            'SELECT * FROM contactos_emergencia WHERE idContactoEmergencia = ?',
            [id]
        );
        if (contacto.length === 0) {
            return res.status(404).json({ message: 'Contacto no encontrado' });
        }
        return res.json({ success: true, data: contacto[0] });
    } catch (error) {
        console.error('Error al obtener contacto:', error);
        return res.status(500).json({ message: 'Error al obtener contacto', error: error.message });
    }
};

// Crear nuevo contacto de emergencia (Original)
contactoEmergenciaCtl.crearContacto = async (req, res) => {
    try {
        const { idCliente, nombreContacto, telefono, relacion, prioridad } = req.body;
        if (!idCliente || !nombreContacto || !telefono) {
            return res.status(400).json({ message: 'idCliente, nombreContacto y telefono son obligatorios' });
        }
        await asegurarClienteExiste(idCliente);
        const [result] = await sql.query(
            `INSERT INTO contactos_emergencia
            (idCliente, nombreContacto, telefono, relacion, prioridad, stateContactoEmergencia, createContactoEmergencia, updateContactoEmergencia)
            VALUES (?, ?, ?, ?, ?, 'activo', NOW(), NOW())`,
            [idCliente, nombreContacto, telefono, relacion || '', prioridad || 1]
        );
        return res.status(201).json({ success: true, message: 'Contacto de emergencia creado exitosamente', data: { idContactoEmergencia: result.insertId } });
    } catch (error) {
        console.error('Error al crear contacto de emergencia:', error);
        return res.status(500).json({ message: 'Error al crear contacto de emergencia', error: error.message });
    }
};

// Actualizar contacto de emergencia (Original)
contactoEmergenciaCtl.actualizarContacto = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombreContacto, telefono, relacion, prioridad } = req.body;
        if (!nombreContacto || !telefono) {
            return res.status(400).json({ message: 'nombreContacto y telefono son obligatorios' });
        }
        const [result] = await sql.query(
            `UPDATE contactos_emergencia SET
                nombreContacto = ?,
                telefono = ?,
                relacion = ?,
                prioridad = ?,
                updateContactoEmergencia = NOW()
            WHERE idContactoEmergencia = ?`,
            [nombreContacto, telefono, relacion || '', prioridad || 1, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Contacto no encontrado' });
        }
        return res.json({ success: true, message: 'Contacto actualizado exitosamente' });
    } catch (error) {
        console.error('Error al actualizar contacto:', error);
        return res.status(500).json({ message: 'Error al actualizar contacto', error: error.message });
    }
};

// Eliminar contacto de emergencia (Original)
contactoEmergenciaCtl.eliminarContacto = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await sql.query('DELETE FROM contactos_emergencia WHERE idContactoEmergencia = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Contacto no encontrado' });
        }
        return res.json({ success: true, message: 'Contacto eliminado exitosamente' });
    } catch (error) {
        console.error('Error al eliminar contacto:', error);
        return res.status(500).json({ message: 'Error al eliminar contacto', error: error.message });
    }
};

// ===== MÉTODOS PARA FRONT EXTERNO / ADMIN =====

// GET todos los contactos
contactoEmergenciaCtl.getAllContactos = async (req, res) => {
    try {
        const userId = req.query.userId || 1;
        const [contactos] = await sql.query(
            `SELECT 
                idContactoEmergencia as id,
                idContactoEmergencia as id_contacto, 
                nombreContacto as nombre, 
                telefono as telefono, 
                relacion as relacion, 
                prioridad as prioridad 
            FROM contactos_emergencia 
            WHERE idCliente = ? AND stateContactoEmergencia = 'activo'
            ORDER BY createContactoEmergencia DESC`,
            [userId]
        );
        return res.apiResponse ? res.apiResponse(contactos) : res.json({ success: true, data: contactos });
    } catch (error) {
        console.error('Error al obtener contactos:', error);
        return res.apiError ? res.apiError('Error al obtener contactos', 500, error.message) : res.status(500).json({ success: false, message: error.message });
    }
};

// POST crear contacto
contactoEmergenciaCtl.createContacto = async (req, res) => {
    try {
        const { nombre, telefono, relacion, prioridad, userId } = req.body;
        const ID_CLIENTE = userId || 1;
        if (!nombre || !telefono) {
            return res.apiError ? res.apiError('Nombre y teléfono son obligatorios', 400) : res.status(400).json({ success: false, message: 'Faltan datos' });
        }
        await asegurarClienteExiste(ID_CLIENTE);
        const [result] = await sql.query(
            `INSERT INTO contactos_emergencia
            (idCliente, nombreContacto, telefono, relacion, prioridad, stateContactoEmergencia, createContactoEmergencia, updateContactoEmergencia)
            VALUES (?, ?, ?, ?, ?, 'activo', NOW(), NOW())`,
            [ID_CLIENTE, nombre, telefono, relacion || '', prioridad || 1]
        );
        const nuevoContacto = { id: result.insertId, id_contacto: result.insertId, nombre, telefono, relacion, prioridad: prioridad || 1 };
        return res.apiResponse ? res.apiResponse(nuevoContacto, 201, 'Contacto creado') : res.status(201).json({ success: true, data: nuevoContacto });
    } catch (error) {
        console.error('Error al crear contacto:', error);
        return res.apiError ? res.apiError('Error al crear contacto', 500, error.message) : res.status(500).json({ success: false, message: error.message });
    }
};

// PUT actualizar contacto
contactoEmergenciaCtl.updateContacto = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, telefono, relacion, prioridad } = req.body;
        if (!nombre || !telefono) {
            return res.apiError ? res.apiError('Nombre y teléfono son obligatorios', 400) : res.status(400).json({ success: false, message: 'Faltan datos' });
        }
        const [result] = await sql.query(
            `UPDATE contactos_emergencia SET
                nombreContacto = ?,
                telefono = ?,
                relacion = ?,
                prioridad = ?,
                updateContactoEmergencia = NOW()
            WHERE idContactoEmergencia = ?`,
            [nombre, telefono, relacion || '', prioridad || 1, id]
        );
        if (result.affectedRows === 0) {
            return res.apiError ? res.apiError('Contacto no encontrado', 404) : res.status(404).json({ success: false, message: '404' });
        }
        const contactoActualizado = { id, id_contacto: id, nombre, telefono, relacion, prioridad: prioridad || 1 };
        return res.apiResponse ? res.apiResponse(contactoActualizado, 200, 'Contacto actualizado') : res.json({ success: true, data: contactoActualizado });
    } catch (error) {
        console.error('Error al actualizar contacto:', error);
        return res.apiError ? res.apiError('Error al actualizar contacto', 500, error.message) : res.status(500).json({ success: false, message: error.message });
    }
};

// DELETE eliminar contacto
contactoEmergenciaCtl.removeContacto = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await sql.query('DELETE FROM contactos_emergencia WHERE idContactoEmergencia = ?', [id]);
        if (result.affectedRows === 0) {
            return res.apiError ? res.apiError('Contacto no encontrado', 404) : res.status(404).json({ success: false, message: '404' });
        }
        return res.apiResponse ? res.apiResponse(null, 200, 'Contacto eliminado') : res.json({ success: true, message: 'Eliminado' });
    } catch (error) {
        console.error('Error al eliminar contacto:', error);
        return res.apiError ? res.apiError('Error al eliminar contacto', 500, error.message) : res.status(500).json({ success: false, message: error.message });
    }
};

// Actualizar solo la prioridad
contactoEmergenciaCtl.actualizarPrioridad = async (req, res) => {
    try {
        const { id } = req.params;
        const { prioridad } = req.body;
        const [result] = await sql.query(
            'UPDATE contactos_emergencia SET prioridad = ?, updateContactoEmergencia = NOW() WHERE idContactoEmergencia = ?',
            [prioridad || 1, id]
        );
        if (result.affectedRows === 0) {
            return res.apiError ? res.apiError('Contacto no encontrado', 404) : res.status(404).json({ success: false, message: '404' });
        }
        return res.apiResponse ? res.apiResponse(null, 200, 'Prioridad actualizada') : res.json({ success: true, message: 'Prioridad actualizada' });
    } catch (error) {
        console.error('Error al actualizar prioridad:', error);
        return res.apiError ? res.apiError('Error al actualizar prioridad', 500, error.message) : res.status(500).json({ success: false, message: error.message });
    }
};

// Obtener contacto principal
contactoEmergenciaCtl.obtenerContactoPrincipal = async (req, res) => {
    try {
        const { idUsuario } = req.params;
        const [contactos] = await sql.query(
            'SELECT * FROM contactos_emergencia WHERE idCliente = ? AND stateContactoEmergencia = "activo" ORDER BY prioridad ASC LIMIT 1',
            [idUsuario || 1]
        );
        if (contactos.length === 0) {
            return res.apiError ? res.apiError('No se encontró contacto principal', 404) : res.status(404).json({ success: false, message: 'No encontrado' });
        }
        return res.apiResponse ? res.apiResponse(contactos[0]) : res.json({ success: true, data: contactos[0] });
    } catch (error) {
        console.error('Error al obtener contacto principal:', error);
        return res.apiError ? res.apiError('Error al obtener contacto principal', 500, error.message) : res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = contactoEmergenciaCtl;
