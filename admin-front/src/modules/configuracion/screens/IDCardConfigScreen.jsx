/**
 * Configuración de Tarjeta ID
 * Gestión de campos y estructura de tarjeta de identificación con QR
 */

import { useState, useEffect } from 'react';
import { Card } from '@shared/components';
import { QRCodeSVG } from 'qrcode.react';
import configuracionService from '../services/configuracionService';
import './IDCardConfigScreen.css';

export default function IDCardConfigScreen() {
  const [config, setConfig] = useState({
    camposObligatorios: {
      nombre: true,
      foto: true,
      contactoPrincipal: true,
      tipoDiscapacidad: true
    },
    camposOpcionales: {
      infoMedica: false,
      alergias: false,
      medicamentos: false,
      condicionesMedicas: false,
      grupoSanguineo: false,
      numeroSeguroSocial: false
    },
    configuracionQR: {
      tamano: 200,
      nivelCorreccion: 'M',
      incluirLogo: true,
      colorPrimario: '#9333ea',
      colorSecundario: '#ffffff'
    },
    privacidad: {
      mostrarFoto: true,
      mostrarDireccion: false,
      mostrarTelefono: true,
      mostrarEmail: true
    }
  });

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('campos');

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      setLoading(true);
      const response = await configuracionService.getIDCardConfig();
      if (response.success && response.data) {
        setConfig(response.data);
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
      const response = await configuracionService.updateIDCardConfig(config);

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

  const toggleObligatorio = (campo) => {
    setConfig({
      ...config,
      camposObligatorios: {
        ...config.camposObligatorios,
        [campo]: !config.camposObligatorios[campo]
      }
    });
  };

  const toggleOpcional = (campo) => {
    setConfig({
      ...config,
      camposOpcionales: {
        ...config.camposOpcionales,
        [campo]: !config.camposOpcionales[campo]
      }
    });
  };

  const togglePrivacidad = (campo) => {
    setConfig({
      ...config,
      privacidad: {
        ...config.privacidad,
        [campo]: !config.privacidad[campo]
      }
    });
  };

  const updateQRConfig = (campo, valor) => {
    setConfig({
      ...config,
      configuracionQR: {
        ...config.configuracionQR,
        [campo]: valor
      }
    });
  };

  if (loading) return <div className="loading">Cargando configuración...</div>;
  if (!config || !config.camposObligatorios) return <div className="error">Error: No se pudo cargar la configuración de la tarjeta.</div>;

  return (
    <div className="id-card-config-screen">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <svg className="page-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
            </svg>
            Configuración de Tarjeta ID
          </h1>
          <p className="page-subtitle">Define campos y estructura de las tarjetas de identificación con código QR</p>
        </div>
        <button className="btn btn--primary" onClick={handleSave} disabled={loading}>
          {loading ? 'Guardando...' : 'Guardar Cambios'}
        </button>
      </div>

      <div className="tabs-container">
        <button
          className={`tab ${activeTab === 'campos' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('campos')}
        >
          📋 Campos
        </button>
        <button
          className={`tab ${activeTab === 'qr' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('qr')}
        >
          📱 Configuración QR
        </button>
        <button
          className={`tab ${activeTab === 'privacidad' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('privacidad')}
        >
          🔒 Privacidad
        </button>
      </div>

      {activeTab === 'campos' && (
        <div className="config-grid">
          <Card variant="bordered">
            <h3 className="section-title">Campos Obligatorios</h3>
            <p className="section-description">Estos campos son requeridos para todas las tarjetas</p>
            <div className="fields-list">
              {Object.entries(config.camposObligatorios).map(([campo, activo]) => (
                <div key={campo} className="field-item">
                  <div className="field-info">
                    <strong>{formatFieldName(campo)}</strong>
                    <span className="field-badge field-badge--required">Requerido</span>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={activo}
                      onChange={() => toggleObligatorio(campo)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              ))}
            </div>
          </Card>

          <Card variant="bordered">
            <h3 className="section-title">Campos Opcionales</h3>
            <p className="section-description">Información médica y adicional</p>
            <div className="fields-list">
              {Object.entries(config.camposOpcionales).map(([campo, activo]) => (
                <div key={campo} className="field-item">
                  <div className="field-info">
                    <strong>{formatFieldName(campo)}</strong>
                    <span className="field-badge field-badge--optional">Opcional</span>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={activo}
                      onChange={() => toggleOpcional(campo)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'qr' && (
        <Card variant="bordered">
          <h3 className="section-title">Configuración del Código QR</h3>
          <div className="config-form">
            <div className="form-group">
              <label>Tamaño del QR (px)</label>
              <input
                type="number"
                value={config.configuracionQR.tamano}
                onChange={(e) => updateQRConfig('tamano', Number(e.target.value))}
                min="100"
                max="500"
              />
            </div>

            <div className="form-group">
              <label>Nivel de Corrección de Errores</label>
              <select
                value={config.configuracionQR.nivelCorreccion}
                onChange={(e) => updateQRConfig('nivelCorreccion', e.target.value)}
              >
                <option value="L">Bajo (L) - 7%</option>
                <option value="M">Medio (M) - 15%</option>
                <option value="Q">Alto (Q) - 25%</option>
                <option value="H">Muy Alto (H) - 30%</option>
              </select>
            </div>

            <div className="form-group">
              <label>Color Primario</label>
              <input
                type="color"
                value={config.configuracionQR.colorPrimario}
                onChange={(e) => updateQRConfig('colorPrimario', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Color Secundario</label>
              <input
                type="color"
                value={config.configuracionQR.colorSecundario}
                onChange={(e) => updateQRConfig('colorSecundario', e.target.value)}
              />
            </div>

            <div className="form-group-checkbox">
              <label>
                <input
                  type="checkbox"
                  checked={config.configuracionQR.incluirLogo}
                  onChange={(e) => updateQRConfig('incluirLogo', e.target.checked)}
                />
                Incluir logo de OpenBlind en el centro del QR
              </label>
            </div>

            <div className="qr-preview">
              <p className="preview-label">Vista Previa:</p>
              <div
                className="qr-sample"
                style={{
                  padding: '1rem',
                  background: config.configuracionQR.colorSecundario,
                  border: `4px solid ${config.configuracionQR.colorPrimario}`,
                  borderRadius: '0.75rem'
                }}
              >
                <QRCodeSVG
                  value="https://openblind.app/id/ejemplo-usuario-123"
                  size={config.configuracionQR.tamano - 50}
                  bgColor={config.configuracionQR.colorSecundario}
                  fgColor={config.configuracionQR.colorPrimario}
                  level="H"
                  includeMargin={false}
                  imageSettings={config.configuracionQR.incluirLogo ? {
                    src: "/logo-openblind.png",
                    x: undefined,
                    y: undefined,
                    height: 24,
                    width: 24,
                    excavate: true,
                  } : undefined}
                />
              </div>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'privacidad' && (
        <Card variant="bordered">
          <h3 className="section-title">Configuración de Privacidad</h3>
          <p className="section-description">Define qué información se expone a terceros al escanear el QR</p>
          <div className="fields-list">
            {Object.entries(config.privacidad).map(([campo, activo]) => (
              <div key={campo} className="field-item">
                <div className="field-info">
                  <strong>{formatFieldName(campo)}</strong>
                  <span className={`field-badge ${activo ? 'field-badge--visible' : 'field-badge--hidden'}`}>
                    {activo ? 'Visible' : 'Oculto'}
                  </span>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={activo}
                    onChange={() => togglePrivacidad(campo)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function formatFieldName(field) {
  const names = {
    nombre: 'Nombre Completo',
    foto: 'Fotografía',
    contactoPrincipal: 'Contacto Principal',
    tipoDiscapacidad: 'Tipo de Discapacidad',
    infoMedica: 'Información Médica',
    alergias: 'Alergias',
    medicamentos: 'Medicamentos',
    condicionesMedicas: 'Condiciones Médicas',
    grupoSanguineo: 'Grupo Sanguíneo',
    numeroSeguroSocial: 'Número de Seguro Social',
    mostrarFoto: 'Mostrar Fotografía',
    mostrarDireccion: 'Mostrar Dirección',
    mostrarTelefono: 'Mostrar Teléfono',
    mostrarEmail: 'Mostrar Email'
  };
  return names[field] || field;
}
