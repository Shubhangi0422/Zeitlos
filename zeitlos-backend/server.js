require('dotenv').config();
const app = require('./app');
const prisma = require('./config/db');

const PORT = process.env.PORT || 5000;

// Self-executing setup verify connection
const startServer = async () => {
  try {
    // Ping DB
    await prisma.$connect();
    console.log('Database connected successfully via Prisma.');

    app.listen(PORT, () => {
      console.log(`ZEITLOS luxury server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start ZEITLOS server:', error.message);
    process.exit(1);
  }
};

startServer();
