import React, { useState } from 'react';
import './App.css';
import LeftPanel from './components/LeftPanel';
import MainContent from './components/MainContent';

function App() {
  const [selectedMenu, setSelectedMenu] = useState('Diseñar Proceso');

  return (
    <div className="app-container">
      <LeftPanel 
        selectedMenu={selectedMenu} 
        onMenuSelect={setSelectedMenu} 
      />
      <MainContent selectedMenu={selectedMenu} />
    </div>
  );
}

export default App;
