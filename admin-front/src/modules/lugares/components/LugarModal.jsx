import { useState, useEffect } from 'react';
import './Modal.css';

export default function LugarModal({ lugar, onClose, onSave }) {
  const [formData, setFormData] = useState({
    nombre: '',
    direccion: '',
    descripcion: '',
    tipo: 'parada_segura',
    latitud: 0,
    longitud: 0
  });

  useEffect(() => {
    if (lugar) {
      setFormData({
        nombre: lugar.nombre || '',
        direccion: lugar.direccion || '',
        descripcion: lugar.descripcion || '',
        tipo: lugar.tipo || 'parada_segura',
        latitud: lugar.latitud || 0,
        longitud: lugar.longitud || 0
      });
    }
  }, [lugar]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre.trim() || !formData.direccion.trim()) {
      alert('Completa nombre y dirección');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{lugar ? '✏️ Editar Lugar' : '➕ Nuevo Lugar'}</h2>
          <button className="modal-close" onClick={onClose}>✖️</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label>Nombre *</label>
              <input type="text" value={formData.nombre} onChange={(e) => setFormData({ ...formData, nombre: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Dirección *</label>
              <input type="text" value={formData.direccion} onChange={(e) => setFormData({ ...formData, direccion: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Descripción</label>
              <textarea value={formData.descripcion} onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Tipo</label>
              <select value={formData.tipo} onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}>
                <option value="parada_segura">Parada Segura</option>
                <option value="destino_frecuente">Destino Frecuente</option>
                <option value="casa">Casa</option>
                <option value="trabajo">Trabajo</option>
                <option value="otro">Otro</option>
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Latitud *</label>
                <input type="number" step="0.000001" value={formData.latitud} onChange={(e) => setFormData({ ...formData, latitud: parseFloat(e.target.value) })} />
              </div>
              <div className="form-group">
                <label>Longitud *</label>
                <input type="number" step="0.000001" value={formData.longitud} onChange={(e) => setFormData({ ...formData, longitud: parseFloat(e.target.value) })} />
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn--secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn--primary">{lugar ? 'Actualizar' : 'Crear'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
