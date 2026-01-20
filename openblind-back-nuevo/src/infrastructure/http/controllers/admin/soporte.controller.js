/**
 * Controlador de Tickets de Soporte (Admin)
 * Arquitectura Hexagonal - Usa Use Cases
 */

const TicketSoporteRepository = require('../../../../domain/repositories/TicketSoporteRepository');
const CrearTicketSoporteUseCase = require('../../../../application/use-cases/soporte/CrearTicketSoporteUseCase');
const ActualizarTicketSoporteUseCase = require('../../../../application/use-cases/soporte/ActualizarTicketSoporteUseCase');
const ObtenerTicketsPorUsuarioUseCase = require('../../../../application/use-cases/soporte/ObtenerTicketsPorUsuarioUseCase');

const { apiResponse } = require('../../../../infrastructure/middlewares/response.middleware');

// Inicializar repositorio y casos de uso
const ticketSoporteRepository = new TicketSoporteRepository();
const crearTicketUseCase = new CrearTicketSoporteUseCase(ticketSoporteRepository);
const actualizarTicketUseCase = new ActualizarTicketSoporteUseCase(ticketSoporteRepository);
const obtenerTicketsPorUsuarioUseCase = new ObtenerTicketsPorUsuarioUseCase(ticketSoporteRepository);

const soporteController = {};

/**
 * GET /api/admin/soporte
 * Listar todos los tickets
 */
soporteController.getAll = async (req, res) => {
  try {
    const { estado, prioridad, limit, offset } = req.query;

    let tickets;

    if (estado) {
      tickets = await ticketSoporteRepository.findByEstado(estado);
    } else if (prioridad) {
      tickets = await ticketSoporteRepository.findByPrioridad(prioridad);
    } else {
      tickets = await ticketSoporteRepository.findAll(limit, offset);
    }

    return res.status(200).json({ success: true, message: 'Tickets obtenidos exitosamente', data: tickets });

  } catch (error) {
    console.error('[SoporteController] Error en getAll:', error);
    return res.status(500).json({ success: false, message: 'Error al obtener tickets', error: error.message });
  }
};

/**
 * GET /api/admin/soporte/:id
 * Obtener ticket por ID
 */
soporteController.getById = async (req, res) => {
  try {
    const { id } = req.params;

    const ticket = await ticketSoporteRepository.findById(id);

    if (!ticket) {
      return apiResponse(res, 404, false, 'Ticket no encontrado', null);
    }

    return res.status(200).json({ success: true, message: 'Ticket obtenido', data: ticket });

  } catch (error) {
    console.error('[SoporteController] Error en getById:', error);
    return res.status(500).json({ success: false, message: 'Error al obtener ticket', error: error.message });
  }
};

/**
 * GET /api/admin/soporte/usuario/:idUsuario
 * Obtener tickets de un usuario
 */
soporteController.getByUsuario = async (req, res) => {
  try {
    const { idUsuario } = req.params;

    const resultado = await obtenerTicketsPorUsuarioUseCase.execute(idUsuario);

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return apiResponse(res, 200, true, 'Tickets del usuario', resultado.data);

  } catch (error) {
    console.error('[SoporteController] Error en getByUsuario:', error);
    return apiResponse(res, 500, false, 'Error al obtener tickets del usuario', null);
  }
};

/**
 * POST /api/admin/soporte
 * Crear nuevo ticket de soporte
 */
soporteController.create = async (req, res) => {
  try {
    const resultado = await crearTicketUseCase.execute(req.body);

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return res.status(201).json({ success: true, message: 'Ticket creado exitosamente', data: resultado.data });

  } catch (error) {
    console.error('[SoporteController] Error en create:', error);
    return res.status(500).json({ success: false, message: 'Error al crear ticket', error: error.message });
  }
};

/**
 * PUT /api/admin/soporte/:id
 * Actualizar ticket
 */
soporteController.update = async (req, res) => {
  try {
    const { id } = req.params;

    const resultado = await actualizarTicketUseCase.execute(id, req.body);

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return res.status(200).json({ success: true, message: 'Ticket actualizado exitosamente', data: resultado.data });

  } catch (error) {
    console.error('[SoporteController] Error en update:', error);
    return res.status(500).json({ success: false, message: 'Error al actualizar ticket', error: error.message });
  }
};

/**
 * DELETE /api/admin/soporte/:id
 * Archivar ticket (soft delete)
 */
soporteController.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const ticket = await ticketSoporteRepository.findById(id);

    if (!ticket) {
      return apiResponse(res, 404, false, 'Ticket no encontrado', null);
    }

    await ticketSoporteRepository.update(id, { activo: false });

    return apiResponse(res, 200, true, 'Ticket archivado exitosamente', null);

  } catch (error) {
    console.error('[SoporteController] Error en delete:', error);
    return apiResponse(res, 500, false, 'Error al archivar ticket', null);
  }
};

/**
 * GET /api/admin/soporte/estadisticas
 * Obtener estadísticas de tickets
 */
soporteController.getEstadisticas = async (req, res) => {
  try {
    const total = await ticketSoporteRepository.count();
    const abiertos = await ticketSoporteRepository.findByEstado('abierto');
    const enProceso = await ticketSoporteRepository.findByEstado('en_proceso');
    const resueltos = await ticketSoporteRepository.findByEstado('resuelto');
    const cerrados = await ticketSoporteRepository.findByEstado('cerrado');

    const estadisticas = {
      total,
      abiertos: abiertos.length,
      enProceso: enProceso.length,
      resueltos: resueltos.length,
      cerrados: cerrados.length
    };

    return res.status(200).json({ success: true, message: 'Estadísticas de tickets', data: estadisticas });

  } catch (error) {
    console.error('[SoporteController] Error en getEstadisticas:', error);
    return res.status(500).json({ success: false, message: 'Error al obtener estadísticas', error: error.message });
  }
};

module.exports = soporteController;
