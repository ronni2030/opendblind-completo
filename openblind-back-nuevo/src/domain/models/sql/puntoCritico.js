const puntoCritico = (sequelize, type) => {
    return sequelize.define('puntos_criticos', {
        idPuntoCritico: {
            type: type.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        nombrePunto: {
            type: type.STRING(100),
            allowNull: false,
        },
        descripcion: {
            type: type.TEXT,
            allowNull: true,
        },
        tipo: {
            type: type.ENUM('obra', 'obstaculo', 'peligro', 'zona_inaccesible', 'otro'),
            defaultValue: 'obstaculo',
            comment: 'Tipo de punto crítico'
        },
        severidad: {
            type: type.ENUM('baja', 'media', 'alta', 'critica'),
            defaultValue: 'media',
            comment: 'Nivel de peligro/dificultad'
        },
        // Ubicación
        latitud: {
            type: type.DECIMAL(10, 8),
            allowNull: false,
        },
        longitud: {
            type: type.DECIMAL(11, 8),
            allowNull: false,
        },
        radio: {
            type: type.FLOAT,
            defaultValue: 20,
            comment: 'Radio de afectación en metros'
        },
        // Detalles del problema
        esTemporal: {
            type: type.BOOLEAN,
            defaultValue: true,
            comment: 'Si es temporal o permanente'
        },
        fechaInicio: {
            type: type.DATE,
            allowNull: true,
            comment: 'Cuando inició el problema'
        },
        fechaEstimadaFin: {
            type: type.DATE,
            allowNull: true,
            comment: 'Cuando se estima que termine'
        },
        // Reportes
        reportadoPor: {
            type: type.INTEGER,
            allowNull: true,
            references: {
                model: 'users',
                key: 'idUser'
            },
            comment: 'Usuario que reportó'
        },
        verificado: {
            type: type.BOOLEAN,
            defaultValue: false,
            comment: 'Verificado por admin'
        },
        numeroReportes: {
            type: type.INTEGER,
            defaultValue: 1,
            comment: 'Cantidad de reportes recibidos'
        },
        // Recomendación
        rutaAlternativa: {
            type: type.TEXT,
            allowNull: true,
            comment: 'Sugerencia de ruta alternativa'
        },
        // Estado
        estado: {
            type: type.ENUM('activo', 'en_revision', 'resuelto', 'descartado'),
            defaultValue: 'activo'
        },
        activo: {
            type: type.BOOLEAN,
            defaultValue: true
        },
        createPuntoCritico: {
            type: type.DATE,
            defaultValue: type.NOW,
        },
        updatePuntoCritico: {
            type: type.DATE,
            defaultValue: type.NOW,
        },
    }, {
        timestamps: false,
        freezeTableName: true, // ✅ Agregar esto
        indexes: [
            {
                fields: ['latitud', 'longitud']
            },
            {
                fields: ['tipo', 'estado', 'activo']
            },
            {
                fields: ['fechaInicio', 'fechaEstimadaFin']
            }
        ],
        Comment: 'Tabla Puntos Críticos y Obstáculos'
    });
}

module.exports = puntoCritico;
