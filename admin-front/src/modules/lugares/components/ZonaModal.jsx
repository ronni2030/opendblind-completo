import { useState, useEffect } from 'react';
import './Modal.css';

export default function ZonaModal({ zona, onClose, onSave }) {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    latitud: 0,
    longitud: 0,
    radio: 100,
    activa: true
  });

  useEffect(() => {
    if (zona) {
      setFormData({
        nombre: zona.nombre || '',
        descripcion: zona.descripcion || '',
        latitud: zona.latitud || 0,
        longitud: zona.longitud || 0,
        radio: zona.radio || 100,
        activa: zona.activa !== undefined ? zona.activa : true
      });
    }
  }, [zona]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre.trim()) {
      alert('Completa el nombre');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{zona ? '✏️ Editar Zona' : '➕ Nueva Zona'}</h2>
          <button className="modal-close" onClick={onClose}>✖️</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label>Nombre *</label>
              <input type="text" value={formData.nombre} onChange={(e) => setFormData({ ...formData, nombre: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Descripción</label>
              <textarea value={formData.descripcion} onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })} />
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
            <div className="form-group">
              <label>Radio (metros)</label>
              <input type="number" value={formData.radio} onChange={(e) => setFormData({ ...formData, radio: parseInt(e.target.value) })} />
            </div>
            <div className="form-group">
              <label>
                <input type="checkbox" checked={formData.activa} onChange={(e) => setFormData({ ...formData, activa: e.target.checked })} />
                Zona Activa
              </label>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn--secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn--primary">{zona ? 'Actualizar' : 'Crear'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
