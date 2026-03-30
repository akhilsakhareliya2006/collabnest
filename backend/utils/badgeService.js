import Badge from '../models/Badge.js';
import UserBadge from '../models/UserBadge.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import { getIO } from '../config/socket.js';

const defaultBadges = [
  {
    name: 'Project Finisher',
    description: 'Awarded dynamically when a project is fully completed.',
    icon: '🏆', // Could be replaced by an image URL natively
  },
  {
    name: 'Top Contributor',
    description: 'Awarded to users with high engagement and activity in projects.',
    icon: '⭐',
  },
  {
    name: 'Team Player',
    description: 'Awarded for joining and collaborating in multiple projects.',
    icon: '🤝',
  }
];

export const seedBadges = async () => {
  try {
    for (const b of defaultBadges) {
      const existing = await Badge.findOne({ name: b.name });
      if (!existing) {
        await Badge.create(b);
        console.log(`Seeded badge: ${b.name}`);
      }
    }
  } catch (error) {
    console.error('Error seeding badges:', error);
  }
};

export const awardBadge = async (userId, badgeName) => {
  try {
    const badge = await Badge.findOne({ name: badgeName });
    if (!badge) {
      console.error(`Badge not found: ${badgeName}`);
      return;
    }

    // Check if user already has it
    const existingEarned = await UserBadge.findOne({ user: userId, badge: badge._id });
    if (existingEarned) {
      return; // prevent duplicate assignment
    }

    // Award the badge
    await UserBadge.create({
      user: userId,
      badge: badge._id
    });

    // Gamification System: Earning a badge natively grants +20 points
    await User.findByIdAndUpdate(userId, { $inc: { points: 20 } });

    // Create a regular notification fallback
    const notification = await Notification.create({
      user: userId,
      title: 'New Badge Earned!',
      message: `Congratulations! You've officially earned the "${badge.name}" badge.`,
      type: 'success'
    });

    // Attempt real-time push via socket for toast notifications
    try {
      const io = getIO();
      if (io) {
        io.to(`user-${userId.toString()}`).emit('badge-earned', {
          badge: {
            name: badge.name,
            icon: badge.icon,
            description: badge.description
          },
          notification
        });
      }
    } catch (socketError) {
      console.log('Socket not initialized or user offline, badge awarded silently.');
    }

    return true;
  } catch (error) {
    console.error('Error awarding badge:', error);
  }
};
