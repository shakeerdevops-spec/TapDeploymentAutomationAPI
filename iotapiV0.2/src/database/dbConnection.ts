import Logger from '@src/common/logger/logger';
import { MONGO_URI } from '@src/config';
import mongoose from 'mongoose';

const connectToDB = async (): Promise<void> => {
  try {
    mongoose.set('strictQuery', true);

    await mongoose.connect(MONGO_URI, {
      maxPoolSize: 24,
      minPoolSize: 6,
    });

    Logger.info('Successfully Connected to DB ');
  } catch (error) {
    console.error('Error connecting to the database', error);
    process.exit(1); // Exit the process if connection fails
  }
};

export default connectToDB;
