import React from 'react';
import './MainContent.css';
import ApiCatalog from './ApiCatalog';

const MainContent = ({ selectedMenu }) => {
  const renderContent = () => {
    switch (selectedMenu) {
      case 'Diseñar Proceso':
        return (
          <div className="content-section">
            <h1>Diseñar Proceso</h1>
            <p>Bienvenido al Diseñador de Procesos. Aquí podrás crear y gestionar tus procesos.</p>
            <div className="placeholder-content">
              <div className="info-card">
                <h3>Comenzar</h3>
                <p>Utiliza este espacio para diseñar flujos de trabajo de procesos, agregar nodos y definir conexiones.</p>
              </div>
            </div>
          </div>
        );
      case 'Catálogo de APIs':
        return <ApiCatalog />;
      default:
        return (
          <div className="content-section">
            <h1>{selectedMenu}</h1>
            <p>El contenido para {selectedMenu} se mostrará aquí.</p>
          </div>
        );
    }
  };

  return (
    <div className="main-content">
      {renderContent()}
    </div>
  );
};

export default MainContent;
