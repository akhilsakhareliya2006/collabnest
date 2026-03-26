import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.error(' MONGODB_URI is not defined in .env file');
      console.log(' Please create a .env file in the backend folder with your MongoDB connection string');
      console.log(' Example: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/collabnest');
      process.exit(1);
    }

    const uri = process.env.MONGODB_URI.trim();
    if (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://')) {
      console.error(' Invalid MONGODB_URI format. Must start with mongodb:// or mongodb+srv://');
      process.exit(1);
    }

    console.log(' Attempting to connect to MongoDB...');
    
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
    
    console.log(` MongoDB Connected Successfully!`);
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`\n MongoDB Connection Error: ${error.message}`);
    

    if (error.message.includes('ENOTFOUND') || error.message.includes('querySrv')) {
      console.log('\n This error usually means:');
      console.log('   1. Network Access not configured in MongoDB Atlas');
      console.log('   2. Cluster name might be incorrect');
      console.log('   3. DNS resolution issue');
      console.log('\n Fix Steps:');
      console.log('   1. Go to MongoDB Atlas → Network Access');
      console.log('   2. Click "Add IP Address"');
      console.log('   3. Click "Allow Access from Anywhere" (0.0.0.0/0) for development');
      console.log('   4. Wait 1-2 minutes for changes to take effect');
      console.log('   5. Verify your connection string format:');
      console.log('      mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/collabnest?retryWrites=true&w=majority');
    } else if (error.message.includes('authentication failed')) {
      console.log('\n Authentication Error:');
      console.log('   1. Check username and password in connection string');
      console.log('   2. If password has special characters, URL encode them:');
      console.log('      @ → %40, # → %23, $ → %24, %25, etc.');
      console.log('   3. Verify user exists in MongoDB Atlas → Database Access');
    } else if (error.message.includes('timeout')) {
      console.log('\n Connection Timeout:');
      console.log('   1. Check your internet connection');
      console.log('   2. Verify MongoDB Atlas cluster is running');
      console.log('   3. Check Network Access settings');
    }
    
    console.log('\n For local MongoDB, use: mongodb://localhost:27017/collabnest');
    console.log(' See MONGODB_SETUP.md for detailed setup instructions\n');
    

    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    } else {
      console.log(' Continuing in development mode without database connection...\n');
    }
  }
};

export default connectDB;

