const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const validationMiddleware = require('../middleware/validationMiddleware');

// Create a new student
router.post('/', validationMiddleware(false), studentController.createStudent);

// Get all students with filters
router.get('/', studentController.getAllStudents);

// Get available streams
router.get('/streams', studentController.getStreams);

// Get statistics
router.get('/statistics', studentController.getStatistics);

// Get a single student by ID
router.get('/:id', studentController.getStudentById);

// Update a student
router.put('/:id', validationMiddleware(true), studentController.updateStudent);

// Delete a student
router.delete('/:id', studentController.deleteStudent);

module.exports = router;
