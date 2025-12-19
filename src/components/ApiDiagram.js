import React from 'react';
import './ApiDiagram.css';

const ApiDiagram = ({ apis, onApiClick }) => {
  const getMethodColor = (method) => {
    switch (method) {
      case 'GET': return '#27ae60';
      case 'POST': return '#3498db';
      case 'PUT': return '#f39c12';
      case 'DELETE': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getMethodIcon = (method) => {
    switch (method) {
      case 'GET': return '📥';
      case 'POST': return '📤';
      case 'PUT': return '✏️';
      case 'DELETE': return '🗑️';
      default: return '📋';
    }
  };

  return (
    <div className="api-diagram">
      <div className="diagram-flow">
        {apis.map((api, index) => (
          <React.Fragment key={api.name}>
            <div 
              className={`api-box ${!api.active ? 'inactive' : ''}`}
              onClick={() => onApiClick(api)}
              title="Click para ver detalles"
            >
              <div className="api-box-header" style={{ backgroundColor: getMethodColor(api.httpMethod) }}>
                <span className="method-icon">{getMethodIcon(api.httpMethod)}</span>
                <span className="method-badge">{api.httpMethod}</span>
              </div>
              <div className="api-box-content">
                <h3>{api.name}</h3>
                <p className="api-description">{api.description}</p>
                <div className="api-stats">
                  <span className="stat-item">
                    <span className="stat-icon">📝</span>
                    {api.inputs.length} Entradas
                  </span>
                  <span className="stat-item">
                    <span className="stat-icon">📊</span>
                    {api.outputs.length} Salidas
                  </span>
                </div>
                <div className={`status-indicator ${api.active ? 'active' : 'inactive'}`}>
                  <span className="status-dot"></span>
                  {api.active ? 'Activa' : 'Inactiva'}
                </div>
              </div>
            </div>
            {index < apis.length - 1 && (
              <div className="flow-arrow">
                <div className="arrow-line"></div>
                <div className="arrow-head">➜</div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ApiDiagram;
