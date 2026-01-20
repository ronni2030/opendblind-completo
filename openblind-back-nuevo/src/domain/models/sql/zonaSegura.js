const zonaSegura = (sequelize, type) => {
    return sequelize.define('zonas_seguras', {
        idZonaSegura: {
            type: type.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        nombreZona: {
            type: type.STRING(100),
            allowNull: false,
        },
        descripcion: {
            type: type.TEXT,
            allowNull: true,
        },
        tipo: {
            type: type.ENUM('parada_segura', 'cruce_accesible', 'zona_protegida', 'punto_encuentro'),
            defaultValue: 'parada_segura',
            comment: 'Tipo de zona segura'
        },
        // Coordenadas del centro de la zona
        latitud: {
            type: type.DECIMAL(10, 8),
            allowNull: false,
        },
        longitud: {
            type: type.DECIMAL(11, 8),
            allowNull: false,
        },
        // Radio de la zona en metros
        radio: {
            type: type.FLOAT,
            defaultValue: 50,
            comment: 'Radio de la zona segura en metros'
        },
        // Características de accesibilidad
        tieneRampa: {
            type: type.BOOLEAN,
            defaultValue: false
        },
        tieneSenalAuditiva: {
            type: type.BOOLEAN,
            defaultValue: false
        },
        tieneSenalTactil: {
            type: type.BOOLEAN,
            defaultValue: false
        },
        iluminacion: {
            type: type.ENUM('buena', 'regular', 'mala', 'sin_iluminacion'),
            defaultValue: 'regular'
        },
        // Información adicional
        horarioDisponible: {
            type: type.STRING(100),
            allowNull: true,
            comment: 'Ej: 24/7, 06:00-22:00'
        },
        contactoEmergencia: {
            type: type.STRING(50),
            allowNull: true
        },
        // Gestión administrativa
        verificado: {
            type: type.BOOLEAN,
            defaultValue: false,
            comment: 'Verificado por admin'
        },
        creadoPor: {
            type: type.ENUM('admin', 'comunidad', 'sistema'),
            defaultValue: 'admin'
        },
        activo: {
            type: type.BOOLEAN,
            defaultValue: true
        },
        createZonaSegura: {
            type: type.DATE,
            defaultValue: type.NOW,
        },
        updateZonaSegura: {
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
                fields: ['tipo', 'activo']
            }
        ],
        Comment: 'Tabla Zonas Seguras para Navegación'
    });
}

module.exports = zonaSegura;
