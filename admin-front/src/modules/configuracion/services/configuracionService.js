/**
 * Configuración Service - Gestión de configuración global del sistema
 *
 * @description Servicio para gestionar las 3 pantallas de configuración:
 *              - Accesibilidad
 *              - Navegación
 *              - Privacidad
 *
 */

// Función helper para simular delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Configuración global del sistema
let configuracionGlobal = {
  accesibilidad: {
    velocidadVozDefecto: 1.0,
    volumenDefecto: 80,
    altoContraste: false,
    tamañoFuenteDefecto: 16
  },
  navegacion: {
    precisionGPS: 10,
    recalculoAutomatico: true,
    alertasVoz: true
  },
  privacidad: {
    compartirUbicacion: true,
    guardarHistorial: true,
    diasRetencion: 90
  },
  notificaciones: {
    habilitadas: true,
    sonido: true,
    vibracion: true
  },
  idCard: {
    generacionAutomatica: true,
    incluirQR: true,
    mostrarAlergias: true
  }
};

// Configuración de ID Card
let idCardConfig = {
  camposObligatorios: {
    nombre: true,
    foto: true,
    contactoPrincipal: true,
    tipoDiscapacidad: true
  },
  camposOpcionales: {
    infoMedica: false,
    alergias: false,
    medicamentos: false,
    condicionesMedicas: false,
    grupoSanguineo: false,
    numeroSeguroSocial: false
  },
  configuracionQR: {
    tamano: 200,
    nivelCorreccion: 'M',
    incluirLogo: true,
    colorPrimario: '#9333ea',
    colorSecundario: '#ffffff'
  },
  privacidad: {
    mostrarFoto: true,
    mostrarDireccion: false,
    mostrarTelefono: true,
    mostrarEmail: true
  }
};

// Configuración de notificaciones
let notificationsConfig = {
  canales: {
    push: {
      activo: true,
      avisoRuta: true,
      alertasSeguridad: true,
      comunicacionesSoporte: true
    },
    email: {
      activo: true,
      avisoRuta: false,
      alertasSeguridad: true,
      comunicacionesSoporte: true
    },
    sms: {
      activo: false,
      avisoRuta: false,
      alertasSeguridad: true,
      comunicacionesSoporte: false
    }
  },
  plantillas: [
    {
      id: 1,
      nombre: 'Bienvenida Usuario',
      tipo: 'email',
      asunto: 'Bienvenido a OpenBlind',
      contenido: 'Hola {nombre}, te damos la bienvenida a OpenBlind, tu asistente de navegación para personas con discapacidad visual.',
      activa: true
    },
    {
      id: 2,
      nombre: 'Alerta de Seguridad',
      tipo: 'push',
      asunto: 'Alerta de Seguridad',
      contenido: 'Se detectó una situación de riesgo en tu ubicación. Por favor, mantente alerta.',
      activa: true
    },
    {
      id: 3,
      nombre: 'Ruta Completada',
      tipo: 'push',
      asunto: 'Ruta Completada',
      contenido: 'Has llegado a tu destino de forma segura. ¡Buen viaje!',
      activa: true
    },
    {
      id: 4,
      nombre: 'Ticket Resuelto',
      tipo: 'email',
      asunto: 'Tu ticket ha sido resuelto',
      contenido: 'Hola {nombre}, tu ticket #{ticket} ha sido resuelto. Gracias por contactarnos.',
      activa: true
    },
    {
      id: 5,
      nombre: 'Nuevo Mensaje de Soporte',
      tipo: 'push',
      asunto: 'Nuevo mensaje en tu ticket',
      contenido: 'Has recibido una respuesta en tu ticket de soporte #{ticket}',
      activa: true
    }
  ]
};

export const configuracionService = {
  /**
   * Obtiene la configuración global del sistema
   * @returns {Promise<object>} Configuración global
   */
  getConfiguracionGlobal: async () => {
    await delay(250);
    return {
      success: true,
      data: configuracionGlobal
    };
  },

  /**
   * Actualiza la configuración global (formato plano o anidado)
   * @param {object} data - Datos de configuración
   * @returns {Promise<object>} Configuración actualizada
   */
  updateConfiguracionGlobal: async (data) => {
    await delay(300);

    // Actualizar configuración de forma profunda
    Object.keys(data).forEach(key => {
      if (typeof data[key] === 'object' && !Array.isArray(data[key])) {
        configuracionGlobal[key] = {
          ...configuracionGlobal[key],
          ...data[key]
        };
      } else {
        configuracionGlobal[key] = data[key];
      }
    });

    return {
      success: true,
      data: configuracionGlobal
    };
  },

  /**
   * Actualiza un campo específico de la configuración
   * @param {string} field - Nombre del campo
   * @param {any} value - Valor del campo
   * @returns {Promise<object>} Configuración actualizada
   */
  updateConfigField: async (field, value) => {
    await delay(250);

    // Soporta notación de punto: "accesibilidad.volumenDefecto"
    const keys = field.split('.');
    if (keys.length === 2) {
      const [section, key] = keys;
      if (configuracionGlobal[section]) {
        configuracionGlobal[section][key] = value;
      }
    } else {
      configuracionGlobal[field] = value;
    }

    return {
      success: true,
      data: configuracionGlobal
    };
  },

  /**
   * Resetea la configuración a valores por defecto
   * @param {string} tipo - Tipo de reseteo ('todo', 'accesibilidad', 'navegacion', 'privacidad')
   * @returns {Promise<object>} Configuración reseteada
   */
  resetConfiguracion: async (tipo = 'todo') => {
    await delay(300);

    const defaultConfig = {
      accesibilidad: {
        velocidadVozDefecto: 1.0,
        volumenDefecto: 80,
        altoContraste: false,
        tamañoFuenteDefecto: 16
      },
      navegacion: {
        precisionGPS: 10,
        recalculoAutomatico: true,
        alertasVoz: true
      },
      privacidad: {
        compartirUbicacion: true,
        guardarHistorial: true,
        diasRetencion: 90
      },
      notificaciones: {
        habilitadas: true,
        sonido: true,
        vibracion: true
      },
      idCard: {
        generacionAutomatica: true,
        incluirQR: true,
        mostrarAlergias: true
      }
    };

    if (tipo === 'todo') {
      configuracionGlobal = { ...defaultConfig };
    } else if (defaultConfig[tipo]) {
      configuracionGlobal[tipo] = { ...defaultConfig[tipo] };
    }

    return {
      success: true,
      data: configuracionGlobal
    };
  },

  // MÉTODOS UNIFICADOS DE PANTALLAS (Tarjeta ID y Notificaciones)
  getIDCardConfig: async () => {
    await delay(200);
    return {
      success: true,
      data: idCardConfig
    };
  },

  updateIDCardConfig: async (config) => {
    await delay(300);
    idCardConfig = {
      ...idCardConfig,
      ...config
    };
    return {
      success: true,
      data: idCardConfig
    };
  },

  getNotificationsConfig: async () => {
    await delay(200);
    return {
      success: true,
      data: notificationsConfig
    };
  },

  updateNotificationsConfig: async (config) => {
    await delay(300);
    notificationsConfig = {
      ...notificationsConfig,
      ...config
    };
    return {
      success: true,
      data: notificationsConfig
    };
  }
};

export default configuracionService;
