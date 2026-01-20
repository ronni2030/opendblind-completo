/**
 * Caso de Uso: Actualizar Contacto de Emergencia
 */

class ActualizarContactoEmergenciaUseCase {
  constructor(contactoEmergenciaRepository) {
    this.contactoEmergenciaRepository = contactoEmergenciaRepository;
  }

  async execute(idContacto, datos) {
    try {
      // 1. Validar ID
      if (!idContacto) {
        throw new Error('ID de contacto requerido');
      }

      // 2. Verificar que el contacto existe
      const contactoExistente = await this.contactoEmergenciaRepository.findById(idContacto);
      if (!contactoExistente) {
        throw new Error('Contacto no encontrado');
      }

      // 3. Preparar datos de actualización
      const datosActualizacion = {};

      if (datos.nombre) {
        if (datos.nombre.trim().length === 0) {
          throw new Error('Nombre no puede estar vacío');
        }
        datosActualizacion.nombre = datos.nombre.trim();
      }

      if (datos.telefono) {
        const telefonoLimpio = datos.telefono.replace(/\D/g, '');
        if (telefonoLimpio.length < 7) {
          throw new Error('Teléfono inválido');
        }
        datosActualizacion.telefono = telefonoLimpio;
      }

      if (datos.relacion) {
        const relacionesValidas = ['familiar', 'amigo', 'vecino', 'cuidador', 'medico', 'otro'];
        if (!relacionesValidas.includes(datos.relacion)) {
          throw new Error(`Relación inválida. Debe ser: ${relacionesValidas.join(', ')}`);
        }
        datosActualizacion.relacion = datos.relacion;
      }

      if (datos.email !== undefined) {
        datosActualizacion.email = datos.email ? datos.email.trim() : null;
      }

      if (datos.notas !== undefined) {
        datosActualizacion.notas = datos.notas ? datos.notas.trim() : null;
      }

      if (datos.prioridad !== undefined) {
        datosActualizacion.prioridad = parseInt(datos.prioridad);
      }

      if (datos.activo !== undefined) {
        datosActualizacion.activo = datos.activo;
      }

      // 4. Actualizar en el repositorio
      const contactoActualizado = await this.contactoEmergenciaRepository.update(idContacto, datosActualizacion);

      return {
        success: true,
        data: contactoActualizado
      };

    } catch (error) {
      console.error('[ActualizarContactoEmergenciaUseCase] Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = ActualizarContactoEmergenciaUseCase;
