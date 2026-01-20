const usuarioCtl = {};
const sql = require('../../database/connection/dataBase.sql');
const { cifrarDatos, descifrarDatos } = require('../../../application/encrypDates');
const bcrypt = require('bcrypt');
const orm = require('../../database/connection/dataBase.orm');

// Función para descifrar de forma segura
const descifrarSeguro = (dato) => {
    try {
        return dato ? descifrarDatos(dato) : '';
    } catch (error) {
        console.error('Error al descifrar:', error);
        return '';
    }
};

// Mostrar todos los usuarios activos con sus roles
usuarioCtl.mostrarUsuarios = async (req, res) => {
    try {
        const listaUsuarios = await sql.query(`
            SELECT u.*, GROUP_CONCAT(DISTINCT r.nameRol SEPARATOR ', ') as roles
            FROM users u
            LEFT JOIN detallerols dr ON u.idUser = dr.userIdUser
            LEFT JOIN roles r ON dr.roleIdRol = r.idRol AND r.stateRol = 'activo'
            WHERE u.stateUser = 'active'
            GROUP BY u.idUser
            ORDER BY idUser DESC
        `);

        if (!listaUsuarios || !Array.isArray(listaUsuarios)) {
            return res.json({ success: true, data: [] });
        }

        const usuariosCompletos = listaUsuarios.map(usuario => ({
            ...usuario,
            id: usuario.idUser,
            idUsers: usuario.idUser,
            idUser: usuario.idUser,
            nameUsers: descifrarSeguro(usuario.nameUsers),
            phoneUser: descifrarSeguro(usuario.phoneUser),
            emailUser: descifrarSeguro(usuario.emailUser),
            userName: descifrarSeguro(usuario.userName),
            estado: usuario.stateUser,
            passwordUser: undefined,
            roles: usuario.roles || 'Sin roles asignados'
        }));

        return res.json({ success: true, data: usuariosCompletos });
    } catch (error) {
        console.error('Error al mostrar usuarios:', error);
        return res.status(500).json({ success: false, message: 'Error al obtener los usuarios', error: error.message });
    }
};

// Crear nuevo usuario
usuarioCtl.crearUsuario = async (req, res) => {
    try {
        const { nameUsers, phoneUser, emailUser, userName, passwordUser, roles } = req.body;
        if (!nameUsers || !emailUser || !userName || !passwordUser) {
            return res.status(400).json({ message: 'Nombre, email, usuario y contraseña son obligatorios' });
        }

        const usuarioExiste = await sql.query(
            'SELECT idUser FROM users WHERE userName = ? OR emailUser = ?',
            [cifrarDatos(userName), cifrarDatos(emailUser)]
        );

        if (usuarioExiste && usuarioExiste.length > 0) {
            return res.status(400).json({ message: 'Ya existe un usuario con este nombre de usuario o email' });
        }

        const hashedPassword = await bcrypt.hash(passwordUser, 10);
        const nuevoUsuario = await orm.usuario.create({
            nameUsers: cifrarDatos(nameUsers),
            phoneUser: cifrarDatos(phoneUser || ''),
            emailUser: cifrarDatos(emailUser),
            userName: cifrarDatos(userName),
            passwordUser: hashedPassword,
            stateUser: 'active',
            createUser: new Date().toLocaleString(),
        });

        if (roles && Array.isArray(roles)) {
            for (const rolId of roles) {
                await orm.detalleRol.create({
                    userIdUser: nuevoUsuario.idUser,
                    roleIdRol: rolId,
                    createDetalleRol: new Date().toLocaleString()
                });
            }
        }

        return res.status(201).json({ message: 'Usuario creado exitosamente', idUser: nuevoUsuario.idUser });
    } catch (error) {
        console.error('Error al crear usuario:', error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Actualizar usuario
usuarioCtl.actualizarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const { nameUsers, phoneUser, emailUser, userName, roles } = req.body;

        const usuarioExiste = await sql.query('SELECT idUser FROM users WHERE idUser = ?', [id]);
        if (!usuarioExiste || usuarioExiste.length === 0) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        await sql.query(
            `UPDATE users SET nameUsers = ?, phoneUser = ?, emailUser = ?, userName = ?, updateUser = NOW() WHERE idUser = ?`,
            [cifrarDatos(nameUsers), cifrarDatos(phoneUser || ''), cifrarDatos(emailUser), cifrarDatos(userName), id]
        );

        if (roles && Array.isArray(roles)) {
            await sql.query('DELETE FROM detallerols WHERE userIdUser = ?', [id]);
            for (const rolId of roles) {
                await sql.query(
                    'INSERT INTO detallerols (userIdUser, roleIdRol, createDetalleRol) VALUES (?, ?, NOW())',
                    [id, rolId]
                );
            }
        }

        return res.json({ success: true, message: 'Usuario actualizado exitosamente' });
    } catch (error) {
        console.error('Error al actualizar usuario:', error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Eliminar (desactivar) usuario
usuarioCtl.eliminarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        await sql.query("UPDATE users SET stateUser = 'inactive', updateUser = NOW() WHERE idUser = ?", [id]);
        return res.json({ success: true, message: 'Usuario desactivado' });
    } catch (error) {
        console.error('Error al desactivar usuario:', error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Obtener un usuario por ID
usuarioCtl.obtenerUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const usuarios = await sql.query('SELECT * FROM users WHERE idUser = ?', [id]);
        if (!usuarios || usuarios.length === 0) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        const usuario = usuarios[0];
        return res.json({
            success: true,
            data: {
                ...usuario,
                nameUsers: descifrarSeguro(usuario.nameUsers),
                phoneUser: descifrarSeguro(usuario.phoneUser),
                emailUser: descifrarSeguro(usuario.emailUser),
                userName: descifrarSeguro(usuario.userName)
            }
        });
    } catch (error) {
        console.error('Error al obtener usuario:', error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Buscar usuarios
usuarioCtl.buscarUsuarios = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query || query.length < 2) {
            return res.status(400).json({ message: 'Consulta muy corta' });
        }
        const find = `%${query}%`;
        const usuarios = await sql.query(
            "SELECT * FROM users WHERE stateUser = 'active' AND (userName LIKE ? OR emailUser LIKE ?)",
            [find, find]
        );
        return res.json({ success: true, data: usuarios });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Asignar rol
usuarioCtl.asignarRol = async (req, res) => {
    try {
        const { usuarioId, rolId } = req.body;
        await sql.query('INSERT INTO detallerols (userIdUser, roleIdRol, createDetalleRol) VALUES (?, ?, NOW())', [usuarioId, rolId]);
        return res.json({ success: true, message: 'Rol asignado' });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Remover rol
usuarioCtl.removerRol = async (req, res) => {
    try {
        const { usuarioId, rolId } = req.body;
        await sql.query('DELETE FROM detallerols WHERE userIdUser = ? AND roleIdRol = ?', [usuarioId, rolId]);
        return res.json({ success: true, message: 'Rol removido' });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Cambiar estado
usuarioCtl.cambiarEstado = async (req, res) => {
    try {
        const { id } = req.params;
        const { estado } = req.body;
        await sql.query('UPDATE users SET stateUser = ?, updateUser = NOW() WHERE idUser = ?', [estado, id]);
        return res.json({ success: true, message: 'Estado actualizado' });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Obtener estadísticas de usuarios
usuarioCtl.obtenerEstadisticas = async (req, res) => {
    try {
        const estadisticas = await sql.query(`
            SELECT 
                COUNT(CASE WHEN stateUser = 'active' THEN 1 END) as usuariosActivos,
                COUNT(CASE WHEN stateUser = 'inactive' THEN 1 END) as usuariosInactivos,
                COUNT(*) as totalUsuarios
            FROM users
        `);

        return res.json({ success: true, data: estadisticas[0] });
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = usuarioCtl;