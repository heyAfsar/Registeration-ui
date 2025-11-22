const express = require('express');
const cors = require('cors');
require('dotenv').config();

const studentRoutes = require('./routes/studentRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'NIT Jamshedpur Student Registration API',
    version: '1.0.0',
    endpoints: {
      students: '/api/students',
      health: '/health'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/students', studentRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handling middleware (should be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║   NIT Jamshedpur Student Registration API                     ║
║                                                                ║
║   Server running on: http://localhost:${PORT}                     ║
║   Environment: ${process.env.NODE_ENV || 'development'}                                  ║
║                                                                ║
║   API Endpoints:                                              ║
║   - GET    /api/students              (Get all students)      ║
║   - GET    /api/students/:id          (Get student by ID)     ║
║   - POST   /api/students              (Create student)        ║
║   - PUT    /api/students/:id          (Update student)        ║
║   - DELETE /api/students/:id          (Delete student)        ║
║   - GET    /api/students/streams      (Get available streams) ║
║   - GET    /api/students/statistics   (Get statistics)        ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
