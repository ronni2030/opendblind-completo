/**
 * Gestión de Usuarios - Panel de Administración
 * CRUD Completo de Usuarios
 */

import { useState, useEffect } from 'react';
import { Card } from '@shared/components';
import { getUsuarios, createUsuario, updateUsuario, deleteUsuario, cambiarEstadoUsuario } from '@services/api';
import UsuarioModal from '../components/UsuarioModal';
import './UsuariosScreen.css';

export default function UsuariosScreen() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('all'); // all, active, inactive, suspended
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    activos: 0,
    inactivos: 0,
    bloqueados: 0
  });

  useEffect(() => {
    loadUsuarios();
  }, []);

  const loadUsuarios = async () => {
    try {
      setLoading(true);
      const response = await getUsuarios();

      if (response.success) {
        const users = response.data || [];
        setUsuarios(users);

        // Calcular estadísticas
        const activos = users.filter(u => u.estado === 'active').length;
        const inactivos = users.filter(u => u.estado === 'inactive').length;
        const bloqueados = users.filter(u => u.estado === 'suspended').length;

        setStats({
          total: users.length,
          activos,
          inactivos,
          bloqueados
        });
      } else {
        console.error('Error cargando usuarios:', response.message);
        alert('Error al cargar usuarios');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('No se pudo conectar con el servidor');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingUser(null);
    setShowModal(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setShowModal(true);
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('¿Estás seguro de eliminar este usuario?')) return;

    try {
      const response = await deleteUsuario(userId);
      if (response.success) {
        alert('Usuario eliminado correctamente');
        loadUsuarios();
      } else {
        alert('Error al eliminar usuario: ' + response.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al eliminar usuario');
    }
  };

  const handleChangeStatus = async (userId, newStatus) => {
    try {
      const response = await cambiarEstadoUsuario(userId, newStatus);
      if (response.success) {
        alert('Estado actualizado correctamente');
        loadUsuarios();
      } else {
        alert('Error al cambiar estado: ' + response.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al cambiar estado');
    }
  };

  const handleSave = async (userData) => {
    try {
      let response;

      if (editingUser) {
        response = await updateUsuario(editingUser.idUsers, userData);
      } else {
        response = await createUsuario(userData);
      }

      if (response.success) {
        alert(editingUser ? 'Usuario actualizado' : 'Usuario creado');
        setShowModal(false);
        setEditingUser(null);
        loadUsuarios();
      } else {
        alert('Error: ' + response.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al guardar usuario');
    }
  };

  // Filtrar usuarios
  const filteredUsuarios = usuarios.filter(user => {
    const matchesSearch =
      user.nameUsers?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.emailUser?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.userName?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterEstado === 'all' || user.estado === filterEstado;

    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (estado) => {
    const badges = {
      active: { text: 'Activo', class: 'status-badge--success' },
      inactive: { text: 'Inactivo', class: 'status-badge--warning' },
      suspended: { text: 'Bloqueado', class: 'status-badge--danger' }
    };
    return badges[estado] || badges.inactive;
  };

  return (
    <div className="usuarios-screen">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <span className="page-icon">👥</span>
            Gestión de Usuarios
          </h1>
          <p className="page-subtitle">Administra todos los usuarios del sistema OpenBlind</p>
        </div>
        <button className="btn btn--primary" onClick={handleCreate}>
          <span>➕</span> Crear Usuario
        </button>
      </div>

      {/* Estadísticas */}
      <div className="stats-grid">
        <Card variant="glass" hoverable>
          <div className="stat-card">
            <div className="stat-icon stat-icon--primary">👥</div>
            <div className="stat-content">
              <p className="stat-label">Total Usuarios</p>
              <h3 className="stat-value">{stats.total}</h3>
            </div>
          </div>
        </Card>

        <Card variant="glass" hoverable>
          <div className="stat-card">
            <div className="stat-icon stat-icon--success">✅</div>
            <div className="stat-content">
              <p className="stat-label">Activos</p>
              <h3 className="stat-value">{stats.activos}</h3>
            </div>
          </div>
        </Card>

        <Card variant="glass" hoverable>
          <div className="stat-card">
            <div className="stat-icon stat-icon--warning">⚠️</div>
            <div className="stat-content">
              <p className="stat-label">Inactivos</p>
              <h3 className="stat-value">{stats.inactivos}</h3>
            </div>
          </div>
        </Card>

        <Card variant="glass" hoverable>
          <div className="stat-card">
            <div className="stat-icon stat-icon--danger">🚫</div>
            <div className="stat-content">
              <p className="stat-label">Bloqueados</p>
              <h3 className="stat-value">{stats.bloqueados}</h3>
            </div>
          </div>
        </Card>
      </div>

      {/* Filtros y Búsqueda */}
      <Card variant="bordered">
        <div className="filters-container">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Buscar por nombre, email o username..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <label className="filter-label">Estado:</label>
            <select
              value={filterEstado}
              onChange={(e) => setFilterEstado(e.target.value)}
              className="filter-select"
            >
              <option value="all">Todos</option>
              <option value="active">Activos</option>
              <option value="inactive">Inactivos</option>
              <option value="suspended">Bloqueados</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Tabla de Usuarios */}
      <Card variant="bordered">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Cargando usuarios...</p>
          </div>
        ) : filteredUsuarios.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📭</span>
            <h3>No se encontraron usuarios</h3>
            <p>Intenta ajustar los filtros o crear un nuevo usuario</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Teléfono</th>
                  <th>Estado</th>
                  <th>Rol</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsuarios.map(user => {
                  const statusBadge = getStatusBadge(user.estado);
                  return (
                    <tr key={user.idUsers}>
                      <td className="td-id">{user.idUsers}</td>
                      <td className="td-name">
                        <div className="user-cell">
                          <div className="user-avatar">{user.nameUsers?.charAt(0).toUpperCase()}</div>
                          <span>{user.nameUsers}</span>
                        </div>
                      </td>
                      <td>@{user.userName}</td>
                      <td>{user.emailUser}</td>
                      <td>{user.phoneUser || 'N/A'}</td>
                      <td>
                        <span className={`status-badge ${statusBadge.class}`}>
                          {statusBadge.text}
                        </span>
                      </td>
                      <td>{user.rol || 'Usuario'}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-icon btn-icon--primary"
                            onClick={() => handleEdit(user)}
                            title="Editar"
                          >
                            ✏️
                          </button>

                          {user.estado === 'active' ? (
                            <button
                              className="btn-icon btn-icon--warning"
                              onClick={() => handleChangeStatus(user.idUsers, 'suspended')}
                              title="Bloquear"
                            >
                              🚫
                            </button>
                          ) : (
                            <button
                              className="btn-icon btn-icon--success"
                              onClick={() => handleChangeStatus(user.idUsers, 'active')}
                              title="Activar"
                            >
                              ✅
                            </button>
                          )}

                          <button
                            className="btn-icon btn-icon--danger"
                            onClick={() => handleDelete(user.idUsers)}
                            title="Eliminar"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Modal para Crear/Editar */}
      {showModal && (
        <UsuarioModal
          user={editingUser}
          onClose={() => {
            setShowModal(false);
            setEditingUser(null);
          }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}