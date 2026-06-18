const express = require('express');
const http = require('http');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const socketIo = require('socket.io');

// Load env vars
dotenv.config();

// Connect to Database
const connectDB = require('./config/db');
connectDB();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Pass io to request object
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Socket Initialization
require('./socket/socketManager')(io);

// Routes configuration
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/weather', require('./routes/weatherRoutes'));
app.use('/api/predictions', require('./routes/predictionRoutes'));
app.use('/api/alerts', require('./routes/alertRoutes'));
app.use('/api/alarm', require('./routes/alarmRoutes'));
app.use('/api/location', require('./routes/locationRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

// Root route so browser doesn't 404 when testing the API link directly
app.get('/', (req, res) => {
  res.status(200).json({ 
    success: true, 
    message: 'Cloudburst API Backend is running successfully!',
    status: 'online'
  });
});

// Error handling middleware
app.use(require('./middlewares/errorMiddleware'));

// Cron Jobs
require('./cron/jobs');

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
