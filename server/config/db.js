// server/config/db.js

const mongoose = require('mongoose');
// Note: We access process.env.MONGO_URI, which is loaded in index.js

const connectDB = async () => {
  try {
    // 1. Check if the connection string exists
    if (!process.env.MONGO_URI) {
        console.error('❌ ERROR: MONGO_URI is missing from your .env file.');
        process.exit(1);
    }
    
    // 2. Connect to the MongoDB database
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected successfully!');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    // 3. Exit the application if connection fails
    process.exit(1); 
  }
};

module.exports = connectDB; // Export the function so index.js can use it