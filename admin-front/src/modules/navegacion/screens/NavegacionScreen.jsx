/**
 * Gestión de Navegación y Geolocalización
 * Estadísticas de rutas, tracking y configuración de navegación
 */

import { useState, useEffect } from 'react';
import { Card } from '@shared/components';
import navegacionService from '../services/navegacionService';
import './NavegacionScreen.css';

export default function NavegacionScreen() {
  const [rutas, setRutas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('rutas');
  const [stats, setStats] = useState({
    totalRutas: 0,
    rutasHoy: 0,
    rutasCompletadas: 0,
    rutasCanceladas: 0,
    duracionPromedio: 0,
    distanciaPromedio: 0
  });
  const [zonasFrecuentes, setZonasFrecuentes] = useState([]);
  const [configuracion, setConfiguracion] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [rutasRes, statsRes, zonasRes, configRes] = await Promise.all([
        navegacionService.getRutas({ limit: 50 }),
        navegacionService.getEstadisticas(),
        navegacionService.getZonasMasUsadas(),
        navegacionService.getConfiguracionNavegacion()
      ]);

      if (rutasRes.success) setRutas(rutasRes.data || []);
      if (statsRes.success) setStats(statsRes.data || stats);
      if (zonasRes.success) setZonasFrecuentes(zonasRes.data || []);
      if (configRes.success) setConfiguracion(configRes.data);
    } catch (error) {
      console.error('Error:', error);
      alert('Error al cargar datos de navegación');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateConfig = async (field, value) => {
    try {
      const newConfig = { ...configuracion, [field]: value };
      const response = await navegacionService.updateConfiguracionNavegacion(newConfig);
      if (response.success) {
        setConfiguracion(newConfig);
        alert('Configuración actualizada correctamente');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al actualizar configuración');
    }
  };

  const handleLimpiarHistorial = async () => {
    if (!window.confirm('¿Eliminar historial de tracking mayor a 30 días?')) return;

    try {
      const response = await navegacionService.limpiarHistorialAntiguo(30);
      if (response.success) {
        alert(`Historial limpiado: ${response.data.registrosEliminados} registros eliminados`);
        loadData();
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al limpiar historial');
    }
  };

  return (
    <div className="navegacion-screen">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <svg className="page-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            Navegación y Geolocalización
          </h1>
          <p className="page-subtitle">Gestión de rutas, tracking y configuración de navegación</p>
        </div>
      </div>

      <div className="stats-grid">
        <Card variant="glass" hoverable>
          <div className="stat-card">
            <div className="stat-icon stat-icon--primary">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <div className="stat-content">
              <p className="stat-label">Total Rutas</p>
              <h3 className="stat-value">{stats.totalRutas}</h3>
            </div>
          </div>
        </Card>

        <Card variant="glass" hoverable>
          <div className="stat-card">
            <div className="stat-icon stat-icon--success">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="stat-content">
              <p className="stat-label">Rutas Completadas</p>
              <h3 className="stat-value">{stats.rutasCompletadas}</h3>
            </div>
          </div>
        </Card>

        <Card variant="glass" hoverable>
          <div className="stat-card">
            <div className="stat-icon stat-icon--info">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="stat-content">
              <p className="stat-label">Rutas Hoy</p>
              <h3 className="stat-value">{stats.rutasHoy}</h3>
            </div>
          </div>
        </Card>

        <Card variant="glass" hoverable>
          <div className="stat-card">
            <div className="stat-icon stat-icon--warning">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div className="stat-content">
              <p className="stat-label">Distancia Promedio</p>
              <h3 className="stat-value">{stats.distanciaPromedio} km</h3>
            </div>
          </div>
        </Card>
      </div>

      <div className="tabs-container">
        <button
          className={`tab ${activeTab === 'rutas' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('rutas')}
        >
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          Rutas Recientes
        </button>
        <button
          className={`tab ${activeTab === 'zonas' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('zonas')}
        >
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Zonas Frecuentes
        </button>
        <button
          className={`tab ${activeTab === 'config' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('config')}
        >
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Configuración
        </button>
      </div>

      {activeTab === 'rutas' && (
        <Card variant="bordered">
          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Cargando rutas...</p>
            </div>
          ) : rutas.length === 0 ? (
            <div className="empty-state">
              <svg className="empty-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <h3>No hay rutas registradas</h3>
              <p>Las rutas de los usuarios aparecerán aquí</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Usuario</th>
                    <th>Origen</th>
                    <th>Destino</th>
                    <th>Distancia</th>
                    <th>Duración</th>
                    <th>Estado</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {rutas.map(ruta => (
                    <tr key={ruta.idRuta}>
                      <td className="td-id">{ruta.idRuta}</td>
                      <td>Usuario #{ruta.idUsers}</td>
                      <td>{ruta.origen || 'N/A'}</td>
                      <td>{ruta.destino || 'N/A'}</td>
                      <td>{ruta.distancia ? `${ruta.distancia} km` : 'N/A'}</td>
                      <td>{ruta.duracion ? `${ruta.duracion} min` : 'N/A'}</td>
                      <td>
                        <span className={`badge badge--${ruta.estado}`}>
                          {ruta.estado || 'pendiente'}
                        </span>
                      </td>
                      <td>{ruta.fechaCreacion ? new Date(ruta.fechaCreacion).toLocaleString() : 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {activeTab === 'zonas' && (
        <Card variant="bordered">
          <div className="zonas-grid">
            {zonasFrecuentes.length === 0 ? (
              <div className="empty-state">
                <h3>No hay datos de zonas frecuentes</h3>
              </div>
            ) : (
              zonasFrecuentes.map((zona, index) => (
                <div key={index} className="zona-item">
                  <div className="zona-header">
                    <h4>{zona.nombre || `Zona ${index + 1}`}</h4>
                    <span className="zona-count">{zona.count} usos</span>
                  </div>
                  <div className="zona-bar">
                    <div
                      className="zona-bar-fill"
                      style={{ width: `${(zona.count / zonasFrecuentes[0].count) * 100}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      )}

      {activeTab === 'config' && configuracion && (
        <div className="config-grid">
          <Card variant="bordered">
            <h3 className="config-title">Parámetros de Navegación</h3>
            <div className="config-item">
              <label>Longitud máxima de ruta (km)</label>
              <input
                type="number"
                value={configuracion.longitudMaxRuta || 50}
                onChange={(e) => handleUpdateConfig('longitudMaxRuta', Number(e.target.value))}
              />
            </div>
            <div className="config-item">
              <label>Frecuencia de instrucciones (metros)</label>
              <input
                type="number"
                value={configuracion.frecuenciaInstrucciones || 100}
                onChange={(e) => handleUpdateConfig('frecuenciaInstrucciones', Number(e.target.value))}
              />
            </div>
            <div className="config-item">
              <label>Idioma de voz</label>
              <select
                value={configuracion.idiomaVoz || 'es'}
                onChange={(e) => handleUpdateConfig('idiomaVoz', e.target.value)}
              >
                <option value="es">Español</option>
                <option value="en">Inglés</option>
                <option value="fr">Francés</option>
              </select>
            </div>
          </Card>

          <Card variant="bordered">
            <h3 className="config-title">Retención de Historial</h3>
            <div className="config-item">
              <label>Días de retención de ubicaciones</label>
              <input
                type="number"
                value={configuracion.diasRetencion || 30}
                onChange={(e) => handleUpdateConfig('diasRetencion', Number(e.target.value))}
              />
            </div>
            <div className="config-item">
              <label>Tracking en segundo plano</label>
              <select
                value={configuracion.trackingBackground ? 'true' : 'false'}
                onChange={(e) => handleUpdateConfig('trackingBackground', e.target.value === 'true')}
              >
                <option value="true">Habilitado</option>
                <option value="false">Deshabilitado</option>
              </select>
            </div>
            <button className="btn btn--danger" onClick={handleLimpiarHistorial}>
              Limpiar Historial Antiguo
            </button>
          </Card>
        </div>
      )}
    </div>
  );
}
