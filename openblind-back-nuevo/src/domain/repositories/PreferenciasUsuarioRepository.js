const dataBase = require('../../infrastructure/database/connection/dataBase.orm');
const PreferenciasUsuarioEntity = require('../entities/PreferenciasUsuario');

class PreferenciasUsuarioRepository {
  constructor() {
    this.model = dataBase.orm.preferenciasUsuario;
  }

  async findAll(where = {}, order = [['createPreferencia', 'DESC']]) {
    const modelos = await this.model.findAll({ where, order });
    return modelos.map(model => this.toEntity(model));
  }

  async findById(id) {
    const modelo = await this.model.findByPk(id);
    return modelo ? this.toEntity(modelo) : null;
  }

  async findByUserId(idUser) {
    const modelo = await this.model.findOne({ where: { idUser } });
    return modelo ? this.toEntity(modelo) : null;
  }

  async create(preferenciasData) {
    const modelo = await this.model.create(preferenciasData);
    return this.toEntity(modelo);
  }

  async update(id, updateData) {
    const modelo = await this.model.findByPk(id);
    if (!modelo) return null;

    await modelo.update(updateData);
    return this.toEntity(modelo);
  }

  async updateByUserId(idUser, updateData) {
    const modelo = await this.model.findOne({ where: { idUser } });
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
    return new PreferenciasUsuarioEntity({
      idPreferencia: model.idPreferencia,
      idUser: model.idUser,
      velocidadVoz: model.velocidadVoz,
      volumenVoz: model.volumenVoz,
      idIdioma: model.idIdioma,
      nivelDetalleInstrucciones: model.nivelDetalleInstrucciones,
      frecuenciaActualizacion: model.frecuenciaActualizacion,
      alertasVibracion: model.alertasVibracion,
      contrasteAlto: model.contrasteAlto,
      tamanoTexto: model.tamanoTexto,
      compartirUbicacion: model.compartirUbicacion,
      notificacionesEmergencia: model.notificacionesEmergencia,
      createPreferencia: model.createPreferencia,
      updatePreferencia: model.updatePreferencia
    });
  }
}

module.exports = PreferenciasUsuarioRepository;
