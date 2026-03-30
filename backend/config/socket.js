import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Chat from '../models/Chat.js';
import Project from '../models/Project.js';

let io;

export const initializeSocket = (server) => {
  const allowedOrigins = [
    process.env.FRONTEND_URL,
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:3002',
    'http://localhost:5173'
  ].filter(Boolean);

  io = new Server(server, {
    cors: {
      origin: allowedOrigins,
      methods: ['GET', 'POST']
    }
  });

  // Authentication middleware for Socket.io
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      
      if (!token) {
        return next(new Error('Authentication error'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select('-password');
      
      if (!user) {
        return next(new Error('User not found'));
      }

      socket.userId = user._id.toString();
      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.user.name} (${socket.userId})`);

    // Join user personal room for direct notifications
    socket.join(`user-${socket.userId}`);

    // Join project room
    socket.on('join-project', async (projectId) => {
      try {
        const project = await Project.findById(projectId);
        
        if (!project) {
          socket.emit('error', { message: 'Project not found' });
          return;
        }

        // Check if user is team member
        const isOwner = project.owner.toString() === socket.userId;
        const isTeamMember = project.teamMembers.some(
          member => member.toString() === socket.userId
        );

        if (isOwner || isTeamMember || socket.user.role === 'admin') {
          socket.join(`project-${projectId}`);
          socket.emit('joined-project', { projectId });
        } else {
          socket.emit('error', { message: 'Not authorized to join this project chat' });
        }
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    // Leave project room
    socket.on('leave-project', (projectId) => {
      socket.leave(`project-${projectId}`);
      socket.emit('left-project', { projectId });
    });

    // Send message
    socket.on('send-message', async (data) => {
      try {
        const { projectId, message } = data;

        if (!message || !message.trim()) {
          socket.emit('error', { message: 'Message cannot be empty' });
          return;
        }

        const project = await Project.findById(projectId);
        
        if (!project) {
          socket.emit('error', { message: 'Project not found' });
          return;
        }

        // Check if user is team member
        const isOwner = project.owner.toString() === socket.userId;
        const isTeamMember = project.teamMembers.some(
          member => member.toString() === socket.userId
        );

        if (!isOwner && !isTeamMember && socket.user.role !== 'admin') {
          socket.emit('error', { message: 'Not authorized to send messages' });
          return;
        }

        // Save message to database
        const chatMessage = await Chat.create({
          project: projectId,
          sender: socket.userId,
          message: message.trim()
        });

        // Gamification: Earn +1 Point per message sent
        await User.findByIdAndUpdate(socket.userId, { $inc: { points: 1 } });


        // Gamification: Award 'Top Contributor' badge if message count >= 20
        const messageCount = await Chat.countDocuments({ sender: socket.userId });
        if (messageCount >= 20) {
          import('../utils/badgeService.js').then(({ awardBadge }) => awardBadge(socket.userId, 'Top Contributor')).catch(console.error);
        }

        const populatedMessage = await Chat.findById(chatMessage._id)
          .populate('sender', 'name email avatar');

        // Emit to all users in the project room
        io.to(`project-${projectId}`).emit('new-message', populatedMessage);
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    // Typing indicator
    socket.on('typing', (data) => {
      const { projectId, isTyping } = data;
      socket.to(`project-${projectId}`).emit('user-typing', {
        userId: socket.userId,
        userName: socket.user.name,
        isTyping
      });
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.user.name}`);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized');
  }
  return io;
};

