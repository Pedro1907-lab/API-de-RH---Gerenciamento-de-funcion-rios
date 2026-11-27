const mongoose = require('mongoose');

let connectionPromise;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;

  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error('MONGODB_URI não está definida');
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(mongoUri)
      .then(() => console.log('MongoDB conectado'))
      .catch((error) => {
        connectionPromise = undefined;
        throw error;
      });
  }

  await connectionPromise;
};

module.exports = connectDB;
