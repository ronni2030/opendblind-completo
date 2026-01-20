const TicketSoporteModel = require('../models/sql/admin/ticketSoporte');
const TicketSoporteEntity = require('../entities/TicketSoporte');

class TicketSoporteRepository {
  async findAll(where = { activo: true }, order = [['fecha', 'DESC']]) {
    const modelos = await TicketSoporteModel.findAll({ where, order });
    return modelos.map(model => this.toEntity(model));
  }

  async findById(id) {
    const modelo = await TicketSoporteModel.findByPk(id);
    return modelo ? this.toEntity(modelo) : null;
  }

  async findByEstado(estado) {
    const modelos = await TicketSoporteModel.findAll({
      where: { estado, activo: true },
      order: [['prioridad', 'DESC'], ['fecha', 'DESC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async findByPrioridad(prioridad) {
    const modelos = await TicketSoporteModel.findAll({
      where: { prioridad, activo: true },
      order: [['fecha', 'DESC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async findByUsuario(usuario) {
    const modelos = await TicketSoporteModel.findAll({
      where: { usuario },
      order: [['fecha', 'DESC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async create(ticketData) {
    const modelo = await TicketSoporteModel.create(ticketData);
    return this.toEntity(modelo);
  }

  async update(id, updateData) {
    const modelo = await TicketSoporteModel.findByPk(id);
    if (!modelo) return null;

    await modelo.update(updateData);
    return this.toEntity(modelo);
  }

  async delete(id) {
    const modelo = await TicketSoporteModel.findByPk(id);
    if (!modelo) return false;

    await modelo.update({ activo: false });
    return true;
  }

  async count(where = { activo: true }) {
    return await TicketSoporteModel.count({ where });
  }

  // Conversión a entidad
  toEntity(model) {
    return new TicketSoporteEntity({
      id: model.id,
      asunto: model.asunto,
      descripcion: model.descripcion,
      usuario: model.usuario,
      estado: model.estado,
      prioridad: model.prioridad,
      fecha: model.fecha,
      activo: model.activo,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt
    });
  }
}

module.exports = TicketSoporteRepository;
