class ActualizarUsuarioUseCase {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }

  async execute(idUsuario, datos) {
    try {
      if (!idUsuario) throw new Error('ID de usuario requerido');

      const usuarioExistente = await this.usuarioRepository.findById(idUsuario);
      if (!usuarioExistente) throw new Error('Usuario no encontrado');

      // Si se cambia el email, verificar que no esté en uso
      if (datos.email && datos.email !== usuarioExistente.email) {
        const emailEnUso = await this.usuarioRepository.findByEmail(datos.email);
        if (emailEnUso) throw new Error('El email ya está en uso');
      }

      const usuarioActualizado = await this.usuarioRepository.update(idUsuario, datos);
      return { success: true, data: usuarioActualizado };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

module.exports = ActualizarUsuarioUseCase;
