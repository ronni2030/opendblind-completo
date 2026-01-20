/**
 * Servicio de Text-to-Speech usando Google Cloud TTS
 *
 * IMPORTANTE: Para usar este servicio necesitas:
 * 1. Crear proyecto en Google Cloud Console
 * 2. Habilitar Text-to-Speech API
 * 3. Crear credenciales (Service Account Key)
 * 4. Descargar archivo JSON de credenciales
 * 5. Instalar: npm install @google-cloud/text-to-speech
 * 6. Configurar variable de entorno: GOOGLE_APPLICATION_CREDENTIALS
 */

class TextToSpeechService {
  constructor() {
    // Por ahora, el cliente está comentado para evitar errores
    // Descomentar cuando tengas las credenciales configuradas

    // const textToSpeech = require('@google-cloud/text-to-speech');
    // this.client = new textToSpeech.TextToSpeechClient();

    this.vocesDisponibles = {
      'es-ES': ['es-ES-Standard-A', 'es-ES-Standard-B', 'es-ES-Wavenet-B', 'es-ES-Wavenet-C'],
      'en-US': ['en-US-Standard-A', 'en-US-Standard-B', 'en-US-Wavenet-A'],
    };
  }

  /**
   * Convierte texto a audio
   * @param {string} texto - Texto a convertir
   * @param {object} configuracion - Configuración de voz del usuario
   * @returns {Buffer} Audio en formato MP3
   */
  async convertirTextoAVoz(texto, configuracion = {}) {
    try {
      // Mapear velocidad de voz del usuario a rate de Google
      const velocidadMap = {
        'lenta': 0.75,
        'normal': 1.0,
        'rapida': 1.25
      };

      const speakingRate = velocidadMap[configuracion.velocidadVoz] || 1.0;

      // Convertir volumen (0-100) a gainDb (-96.0 a 16.0)
      const volumeGainDb = this.convertirVolumenAGainDb(configuracion.volumenVoz || 80);

      // Seleccionar voz según idioma
      const languageCode = this.obtenerCodigoIdioma(configuracion.idIdioma);
      const voiceName = this.vocesDisponibles[languageCode]?.[0] || 'es-ES-Standard-A';

      const request = {
        input: { text: texto },
        voice: {
          languageCode: languageCode,
          name: voiceName,
          ssmlGender: 'NEUTRAL'
        },
        audioConfig: {
          audioEncoding: 'MP3',
          speakingRate: speakingRate,
          pitch: 0,
          volumeGainDb: volumeGainDb
        }
      };

      // MODO DESARROLLO: Retornar audio simulado
      // Comentar esto cuando tengas Google Cloud TTS configurado
      console.log(`[TTS] Generando audio para: "${texto}"`);
      console.log(`[TTS] Configuración:`, { speakingRate, volumeGainDb, voiceName });
      return this.generarAudioSimulado(texto, configuracion);

      // MODO PRODUCCIÓN: Descomentar cuando tengas las credenciales
      // const [response] = await this.client.synthesizeSpeech(request);
      // return response.audioContent;

    } catch (error) {
      console.error('[TTS] Error al generar audio:', error);
      throw new Error(`Error en Text-to-Speech: ${error.message}`);
    }
  }

  /**
   * Convierte volumen de 0-100 a gainDb de -96 a 16
   */
  convertirVolumenAGainDb(volumen) {
    // 0 → -96dB, 50 → 0dB, 100 → +16dB
    if (volumen <= 0) return -96.0;
    if (volumen >= 100) return 16.0;

    // Fórmula lineal
    return ((volumen - 50) / 50) * 16;
  }

  /**
   * Obtiene código de idioma para Google TTS
   */
  obtenerCodigoIdioma(idIdioma) {
    const idiomasMap = {
      1: 'es-ES', // Español
      2: 'en-US', // Inglés
      // Agregar más según tu tabla de idiomas
    };

    return idiomasMap[idIdioma] || 'es-ES';
  }

  /**
   * MODO DESARROLLO: Genera metadata de audio simulado
   * Eliminar cuando tengas Google Cloud TTS
   */
  generarAudioSimulado(texto, configuracion) {
    return {
      tipo: 'audio/mp3',
      texto: texto,
      duracion: Math.ceil(texto.length / 10), // ~10 caracteres por segundo
      configuracion: configuracion,
      nota: 'Audio simulado - Configurar Google Cloud TTS para producción'
    };
  }

  /**
   * Convierte SSML a audio (para instrucciones más complejas)
   */
  async convertirSSMLAVoz(ssml, configuracion = {}) {
    const request = {
      input: { ssml: ssml },
      voice: {
        languageCode: this.obtenerCodigoIdioma(configuracion.idIdioma),
        ssmlGender: 'NEUTRAL'
      },
      audioConfig: {
        audioEncoding: 'MP3'
      }
    };

    // MODO DESARROLLO
    console.log(`[TTS] Generando audio SSML`);
    return this.generarAudioSimulado(ssml, configuracion);

    // MODO PRODUCCIÓN
    // const [response] = await this.client.synthesizeSpeech(request);
    // return response.audioContent;
  }

  /**
   * Crea instrucción de navegación con énfasis
   */
  crearInstruccionConEnfasis(instruccion, distancia, tipo) {
    const enfasisMap = {
      'urgente': '<emphasis level="strong">',
      'importante': '<emphasis level="moderate">',
      'normal': ''
    };

    const enfasis = enfasisMap[tipo] || '';
    const cierre = enfasis ? '</emphasis>' : '';

    return `
      <speak>
        ${enfasis}${instruccion}${cierre}
        <break time="300ms"/>
        en <prosody rate="slow">${distancia}</prosody> metros
      </speak>
    `;
  }

  /**
   * Lista voces disponibles
   */
  async listarVoces(idioma = 'es-ES') {
    return {
      idioma: idioma,
      voces: this.vocesDisponibles[idioma] || []
    };
  }
}

module.exports = TextToSpeechService;
