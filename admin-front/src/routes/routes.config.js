/**
 * Configuración de Rutas
 * @description Define todas las rutas de la aplicación
 */

import { routePaths } from '../core/config/routes.config';
import { lazy } from 'react';

// Lazy loading de componentes
const DashboardScreen = lazy(() => import('../modules/dashboard/screens/DashboardScreen'));
const UsuariosScreen = lazy(() => import('../modules/usuarios/screens/UsuariosScreen'));
const LugaresScreen = lazy(() => import('../modules/lugares/screens/LugaresScreen'));
const ContactosScreen = lazy(() => import('../modules/contactos/screens/ContactosScreen'));
const NavegacionScreen = lazy(() => import('../modules/navegacion/screens/NavegacionScreen'));
const IncidenciasScreen = lazy(() => import('../modules/incidencias/screens/IncidenciasScreen'));
const SoporteScreen = lazy(() => import('../modules/soporte/screens/SoporteScreen'));
const ConfigNavegacionScreen = lazy(() => import('../modules/configuracion/screens/ConfigNavegacionScreen'));
const ConfigPrivacidadScreen = lazy(() => import('../modules/configuracion/screens/ConfigPrivacidadScreen'));
const ConfigAccesibilidadScreen = lazy(() => import('../modules/configuracion/screens/ConfigAccesibilidadScreen'));
const IDCardConfigScreen = lazy(() => import('../modules/config/screens/IDCardConfigScreen'));
const NotificationsConfigScreen = lazy(() => import('../modules/config/screens/NotificationsConfigScreen'));

export const routes = [
  // Dashboard
  {
    path: routePaths.DASHBOARD,
    component: DashboardScreen,
    exact: true,
    private: true,
    title: 'Dashboard',
  },
  // Gestión de Usuarios (Oscar Soria)
  {
    path: routePaths.USUARIOS,
    component: UsuariosScreen,
    private: true,
    title: 'Gestión de Usuarios',
  },
  // Gestión de Lugares (Oscar Soria)
  {
    path: routePaths.LUGARES,
    component: LugaresScreen,
    private: true,
    title: 'Gestión de Lugares',
  },
  // Contactos de Emergencia (Oscar Soria)
  {
    path: routePaths.CONTACTOS,
    component: ContactosScreen,
    private: true,
    title: 'Contactos de Emergencia',
  },
  // Navegación y Geolocalización (David Maldonado)
  {
    path: routePaths.NAVEGACION,
    component: NavegacionScreen,
    private: true,
    title: 'Navegación y Geolocalización',
  },
  // Incidencias (David Maldonado)
  {
    path: routePaths.INCIDENCIAS,
    component: IncidenciasScreen,
    private: true,
    title: 'Incidencias',
  },
  // Soporte (David Maldonado)
  {
    path: routePaths.SOPORTE,
    component: SoporteScreen,
    private: true,
    title: 'Soporte',
  },
  // Configuración de Navegación (Josselyn Moposita)
  {
    path: routePaths.CONFIG_NAVEGACION,
    component: ConfigNavegacionScreen,
    private: true,
    title: 'Configuración de Navegación',
  },
  // Configuración de Privacidad (Josselyn Moposita)
  {
    path: routePaths.CONFIG_PRIVACIDAD,
    component: ConfigPrivacidadScreen,
    private: true,
    title: 'Configuración de Privacidad',
  },
  // Configuración de Accesibilidad (Josselyn Moposita)
  {
    path: routePaths.CONFIG_ACCESIBILIDAD,
    component: ConfigAccesibilidadScreen,
    private: true,
    title: 'Configuración de Accesibilidad',
  },
  // Configuración de Tarjeta ID (Ronny Villa)
  {
    path: routePaths.CONFIG_ID,
    component: IDCardConfigScreen,
    private: true,
    title: 'Configuración de Tarjeta ID',
  },
  // Configuración de Notificaciones (Ronny Villa)
  {
    path: routePaths.CONFIG_NOTIFICATIONS,
    component: NotificationsConfigScreen,
    private: true,
    title: 'Configuración de Notificaciones',
  },
];

export default routes;
