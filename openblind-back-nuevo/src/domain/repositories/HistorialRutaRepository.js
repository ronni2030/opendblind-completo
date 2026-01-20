const dataBase = require('../../infrastructure/database/connection/dataBase.orm');
const HistorialRutaEntity = require('../entities/HistorialRuta');

class HistorialRutaRepository {
  constructor() {
    this.model = dataBase.orm.ruta; // El modelo se llama 'ruta' pero usa tabla 'historial_rutas'
  }

  async findAll(where = {}, order = [['fecha', 'DESC']]) {
    const modelos = await this.model.findAll({ where, order });
    return modelos.map(model => this.toEntity(model));
  }

  async findById(id) {
    const modelo = await this.model.findByPk(id);
    return modelo ? this.toEntity(modelo) : null;
  }

  async findByUserId(userIdUser, limit = 50) {
    const modelos = await this.model.findAll({
      where: { userIdUser },
      order: [['fecha', 'DESC']],
      limit
    });
    return modelos.map(model => this.toEntity(model));
  }

  async findFavoritasByUserId(userIdUser) {
    const modelos = await this.model.findAll({
      where: { userIdUser, esFavorita: true },
      order: [['fecha', 'DESC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async create(rutaData) {
    const modelo = await this.model.create(rutaData);
    return this.toEntity(modelo);
  }

  async update(id, updateData) {
    const modelo = await this.model.findByPk(id);
    if (!modelo) return null;

    await modelo.update(updateData);
    return this.toEntity(modelo);
  }

  async delete(id) {
    const modelo = await this.model.findByPk(id);
    if (!modelo) return false;

    await modelo.destroy();
    return true;
  }

  async deleteOlderThan(days = 30) {
    const fechaLimite = new Date();
    fechaLimite.setDate(fechaLimite.getDate() - days);
    const fechaStr = fechaLimite.toISOString().split('T')[0];

    return await this.model.destroy({
      where: {
        fecha: {
          [require('sequelize').Op.lt]: fechaStr
        },
        esFavorita: false
      }
    });
  }

  async count(where = {}) {
    return await this.model.count({ where });
  }

  // Conversión a entidad
  toEntity(model) {
    return new HistorialRutaEntity({
      idRuta: model.idRuta,
      userIdUser: model.userIdUser,
      origen: model.origen,
      destino: model.destino,
      fecha: model.fecha,
      esFavorita: model.esFavorita
    });
  }
}

module.exports = HistorialRutaRepository;
