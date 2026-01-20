/**
 * Servicio de Autenticación - OpenBlind Cliente
 * VERSIÓN MOCK CON DATOS QUEMADOS (Sin backend)
 */

import type {
  RegisterRequest,
  LoginRequest,
  AuthResponse
} from '../types/auth.types';

// ============================================
// DATOS QUEMADOS (MOCK DATA)
// ============================================
interface MockUser {
  id: number;
  email: string;
  password: string;
  nombre: string;
  telefono: string;
}

// Variable para almacenar usuarios en memoria durante la sesión
const MOCK_USERS_KEY = 'mock_users';
const NEXT_ID_KEY = 'mock_next_id';

// Inicializar usuarios mock
const initializeMockUsers = (): MockUser[] => {
  const stored = sessionStorage.getItem(MOCK_USERS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  
  const defaultUsers: MockUser[] = [
    {
      id: 1,
      email: 'juan.perez@email.com',
      password: '123456',
      nombre: 'Juan Carlos Pérez',
      telefono: '0991234567',
    },
    {
      id: 2,
      email: 'maria.gonzalez@email.com',
      password: '123456',
      nombre: 'María González',
      telefono: '0987654321',
    },
  ];
  
  sessionStorage.setItem(MOCK_USERS_KEY, JSON.stringify(defaultUsers));
  sessionStorage.setItem(NEXT_ID_KEY, '3');
  return defaultUsers;
};

const getMockUsers = (): MockUser[] => {
  const stored = sessionStorage.getItem(MOCK_USERS_KEY);
  return stored ? JSON.parse(stored) : initializeMockUsers();
};

const saveMockUsers = (users: MockUser[]): void => {
  sessionStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
};

const getNextId = (): number => {
  const stored = sessionStorage.getItem(NEXT_ID_KEY);
  const id = stored ? parseInt(stored) : 3;
  sessionStorage.setItem(NEXT_ID_KEY, (id + 1).toString());
  return id;
};

// Simular delay de red
const delay = (ms: number = 400) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================
// SERVICIO MOCK
// ============================================
export const authService = {
  /**
   * Registrar un nuevo usuario
   */
  async register(data: RegisterRequest): Promise<AuthResponse> {
    await delay(600);

    const mockUsers = getMockUsers();

    // Verificar si el email ya existe
    const existingUser = mockUsers.find(u => u.email === (data as any).email);
    if (existingUser) {
      throw new Error('El email ya está registrado');
    }

    // Crear nuevo usuario
    const newUser: MockUser = {
      id: getNextId(),
      email: (data as any).email,
      password: (data as any).password,
      nombre: (data as any).nombre,
      telefono: (data as any).telefono || '',
    };

    mockUsers.push(newUser);
    saveMockUsers(mockUsers);

    // Generar token fake
    const fakeToken = `mock-token-${newUser.id}-${Date.now()}`;
    sessionStorage.setItem('authToken', fakeToken);
    sessionStorage.setItem('userId', newUser.id.toString());

    const authResponse: AuthResponse = {
      token: fakeToken,
      accessToken: fakeToken,
      user: {
        id: newUser.id,
        nombre: newUser.nombre,
        telefono: newUser.telefono,
      } as any,
    };

    return authResponse;
  },

  /**
   * Iniciar sesión
   */
  async login(data: LoginRequest): Promise<AuthResponse> {
    await delay(500);

    const mockUsers = getMockUsers();

    // Buscar usuario
    const user = mockUsers.find(u => u.email === (data as any).email);

    if (!user || user.password !== (data as any).password) {
      throw new Error('Credenciales inválidas');
    }

    // Generar token fake
    const fakeToken = `mock-token-${user.id}-${Date.now()}`;
    sessionStorage.setItem('authToken', fakeToken);
    sessionStorage.setItem('userId', user.id.toString());

    const authResponse: AuthResponse = {
      token: fakeToken,
      accessToken: fakeToken,
      user: {
        id: user.id,
        nombre: user.nombre,
        telefono: user.telefono,
      } as any,
    };

    return authResponse;
  },

  /**
   * Cerrar sesión
   */
  async logout(): Promise<void> {
    await delay(200);
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('refreshToken');
    sessionStorage.removeItem('userId');
  },

  /**
   * Obtener perfil del usuario autenticado
   */
  async getProfile(): Promise<AuthResponse> {
    await delay(300);

    const userId = sessionStorage.getItem('userId');
    const token = sessionStorage.getItem('authToken');

    if (!userId || !token) {
      throw new Error('No autenticado');
    }

    const mockUsers = getMockUsers();
    const user = mockUsers.find(u => u.id === parseInt(userId));

    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    return {
      token,
      accessToken: token,
      user: {
        id: user.id,
        nombre: user.nombre,
        telefono: user.telefono,
      } as any,
    };
  },

  /**
   * Verificar si el usuario está autenticado
   */
  isAuthenticated(): boolean {
    return !!sessionStorage.getItem('authToken');
  },

  /**
   * Obtener token actual
   */
  getToken(): string | null {
    return sessionStorage.getItem('authToken');
  },
};