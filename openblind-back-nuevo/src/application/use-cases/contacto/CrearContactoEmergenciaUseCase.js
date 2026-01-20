/**
 * Caso de Uso: Crear Contacto de Emergencia
 */

class CrearContactoEmergenciaUseCase {
  constructor(contactoEmergenciaRepository) {
    this.contactoEmergenciaRepository = contactoEmergenciaRepository;
  }

  async execute(datos) {
    try {
      // 1. Validar datos obligatorios
      if (!datos.idUsuario) {
        throw new Error('ID de usuario requerido');
      }

      if (!datos.nombre || datos.nombre.trim().length === 0) {
        throw new Error('Nombre del contacto requerido');
      }

      if (!datos.telefono || datos.telefono.trim().length === 0) {
        throw new Error('Teléfono requerido');
      }

      // 2. Validar formato de teléfono (básico)
      const telefonoLimpio = datos.telefono.replace(/\D/g, '');
      if (telefonoLimpio.length < 7) {
        throw new Error('Teléfono inválido');
      }

      // 3. Validar relación
      const relacionesValidas = ['familiar', 'amigo', 'vecino', 'cuidador', 'medico', 'otro'];
      if (datos.relacion && !relacionesValidas.includes(datos.relacion)) {
        throw new Error(`Relación inválida. Debe ser: ${relacionesValidas.join(', ')}`);
      }

      // 4. Obtener contactos existentes para calcular prioridad
      const contactosExistentes = await this.contactoEmergenciaRepository.findByUsuarioId(datos.idUsuario);
      const prioridad = datos.prioridad || (contactosExistentes.length + 1);

      // 5. Preparar datos del contacto
      const contactoData = {
        idUsuario: datos.idUsuario,
        nombre: datos.nombre.trim(),
        telefono: telefonoLimpio,
        relacion: datos.relacion || 'familiar',
        prioridad: prioridad,
        email: datos.email ? datos.email.trim() : null,
        notas: datos.notas ? datos.notas.trim() : null,
        activo: true
      };

      // 6. Crear contacto en el repositorio
      const contacto = await this.contactoEmergenciaRepository.create(contactoData);

      return {
        success: true,
        data: contacto
      };

    } catch (error) {
      console.error('[CrearContactoEmergenciaUseCase] Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = CrearContactoEmergenciaUseCase;
