import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from "node:dns/promises";
dns.setServers(["1.1.1.1"]);

dotenv.config();

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI não definida no .env');
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Erro ao conectar no MongoDB:', error.message);
    process.exit(1);
  }
};

export default connectDB;
