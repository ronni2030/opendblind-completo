// Exportar todos los servicios desde un único punto

// Servicios de autenticación
export { authService } from '../features/auth/services/authService';

// Servicios de usuarios (rolesService removido porque no existe)
export { usuariosService } from '../features/users/services/usersService';

// Servicios de transporte - COMENTADOS TEMPORALMENTE
// Descomenta estas líneas cuando el archivo transportService.ts esté creado con estas exportaciones
// export { 
//   clientesService, 
//   conductoresService, 
//   rutasService, 
//   estacionesService, 
//   transportesService, 
//   empresasService 
// } from './transport/transportService';

// Servicios de mensajes
export { mensajesService } from './messages/messagesService';

// Exportar el cliente API para usos personalizados
// Nota: apiClient probablemente no tiene exportación default
// Si necesitas exportarlo, verifica cómo está exportado en apiClient.ts
// Opciones:
// 1. Si tiene export default: export { default as apiClient } from './api/client/apiClient';
// 2. Si tiene export named: export { apiClient } from './api/client/apiClient';
// Por ahora lo comentamos para evitar el error:
// export { apiClient } from './api/client/apiClient';

// Exportar endpoints para referencia
export { API_ENDPOINTS } from './api/endpoints/endpoints';

// Si necesitas crear un apiClient genérico, puedes hacerlo aquí:
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:8888',
  headers: {
    'Content-Type': 'application/json',
  },
});