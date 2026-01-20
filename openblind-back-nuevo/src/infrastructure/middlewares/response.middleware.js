/**
 * Middleware para estandarizar respuestas de la API
 */

/**
 * Formato estándar de respuesta
 * @param {object} res - Response de Express
 * @param {number} statusCode - Código HTTP (200, 201, 400, 404, 500, etc.)
 * @param {boolean} success - Si la operación fue exitosa
 * @param {string} message - Mensaje descriptivo
 * @param {any} data - Datos de respuesta (puede ser null)
 */
function apiResponse(res, statusCode, success, message, data) {
  return res.status(statusCode).json({
    success,
    message,
    data
  });
}

module.exports = {
  apiResponse
};
