const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const dbUrl = process.env.DB_URL || 'mongodb://localhost:27017/attendance_db';
        console.log('Connecting to MongoDB at:', dbUrl);
        await mongoose.connect(dbUrl);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        console.error('Connection URL was:', process.env.DB_URL);
        process.exit(1);
    }
};

module.exports = connectDB;