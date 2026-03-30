import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import connectDB from './config/database.js';
import { initializeSocket } from './config/socket.js';
import { errorHandler } from './utils/errorHandler.js';
import path from 'path';


// Import routes
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import milestoneRoutes from './routes/milestoneRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import joinRequestRoutes from './routes/joinRequestRoutes.js';
import adminRoutes from './routes/admin.js';
import notificationRoutes from './routes/notificationRoutes.js';
import fileRoutes from './routes/files.js';
import certificateRoutes from './routes/certificateRoutes.js';
import badgeRoutes from './routes/badgeRoutes.js';
import leaderboardRoutes from './routes/leaderboardRoutes.js';
import { seedBadges } from './utils/badgeService.js';

// Env vars loaded via import 'dotenv/config' above

// Connect to database
await connectDB();
await seedBadges();

// Initialize Express app
const app = express();

// Create HTTP server
const server = createServer(app);

// Initialize Socket.io
initializeSocket(server);

// Middleware
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:3002',
  'http://localhost:5173'
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/milestones', milestoneRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/join-requests', joinRequestRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/badges', badgeRoutes);
app.use('/api/leaderboard', leaderboardRoutes);


app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));


// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'CollabNest API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handler
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Better error handling for server startup
server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Kill the process using this port or set a different PORT.`);
    // exit with failure so nodemon doesn't silently restart into the same error
    process.exit(1);
  }
  console.error('Server error:', err);
  process.exit(1);
});

