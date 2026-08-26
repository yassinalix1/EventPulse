const mongoose = require('mongoose');

let connectionPromise = null;
let lastError = null;

function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return Promise.resolve(mongoose.connection);
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGO_URI, {
        family: 4,
        serverSelectionTimeoutMS: 15000,
      })
      .then((conn) => {
        console.log('MongoDB connected');
        lastError = null;
        return conn;
      })
      .catch((err) => {
        console.error('MongoDB connection error:', err.message);
        lastError = err.message;
        connectionPromise = null;
        throw err;
      });
  }

  return connectionPromise;
}

connectDB.getLastError = () => lastError;

module.exports = connectDB;