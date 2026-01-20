/**
 * Repositorio de Guías de Voz
 * Maneja datos en SQL y MongoDB
 */

const { guiasVoz } = require('../../infrastructure/database/connection/dataBase.orm');
const GuiaVoz = require('../entities/GuiaVoz');
const GuiaVozModel = require('../models/mongodb/guiaVoz');

class GuiaVozRepository {
  /**
   * Buscar todas las guías (SQL)
   */
  async findAll(limit = 100, offset = 0) {
    try {
      const guias = await guiasVoz.findAll({
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['idGuiaVoz', 'DESC']]
      });
      return guias.map(g => this.toEntity(g));
    } catch (error) {
      console.error('[GuiaVozRepository] Error en findAll:', error);
      throw error;
    }
  }

  /**
   * Buscar por ID (SQL)
   */
  async findById(id) {
    try {
      const guia = await guiasVoz.findByPk(id);
      return guia ? this.toEntity(guia) : null;
    } catch (error) {
      console.error('[GuiaVozRepository] Error en findById:', error);
      throw error;
    }
  }

  /**
   * Buscar por lugar turístico (MongoDB)
   */
  async findByLugar(idLugar) {
    try {
      const guias = await GuiaVozModel.find({ idLugar, activo: true });
      return guias;
    } catch (error) {
      console.error('[GuiaVozRepository] Error en findByLugar:', error);
      throw error;
    }
  }

  /**
   * Buscar por categoría (MongoDB)
   */
  async findByCategoria(categoria) {
    try {
      const guias = await GuiaVozModel.find({ categoria, activo: true });
      return guias;
    } catch (error) {
      console.error('[GuiaVozRepository] Error en findByCategoria:', error);
      throw error;
    }
  }

  /**
   * Crear guía (SQL + MongoDB)
   */
  async create(datos) {
    try {
      // Crear en SQL
      const guiaSQL = await guiasVoz.create({
        nombreGuiaVoz: datos.nombreGuiaVoz,
        duracionGuiaVoz: datos.duracionGuiaVoz || 0,
        estadoGuiaVoz: datos.estadoGuiaVoz || 'activo',
        createGuiaVoz: new Date(),
        updateGuiaVoz: new Date()
      });

      // Crear en MongoDB con datos adicionales
      const guiaMongo = new GuiaVozModel({
        idGuiaVoz: guiaSQL.idGuiaVoz,
        idLugar: datos.idLugar,
        titulo: datos.nombreGuiaVoz,
        descripcion: datos.descripcion,
        contenidoAudio: datos.contenidoAudio,
        categoria: datos.categoria || 'general',
        duracion: datos.duracionGuiaVoz || 0,
        idioma: datos.idioma || 'es',
        activo: true
      });

      await guiaMongo.save();

      return this.toEntity(guiaSQL);
    } catch (error) {
      console.error('[GuiaVozRepository] Error en create:', error);
      throw error;
    }
  }

  /**
   * Actualizar guía
   */
  async update(id, datos) {
    try {
      const guia = await guiasVoz.findByPk(id);
      if (!guia) throw new Error('Guía no encontrada');

      await guia.update({
        ...datos,
        updateGuiaVoz: new Date()
      });

      // Actualizar también en MongoDB si es necesario
      if (datos.descripcion || datos.contenidoAudio || datos.categoria) {
        await GuiaVozModel.updateOne(
          { idGuiaVoz: id },
          { $set: datos }
        );
      }

      return this.toEntity(guia);
    } catch (error) {
      console.error('[GuiaVozRepository] Error en update:', error);
      throw error;
    }
  }

  /**
   * Eliminar guía (soft delete)
   */
  async delete(id) {
    try {
      const guia = await guiasVoz.findByPk(id);
      if (!guia) throw new Error('Guía no encontrada');

      await guia.update({ estadoGuiaVoz: 'inactivo', updateGuiaVoz: new Date() });
      await GuiaVozModel.updateOne({ idGuiaVoz: id }, { $set: { activo: false } });

      return true;
    } catch (error) {
      console.error('[GuiaVozRepository] Error en delete:', error);
      throw error;
    }
  }

  /**
   * Convertir a entidad de dominio
   */
  toEntity(guiaData) {
    if (!guiaData) return null;
    return new GuiaVoz(
      guiaData.idGuiaVoz,
      guiaData.nombreGuiaVoz,
      guiaData.duracionGuiaVoz,
      guiaData.estadoGuiaVoz,
      guiaData.createGuiaVoz,
      guiaData.updateGuiaVoz
    );
  }
}

module.exports = GuiaVozRepository;
