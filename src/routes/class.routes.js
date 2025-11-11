const express = require('express');
const { authMiddleware, teacherOnly } = require('../middleware/auth.middleware');
const Class = require('../models/class.model');

const router = express.Router();

// Create new class (teacher only)
router.post('/create', authMiddleware, teacherOnly, async (req, res) => {
    try {
        const { className } = req.body;
        const teacherId = req.user.user_id;

        const newClass = new Class({
            teacher: teacherId,
            className
        });

        await newClass.save();

        res.status(201).json({
            message: 'Class created successfully',
            class: {
                id: newClass._id,
                className: newClass.className,
                teacher: newClass.teacher
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating class', error: error.message });
    }
});

module.exports = router;