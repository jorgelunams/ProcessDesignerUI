import React from 'react';
import './ApiGrid.css';

const ApiGrid = ({ apis, onApiClick, onToggleActive, onSave, hasChanges }) => {
  const getMethodColor = (method) => {
    switch (method) {
      case 'GET': return '#27ae60';
      case 'POST': return '#3498db';
      case 'PUT': return '#f39c12';
      case 'DELETE': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  return (
    <div className="api-grid">
      <div className="grid-header-container">
        <div className="grid-header-actions">
          <button 
            className={`btn-save ${hasChanges ? 'has-changes' : ''}`}
            onClick={onSave}
            disabled={!hasChanges}
            title="Guardar cambios"
          >
            💾 Guardar Cambios
          </button>
          {hasChanges && <span className="changes-indicator">● Cambios sin guardar</span>}
        </div>
      </div>
      <div className="grid-header">
        <div className="grid-col col-status">Estado</div>
        <div className="grid-col col-method">Método</div>
        <div className="grid-col col-name">Nombre</div>
        <div className="grid-col col-description">Descripción</div>
        <div className="grid-col col-endpoint">Endpoint</div>
        <div className="grid-col col-io">E/S</div>
        <div className="grid-col col-actions">Acciones</div>
      </div>
      
      <div className="grid-body">
        {apis.map((api) => (
          <div key={api.name} className={`grid-row ${!api.active ? 'inactive-row' : ''}`}>
            <div className="grid-col col-status">
              <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  checked={api.active}
                  onChange={() => onToggleActive(api.name)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
            
            <div className="grid-col col-method">
              <span 
                className="method-tag" 
                style={{ backgroundColor: getMethodColor(api.httpMethod) }}
              >
                {api.httpMethod}
              </span>
            </div>
            
            <div className="grid-col col-name">
              <span className="api-name">{api.name}</span>
            </div>
            
            <div className="grid-col col-description">
              <span className="api-desc">{api.description}</span>
            </div>
            
            <div className="grid-col col-endpoint">
              <span className="endpoint-text" title={api.endpoint}>
                {api.endpoint}
              </span>
            </div>
            
            <div className="grid-col col-io">
              <div className="io-badges">
                <span className="io-badge input-badge" title="Parámetros de entrada">
                  📥 {api.inputs.length}
                </span>
                <span className="io-badge output-badge" title="Parámetros de salida">
                  📤 {api.outputs.length}
                </span>
              </div>
            </div>
            
            <div className="grid-col col-actions">
              <button 
                className="btn-view-details"
                onClick={() => onApiClick(api)}
                title="Ver detalles"
              >
                👁️ Ver Detalles
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApiGrid;
