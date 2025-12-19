import React from 'react';
import './ApiDetailsModal.css';

const ApiDetailsModal = ({ api, onClose, onToggleActive }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-section">
            <h2>{api.name}</h2>
            <span className={`method-badge ${api.httpMethod.toLowerCase()}`}>
              {api.httpMethod}
            </span>
          </div>
          <button className="btn-close" onClick={onClose} title="Cerrar">
            ✕
          </button>
        </div>

        <div className="modal-body">
          {/* Description */}
          <div className="detail-section">
            <h3>📋 Descripción</h3>
            <p className="description-text">{api.description}</p>
          </div>

          {/* Status Toggle */}
          <div className="detail-section status-section">
            <h3>⚡ Estado</h3>
            <div className="status-toggle-container">
              <label className="toggle-switch-large">
                <input
                  type="checkbox"
                  checked={api.active}
                  onChange={() => onToggleActive(api.name)}
                />
                <span className="toggle-slider-large"></span>
              </label>
              <span className={`status-label ${api.active ? 'active' : 'inactive'}`}>
                {api.active ? '✓ Activa' : '✗ Inactiva'}
              </span>
            </div>
          </div>

          {/* Endpoint */}
          <div className="detail-section">
            <h3>🔗 Endpoint</h3>
            <div className="endpoint-box">
              <code>{api.endpoint}</code>
            </div>
            {api.useApimGateway && api.apimConfig && (
              <div className="apim-config-box">
                <h4>⚙️ Configuración APIM</h4>
                <div className="config-item">
                  <span className="config-label">Base URL:</span>
                  <code>{api.apimConfig.baseUrl}</code>
                </div>
                <div className="config-item">
                  <span className="config-label">Ruta:</span>
                  <code>{api.apimConfig.path}</code>
                </div>
                <div className="config-item">
                  <span className="config-label">Header de Autenticación:</span>
                  <code>{api.apimConfig.subscriptionKeyHeader}</code>
                </div>
                <div className="config-item">
                  <span className="config-label">Timeout:</span>
                  <code>{api.apimConfig.timeout}s</code>
                </div>
              </div>
            )}
          </div>

          {/* Python Example */}
          {api.pythonExample && (
            <div className="detail-section">
              <h3>🐍 Ejemplo Python</h3>
              <div className="python-box">
                <pre>{api.pythonExample}</pre>
              </div>
            </div>
          )}

          {/* Inputs */}
          <div className="detail-section">
            <h3>📥 Parámetros de Entrada ({api.inputs.length})</h3>
            <div className="params-table">
              {api.inputs.map((input, index) => (
                <div key={index} className="param-row">
                  <div className="param-header">
                    <span className="param-name">{input.name}</span>
                    <div className="param-badges">
                      <span className="type-badge">{input.type}</span>
                      {input.required && <span className="required-badge">Requerido</span>}
                    </div>
                  </div>
                  <p className="param-description">{input.description}</p>
                  <div className="param-sample">
                    <span className="sample-label">Ejemplo:</span>
                    <code>{input.sampleValue}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Outputs */}
          <div className="detail-section">
            <h3>📤 Parámetros de Salida ({api.outputs.length})</h3>
            <div className="params-table">
              {api.outputs.map((output, index) => (
                <div key={index} className="param-row output-row">
                  <div className="param-header">
                    <span className="param-name">{output.name}</span>
                    <span className="type-badge">{output.type}</span>
                  </div>
                  <p className="param-description">{output.description}</p>
                  <div className="param-sample">
                    <span className="sample-label">Ejemplo:</span>
                    <code>{output.sampleValue}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sample cURL */}
          <div className="detail-section">
            <h3>💻 Ejemplo cURL</h3>
            <div className="curl-box">
              <pre>{api.sampleCurl}</pre>
            </div>
          </div>

          {/* Notes */}
          {api.notes && (
            <div className="detail-section">
              <h3>📝 Notas</h3>
              <p className="notes-text">{api.notes}</p>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-primary" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiDetailsModal;
