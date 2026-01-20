const dataBase = require('../../infrastructure/database/connection/dataBase.orm');
const UsuarioEntity = require('../entities/Usuario');

class UsuarioRepository {
  constructor() {
    this.model = dataBase.orm.usuario;
  }

  async findAll(where = { stateUser: 'activo' }, order = [['createUser', 'DESC']]) {
    const modelos = await this.model.findAll({ where, order });
    return modelos.map(model => this.toEntity(model));
  }

  async findById(id) {
    const modelo = await this.model.findByPk(id);
    return modelo ? this.toEntity(modelo) : null;
  }

  async findByEmail(email) {
    const modelo = await this.model.findOne({ where: { emailUser: email } });
    return modelo ? this.toEntity(modelo) : null;
  }

  async findByUserName(userName) {
    const modelo = await this.model.findOne({ where: { userName } });
    return modelo ? this.toEntity(modelo) : null;
  }

  async create(usuarioData) {
    const modelo = await this.model.create(usuarioData);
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

    await modelo.update({ stateUser: 'eliminado' });
    return true;
  }

  async count(where = { stateUser: 'activo' }) {
    return await this.model.count({ where });
  }

  // Conversión a entidad
  toEntity(model) {
    return new UsuarioEntity({
      idUser: model.idUser,
      nameUsers: model.nameUsers,
      phoneUser: model.phoneUser,
      emailUser: model.emailUser,
      passwordUser: model.passwordUser,
      userName: model.userName,
      stateUser: model.stateUser,
      createUser: model.createUser,
      updateUser: model.updateUser
    });
  }
}

module.exports = UsuarioRepository;
