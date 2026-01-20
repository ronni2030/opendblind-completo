const dataBase = require('../../infrastructure/database/connection/dataBase.orm');
const TrackingUbicacionEntity = require('../entities/TrackingUbicacion');

class TrackingUbicacionRepository {
  constructor() {
    this.model = dataBase.orm.trackingUbicacion;
  }

  async findAll(where = { activo: true }, order = [['fechaRegistro', 'DESC']]) {
    const modelos = await this.model.findAll({ where, order, limit: 1000 });
    return modelos.map(model => this.toEntity(model));
  }

  async findById(id) {
    const modelo = await this.model.findByPk(id);
    return modelo ? this.toEntity(modelo) : null;
  }

  async findByUserId(idUser, limit = 100) {
    const modelos = await this.model.findAll({
      where: { idUser, activo: true },
      order: [['fechaRegistro', 'DESC']],
      limit
    });
    return modelos.map(model => this.toEntity(model));
  }

  async findUltimaPosicion(idUser) {
    const modelo = await this.model.findOne({
      where: { idUser, activo: true },
      order: [['fechaRegistro', 'DESC']]
    });
    return modelo ? this.toEntity(modelo) : null;
  }

  async findByRutaId(idRuta) {
    const modelos = await this.model.findAll({
      where: { idRuta, activo: true },
      order: [['fechaRegistro', 'ASC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async create(trackingData) {
    const modelo = await this.model.create(trackingData);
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

    await modelo.update({ activo: false });
    return true;
  }

  async deleteOlderThan(days = 7) {
    const fechaLimite = new Date();
    fechaLimite.setDate(fechaLimite.getDate() - days);

    return await this.model.destroy({
      where: {
        fechaRegistro: {
          [require('sequelize').Op.lt]: fechaLimite
        }
      }
    });
  }

  async count(where = { activo: true }) {
    return await this.model.count({ where });
  }

  // Conversión a entidad
  toEntity(model) {
    return new TrackingUbicacionEntity({
      idTracking: model.idTracking,
      idUser: model.idUser,
      latitud: model.latitud,
      longitud: model.longitud,
      precision: model.precision,
      velocidad: model.velocidad,
      direccion: model.direccion,
      altitud: model.altitud,
      tipoEvento: model.tipoEvento,
      idRuta: model.idRuta,
      activo: model.activo,
      fechaRegistro: model.fechaRegistro
    });
  }
}

module.exports = TrackingUbicacionRepository;
