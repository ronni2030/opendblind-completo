import { API_ENDPOINTS } from '../api/endpoints/endpoints';

// Tipos para el servicio de usuarios
interface CreateUserData {
  name: string;
  email: string;
  phone: string;
}

interface UpdateUserData {
  name?: string;
  email?: string;
  phone?: string;
}

interface UserResponse {
  id: number;
  nameUsers: string;
  emailUser: string;
  userName: string;
  phoneUser: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Servicio API para operaciones de usuarios (usado en perfil)
export class UsersApiService {
  private static readonly BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:8888';

  /**
   * Guardar un nuevo usuario
   */
  static async saveUser(userData: CreateUserData): Promise<UserResponse> {
    console.log('Intentando guardar:', userData);
    
    try {
      const response = await fetch(`${this.BASE_URL}${API_ENDPOINTS.usuarios.crear}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nameUsers: userData.name,
          emailUser: userData.email,
          userName: userData.name,
          passwordUser: 'OpenBlind123',
          phoneUser: userData.phone
        }),
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        throw new Error(`Error ${response.status}: ${errorText}`);
      }

      const result: ApiResponse<UserResponse> = await response.json();
      console.log('Usuario guardado exitosamente:', result);
      return result.data;
    } catch (error) {
      console.error('Error completo al guardar usuario:', error);
      throw error;
    }
  }

  /**
   * Obtener usuario por ID
   */
  static async getUser(id: number): Promise<UserResponse> {
    try {
      const response = await fetch(
        `${this.BASE_URL}${API_ENDPOINTS.usuarios.obtener(id)}`
      );
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const result: ApiResponse<UserResponse> = await response.json();
      return result.data;
    } catch (error) {
      console.error('Error al obtener usuario:', error);
      throw error;
    }
  }

  /**
   * Actualizar datos de usuario
   */
  static async updateUser(id: number, userData: UpdateUserData): Promise<UserResponse> {
    try {
      // Mapear los datos al formato esperado por el backend
      const backendData: Partial<{
        nameUsers: string;
        emailUser: string;
        userName: string;
        phoneUser: string;
      }> = {};

      if (userData.name) {
        backendData.nameUsers = userData.name;
        backendData.userName = userData.name;
      }
      if (userData.email) {
        backendData.emailUser = userData.email;
      }
      if (userData.phone) {
        backendData.phoneUser = userData.phone;
      }

      const response = await fetch(
        `${this.BASE_URL}${API_ENDPOINTS.usuarios.actualizar(id)}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(backendData),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error ${response.status}: ${errorText}`);
      }

      const result: ApiResponse<UserResponse> = await response.json();
      return result.data;
    } catch (error) {
      console.error('Error al actualizar usuario:', error);
      throw error;
    }
  }

  /**
   * Eliminar usuario
   */
  static async deleteUser(id: number): Promise<void> {
    try {
      const response = await fetch(
        `${this.BASE_URL}${API_ENDPOINTS.usuarios.eliminar(id)}`,
        {
          method: 'DELETE',
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error ${response.status}: ${errorText}`);
      }

      const result: ApiResponse<null> = await response.json();
      console.log('Usuario eliminado exitosamente:', result.message);
    } catch (error) {
      console.error('Error al eliminar usuario:', error);
      throw error;
    }
  }

  /**
   * Verificar si el servicio está disponible
   */
  static async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.BASE_URL}/health`, {
        method: 'GET',
      });
      return response.ok;
    } catch (error) {
      console.error('Error en health check:', error);
      return false;
    }
  }
}

// Exportar tipos para uso en otros módulos
export type { CreateUserData, UpdateUserData, UserResponse, ApiResponse };