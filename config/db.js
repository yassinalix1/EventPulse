const mongoose = require('mongoose');

let connectionPromise = null;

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
        return conn;
      })
      .catch((err) => {
        console.error('MongoDB connection error:', err.message);
        connectionPromise = null; // allow a retry on the next call
        throw err;
      });
  }

  return connectionPromise;
}

module.exports = connectDB;