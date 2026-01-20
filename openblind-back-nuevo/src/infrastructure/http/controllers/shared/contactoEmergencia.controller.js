/**
 * Controlador de Contactos de Emergencia (Compartido: Cliente)
 * Arquitectura Hexagonal - Usa Use Cases
 */

const ContactoEmergenciaRepository = require('../../../../domain/repositories/ContactoEmergenciaRepository');
const CrearContactoEmergenciaUseCase = require('../../../../application/use-cases/contacto/CrearContactoEmergenciaUseCase');
const ActualizarContactoEmergenciaUseCase = require('../../../../application/use-cases/contacto/ActualizarContactoEmergenciaUseCase');
const ObtenerContactosPorUsuarioUseCase = require('../../../../application/use-cases/contacto/ObtenerContactosPorUsuarioUseCase');

const { apiResponse } = require('../../../../infrastructure/middlewares/response.middleware');

// Inicializar repositorio y casos de uso
const contactoRepository = new ContactoEmergenciaRepository();
const crearContactoUseCase = new CrearContactoEmergenciaUseCase(contactoRepository);
const actualizarContactoUseCase = new ActualizarContactoEmergenciaUseCase(contactoRepository);
const obtenerContactosPorUsuarioUseCase = new ObtenerContactosPorUsuarioUseCase(contactoRepository);

const contactoEmergenciaCtl = {};

/**
 * GET /api/contactos-emergencia/usuario/:idUsuario
 * Obtener todos los contactos de emergencia de un usuario
 */
contactoEmergenciaCtl.obtenerContactosPorUsuario = async (req, res) => {
  try {
    const { idUsuario } = req.params;

    const resultado = await obtenerContactosPorUsuarioUseCase.execute(idUsuario);

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return apiResponse(res, 200, true, 'Contactos obtenidos', resultado.data);

  } catch (error) {
    console.error('[ContactoEmergenciaController] Error en obtenerContactosPorUsuario:', error);
    return apiResponse(res, 500, false, 'Error al obtener contactos', null);
  }
};

/**
 * GET /api/contactos-emergencia/:id
 * Obtener un contacto específico por ID
 */
contactoEmergenciaCtl.obtenerContacto = async (req, res) => {
  try {
    const { id } = req.params;

    const contacto = await contactoRepository.findById(id);

    if (!contacto) {
      return apiResponse(res, 404, false, 'Contacto no encontrado', null);
    }

    return apiResponse(res, 200, true, 'Contacto obtenido', contacto);

  } catch (error) {
    console.error('[ContactoEmergenciaController] Error en obtenerContacto:', error);
    return apiResponse(res, 500, false, 'Error al obtener contacto', null);
  }
};

/**
 * POST /api/contactos-emergencia
 * Crear nuevo contacto de emergencia
 */
contactoEmergenciaCtl.crearContacto = async (req, res) => {
  try {
    const resultado = await crearContactoUseCase.execute(req.body);

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return apiResponse(res, 201, true, 'Contacto creado exitosamente', resultado.data);

  } catch (error) {
    console.error('[ContactoEmergenciaController] Error en crearContacto:', error);
    return apiResponse(res, 500, false, 'Error al crear contacto', null);
  }
};

/**
 * PUT /api/contactos-emergencia/:id
 * Actualizar contacto de emergencia
 */
contactoEmergenciaCtl.actualizarContacto = async (req, res) => {
  try {
    const { id } = req.params;

    const resultado = await actualizarContactoUseCase.execute(id, req.body);

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return apiResponse(res, 200, true, 'Contacto actualizado exitosamente', resultado.data);

  } catch (error) {
    console.error('[ContactoEmergenciaController] Error en actualizarContacto:', error);
    return apiResponse(res, 500, false, 'Error al actualizar contacto', null);
  }
};

/**
 * DELETE /api/contactos-emergencia/:id
 * Eliminar contacto de emergencia
 */
contactoEmergenciaCtl.eliminarContacto = async (req, res) => {
  try {
    const { id } = req.params;

    const contacto = await contactoRepository.findById(id);

    if (!contacto) {
      return apiResponse(res, 404, false, 'Contacto no encontrado', null);
    }

    await contactoRepository.delete(id);

    return apiResponse(res, 200, true, 'Contacto eliminado exitosamente', null);

  } catch (error) {
    console.error('[ContactoEmergenciaController] Error en eliminarContacto:', error);
    return apiResponse(res, 500, false, 'Error al eliminar contacto', null);
  }
};

/**
 * PUT /api/contactos-emergencia/:id/prioridad
 * Actualizar solo la prioridad de un contacto
 */
contactoEmergenciaCtl.actualizarPrioridad = async (req, res) => {
  try {
    const { id } = req.params;
    const { prioridad } = req.body;

    if (!prioridad) {
      return apiResponse(res, 400, false, 'Prioridad requerida', null);
    }

    const resultado = await actualizarContactoUseCase.execute(id, { prioridad });

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return apiResponse(res, 200, true, 'Prioridad actualizada', resultado.data);

  } catch (error) {
    console.error('[ContactoEmergenciaController] Error en actualizarPrioridad:', error);
    return apiResponse(res, 500, false, 'Error al actualizar prioridad', null);
  }
};

/**
 * GET /api/contactos-emergencia/usuario/:idUsuario/principal
 * Obtener el contacto de emergencia principal (mayor prioridad)
 */
contactoEmergenciaCtl.obtenerContactoPrincipal = async (req, res) => {
  try {
    const { idUsuario } = req.params;

    const resultado = await obtenerContactosPorUsuarioUseCase.execute(idUsuario);

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    if (resultado.data.length === 0) {
      return apiResponse(res, 404, false, 'No hay contactos de emergencia', null);
    }

    // El primero es el de mayor prioridad (ya están ordenados)
    const contactoPrincipal = resultado.data[0];

    return apiResponse(res, 200, true, 'Contacto principal obtenido', contactoPrincipal);

  } catch (error) {
    console.error('[ContactoEmergenciaController] Error en obtenerContactoPrincipal:', error);
    return apiResponse(res, 500, false, 'Error al obtener contacto principal', null);
  }
};

module.exports = contactoEmergenciaCtl;
