require('dotenv').config();

const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const morgan = require('morgan');
const mongoSanitize = require('express-mongo-sanitize');
const swaggerUi = require('swagger-ui-express');

const connectDB = require('./config/db');
require('./models'); 
const swaggerSpec = require('./config/swagger');
const errorHandler = require('./middleware/errorHandler');
const initSocket = require('./socket/index');

const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/events.routes');
const registrationRoutes = require('./routes/registrations.routes');
const announcementRoutes = require('./routes/announcements.routes');

const app = express();
const httpServer = http.createServer(app);
const io = initSocket(httpServer);

app.set('io', io);

app.use(morgan('dev'));
app.use(express.json());
app.use(mongoSanitize());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/announcements', announcementRoutes);

// API docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check
// Health check
app.get('/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(200).json({
    status: 'ok',
    environment: process.env.NODE_ENV,
    uptime: process.uptime(),
    database: connected ? 'connected' : 'disconnected',
    ...(connected ? {} : { dbError: connectDB.getLastError() }),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ status: 'fail', message: 'Route not found' });
});

// Central error handler — must be last
app.use(errorHandler);


connectDB().catch(() => {

});

function start() {
  const PORT = process.env.PORT || 3000;
  httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

if (require.main === module) {
  start();
}

module.exports = app;