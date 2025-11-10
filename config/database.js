import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const connectDB = async () => {
  try {
    // Get MongoDB URI from environment or use local default
    let mongoURI = process.env.MONGODB_URI;
    
    // If MONGODB_URI is not set, use local MongoDB without authentication
    if (!mongoURI) {
      mongoURI = 'mongodb://localhost:27017/express-app';
      console.log('📝 Using default local MongoDB connection');
    }
    
    // If MONGODB_URI points to localhost and has auth issues, suggest removing auth
    if (mongoURI.includes('localhost') || mongoURI.includes('127.0.0.1')) {
      // Check if it has authentication credentials
      if (mongoURI.includes('@') && !mongoURI.includes('mongodb+srv://')) {
        console.log('⚠️  Warning: Local MongoDB connection string contains authentication.');
        console.log('💡 For local MongoDB without auth, use: mongodb://localhost:27017/express-app');
      }
    }
    
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    });

    console.log(`🍃 MongoDB Connected: ${conn.connection.host}`);
    console.log(`📁 Database: ${conn.connection.name}`);
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    
    // Provide specific guidance based on error type
    if (error.message.includes('authentication failed') || error.message.includes('bad auth')) {
      console.error('\n💡 Authentication Error Solutions:');
      console.error('   1. For local MongoDB without auth, use: mongodb://localhost:27017/express-app');
      console.error('   2. Or remove MONGODB_URI from .env to use the default local connection');
      console.error('   3. If MongoDB requires auth, ensure credentials are correct');
    } else if (error.message.includes('ECONNREFUSED') || error.message.includes('timeout')) {
      console.error('\n💡 Connection Error Solutions:');
      console.error('   1. Make sure MongoDB is running: mongod or net start MongoDB');
      console.error('   2. Check if MongoDB is on the default port 27017');
    }
    
    process.exit(1);
  }
};

export default connectDB;
