/**
 * Servicio de Usuarios - OpenBlind Cliente
 * VERSIÓN MOCK CON DATOS QUEMADOS (Sin backend)
 */

// Tipos para usuarios
export interface Usuario {
  id: number;
  nameUsers: string;
  emailUser: string;
  userName: string;
  phoneUser: string;
  estado?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUsuarioRequest {
  nameUsers: string;
  emailUser: string;
  userName: string;
  passwordUser: string;
  phoneUser: string;
}

export interface UpdateUsuarioRequest {
  nameUsers?: string;
  emailUser?: string;
  phoneUser?: string;
}

// ============================================
// DATOS QUEMADOS (MOCK DATA)
// ============================================
let mockUsuarios: Usuario[] = [
  {
    id: 1,
    nameUsers: 'Juan Carlos Pérez',
    emailUser: 'juan.perez@email.com',
    userName: 'juanp',
    phoneUser: '0991234567',
    estado: 'activo',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 2,
    nameUsers: 'María González',
    emailUser: 'maria.gonzalez@email.com',
    userName: 'mariag',
    phoneUser: '0987654321',
    estado: 'activo',
    createdAt: '2024-02-20T14:30:00Z',
    updatedAt: '2024-02-20T14:30:00Z',
  },
  {
    id: 3,
    nameUsers: 'Pedro Martínez',
    emailUser: 'pedro.martinez@email.com',
    userName: 'pedrom',
    phoneUser: '0998765432',
    estado: 'activo',
    createdAt: '2024-03-10T09:15:00Z',
    updatedAt: '2024-03-10T09:15:00Z',
  },
  {
    id: 4,
    nameUsers: 'Ana Torres',
    emailUser: 'ana.torres@email.com',
    userName: 'anat',
    phoneUser: '0992222222',
    estado: 'activo',
    createdAt: '2024-04-05T16:45:00Z',
    updatedAt: '2024-04-05T16:45:00Z',
  },
];

let nextId = 5;

// Simular delay de red
const delay = (ms: number = 400) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================
// SERVICIO MOCK
// ============================================
export const usuariosService = {
  async getAll(): Promise<Usuario[]> {
    await delay(300);
    return [...mockUsuarios];
  },

  async getById(id: number): Promise<Usuario> {
    await delay(200);
    const usuario = mockUsuarios.find(u => u.id === id);
    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }
    return { ...usuario };
  },

  async create(data: CreateUsuarioRequest): Promise<Usuario> {
    await delay(500);

    const nuevoUsuario: Usuario = {
      id: nextId++,
      nameUsers: data.nameUsers,
      emailUser: data.emailUser,
      userName: data.userName,
      phoneUser: data.phoneUser,
      estado: 'activo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockUsuarios.push(nuevoUsuario);
    return { ...nuevoUsuario };
  },

  async update(id: number, data: UpdateUsuarioRequest): Promise<Usuario> {
    await delay(400);

    const index = mockUsuarios.findIndex(u => u.id === id);
    if (index === -1) {
      throw new Error('Usuario no encontrado');
    }

    const usuarioActual = mockUsuarios[index]!;
    mockUsuarios[index] = {
      ...usuarioActual,
      nameUsers: data.nameUsers ?? usuarioActual.nameUsers,
      emailUser: data.emailUser ?? usuarioActual.emailUser,
      phoneUser: data.phoneUser ?? usuarioActual.phoneUser,
      updatedAt: new Date().toISOString(),
    };

    return { ...mockUsuarios[index] };
  },

  async delete(id: number): Promise<void> {
    await delay(300);
    const index = mockUsuarios.findIndex(u => u.id === id);
    if (index === -1) {
      throw new Error('Usuario no encontrado');
    }
    mockUsuarios.splice(index, 1);
  },
};
