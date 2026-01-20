/**
 * Configuración de Notificaciones
 * Gestión de canales, plantillas y mensajes de notificación
 */

import { useState, useEffect } from 'react';
import { Card } from '@shared/components';
import configuracionService from '../services/configuracionService';
import './NotificationsConfigScreen.css';

export default function NotificationsConfigScreen() {
  const [canales, setCanales] = useState({
    push: {
      activo: true,
      avisoRuta: true,
      alertasSeguridad: true,
      comunicacionesSoporte: true
    },
    email: {
      activo: true,
      avisoRuta: false,
      alertasSeguridad: true,
      comunicacionesSoporte: true
    },
    sms: {
      activo: false,
      avisoRuta: false,
      alertasSeguridad: true,
      comunicacionesSoporte: false
    }
  });

  const [plantillas, setPlantillas] = useState([
    {
      id: 1,
      nombre: 'Bienvenida Usuario',
      tipo: 'email',
      asunto: 'Bienvenido a OpenBlind',
      contenido: 'Hola {nombre}, te damos la bienvenida...',
      activa: true
    },
    {
      id: 2,
      nombre: 'Alerta de Seguridad',
      tipo: 'push',
      asunto: 'Alerta de Seguridad',
      contenido: 'Se detectó una situación de riesgo en tu ubicación...',
      activa: true
    },
    {
      id: 3,
      nombre: 'Ruta Completada',
      tipo: 'push',
      asunto: 'Ruta Completada',
      contenido: 'Has llegado a tu destino de forma segura',
      activa: true
    },
    {
      id: 4,
      nombre: 'Ticket Resuelto',
      tipo: 'email',
      asunto: 'Tu ticket ha sido resuelto',
      contenido: 'Hola {nombre}, tu ticket #{ticket} ha sido resuelto...',
      activa: true
    }
  ]);

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('canales');
  const [editingPlantilla, setEditingPlantilla] = useState(null);
  const [showPlantillaModal, setShowPlantillaModal] = useState(false);

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      setLoading(true);
      const response = await configuracionService.getNotificationsConfig();
      if (response.success && response.data) {
        if (response.data.canales) setCanales(response.data.canales);
        if (response.data.plantillas) setPlantillas(response.data.plantillas);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const response = await configuracionService.updateNotificationsConfig({ canales, plantillas });

      if (response.success) {
        alert('Configuración actualizada correctamente');
      } else {
        alert('Error al actualizar: ' + response.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al guardar configuración');
    } finally {
      setLoading(false);
    }
  };

  const toggleCanal = (canal, campo) => {
    setCanales({
      ...canales,
      [canal]: {
        ...canales[canal],
        [campo]: !canales[canal][campo]
      }
    });
  };

  const handleEditPlantilla = (plantilla) => {
    setEditingPlantilla(plantilla);
    setShowPlantillaModal(true);
  };

  const handleCreatePlantilla = () => {
    setEditingPlantilla({
      id: Date.now(),
      nombre: '',
      tipo: 'email',
      asunto: '',
      contenido: '',
      activa: true
    });
    setShowPlantillaModal(true);
  };

  const handleSavePlantilla = (plantilla) => {
    if (plantillas.find(p => p.id === plantilla.id)) {
      setPlantillas(plantillas.map(p => p.id === plantilla.id ? plantilla : p));
    } else {
      setPlantillas([...plantillas, plantilla]);
    }
    setShowPlantillaModal(false);
    setEditingPlantilla(null);
  };

  const handleDeletePlantilla = (id) => {
    if (window.confirm('¿Eliminar esta plantilla?')) {
      setPlantillas(plantillas.filter(p => p.id !== id));
    }
  };

  const togglePlantillaActiva = (id) => {
    setPlantillas(plantillas.map(p =>
      p.id === id ? { ...p, activa: !p.activa } : p
    ));
  };

  return (
    <div className="notifications-config-screen">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <svg className="page-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            Configuración de Notificaciones
          </h1>
          <p className="page-subtitle">Gestiona canales de comunicación y plantillas de mensajes</p>
        </div>
        <button className="btn btn--primary" onClick={handleSave} disabled={loading}>
          {loading ? 'Guardando...' : 'Guardar Cambios'}
        </button>
      </div>

      <div className="tabs-container">
        <button
          className={`tab ${activeTab === 'canales' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('canales')}
        >
          📢 Canales
        </button>
        <button
          className={`tab ${activeTab === 'plantillas' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('plantillas')}
        >
          📝 Plantillas
        </button>
        <button
          className={`tab ${activeTab === 'estadisticas' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('estadisticas')}
        >
          📊 Estadísticas
        </button>
      </div>

      {activeTab === 'canales' && (
        <div className="canales-grid">
          <Card variant="bordered">
            <div className="canal-header">
              <div className="canal-icon canal-icon--push">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3>Notificaciones Push</h3>
                <p>Notificaciones en tiempo real en la aplicación móvil</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={canales.push.activo}
                  onChange={() => toggleCanal('push', 'activo')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div className="canal-options">
              <div className="option-item">
                <span>Avisos de ruta</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={canales.push.avisoRuta}
                    onChange={() => toggleCanal('push', 'avisoRuta')}
                    disabled={!canales.push.activo}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="option-item">
                <span>Alertas de seguridad</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={canales.push.alertasSeguridad}
                    onChange={() => toggleCanal('push', 'alertasSeguridad')}
                    disabled={!canales.push.activo}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="option-item">
                <span>Comunicaciones de soporte</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={canales.push.comunicacionesSoporte}
                    onChange={() => toggleCanal('push', 'comunicacionesSoporte')}
                    disabled={!canales.push.activo}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </Card>

          <Card variant="bordered">
            <div className="canal-header">
              <div className="canal-icon canal-icon--email">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3>Correo Electrónico</h3>
                <p>Notificaciones por email</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={canales.email.activo}
                  onChange={() => toggleCanal('email', 'activo')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div className="canal-options">
              <div className="option-item">
                <span>Avisos de ruta</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={canales.email.avisoRuta}
                    onChange={() => toggleCanal('email', 'avisoRuta')}
                    disabled={!canales.email.activo}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="option-item">
                <span>Alertas de seguridad</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={canales.email.alertasSeguridad}
                    onChange={() => toggleCanal('email', 'alertasSeguridad')}
                    disabled={!canales.email.activo}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="option-item">
                <span>Comunicaciones de soporte</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={canales.email.comunicacionesSoporte}
                    onChange={() => toggleCanal('email', 'comunicacionesSoporte')}
                    disabled={!canales.email.activo}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </Card>

          <Card variant="bordered">
            <div className="canal-header">
              <div className="canal-icon canal-icon--sms">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h3>SMS</h3>
                <p>Mensajes de texto para emergencias críticas</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={canales.sms.activo}
                  onChange={() => toggleCanal('sms', 'activo')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div className="canal-options">
              <div className="option-item">
                <span>Avisos de ruta</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={canales.sms.avisoRuta}
                    onChange={() => toggleCanal('sms', 'avisoRuta')}
                    disabled={!canales.sms.activo}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="option-item">
                <span>Alertas de seguridad</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={canales.sms.alertasSeguridad}
                    onChange={() => toggleCanal('sms', 'alertasSeguridad')}
                    disabled={!canales.sms.activo}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="option-item">
                <span>Comunicaciones de soporte</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={canales.sms.comunicacionesSoporte}
                    onChange={() => toggleCanal('sms', 'comunicacionesSoporte')}
                    disabled={!canales.sms.activo}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'plantillas' && (
        <div>
          <div className="action-bar">
            <button className="btn btn--primary" onClick={handleCreatePlantilla}>
              <svg className="btn-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Nueva Plantilla
            </button>
          </div>

          <div className="plantillas-grid">
            {plantillas.map(plantilla => (
              <Card key={plantilla.id} variant="glass" hoverable>
                <div className="plantilla-card">
                  <div className="plantilla-header">
                    <div>
                      <h4>{plantilla.nombre}</h4>
                      <span className={`badge badge--${plantilla.tipo}`}>{plantilla.tipo}</span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={plantilla.activa}
                        onChange={() => togglePlantillaActiva(plantilla.id)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="plantilla-content">
                    <p className="plantilla-asunto">{plantilla.asunto}</p>
                    <p className="plantilla-texto">{plantilla.contenido}</p>
                  </div>
                  <div className="plantilla-actions">
                    <button
                      className="btn-sm btn-sm--primary"
                      onClick={() => handleEditPlantilla(plantilla)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn-sm btn-sm--danger"
                      onClick={() => handleDeletePlantilla(plantilla.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'estadisticas' && (
        <div className="stats-grid">
          <Card variant="glass">
            <div className="stat-card">
              <div className="stat-icon stat-icon--primary">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <div className="stat-content">
                <p className="stat-label">Notificaciones Enviadas Hoy</p>
                <h3 className="stat-value">1,234</h3>
              </div>
            </div>
          </Card>

          <Card variant="glass">
            <div className="stat-card">
              <div className="stat-icon stat-icon--success">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="stat-content">
                <p className="stat-label">Tasa de Entrega</p>
                <h3 className="stat-value">98.5%</h3>
              </div>
            </div>
          </Card>

          <Card variant="glass">
            <div className="stat-card">
              <div className="stat-icon stat-icon--info">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="stat-content">
                <p className="stat-label">Tasa de Apertura</p>
                <h3 className="stat-value">76.3%</h3>
              </div>
            </div>
          </Card>

          <Card variant="glass">
            <div className="stat-card">
              <div className="stat-icon stat-icon--warning">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="stat-content">
                <p className="stat-label">Errores</p>
                <h3 className="stat-value">12</h3>
              </div>
            </div>
          </Card>
        </div>
      )}

      {showPlantillaModal && (
        <PlantillaModal
          plantilla={editingPlantilla}
          onClose={() => {
            setShowPlantillaModal(false);
            setEditingPlantilla(null);
          }}
          onSave={handleSavePlantilla}
        />
      )}
    </div>
  );
}

function PlantillaModal({ plantilla, onClose, onSave }) {
  const [formData, setFormData] = useState(plantilla);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{plantilla.id ? 'Editar Plantilla' : 'Nueva Plantilla'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label>Nombre de la plantilla</label>
              <input
                type="text"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Tipo de notificación</label>
              <select
                value={formData.tipo}
                onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
              >
                <option value="push">Push</option>
                <option value="email">Email</option>
                <option value="sms">SMS</option>
              </select>
            </div>
            <div className="form-group">
              <label>Asunto</label>
              <input
                type="text"
                value={formData.asunto}
                onChange={(e) => setFormData({ ...formData, asunto: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Contenido</label>
              <textarea
                value={formData.contenido}
                onChange={(e) => setFormData({ ...formData, contenido: e.target.value })}
                rows="6"
                required
              />
              <small>Variables disponibles: {'{nombre}'}, {'{email}'}, {'{ticket}'}</small>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn--primary">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
