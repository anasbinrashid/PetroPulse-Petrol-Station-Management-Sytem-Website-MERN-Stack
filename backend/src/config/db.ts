
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async (): Promise<void> => {
  try {
    const configuredUri = process.env.MONGODB_URI;
    if (!configuredUri) throw new Error('MONGODB_URI is not configured');
    // The seed writes to this database explicitly; do the same for runtime.
    const mongoUri = configuredUri.replace(
      /(mongodb(?:\+srv)?:\/\/[^/]+)(?:\/[^?]*)?(\?.*)?$/,
      '$1/petropulse$2'
    );
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
