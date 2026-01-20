const ruta = (sequelize, type) => {
    return sequelize.define('historial_rutas', {
        idRuta: {
            type: type.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        userIdUser: {
            type: type.INTEGER,
            allowNull: false
        },
        origen: {
            type: type.STRING,
            allowNull: false
        },
        destino: {
            type: type.STRING,
            allowNull: false
        },
        fecha: {
            type: type.STRING,
            allowNull: false
        },
        esFavorita: {
            type: type.BOOLEAN,
            defaultValue: false
        }
    }, {
        timestamps: false,
        tableName: 'historial_rutas',
        freezeTableName: true, // ✅ Agregado
    });
}

module.exports = ruta;