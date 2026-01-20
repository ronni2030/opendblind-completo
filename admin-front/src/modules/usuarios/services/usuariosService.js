/**
 * Servicio de Gestión de Usuarios
 */

// Función helper para simular delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Datos mock de usuarios
let mockUsuarios = [
  { idUsers: 1, nameUsers: 'Carlos García', userName: 'cgarcia', emailUser: 'carlos.garcia@email.com', phoneUser: '555-0101', estado: 'active', rol: 'admin' },
  { idUsers: 2, nameUsers: 'María López', userName: 'mlopez', emailUser: 'maria.lopez@email.com', phoneUser: '555-0102', estado: 'active', rol: 'usuario' },
  { idUsers: 3, nameUsers: 'Juan Pérez', userName: 'jperez', emailUser: 'juan.perez@email.com', phoneUser: '555-0103', estado: 'active', rol: 'usuario' },
  { idUsers: 4, nameUsers: 'Ana Martínez', userName: 'amartinez', emailUser: 'ana.martinez@email.com', phoneUser: '555-0104', estado: 'inactive', rol: 'usuario' },
  { idUsers: 5, nameUsers: 'Luis Rodríguez', userName: 'lrodriguez', emailUser: 'luis.rodriguez@email.com', phoneUser: '555-0105', estado: 'active', rol: 'moderador' },
  { idUsers: 6, nameUsers: 'Carmen Sánchez', userName: 'csanchez', emailUser: 'carmen.sanchez@email.com', phoneUser: '555-0106', estado: 'active', rol: 'usuario' },
  { idUsers: 7, nameUsers: 'Pedro Gómez', userName: 'pgomez', emailUser: 'pedro.gomez@email.com', phoneUser: '555-0107', estado: 'suspended', rol: 'usuario' },
  { idUsers: 8, nameUsers: 'Laura Fernández', userName: 'lfernandez', emailUser: 'laura.fernandez@email.com', phoneUser: '555-0108', estado: 'active', rol: 'usuario' },
  { idUsers: 9, nameUsers: 'Miguel Torres', userName: 'mtorres', emailUser: 'miguel.torres@email.com', phoneUser: '555-0109', estado: 'active', rol: 'moderador' },
  { idUsers: 10, nameUsers: 'Sofia Ramírez', userName: 'sramirez', emailUser: 'sofia.ramirez@email.com', phoneUser: '555-0110', estado: 'active', rol: 'usuario' },
  { idUsers: 11, nameUsers: 'Diego Castro', userName: 'dcastro', emailUser: 'diego.castro@email.com', phoneUser: '555-0111', estado: 'inactive', rol: 'usuario' },
  { idUsers: 12, nameUsers: 'Elena Vargas', userName: 'evargas', emailUser: 'elena.vargas@email.com', phoneUser: '555-0112', estado: 'active', rol: 'usuario' },
  { idUsers: 13, nameUsers: 'Roberto Morales', userName: 'rmorales', emailUser: 'roberto.morales@email.com', phoneUser: '555-0113', estado: 'active', rol: 'usuario' },
  { idUsers: 14, nameUsers: 'Patricia Ruiz', userName: 'pruiz', emailUser: 'patricia.ruiz@email.com', phoneUser: '555-0114', estado: 'suspended', rol: 'usuario' },
  { idUsers: 15, nameUsers: 'Fernando Díaz', userName: 'fdiaz', emailUser: 'fernando.diaz@email.com', phoneUser: '555-0115', estado: 'active', rol: 'admin' }
];

let nextUserId = 16;

const usuariosService = {
  /**
   * Obtener lista de todos los usuarios
   */
  async getUsuarios() {
    await delay(300);
    return {
      success: true,
      data: mockUsuarios
    };
  },

  /**
   * Obtener un usuario por ID
   */
  async getUsuario(id) {
    await delay(200);
    const usuario = mockUsuarios.find(u => u.idUsers === parseInt(id));
    if (!usuario) {
      return {
        success: false,
        error: 'Usuario no encontrado'
      };
    }
    return {
      success: true,
      data: usuario
    };
  },

  /**
   * Buscar usuarios por término
   */
  async buscarUsuarios(termino) {
    await delay(250);
    const terminoLower = termino.toLowerCase();
    const resultado = mockUsuarios.filter(u =>
      u.nameUsers.toLowerCase().includes(terminoLower) ||
      u.emailUser.toLowerCase().includes(terminoLower) ||
      u.userName.toLowerCase().includes(terminoLower)
    );
    return {
      success: true,
      data: resultado
    };
  },

  /**
   * Obtener estadísticas de usuarios
   */
  async getEstadisticas() {
    await delay(200);
    const stats = {
      total: mockUsuarios.length,
      activos: mockUsuarios.filter(u => u.estado === 'active').length,
      inactivos: mockUsuarios.filter(u => u.estado === 'inactive').length,
      suspendidos: mockUsuarios.filter(u => u.estado === 'suspended').length,
      porRol: {
        admin: mockUsuarios.filter(u => u.rol === 'admin').length,
        moderador: mockUsuarios.filter(u => u.rol === 'moderador').length,
        usuario: mockUsuarios.filter(u => u.rol === 'usuario').length
      }
    };
    return {
      success: true,
      data: stats
    };
  },

  /**
   * Crear nuevo usuario
   */
  async createUsuario(userData) {
    await delay(300);
    const nuevoUsuario = {
      idUsers: nextUserId++,
      ...userData,
      estado: userData.estado || 'active',
      rol: userData.rol || 'usuario'
    };
    mockUsuarios.push(nuevoUsuario);
    return {
      success: true,
      data: nuevoUsuario
    };
  },

  /**
   * Actualizar usuario existente
   */
  async updateUsuario(id, userData) {
    await delay(300);
    const index = mockUsuarios.findIndex(u => u.idUsers === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Usuario no encontrado'
      };
    }
    mockUsuarios[index] = {
      ...mockUsuarios[index],
      ...userData,
      idUsers: mockUsuarios[index].idUsers
    };
    return {
      success: true,
      data: mockUsuarios[index]
    };
  },

  /**
   * Cambiar estado de usuario (active, inactive, suspended)
   */
  async cambiarEstado(id, estado) {
    await delay(250);
    const index = mockUsuarios.findIndex(u => u.idUsers === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Usuario no encontrado'
      };
    }
    mockUsuarios[index].estado = estado;
    return {
      success: true,
      data: mockUsuarios[index]
    };
  },

  /**
   * Eliminar (desactivar) usuario
   */
  async deleteUsuario(id) {
    await delay(300);
    const index = mockUsuarios.findIndex(u => u.idUsers === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Usuario no encontrado'
      };
    }
    mockUsuarios.splice(index, 1);
    return {
      success: true,
      message: 'Usuario eliminado correctamente'
    };
  },

  /**
   * Asignar rol a usuario
   */
  async asignarRol(usuarioId, rolId) {
    await delay(250);
    const index = mockUsuarios.findIndex(u => u.idUsers === parseInt(usuarioId));
    if (index === -1) {
      return {
        success: false,
        error: 'Usuario no encontrado'
      };
    }
    const roles = { 1: 'admin', 2: 'moderador', 3: 'usuario' };
    mockUsuarios[index].rol = roles[rolId] || 'usuario';
    return {
      success: true,
      data: mockUsuarios[index]
    };
  },

  /**
   * Remover rol de usuario
   */
  async removerRol(usuarioId, rolId) {
    await delay(250);
    const index = mockUsuarios.findIndex(u => u.idUsers === parseInt(usuarioId));
    if (index === -1) {
      return {
        success: false,
        error: 'Usuario no encontrado'
      };
    }
    mockUsuarios[index].rol = 'usuario';
    return {
      success: true,
      data: mockUsuarios[index]
    };
  }
};

export default usuariosService;

// Exportaciones individuales para retrocompatibilidad
export const {
  getUsuarios,
  getUsuario,
  buscarUsuarios,
  getEstadisticas,
  createUsuario,
  updateUsuario,
  cambiarEstado: cambiarEstadoUsuario,
  deleteUsuario,
  asignarRol,
  removerRol
} = usuariosService;