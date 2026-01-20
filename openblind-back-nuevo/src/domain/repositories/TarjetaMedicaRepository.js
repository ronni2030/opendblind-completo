const dataBase = require('../../infrastructure/database/connection/dataBase.orm');
const TarjetaMedicaEntity = require('../entities/TarjetaMedica');

class TarjetaMedicaRepository {
  constructor() {
    this.model = dataBase.orm.tarjetaMedica;
  }

  async findAll(where = {}, order = [['createTarjeta', 'DESC']]) {
    const modelos = await this.model.findAll({ where, order });
    return modelos.map(model => this.toEntity(model));
  }

  async findById(id) {
    const modelo = await this.model.findByPk(id);
    return modelo ? this.toEntity(modelo) : null;
  }

  async findByUserId(userIdUser) {
    const modelo = await this.model.findOne({ where: { userIdUser } });
    return modelo ? this.toEntity(modelo) : null;
  }

  async create(tarjetaData) {
    const modelo = await this.model.create(tarjetaData);
    return this.toEntity(modelo);
  }

  async update(id, updateData) {
    const modelo = await this.model.findByPk(id);
    if (!modelo) return null;

    await modelo.update(updateData);
    return this.toEntity(modelo);
  }

  async updateByUserId(userIdUser, updateData) {
    const modelo = await this.model.findOne({ where: { userIdUser } });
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

  async count(where = {}) {
    return await this.model.count({ where });
  }

  // Conversión a entidad
  toEntity(model) {
    return new TarjetaMedicaEntity({
      idTarjeta: model.idTarjeta,
      userIdUser: model.userIdUser,
      nombresCompletos: model.nombresCompletos,
      tipoSangre: model.tipoSangre,
      alergias: model.alergias,
      createTarjeta: model.createTarjeta,
      updateTarjeta: model.updateTarjeta
    });
  }
}

module.exports = TarjetaMedicaRepository;
