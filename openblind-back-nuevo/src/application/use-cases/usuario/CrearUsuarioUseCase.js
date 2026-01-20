class CrearUsuarioUseCase {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }

  async execute(datos) {
    try {
      if (!datos.nombre) throw new Error('Nombre requerido');
      if (!datos.email) throw new Error('Email requerido');

      // Verificar si el email ya existe
      const usuarioExistente = await this.usuarioRepository.findByEmail(datos.email);
      if (usuarioExistente) throw new Error('El email ya está registrado');

      const usuario = await this.usuarioRepository.create(datos);
      return { success: true, data: usuario };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

module.exports = CrearUsuarioUseCase;
