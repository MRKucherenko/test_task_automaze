import mongoose from 'mongoose'
const { DB_HOST } = process.env

export default async function connectDB () {
  try {
     await mongoose.connect(DB_HOST);
     console.log('MongoDB connected: ' + mongoose.connection.host)
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};
