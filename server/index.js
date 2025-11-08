// server/index.js

const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');           
const mongoose = require('mongoose');   // Mongoose is required globally for the Model to work

// --- 1. Load Environment Variables ---
// This ensures that process.env.MONGO_URI is available
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') }); 


// --- 2. Import Connection and Model ---
const connectDB = require('./config/db'); 
const MenuItem = require('./models/menuItem'); 


// --- 3. Initiate Database Connection (Async) ---
// We call the function, but the server listener is NOT inside it.
// The listener is started after the connection is established via .then() below.
connectDB();                            

const app = express();
const PORT = process.env.PORT || 5000; 


// --- 4. Middlewares ---
app.use(express.json()); 
app.use(cors());         

// Serve pictures from parent project's picture folder
const picturesDir = path.resolve(__dirname, '..', '..', 'picture');
app.use('/picture', express.static(picturesDir));

// Serve React build (only after building in production)
const clientBuildPath = path.resolve(__dirname, '..', 'client', 'build');
if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));
}

// --- 5. Routes ---
// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, app: 'food-bite', time: new Date().toISOString() });
});

// API Routers
const customerRoutes = require('./routes/customerRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

app.use('/api/customers', customerRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Menu API Route (legacy/sample)
app.get('/api/menu', async (_req, res) => {
    try {
        const allItems = await MenuItem.find();
        res.json(allItems);
    } catch (err) {
        console.error('Error fetching menu items:', err.message);
        res.status(500).send('Server Error: Could not fetch menu data.');
    }
});

// Fallback to React for client routes (only if built)
app.get('*', (req, res) => {
  const indexFile = path.join(clientBuildPath, 'index.html');
  if (fs.existsSync(indexFile)) {
    res.sendFile(indexFile);
  } else {
    res.status(200).send('Client not built yet. In development, open http://localhost:3000');
  }
});

// --- 6. Start Server ---
// The dbConnect() function should be modified to return a Promise or the server 
// should start independently, as it does here. The key is to run the connection logic early.
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Network: http://${getLocalIP()}:${PORT}`);
});

function getLocalIP() {
  const { networkInterfaces } = require('os');
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
}
