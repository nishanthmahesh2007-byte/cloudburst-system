const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(`Local MongoDB connection failed: ${error.message}`);
    console.log('Spinning up an in-memory MongoDB server as a fallback...');
    try {
      const mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();
      await mongoose.connect(mongoUri);
      console.log(`In-Memory MongoDB Connected at: ${mongoUri}`);

      // Seed default admin user so login works on the empty in-memory DB
      const User = require('../models/User');
      const adminExists = await User.findOne({ email: 'admin@cloudburst.com' });
      if (!adminExists) {
        await User.create({
          name: 'Admin User',
          email: 'admin@cloudburst.com',
          password: 'password123',
          role: 'Admin',
          location: 'Karnataka, Mysuru Div, Mandya'
        });
        console.log('Seeded default admin user: admin@cloudburst.com / password123');
      }
    } catch (memError) {
      console.error(`Failed to start in-memory DB: ${memError.message}`);
    }
  }
};

module.exports = connectDB;
