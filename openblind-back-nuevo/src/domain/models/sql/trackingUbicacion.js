const trackingUbicacion = (sequelize, type) => {
    return sequelize.define('tracking_ubicacion', {
        idTracking: {
            type: type.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        idUser: {
            type: type.INTEGER,
            allowNull: false
            // ✅ SIN references aquí - las definimos en las relaciones
        },
        latitud: {
            type: type.DECIMAL(10, 8),
            allowNull: false,
        },
        longitud: {
            type: type.DECIMAL(11, 8),
            allowNull: false,
        },
        precision: {
            type: type.FLOAT,
            allowNull: true,
            comment: 'Precisión en metros'
        },
        velocidad: {
            type: type.FLOAT,
            allowNull: true,
            comment: 'Velocidad en m/s'
        },
        direccion: {
            type: type.FLOAT,
            allowNull: true,
            comment: 'Dirección en grados (0-360)'
        },
        altitud: {
            type: type.FLOAT,
            allowNull: true,
            comment: 'Altitud en metros'
        },
        tipoEvento: {
            type: type.ENUM('navegacion_activa', 'seguimiento', 'emergencia', 'manual'),
            defaultValue: 'navegacion_activa',
            comment: 'Tipo de tracking'
        },
        idRuta: {
            type: type.INTEGER,
            allowNull: true
            // ✅ SIN references aquí - las definimos en las relaciones
        },
        activo: {
            type: type.BOOLEAN,
            defaultValue: true
        },
        fechaRegistro: {
            type: type.DATE,
            defaultValue: type.NOW,
        },
    }, {
        timestamps: false,
        tableName: 'tracking_ubicacion',
        freezeTableName: true, // ✅ CRÍTICO: Evita pluralización
        indexes: [
            {
                fields: ['idUser', 'fechaRegistro']
            },
            {
                fields: ['idRuta']
            }
        ],
        comment: 'Tabla Tracking de Ubicación en Tiempo Real'
    });
}

module.exports = trackingUbicacion;