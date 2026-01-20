/**
 * Gestión de Contactos de Emergencia
 * Vista global de contactos de emergencia por usuario
 */

import { useState, useEffect } from 'react';
import { Card } from '@shared/components';
import contactosService from '../services/contactosService';
import './ContactosScreen.css';

export default function ContactosScreen() {
  const [contactos, setContactos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTipo, setFilterTipo] = useState('all');
  const [stats, setStats] = useState({
    total: 0,
    porUsuario: 0,
    tiposFrecuentes: {}
  });

  useEffect(() => {
    loadContactos();
  }, []);

  const loadContactos = async () => {
    try {
      setLoading(true);
      const response = await contactosService.getContactos();

      if (response.success) {
        const data = response.data || [];
        setContactos(data);

        setStats({
          total: data.length,
          porUsuario: data.length > 0 ? (data.length / new Set(data.map(c => c.idUsers)).size).toFixed(1) : 0,
          tiposFrecuentes: data.reduce((acc, c) => {
            acc[c.tipoContacto] = (acc[c.tipoContacto] || 0) + 1;
            return acc;
          }, {})
        });
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al cargar contactos de emergencia');
    } finally {
      setLoading(false);
    }
  };

  const handleViewUserContacts = async (usuarioId) => {
    try {
      const response = await contactosService.getContactoPorUsuario(usuarioId);
      if (response.success) {
        alert(`Contactos del usuario ${usuarioId}: ${response.data.length} contactos`);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const filteredContactos = contactos.filter(contacto => {
    const matchesSearch =
      contacto.nombreContacto?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contacto.telefonoContacto?.includes(searchTerm) ||
      contacto.emailContacto?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterTipo === 'all' || contacto.tipoContacto === filterTipo;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="contactos-screen">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <svg className="page-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Contactos de Emergencia
          </h1>
          <p className="page-subtitle">Vista global de contactos de emergencia registrados por usuarios</p>
        </div>
      </div>

      <div className="stats-grid">
        <Card variant="glass" hoverable>
          <div className="stat-card">
            <div className="stat-icon stat-icon--primary">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className="stat-content">
              <p className="stat-label">Total Contactos</p>
              <h3 className="stat-value">{stats.total}</h3>
            </div>
          </div>
        </Card>

        <Card variant="glass" hoverable>
          <div className="stat-card">
            <div className="stat-icon stat-icon--success">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="stat-content">
              <p className="stat-label">Promedio por Usuario</p>
              <h3 className="stat-value">{stats.porUsuario}</h3>
            </div>
          </div>
        </Card>

        <Card variant="glass" hoverable>
          <div className="stat-card">
            <div className="stat-icon stat-icon--info">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <div className="stat-content">
              <p className="stat-label">Tipos Configurados</p>
              <h3 className="stat-value">{Object.keys(stats.tiposFrecuentes).length}</h3>
            </div>
          </div>
        </Card>
      </div>

      <Card variant="bordered">
        <div className="filters-container">
          <div className="search-box">
            <svg className="search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Buscar por nombre, teléfono o email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <label className="filter-label">Tipo:</label>
            <select
              value={filterTipo}
              onChange={(e) => setFilterTipo(e.target.value)}
              className="filter-select"
            >
              <option value="all">Todos</option>
              <option value="familiar">Familiar</option>
              <option value="amigo">Amigo</option>
              <option value="profesional">Profesional</option>
              <option value="otro">Otro</option>
            </select>
          </div>
        </div>
      </Card>

      <Card variant="bordered">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Cargando contactos...</p>
          </div>
        ) : filteredContactos.length === 0 ? (
          <div className="empty-state">
            <svg className="empty-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <h3>No se encontraron contactos</h3>
            <p>Intenta ajustar los filtros de búsqueda</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Usuario</th>
                  <th>Nombre Contacto</th>
                  <th>Tipo</th>
                  <th>Teléfono</th>
                  <th>Email</th>
                  <th>Relación</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredContactos.map(contacto => (
                  <tr key={contacto.idContactoEmergencia}>
                    <td className="td-id">{contacto.idContactoEmergencia}</td>
                    <td>
                      <button
                        className="link-button"
                        onClick={() => handleViewUserContacts(contacto.idUsers)}
                      >
                        Usuario #{contacto.idUsers}
                      </button>
                    </td>
                    <td className="td-name">{contacto.nombreContacto}</td>
                    <td>
                      <span className={`badge badge--${contacto.tipoContacto}`}>
                        {contacto.tipoContacto}
                      </span>
                    </td>
                    <td>{contacto.telefonoContacto}</td>
                    <td>{contacto.emailContacto || 'N/A'}</td>
                    <td>{contacto.relacionContacto}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-icon btn-icon--primary"
                          title="Ver detalles"
                        >
                          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
