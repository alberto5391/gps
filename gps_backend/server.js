const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Store locations in memory (en producción usar base de datos)
const locations = [];

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.post('/api/location', (req, res) => {
  try {
    const { latitude, longitude, accuracy, altitude, timestamp } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({ 
        success: false, 
        message: 'Latitude and longitude are required' 
      });
    }

    const locationData = {
      id: locations.length + 1,
      latitude,
      longitude,
      accuracy: accuracy || null,
      altitude: altitude || null,
      timestamp: timestamp || new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    locations.push(locationData);
    
    console.log(`📍 Ubicación recibida: (${latitude}, ${longitude})`);

    res.status(201).json({
      success: true,
      message: 'Ubicación guardada',
      data: locationData
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error al guardar ubicación' 
    });
  }
});

app.get('/api/locations', (req, res) => {
  res.json({
    success: true,
    count: locations.length,
    data: locations
  });
});

app.get('/api/locations/latest', (req, res) => {
  if (locations.length === 0) {
    return res.status(404).json({ 
      success: false, 
      message: 'No locations found' 
    });
  }
  
  res.json({
    success: true,
    data: locations[locations.length - 1]
  });
});

app.delete('/api/locations', (req, res) => {
  const count = locations.length;
  locations.length = 0;
  res.json({
    success: true,
    message: `Se eliminaron ${count} ubicaciones`
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Error interno del servidor' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Servidor GPS Backend corriendo en http://localhost:${PORT}`);
  console.log(`📍 Endpoints disponibles:`);
  console.log(`   POST   /api/location      - Guardar nueva ubicación`);
  console.log(`   GET    /api/locations     - Obtener todas las ubicaciones`);
  console.log(`   GET    /api/locations/latest - Obtener última ubicación`);
  console.log(`   DELETE /api/locations     - Limpiar todas las ubicaciones`);
  console.log(`   GET    /api/health        - Health check`);
});

module.exports = app;
