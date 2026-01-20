/**
 * Servicio de Navegación usando OpenRouteService API (GRATIS)
 *
 * IMPORTANTE: Para usar este servicio necesitas:
 * 1. Registrarte en https://openrouteservice.org/dev/#/signup
 * 2. Confirmar tu email
 * 3. Obtener tu API Key gratis
 * 4. Agregar OPENROUTE_API_KEY a keys.js
 *
 * Límites gratuitos:
 * - 2,000 solicitudes/día
 * - 40 solicitudes/minuto
 * - Sin necesidad de tarjeta de crédito
 */

const axios = require('axios');
const { OPENROUTE_API_KEY } = require('../../config/keys');

class NavigationService {
  constructor() {
    this.apiKey = OPENROUTE_API_KEY;
    this.baseURL = 'https://api.openrouteservice.org/v2/directions/foot-walking';
  }

  /**
   * Calcula ruta entre dos puntos usando OpenRouteService API
   * @param {object} origen - {latitud, longitud}
   * @param {object} destino - {latitud, longitud}
   * @param {object} opciones - Preferencias del usuario
   * @returns {object} Ruta calculada
   */
  async calcularRuta(origen, destino, opciones = {}) {
    if (!this.apiKey || this.apiKey === 'TU_API_KEY_AQUI') {
      throw new Error('OpenRouteService API Key no configurada. Por favor configurar OPENROUTE_API_KEY en keys.js');
    }

    console.log('[Navigation] Usando OpenRouteService API (GRATIS)');
    return await this.calcularRutaOpenRoute(origen, destino, opciones);
  }

  /**
   * Calcula ruta usando OpenRouteService API
   */
  async calcularRutaOpenRoute(origen, destino, opciones = {}) {
    try {
      const requestBody = {
        coordinates: [
          [origen.longitud, origen.latitud],
          [destino.longitud, destino.latitud]
        ],
        language: opciones.idioma || 'es',
        units: 'm',
        instructions: true,
        preference: 'recommended'
      };

      const response = await axios.post(this.baseURL, requestBody, {
        headers: {
          'Authorization': this.apiKey,
          'Content-Type': 'application/json'
        }
      });

      if (!response.data || !response.data.routes || response.data.routes.length === 0) {
        throw new Error('No se encontró ninguna ruta');
      }

      const ruta = response.data.routes[0];
      return { ...this.procesarRutaOpenRoute(ruta, origen, destino), proveedor: 'openroute' };

    } catch (error) {
      console.error('[Navigation] Error con OpenRouteService:', error.response?.data || error.message);
      throw new Error(`Error al calcular ruta: ${error.response?.data?.error?.message || error.message}`);
    }
  }

  /**
   * Procesa la respuesta de OpenRouteService
   */
  procesarRutaOpenRoute(ruta, origen, destino) {
    const segment = ruta.segments[0];

    return {
      resumen: 'Ruta calculada con OpenRouteService',
      duracion: {
        valor: Math.round(ruta.summary.duration), // segundos
        texto: this.formatearDuracion(ruta.summary.duration)
      },
      distancia: {
        valor: Math.round(ruta.summary.distance), // metros
        texto: this.formatearDistancia(ruta.summary.distance)
      },
      inicio: {
        direccion: `${origen.latitud}, ${origen.longitud}`,
        latitud: origen.latitud,
        longitud: origen.longitud
      },
      fin: {
        direccion: `${destino.latitud}, ${destino.longitud}`,
        latitud: destino.latitud,
        longitud: destino.longitud
      },
      pasos: segment.steps.map((paso, index) => {
        const coordInicio = ruta.geometry.coordinates[paso.way_points[0]];
        const coordFin = ruta.geometry.coordinates[paso.way_points[1]];

        return {
          numero: index + 1,
          instruccion: paso.instruction,
          distancia: {
            valor: Math.round(paso.distance),
            texto: this.formatearDistancia(paso.distance)
          },
          duracion: {
            valor: Math.round(paso.duration),
            texto: this.formatearDuracion(paso.duration)
          },
          inicio: {
            latitud: coordInicio[1],
            longitud: coordInicio[0]
          },
          fin: {
            latitud: coordFin[1],
            longitud: coordFin[0]
          },
          maniobra: this.mapearManiobra(paso.type)
        };
      }),
      polyline: this.encodePolyline(ruta.geometry.coordinates),
      geometria: ruta.geometry
    };
  }

  /**
   * Mapea tipos de maniobra de OpenRouteService a formato estándar
   */
  mapearManiobra(type) {
    const maniobrasMap = {
      0: 'start',           // Inicio
      1: 'straight',        // Continuar recto
      2: 'slight_right',    // Ligero a la derecha
      3: 'right',           // Girar a la derecha
      4: 'sharp_right',     // Cerrado a la derecha
      5: 'u_turn',          // Vuelta en U
      6: 'sharp_left',      // Cerrado a la izquierda
      7: 'left',            // Girar a la izquierda
      8: 'slight_left',     // Ligero a la izquierda
      10: 'arrive',         // Llegada
      11: 'roundabout'      // Rotonda
    };
    return maniobrasMap[type] || 'straight';
  }

  /**
   * Codifica coordenadas a polyline (simplificado)
   */
  encodePolyline(coordinates) {
    // Retorna las coordenadas como string para compatibilidad
    return coordinates.map(coord => `${coord[1]},${coord[0]}`).join(';');
  }

  /**
   * Formatea duración en texto legible
   */
  formatearDuracion(segundos) {
    const minutos = Math.ceil(segundos / 60);
    if (minutos < 60) {
      return `${minutos} min`;
    }
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;
    return `${horas}h ${mins}min`;
  }

  /**
   * Formatea distancia en texto legible
   */
  formatearDistancia(metros) {
    if (metros < 1000) {
      return `${Math.round(metros)} m`;
    }
    return `${(metros / 1000).toFixed(1)} km`;
  }

  /**
   * Calcula rutas alternativas usando OpenRouteService API
   */
  async calcularRutasAlternativas(origen, destino, opciones = {}) {
    if (!this.apiKey || this.apiKey === 'TU_API_KEY_AQUI') {
      throw new Error('OpenRouteService API Key no configurada');
    }

    try {
      const requestBody = {
        coordinates: [
          [origen.longitud, origen.latitud],
          [destino.longitud, destino.latitud]
        ],
        language: opciones.idioma || 'es',
        units: 'm',
        instructions: true,
        alternative_routes: {
          share_factor: 0.6,
          target_count: 2,
          weight_factor: 1.4
        }
      };

      const response = await axios.post(this.baseURL, requestBody, {
        headers: {
          'Authorization': this.apiKey,
          'Content-Type': 'application/json'
        }
      });

      if (!response.data || !response.data.routes) {
        throw new Error('No se encontraron rutas alternativas');
      }

      return response.data.routes.map(ruta =>
        this.procesarRutaOpenRoute(ruta, origen, destino)
      );

    } catch (error) {
      console.error('[Navigation] Error al calcular rutas alternativas:', error);
      // Si falla, retornar solo la ruta principal
      const rutaPrincipal = await this.calcularRuta(origen, destino, opciones);
      return [rutaPrincipal];
    }
  }

  /**
   * Calcula ETA (tiempo estimado de llegada)
   */
  calcularETA(duracionSegundos) {
    const ahora = new Date();
    const eta = new Date(ahora.getTime() + duracionSegundos * 1000);

    return {
      fecha: eta,
      hora: eta.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
      minutos: Math.ceil(duracionSegundos / 60)
    };
  }
}

module.exports = NavigationService;
