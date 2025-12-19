import React, { useState, useEffect } from 'react';
import './ApiCatalog.css';
import ApiDiagram from './ApiDiagram';
import ApiGrid from './ApiGrid';
import ApiDetailsModal from './ApiDetailsModal';

const ApiCatalog = () => {
  const [apis, setApis] = useState([]);
  const [selectedApi, setSelectedApi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);

  useEffect(() => {
    fetch('/api_catalog.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el catálogo de APIs');
        }
        return response.json();
      })
      .then(data => {
        setApis(data.apis);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleApiClick = (api) => {
    setSelectedApi(api);
  };

  const handleCloseModal = () => {
    setSelectedApi(null);
  };

  const handleToggleActive = (apiName) => {
    setApis(prevApis =>
      prevApis.map(api =>
        api.name === apiName ? { ...api, active: !api.active } : api
      )
    );
    setHasChanges(true);
  };

  const handleSave = async () => {
    try {
      const dataToSave = {
        apis: apis,
        lastModified: new Date().toISOString(),
        modifiedBy: "Process Designer UI"
      };

      const response = await fetch('/api/save-catalog', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSave)
      });

      if (!response.ok) {
        throw new Error('Error al guardar el archivo');
      }

      const result = await response.json();

      setHasChanges(false);
      setSaveMessage(`✓ Guardado en: ${result.filepath}`);
      setTimeout(() => setSaveMessage(null), 5000);
    } catch (err) {
      setSaveMessage('✗ Error al guardar: ' + err.message);
      setTimeout(() => setSaveMessage(null), 5000);
    }
  };

  if (loading) {
    return (
      <div className="api-catalog-loading">
        <div className="spinner"></div>
        <p>Cargando catálogo de APIs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="api-catalog-error">
        <span className="error-icon">⚠️</span>
        <h3>Error al cargar el catálogo</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="api-catalog-container">
      <div className="api-catalog-header">
        <h1>Catálogo de APIs</h1>
        <p className="subtitle">Gestiona y visualiza las APIs disponibles del proceso</p>
      </div>

      <div className="api-diagram-section">
        <h2>Diagrama de Flujo de APIs</h2>
        <ApiDiagram apis={apis} onApiClick={handleApiClick} />
      </div>

      <div className="api-grid-section">
        <h2>Lista de APIs</h2>
        {saveMessage && (
          <div className={`save-message ${saveMessage.includes('✓') ? 'success' : 'error'}`}>
            {saveMessage}
          </div>
        )}
        <ApiGrid 
          apis={apis} 
          onApiClick={handleApiClick}
          onToggleActive={handleToggleActive}
          onSave={handleSave}
          hasChanges={hasChanges}
        />
      </div>

      {selectedApi && (
        <ApiDetailsModal 
          api={selectedApi} 
          onClose={handleCloseModal}
          onToggleActive={handleToggleActive}
        />
      )}
    </div>
  );
};

export default ApiCatalog;
