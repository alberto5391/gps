import React from 'react';
import './ApiKeyWarning.css';

function ApiKeyWarning() {
  const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;
  const isDummy = apiKey === 'AIzaSyDummy123456789' || !apiKey;

  if (!isDummy) {
    return null;
  }

  return (
    <div className="api-key-warning">
      <div className="warning-content">
        <h3>⚠️ Configuración Requerida</h3>
        <p>
          {!apiKey 
            ? 'No se encontró clave API de Google Maps'
            : 'Estás usando la clave API de demostración'}
        </p>
        
        <div className="steps">
          <h4>Pasos para configurar:</h4>
          <ol>
            <li>Ve a <a href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer">Google Cloud Console</a></li>
            <li>Crea un nuevo proyecto y habilita "Maps JavaScript API"</li>
            <li>Genera una clave API</li>
            <li>Abre el archivo <code>.env</code> en esta carpeta</li>
            <li>Reemplaza <code>REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyDummy123456789</code> con tu clave</li>
            <li>Reinicia el servidor: <code>npm start</code></li>
          </ol>
        </div>

        <div className="info-box">
          <p>📖 <a href="./GOOGLE_MAPS_SETUP.md" target="_blank" rel="noopener noreferrer">Lee la guía completa</a> para más detalles</p>
        </div>
      </div>
    </div>
  );
}

export default ApiKeyWarning;
