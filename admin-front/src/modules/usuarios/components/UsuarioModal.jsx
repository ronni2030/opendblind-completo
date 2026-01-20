/**
 * Modal para Crear/Editar Usuario
 */

import { useState, useEffect } from 'react';
import './UsuarioModal.css';

export default function UsuarioModal({ user, onClose, onSave }) {
  const [formData, setFormData] = useState({
    nameUsers: '',
    userName: '',
    emailUser: '',
    passwordUser: '',
    phoneUser: '',
    estado: 'active'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setFormData({
        nameUsers: user.nameUsers || '',
        userName: user.userName || '',
        emailUser: user.emailUser || '',
        passwordUser: '', // No mostrar contraseña
        phoneUser: user.phoneUser || '',
        estado: user.estado || 'active'
      });
    }
  }, [user]);

  const validate = () => {
    const newErrors = {};

    if (!formData.nameUsers.trim()) {
      newErrors.nameUsers = 'El nombre es obligatorio';
    } else if (formData.nameUsers.length < 2 || formData.nameUsers.length > 100) {
      newErrors.nameUsers = 'El nombre debe tener entre 2 y 100 caracteres';
    }

    if (!formData.userName.trim()) {
      newErrors.userName = 'El username es obligatorio';
    } else if (formData.userName.length < 3 || formData.userName.length > 50) {
      newErrors.userName = 'El username debe tener entre 3 y 50 caracteres';
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.userName)) {
      newErrors.userName = 'Solo letras, números y guiones bajos';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.emailUser.trim()) {
      newErrors.emailUser = 'El email es obligatorio';
    } else if (!emailRegex.test(formData.emailUser)) {
      newErrors.emailUser = 'Email inválido';
    }

    // Solo validar contraseña si es nuevo usuario o si se ingresó una nueva
    if (!user || formData.passwordUser) {
      if (!formData.passwordUser) {
        newErrors.passwordUser = 'La contraseña es obligatoria';
      } else if (formData.passwordUser.length < 6) {
        newErrors.passwordUser = 'Mínimo 6 caracteres';
      } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.passwordUser)) {
        newErrors.passwordUser = 'Debe contener mayúscula, minúscula y número';
      }
    }

    if (formData.phoneUser && !/^\d{10}$/.test(formData.phoneUser)) {
      newErrors.phoneUser = 'Teléfono debe tener 10 dígitos';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      // Si es edición y no se cambió la contraseña, no enviarla
      const dataToSend = { ...formData };
      if (user && !formData.passwordUser) {
        delete dataToSend.passwordUser;
      }

      onSave(dataToSend);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Limpiar error del campo cuando se empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{user ? '✏️ Editar Usuario' : '➕ Crear Usuario'}</h2>
          <button className="modal-close" onClick={onClose}>✖️</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Nombre Completo */}
            <div className="form-group">
              <label htmlFor="nameUsers">Nombre Completo *</label>
              <input
                type="text"
                id="nameUsers"
                name="nameUsers"
                value={formData.nameUsers}
                onChange={handleChange}
                className={errors.nameUsers ? 'input-error' : ''}
                placeholder="Juan Pérez"
              />
              {errors.nameUsers && <span className="error-message">{errors.nameUsers}</span>}
            </div>

            {/* Username */}
            <div className="form-group">
              <label htmlFor="userName">Username *</label>
              <input
                type="text"
                id="userName"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                className={errors.userName ? 'input-error' : ''}
                placeholder="juanperez123"
              />
              {errors.userName && <span className="error-message">{errors.userName}</span>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="emailUser">Email *</label>
              <input
                type="email"
                id="emailUser"
                name="emailUser"
                value={formData.emailUser}
                onChange={handleChange}
                className={errors.emailUser ? 'input-error' : ''}
                placeholder="juan@ejemplo.com"
              />
              {errors.emailUser && <span className="error-message">{errors.emailUser}</span>}
            </div>

            {/* Contraseña */}
            <div className="form-group">
              <label htmlFor="passwordUser">
                Contraseña {user ? '(dejar vacío para no cambiar)' : '*'}
              </label>
              <input
                type="password"
                id="passwordUser"
                name="passwordUser"
                value={formData.passwordUser}
                onChange={handleChange}
                className={errors.passwordUser ? 'input-error' : ''}
                placeholder={user ? 'Nueva contraseña' : 'Contraseña segura'}
              />
              {errors.passwordUser && <span className="error-message">{errors.passwordUser}</span>}
              <small className="input-hint">Mínimo 6 caracteres, con mayúscula, minúscula y número</small>
            </div>

            {/* Teléfono */}
            <div className="form-group">
              <label htmlFor="phoneUser">Teléfono</label>
              <input
                type="tel"
                id="phoneUser"
                name="phoneUser"
                value={formData.phoneUser}
                onChange={handleChange}
                className={errors.phoneUser ? 'input-error' : ''}
                placeholder="0991234567"
              />
              {errors.phoneUser && <span className="error-message">{errors.phoneUser}</span>}
            </div>

            {/* Estado */}
            <div className="form-group">
              <label htmlFor="estado">Estado</label>
              <select
                id="estado"
                name="estado"
                value={formData.estado}
                onChange={handleChange}
              >
                <option value="active">Activo</option>
                <option value="inactive">Inactivo</option>
                <option value="suspended">Bloqueado</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn--primary">
              {user ? 'Actualizar' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}