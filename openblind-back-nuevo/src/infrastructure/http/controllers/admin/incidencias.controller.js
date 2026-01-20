const IncidenciaRepository = require('../../../../domain/repositories/IncidenciaRepository');
const CrearIncidenciaUseCase = require('../../../../application/use-cases/CrearIncidenciaUseCase');

const incidenciasController = {};
const incidenciaRepository = new IncidenciaRepository();

// GET - Listar todas las incidencias
incidenciasController.getAll = async (req, res) => {
  try {
    const listado = await incidenciaRepository.findAll();
    const data = listado.map(inc => {
      const json = inc.toJSON();
      return {
        ...json,
        id: json.id, // Asegurar ID para Admin
      };
    });

    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Error obteniendo incidencias:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener incidencias',
      error: error.message
    });
  }
};

// GET - Obtener una incidencia por ID
incidenciasController.getById = async (req, res) => {
  try {
    const incidencia = await incidenciaRepository.findById(req.params.id);

    if (!incidencia) {
      return res.status(404).json({
        success: false,
        message: 'Incidencia no encontrada'
      });
    }

    const json = incidencia.toJSON();
    res.json({
      success: true,
      data: {
        ...json,
        id: json.id
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener incidencia',
      error: error.message
    });
  }
};

// POST - Crear nueva incidencia
incidenciasController.create = async (req, res) => {
  try {
    const useCase = new CrearIncidenciaUseCase(incidenciaRepository);
    const nuevaIncidencia = await useCase.execute(req.body);

    res.status(201).json({
      success: true,
      message: 'Incidencia creada exitosamente',
      data: nuevaIncidencia.toJSON()
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error al crear incidencia',
      error: error.message
    });
  }
};

// PUT - Actualizar incidencia
incidenciasController.update = async (req, res) => {
  try {
    const incidencia = await incidenciaRepository.findById(req.params.id);

    if (!incidencia) {
      return res.status(404).json({
        success: false,
        message: 'Incidencia no encontrada'
      });
    }

    // Validar que se pueda editar
    if (!incidencia.puedeSerEditada()) {
      return res.status(400).json({
        success: false,
        message: 'No se puede editar una incidencia resuelta o descartada'
      });
    }

    const incidenciaActualizada = await incidenciaRepository.update(req.params.id, req.body);

    res.json({
      success: true,
      message: 'Incidencia actualizada exitosamente',
      data: incidenciaActualizada.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar incidencia',
      error: error.message
    });
  }
};

// DELETE - Eliminar incidencia (borrado lógico)
incidenciasController.delete = async (req, res) => {
  try {
    const success = await incidenciaRepository.delete(req.params.id);

    if (!success) {
      return res.status(404).json({
        success: false,
        message: 'Incidencia no encontrada'
      });
    }

    res.json({
      success: true,
      message: 'Incidencia eliminada exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar incidencia',
      error: error.message
    });
  }
};

// GET - Listar incidencias por usuario
incidenciasController.getByUsuario = async (req, res) => {
  try {
    const { idUsuario } = req.params;
    const listado = await incidenciaRepository.findAll({ where: { usuarioId: idUsuario } });

    // Si el repositorio no soporta {where} directamente, filtramos manualmente por ahora
    // para asegurar que el servidor arranque y funcione.
    const filtradas = listado.filter(inc => {
      const json = inc.toJSON();
      return String(json.idUsuario || json.usuarioId) === String(idUsuario);
    });

    res.json({
      success: true,
      data: filtradas
    });
  } catch (error) {
    console.error('Error obteniendo incidencias de usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener incidencias del usuario',
      error: error.message
    });
  }
};

module.exports = incidenciasController;