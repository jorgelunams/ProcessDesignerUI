import React from 'react';
import './LeftPanel.css';

const LeftPanel = ({ selectedMenu, onMenuSelect }) => {
  const menuItems = [
    { id: 'design-process', label: 'Diseñar Proceso', icon: '📋' },
    { id: 'api-catalog', label: 'Catálogo de APIs', icon: '🔌' }
    // More menu items can be added here later
  ];

  return (
    <div className="left-panel">
      <div className="panel-header">
        <h2>Process Designer</h2>
      </div>
      <nav className="menu-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`menu-item ${selectedMenu === item.label ? 'active' : ''}`}
            onClick={() => onMenuSelect(item.label)}
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default LeftPanel;
