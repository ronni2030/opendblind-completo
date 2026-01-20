const preferenciasUsuario = (sequelize, type) => {
    return sequelize.define('preferencias_usuario', {
        idPreferencia: {
            type: type.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        idUser: {
            type: type.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'idUser'
            }
        },
        // Configuraciones de voz
        velocidadVoz: {
            type: type.ENUM('lenta', 'normal', 'rapida'),
            defaultValue: 'normal',
            comment: 'Velocidad de lectura de voz'
        },
        volumenVoz: {
            type: type.INTEGER,
            defaultValue: 80,
            validate: {
                min: 0,
                max: 100
            },
            comment: 'Volumen de 0 a 100'
        },
        idIdioma: {
            type: type.INTEGER,
            allowNull: true,
            references: {
                model: 'idiomas',
                key: 'idIdioma'
            }
        },
        // Configuraciones de navegación
        nivelDetalleInstrucciones: {
            type: type.ENUM('basico', 'intermedio', 'detallado'),
            defaultValue: 'intermedio',
            comment: 'Nivel de detalle en instrucciones de navegación'
        },
        frecuenciaActualizacion: {
            type: type.INTEGER,
            defaultValue: 5,
            comment: 'Segundos entre actualizaciones de ubicación'
        },
        alertasVibracion: {
            type: type.BOOLEAN,
            defaultValue: true,
            comment: 'Activar feedback háptico'
        },
        // Configuraciones de accesibilidad
        contrasteAlto: {
            type: type.BOOLEAN,
            defaultValue: false,
            comment: 'Activar modo alto contraste'
        },
        tamanoTexto: {
            type: type.ENUM('pequeno', 'mediano', 'grande', 'extragrande'),
            defaultValue: 'mediano'
        },
        // Configuraciones de seguridad
        compartirUbicacion: {
            type: type.BOOLEAN,
            defaultValue: true,
            comment: 'Permitir tracking de ubicación'
        },
        notificacionesEmergencia: {
            type: type.BOOLEAN,
            defaultValue: true
        },
        createPreferencia: {
            type: type.DATE,
            defaultValue: type.NOW,
        },
        updatePreferencia: {
            type: type.DATE,
            defaultValue: type.NOW,
        },
    }, {
        timestamps: false,
        freezeTableName: true, // ✅ Agregar esto
        Comment: 'Tabla Preferencias de Accesibilidad por Usuario'
    });
}

module.exports = preferenciasUsuario;
