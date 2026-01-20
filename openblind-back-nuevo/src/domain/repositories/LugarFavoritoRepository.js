const dataBase = require('../../infrastructure/database/connection/dataBase.orm');
const LugarFavoritoEntity = require('../entities/LugarFavorito');

class LugarFavoritoRepository {
  constructor() {
    this.model = dataBase.orm.lugarFavorito;
  }

  async findAll(where = {}, order = [['createLugarFavorito', 'DESC']]) {
    const modelos = await this.model.findAll({ where, order });
    return modelos.map(model => this.toEntity(model));
  }

  async findById(id) {
    const modelo = await this.model.findByPk(id);
    return modelo ? this.toEntity(modelo) : null;
  }

  async findByClienteId(idCliente) {
    const modelos = await this.model.findAll({
      where: { idCliente },
      order: [['createLugarFavorito', 'DESC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async create(lugarData) {
    const modelo = await this.model.create(lugarData);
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

  async count(where = {}) {
    return await this.model.count({ where });
  }

  // Conversión a entidad
  toEntity(model) {
    return new LugarFavoritoEntity({
      idLugarFavorito: model.idLugarFavorito,
      idCliente: model.idCliente,
      nombreLugar: model.nombreLugar,
      direccion: model.direccion,
      latitud: model.latitud,
      longitud: model.longitud,
      icono: model.icono,
      createLugarFavorito: model.createLugarFavorito,
      updateLugarFavorito: model.updateLugarFavorito
    });
  }
}

module.exports = LugarFavoritoRepository;
