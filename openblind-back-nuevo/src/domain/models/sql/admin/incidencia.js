const { DataTypes } = require('sequelize');
const sequelize = require('../../../config/database');

const Incidencia = sequelize.define('Incidencia', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  titulo: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  zona: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  tipo: {
    type: DataTypes.ENUM('accesibilidad', 'señalización', 'infraestructura', 'otro'),
    defaultValue: 'accesibilidad'
  },
  estado: {
    type: DataTypes.ENUM('pendiente', 'en_revision', 'resuelta', 'descartada'),
    defaultValue: 'pendiente'
  },
  fecha: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'incidencias',
  timestamps: true
});

// ============ MÉTODOS PARA ARQUITECTURA HEXAGONAL ============

// Método para convertir modelo Sequelize a entidad
Incidencia.prototype.toEntity = function() {
  // 🔧 CORRECCIÓN: Cambiado de ../../../../ a ../../../ (3 niveles arriba, no 4)
  const IncidenciaEntity = require('../../../entities/Incidencia');
  return new IncidenciaEntity({
    id: this.id,
    titulo: this.titulo,
    descripcion: this.descripcion,
    zona: this.zona,
    tipo: this.tipo,
    estado: this.estado,
    fecha: this.fecha,
    activo: this.activo,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt
  });
};

// Método para convertir entidad a objeto plano para Sequelize
Incidencia.fromEntity = function(entidad) {
  return {
    titulo: entidad.titulo,
    descripcion: entidad.descripcion,
    zona: entidad.zona,
    tipo: entidad.tipo,
    estado: entidad.estado,
    fecha: entidad.fecha,
    activo: entidad.activo
  };
};

// Métodos de negocio
Incidencia.prototype.marcarComoResuelta = function() {
  this.estado = 'resuelta';
  return this.save();
};

Incidencia.prototype.puedeSerEditada = function() {
  return this.estado === 'pendiente' || this.estado === 'en_revision';
};

module.exports = Incidencia;