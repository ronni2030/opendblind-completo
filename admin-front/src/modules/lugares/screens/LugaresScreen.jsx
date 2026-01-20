/**
 * Gestión de Lugares y Zonas
 * CRUD de Lugares Favoritos Globales y Zonas Seguras
 */

import { useState, useEffect } from 'react';
import { Card } from '@shared/components';
import { getLugares, createLugar, updateLugar, deleteLugar, getZonasSeguras, createZona, updateZona, deleteZona } from '@services/api';
import LugarModal from '../components/LugarModal';
import ZonaModal from '../components/ZonaModal';
import './LugaresScreen.css';

export default function LugaresScreen() {
  const [activeTab, setActiveTab] = useState('lugares'); // 'lugares' | 'zonas'
  const [lugares, setLugares] = useState([]);
  const [zonas, setZonas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLugarModal, setShowLugarModal] = useState(false);
  const [showZonaModal, setShowZonaModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [lugaresRes, zonasRes] = await Promise.all([
        getLugares().catch(() => ({ success: true, data: [] })),
        getZonasSeguras().catch(() => ({ success: true, data: [] }))
      ]);

      if (lugaresRes.success) setLugares(lugaresRes.data || []);
      if (zonasRes.success) setZonas(zonasRes.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateLugar = () => {
    setEditingItem(null);
    setShowLugarModal(true);
  };

  const handleCreateZona = () => {
    setEditingItem(null);
    setShowZonaModal(true);
  };

  const handleEdit = (item, type) => {
    setEditingItem(item);
    if (type === 'lugar') setShowLugarModal(true);
    else setShowZonaModal(true);
  };

  const handleDelete = async (id, type) => {
    if (!window.confirm(`¿Eliminar este ${type}?`)) return;

    try {
      const deleteFunc = type === 'lugar' ? deleteLugar : deleteZona;
      const res = await deleteFunc(id);
      if (res.success) {
        alert(`${type} eliminado`);
        loadData();
      }
    } catch (error) {
      alert('Error al eliminar');
    }
  };

  const handleSaveLugar = async (data) => {
    try {
      const saveFunc = editingItem ? updateLugar : createLugar;
      const res = await saveFunc(editingItem?.idLugarFavorito || null, data);
      if (res.success) {
        alert(editingItem ? 'Actualizado' : 'Creado');
        setShowLugarModal(false);
        loadData();
      }
    } catch (error) {
      alert('Error');
    }
  };

  const handleSaveZona = async (data) => {
    try {
      const saveFunc = editingItem ? updateZona : createZona;
      const res = await saveFunc(editingItem?.idZonaSegura || null, data);
      if (res.success) {
        alert(editingItem ? 'Actualizado' : 'Creado');
        setShowZonaModal(false);
        loadData();
      }
    } catch (error) {
      alert('Error');
    }
  };

  return (
    <div className="lugares-screen">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <span className="page-icon">📍</span>
            Gestión de Lugares y Zonas
          </h1>
          <p className="page-subtitle">Administra lugares globales y zonas seguras del sistema</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <button
          className={`tab ${activeTab === 'lugares' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('lugares')}
        >
          🏢 Lugares Favoritos ({lugares.length})
        </button>
        <button
          className={`tab ${activeTab === 'zonas' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('zonas')}
        >
          🛡️ Zonas Seguras ({zonas.length})
        </button>
      </div>

      {/* Content */}
      {activeTab === 'lugares' ? (
        <div>
          <div className="action-bar">
            <button className="btn btn--primary" onClick={handleCreateLugar}>
              ➕ Nuevo Lugar
            </button>
          </div>

          <Card variant="bordered">
            {loading ? (
              <div className="loading-container">
                <div className="spinner"></div>
                <p>Cargando...</p>
              </div>
            ) : lugares.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">📭</span>
                <h3>No hay lugares registrados</h3>
              </div>
            ) : (
              <div className="grid-container">
                {lugares.map(lugar => (
                  <Card key={lugar.idLugarFavorito} variant="glass" hoverable>
                    <div className="lugar-card">
                      <div className="lugar-icon">📍</div>
                      <h3 className="lugar-nombre">{lugar.nombre}</h3>
                      <p className="lugar-direccion">{lugar.direccion}</p>
                      <span className="lugar-tipo">{lugar.tipo}</span>
                      <div className="lugar-coords">
                        Lat: {lugar.latitud?.toFixed(4)}, Lon: {lugar.longitud?.toFixed(4)}
                      </div>
                      <div className="action-buttons">
                        <button className="btn-icon btn-icon--primary" onClick={() => handleEdit(lugar, 'lugar')}>✏️</button>
                        <button className="btn-icon btn-icon--danger" onClick={() => handleDelete(lugar.idLugarFavorito, 'lugar')}>🗑️</button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </Card>
        </div>
      ) : (
        <div>
          <div className="action-bar">
            <button className="btn btn--primary" onClick={handleCreateZona}>
              ➕ Nueva Zona Segura
            </button>
          </div>

          <Card variant="bordered">
            {loading ? (
              <div className="loading-container">
                <div className="spinner"></div>
                <p>Cargando...</p>
              </div>
            ) : zonas.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">🛡️</span>
                <h3>No hay zonas seguras</h3>
              </div>
            ) : (
              <div className="grid-container">
                {zonas.map(zona => (
                  <Card key={zona.idZonaSegura} variant="glass" hoverable>
                    <div className="zona-card">
                      <div className="zona-icon">🛡️</div>
                      <h3 className="zona-nombre">{zona.nombre}</h3>
                      <p className="zona-desc">{zona.descripcion}</p>
                      <div className="zona-stats">
                        <span>Radio: {zona.radio}m</span>
                        <span className={`zona-status ${zona.activa ? 'status-active' : ''}`}>
                          {zona.activa ? '✅ Activa' : '⛔ Inactiva'}
                        </span>
                      </div>
                      <div className="action-buttons">
                        <button className="btn-icon btn-icon--primary" onClick={() => handleEdit(zona, 'zona')}>✏️</button>
                        <button className="btn-icon btn-icon--danger" onClick={() => handleDelete(zona.idZonaSegura, 'zona')}>🗑️</button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}

      {showLugarModal && (
        <LugarModal
          lugar={editingItem}
          onClose={() => {
            setShowLugarModal(false);
            setEditingItem(null);
          }}
          onSave={handleSaveLugar}
        />
      )}

      {showZonaModal && (
        <ZonaModal
          zona={editingItem}
          onClose={() => {
            setShowZonaModal(false);
            setEditingItem(null);
          }}
          onSave={handleSaveZona}
        />
      )}
    </div>
  );
}
