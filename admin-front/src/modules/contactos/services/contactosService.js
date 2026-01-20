/**
 * Servicio de Gestión de Contactos de Emergencia
 */

// Función helper para simular delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Datos mock de contactos de emergencia
let mockContactos = [
  { idContactoEmergencia: 1, idUsuario: 1, nombre: 'Rosa', apellido: 'García', telefono: '555-1001', parentesco: 'Madre', activo: true },
  { idContactoEmergencia: 2, idUsuario: 1, nombre: 'Pedro', apellido: 'García', telefono: '555-1002', parentesco: 'Padre', activo: true },
  { idContactoEmergencia: 3, idUsuario: 2, nombre: 'Jorge', apellido: 'López', telefono: '555-1003', parentesco: 'Esposo', activo: true },
  { idContactoEmergencia: 4, idUsuario: 2, nombre: 'Ana', apellido: 'Soto', telefono: '555-1004', parentesco: 'Hermana', activo: true },
  { idContactoEmergencia: 5, idUsuario: 3, nombre: 'Laura', apellido: 'Pérez', telefono: '555-1005', parentesco: 'Esposa', activo: true },
  { idContactoEmergencia: 6, idUsuario: 3, nombre: 'Carlos', apellido: 'Mendoza', telefono: '555-1006', parentesco: 'Amigo', activo: false },
  { idContactoEmergencia: 7, idUsuario: 4, nombre: 'Roberto', apellido: 'Martínez', telefono: '555-1007', parentesco: 'Padre', activo: true },
  { idContactoEmergencia: 8, idUsuario: 4, nombre: 'Elena', apellido: 'Jiménez', telefono: '555-1008', parentesco: 'Madre', activo: true },
  { idContactoEmergencia: 9, idUsuario: 5, nombre: 'Sofía', apellido: 'Rodríguez', telefono: '555-1009', parentesco: 'Hija', activo: true },
  { idContactoEmergencia: 10, idUsuario: 5, nombre: 'Miguel', apellido: 'Castro', telefono: '555-1010', parentesco: 'Hermano', activo: true },
  { idContactoEmergencia: 11, idUsuario: 6, nombre: 'Daniel', apellido: 'Sánchez', telefono: '555-1011', parentesco: 'Esposo', activo: true },
  { idContactoEmergencia: 12, idUsuario: 6, nombre: 'Isabel', apellido: 'Ramírez', telefono: '555-1012', parentesco: 'Prima', activo: true },
  { idContactoEmergencia: 13, idUsuario: 7, nombre: 'Verónica', apellido: 'Gómez', telefono: '555-1013', parentesco: 'Esposa', activo: false },
  { idContactoEmergencia: 14, idUsuario: 7, nombre: 'Antonio', apellido: 'Herrera', telefono: '555-1014', parentesco: 'Amigo', activo: true },
  { idContactoEmergencia: 15, idUsuario: 8, nombre: 'Patricia', apellido: 'Fernández', telefono: '555-1015', parentesco: 'Madre', activo: true },
  { idContactoEmergencia: 16, idUsuario: 8, nombre: 'Francisco', apellido: 'Ortiz', telefono: '555-1016', parentesco: 'Tío', activo: true },
  { idContactoEmergencia: 17, idUsuario: 9, nombre: 'Gabriela', apellido: 'Torres', telefono: '555-1017', parentesco: 'Esposa', activo: true },
  { idContactoEmergencia: 18, idUsuario: 9, nombre: 'Ricardo', apellido: 'Núñez', telefono: '555-1018', parentesco: 'Padre', activo: true },
  { idContactoEmergencia: 19, idUsuario: 10, nombre: 'Alejandro', apellido: 'Ramírez', telefono: '555-1019', parentesco: 'Hermano', activo: true },
  { idContactoEmergencia: 20, idUsuario: 10, nombre: 'Mariana', apellido: 'Vega', telefono: '555-1020', parentesco: 'Madre', activo: true },
  { idContactoEmergencia: 21, idUsuario: 11, nombre: 'Andrea', apellido: 'Castro', telefono: '555-1021', parentesco: 'Esposa', activo: true },
  { idContactoEmergencia: 22, idUsuario: 12, nombre: 'Fernando', apellido: 'Vargas', telefono: '555-1022', parentesco: 'Esposo', activo: true },
  { idContactoEmergencia: 23, idUsuario: 13, nombre: 'Claudia', apellido: 'Morales', telefono: '555-1023', parentesco: 'Esposa', activo: true },
  { idContactoEmergencia: 24, idUsuario: 14, nombre: 'Rodrigo', apellido: 'Ruiz', telefono: '555-1024', parentesco: 'Hijo', activo: true },
  { idContactoEmergencia: 25, idUsuario: 15, nombre: 'Lucía', apellido: 'Díaz', telefono: '555-1025', parentesco: 'Esposa', activo: true }
];

let nextContactoId = 26;

const contactosService = {
  async getContactos(params = {}) {
    await delay(300);
    let resultado = [...mockContactos];

    if (params.idUsuario) {
      resultado = resultado.filter(c => c.idUsuario === parseInt(params.idUsuario));
    }
    if (params.activo !== undefined) {
      resultado = resultado.filter(c => c.activo === (params.activo === 'true' || params.activo === true));
    }

    return {
      success: true,
      data: resultado
    };
  },

  async getContacto(id) {
    await delay(200);
    const contacto = mockContactos.find(c => c.idContactoEmergencia === parseInt(id));
    if (!contacto) {
      return {
        success: false,
        error: 'Contacto no encontrado'
      };
    }
    return {
      success: true,
      data: contacto
    };
  },

  async getContactoPorUsuario(usuarioId) {
    await delay(250);
    const contactos = mockContactos.filter(c => c.idUsuario === parseInt(usuarioId));
    return {
      success: true,
      data: contactos
    };
  },

  async createContacto(data) {
    await delay(300);
    const nuevoContacto = {
      idContactoEmergencia: nextContactoId++,
      ...data,
      activo: data.activo !== undefined ? data.activo : true
    };
    mockContactos.push(nuevoContacto);
    return {
      success: true,
      data: nuevoContacto
    };
  },

  async updateContacto(id, data) {
    await delay(300);
    const index = mockContactos.findIndex(c => c.idContactoEmergencia === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Contacto no encontrado'
      };
    }
    mockContactos[index] = {
      ...mockContactos[index],
      ...data,
      idContactoEmergencia: mockContactos[index].idContactoEmergencia
    };
    return {
      success: true,
      data: mockContactos[index]
    };
  },

  async deleteContacto(id) {
    await delay(300);
    const index = mockContactos.findIndex(c => c.idContactoEmergencia === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Contacto no encontrado'
      };
    }
    mockContactos.splice(index, 1);
    return {
      success: true,
      message: 'Contacto eliminado correctamente'
    };
  },

  async getEstadisticas() {
    await delay(200);
    const stats = {
      total: mockContactos.length,
      activos: mockContactos.filter(c => c.activo).length,
      inactivos: mockContactos.filter(c => !c.activo).length,
      porParentesco: {
        madre: mockContactos.filter(c => c.parentesco === 'Madre').length,
        padre: mockContactos.filter(c => c.parentesco === 'Padre').length,
        esposo: mockContactos.filter(c => c.parentesco === 'Esposo' || c.parentesco === 'Esposa').length,
        hermano: mockContactos.filter(c => c.parentesco === 'Hermano' || c.parentesco === 'Hermana').length,
        hijo: mockContactos.filter(c => c.parentesco === 'Hijo' || c.parentesco === 'Hija').length,
        amigo: mockContactos.filter(c => c.parentesco === 'Amigo' || c.parentesco === 'Amiga').length,
        otro: mockContactos.filter(c => !['Madre', 'Padre', 'Esposo', 'Esposa', 'Hermano', 'Hermana', 'Hijo', 'Hija', 'Amigo', 'Amiga'].includes(c.parentesco)).length
      }
    };
    return {
      success: true,
      data: stats
    };
  }
};

export default contactosService;

export const {
  getContactos,
  getContacto,
  getContactoPorUsuario,
  createContacto,
  updateContacto,
  deleteContacto,
  getEstadisticas
} = contactosService;
