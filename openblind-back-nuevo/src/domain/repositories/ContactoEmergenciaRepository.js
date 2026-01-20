const dataBase = require('../../infrastructure/database/connection/dataBase.orm');
const ContactoEmergenciaEntity = require('../entities/ContactoEmergencia');

class ContactoEmergenciaRepository {
  constructor() {
    this.model = dataBase.orm.contactoEmergencia;
  }

  async findAll(where = {}, order = [['createContactoEmergencia', 'DESC']]) {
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
      order: [['esPrincipal', 'DESC'], ['createContactoEmergencia', 'DESC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async findPrincipalByClienteId(idCliente) {
    const modelo = await this.model.findOne({
      where: { idCliente, esPrincipal: true }
    });
    return modelo ? this.toEntity(modelo) : null;
  }

  async create(contactoData) {
    const modelo = await this.model.create(contactoData);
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
    return new ContactoEmergenciaEntity({
      idContactoEmergencia: model.idContactoEmergencia,
      idCliente: model.idCliente,
      nombreContacto: model.nombreContacto,
      apellidoContacto: model.apellidoContacto,
      telefonoContacto: model.telefonoContacto,
      parentesco: model.parentesco,
      esPrincipal: model.esPrincipal,
      createContactoEmergencia: model.createContactoEmergencia,
      updateContactoEmergencia: model.updateContactoEmergencia
    });
  }
}

module.exports = ContactoEmergenciaRepository;
