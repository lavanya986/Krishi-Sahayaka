
const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment variables.');
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error('MongoDB connection failed!');
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error code:', error.code);
    console.error('Error details:', error.reason);
    if (error.reason?.servers) {
  for (const [host, server] of error.reason.servers) {
    console.error('Host:', host);
    console.error('Server error:', server.error);
  }
}
    console.error(error.stack);
    process.exit(1);
  }
};

module.exports = connectDB;
