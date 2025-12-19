import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        // Prefer MONGO_URI for server deployments; fall back to VITE_MONGO_URI for backwards compatibility
        const mongoUri = process.env.MONGO_URI || process.env.VITE_MONGO_URI;
        if (!mongoUri) {
            throw new Error('MongoDB connection string is not set in MONGO_URI or VITE_MONGO_URI');
        }
        const conn = await mongoose.connect(mongoUri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${(error as Error).message}`);
        process.exit(1);
    }
};

export default connectDB;
