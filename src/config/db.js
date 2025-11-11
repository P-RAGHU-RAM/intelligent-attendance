const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const dbUrl = process.env.DB_URL || 'mongodb://localhost:27017/attendance_db';
        await mongoose.connect(dbUrl);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};

module.exports = connectDB;