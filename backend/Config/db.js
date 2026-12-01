import mongoose from 'mongoose';

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;

  if (!mongoUri) {
    throw new Error('Set MONGO_URI or MONGO_URL in backend/.env before starting the server.');
  }

  await mongoose.connect(mongoUri);
  console.log('MongoDB connected successfully.');
};

export default connectDB;
