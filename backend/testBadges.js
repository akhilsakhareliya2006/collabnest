import mongoose from 'mongoose';
import connectDB from './config/database.js';
import User from './models/User.js';
import { awardBadge, seedBadges } from './utils/badgeService.js';
import 'dotenv/config';

const testBadges = async () => {
  try {
    await connectDB();
    await seedBadges();

    // Replace this email with the user you want to test with!
    const email = 'student@example.com'; // Adjust this to the email you used to login
    
    // Find a student
    const user = await User.findOne({ role: 'student' });
    if (!user) {
      console.log('No student found in DB.');
      process.exit(1);
    }
    
    console.log(`Found user: ${user.name} (${user.email})`);
    console.log('Awarding "Project Finisher" badge for testing...');
    await awardBadge(user._id, 'Project Finisher');

    console.log('Awarding "Top Contributor" badge for testing...');
    await awardBadge(user._id, 'Top Contributor');

    console.log('Successfully awarded test badges! Please refresh your Profile page to view them.');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

testBadges();
