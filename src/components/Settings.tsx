import React from 'react';

export const SettingsComponent: React.FC = () => {
  return (
    <div className="view-container">
      <div className="header-zone">
        <h2>Paramètres de l'application</h2>
        <p>Configuration générale et informations techniques de ProjectFlow.</p>
      </div>
      <div className="panel-card">
        <h3>Version système</h3>
        <p className="txt-desc settings-version-text">
          Version active : v19.3 • Mode API Serveur (Axios:3002) • INNOVERTEC Corporation.
        </p>
      </div>
    </div>
  );
};
