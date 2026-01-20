/**
 * Configuración de Rutas
 * @description Define todas las URLs y rutas de la aplicación
 */

export const routePaths = {
  // Autenticación
  LOGIN: '/login',
  LOGOUT: '/logout',

  // Dashboard
  DASHBOARD: '/',

  // Gestión de Usuarios (Oscar Soria)
  USUARIOS: '/usuarios',
  USUARIO_DETAIL: '/usuarios/:id',

  // Gestión de Lugares y Zonas (Oscar Soria)
  LUGARES: '/lugares',
  LUGAR_DETAIL: '/lugares/:id',

  // Gestión de Contactos de Emergencia (Oscar Soria)
  CONTACTOS: '/contactos',

  // Gestión de Navegación (David Maldonado)
  NAVEGACION: '/navegacion',

  // Incidencias (David Maldonado)
  INCIDENCIAS: '/incidencias',
  INCIDENCIA_DETAIL: '/incidencias/:id',

  // Soporte (David Maldonado)
  SOPORTE: '/soporte',
  TICKET_DETAIL: '/soporte/:id',

  // Configuración (Josselyn Moposita)
  CONFIG_NAVEGACION: '/configuracion/navegacion',
  CONFIG_PRIVACIDAD: '/configuracion/privacidad',
  CONFIG_ACCESIBILIDAD: '/configuracion/accesibilidad',

  // Configuración (Ronny Villa)
  CONFIG_ID: '/config/tarjetaID',
  CONFIG_NOTIFICATIONS: '/config/notificaciones',

  // Errores
  NOT_FOUND: '/404',
  UNAUTHORIZED: '/401',
};

export const routeNames = {
  LOGIN: 'Login',
  DASHBOARD: 'Dashboard',
  USUARIOS: 'Gestión de Usuarios',
  LUGARES: 'Gestión de Lugares',
  CONTACTOS: 'Contactos de Emergencia',
  NAVEGACION: 'Navegación y Geolocalización',
  INCIDENCIAS: 'Incidencias',
  SOPORTE: 'Soporte',
  CONFIG_NAVEGACION: 'Configuración de Navegación',
  CONFIG_PRIVACIDAD: 'Configuración de Privacidad',
  CONFIG_ACCESIBILIDAD: 'Configuración de Accesibilidad',
  CONFIG_ID: 'Configuración de Tarjeta ID',
  CONFIG_NOTIFICATIONS: 'Configuración de Notificaciones',
};

export default routePaths;
