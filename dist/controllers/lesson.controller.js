"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reorderLessons = exports.deleteLesson = exports.updateLesson = exports.createLesson = exports.getLessonById = exports.getLessonsByCourse = void 0;
const services_1 = require("../services");
// Get all lessons for a course
const getLessonsByCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const lessons = await services_1.lessonService.getLessonsByCourse(courseId);
        res.status(200).json({ lessons });
    }
    catch (error) {
        console.error('Error fetching lessons:', error);
        res.status(500).json({ message: 'Failed to fetch lessons' });
    }
};
exports.getLessonsByCourse = getLessonsByCourse;
// Get lesson by ID
const getLessonById = async (req, res) => {
    try {
        const { id } = req.params;
        const lesson = await services_1.lessonService.getLessonById(id);
        if (!lesson) {
            return res.status(404).json({ message: 'Lesson not found' });
        }
        res.status(200).json({ lesson });
    }
    catch (error) {
        console.error('Error fetching lesson:', error);
        res.status(500).json({ message: 'Failed to fetch lesson' });
    }
};
exports.getLessonById = getLessonById;
// Create a new lesson
const createLesson = async (req, res) => {
    try {
        const { title, content, courseId, order } = req.body;
        const instructorId = req.user?.id; // From auth middleware
        if (!instructorId) {
            return res.status(401).json({ message: 'Unauthorized - User ID not found' });
        }
        // Check if the course exists and belongs to the instructor
        const { exists, authorized } = await services_1.courseService.verifyCourseInstructor(courseId, instructorId);
        if (!exists) {
            return res.status(404).json({ message: 'Course not found' });
        }
        if (!authorized) {
            return res.status(403).json({ message: 'You are not authorized to add lessons to this course' });
        }
        const lesson = await services_1.lessonService.createLesson({
            title,
            content,
            courseId,
            order
        });
        res.status(201).json({
            message: 'Lesson created successfully',
            lesson
        });
    }
    catch (error) {
        console.error('Error creating lesson:', error);
        res.status(500).json({ message: 'Failed to create lesson' });
    }
};
exports.createLesson = createLesson;
// Update a lesson
const updateLesson = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, order } = req.body;
        const instructorId = req.user?.id; // From auth middleware
        if (!instructorId) {
            return res.status(401).json({ message: 'Unauthorized - User ID not found' });
        }
        // Check if lesson exists and belongs to the instructor
        const { exists, authorized } = await services_1.lessonService.verifyLessonInstructor(id, instructorId);
        if (!exists) {
            return res.status(404).json({ message: 'Lesson not found' });
        }
        if (!authorized) {
            return res.status(403).json({ message: 'You are not authorized to update this lesson' });
        }
        const updatedLesson = await services_1.lessonService.updateLesson(id, {
            title,
            content,
            order
        });
        res.status(200).json({
            message: 'Lesson updated successfully',
            lesson: updatedLesson
        });
    }
    catch (error) {
        console.error('Error updating lesson:', error);
        res.status(500).json({ message: 'Failed to update lesson' });
    }
};
exports.updateLesson = updateLesson;
// Delete a lesson
const deleteLesson = async (req, res) => {
    try {
        const { id } = req.params;
        const instructorId = req.user?.id; // From auth middleware
        if (!instructorId) {
            return res.status(401).json({ message: 'Unauthorized - User ID not found' });
        }
        // Check if lesson exists and belongs to the instructor
        const { exists, authorized } = await services_1.lessonService.verifyLessonInstructor(id, instructorId);
        if (!exists) {
            return res.status(404).json({ message: 'Lesson not found' });
        }
        if (!authorized) {
            return res.status(403).json({ message: 'You are not authorized to delete this lesson' });
        }
        await services_1.lessonService.deleteLesson(id);
        res.status(200).json({ message: 'Lesson deleted successfully' });
    }
    catch (error) {
        console.error('Error deleting lesson:', error);
        res.status(500).json({ message: 'Failed to delete lesson' });
    }
};
exports.deleteLesson = deleteLesson;
// Reorder lessons
const reorderLessons = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { lessonOrder } = req.body; // Array of { id, order }
        const instructorId = req.user?.id; // From auth middleware
        if (!instructorId) {
            return res.status(401).json({ message: 'Unauthorized - User ID not found' });
        }
        // Check if the course exists and belongs to the instructor
        const { exists, authorized } = await services_1.courseService.verifyCourseInstructor(courseId, instructorId);
        if (!exists) {
            return res.status(404).json({ message: 'Course not found' });
        }
        if (!authorized) {
            return res.status(403).json({ message: 'You are not authorized to reorder lessons for this course' });
        }
        await services_1.lessonService.reorderLessons(courseId, lessonOrder);
        res.status(200).json({ message: 'Lessons reordered successfully' });
    }
    catch (error) {
        console.error('Error reordering lessons:', error);
        res.status(500).json({ message: 'Failed to reorder lessons' });
    }
};
exports.reorderLessons = reorderLessons;
//# sourceMappingURL=lesson.controller.js.map