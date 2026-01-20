const IncidenciaModel = require('../models/sql/admin/incidencia');

class IncidenciaRepository {
  async findAll(where = { activo: true }, order = [['fecha', 'DESC']]) {
    const modelos = await IncidenciaModel.findAll({ where, order });
    return modelos.map(model => model.toEntity());
  }

  async findById(id) {
    const modelo = await IncidenciaModel.findByPk(id);
    return modelo ? modelo.toEntity() : null;
  }

  async create(incidenciaData) {
    const modelo = await IncidenciaModel.create(incidenciaData);
    return modelo.toEntity();
  }

  async update(id, updateData) {
    const modelo = await IncidenciaModel.findByPk(id);
    if (!modelo) return null;
    
    await modelo.update(updateData);
    return modelo.toEntity();
  }

  async delete(id) {
    const modelo = await IncidenciaModel.findByPk(id);
    if (!modelo) return false;
    
    await modelo.update({ activo: false });
    return true;
  }

  async count(where = { activo: true }) {
    return await IncidenciaModel.count({ where });
  }
}

module.exports = IncidenciaRepository;