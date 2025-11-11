const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { authMiddleware, teacherOnly, studentOnly } = require('../middleware/auth.middleware');
const AttendanceSession = require('../models/attendance-session.model');
const AttendanceRecord = require('../models/attendance-record.model');

const router = express.Router();

// Start attendance session (teacher only)
router.post('/start', authMiddleware, teacherOnly, async (req, res) => {
    try {
        const { classId } = req.body;
        const session_id = uuidv4();

        const session = new AttendanceSession({
            class: classId,
            session_id,
            status: 'pending'
        });

        await session.save();

        res.json({
            message: 'Attendance session started',
            session_id,
            session: session._id
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error starting session', error: error.message });
    }
});

// Check-in to attendance session (student only)
router.post('/checkin', authMiddleware, studentOnly, async (req, res) => {
    try {
        const { session_id } = req.body;
        const student_id = req.user.user_id;

        // Find active session
        const session = await AttendanceSession.findOne({
            session_id,
            status: 'pending'
        });

        if (!session) {
            return res.status(404).json({ message: 'Session not found or closed' });
        }

        // Check if student already checked in
        const existingRecord = await AttendanceRecord.findOne({
            session: session._id,
            student: student_id
        });

        if (existingRecord) {
            return res.status(400).json({ message: 'Already checked in' });
        }

        // Create attendance record
        const record = new AttendanceRecord({
            session: session._id,
            student: student_id
        });

        await record.save();

        res.json({ message: 'Check-in successful' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error checking in', error: error.message });
    }
});

// Get session results (teacher only)
router.get('/results/:sessionId', authMiddleware, teacherOnly, async (req, res) => {
    try {
        const { sessionId } = req.params;

        const session = await AttendanceSession.findOne({ session_id: sessionId });
        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        const records = await AttendanceRecord.find({ session: session._id })
            .populate('student', 'email role')
            .exec();

        res.json({
            session: {
                id: session.session_id,
                status: session.status,
                created: session.createdAt
            },
            attendance: records
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching results', error: error.message });
    }
});

// Close attendance session (teacher only)
router.put('/close', authMiddleware, teacherOnly, async (req, res) => {
    try {
        const { session_id } = req.body;

        const session = await AttendanceSession.findOne({ session_id });
        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        if (session.status === 'closed') {
            return res.status(400).json({ message: 'Session already closed' });
        }

        session.status = 'closed';
        await session.save();

        res.json({ message: 'Session closed successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error closing session', error: error.message });
    }
});

module.exports = router;