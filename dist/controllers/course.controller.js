"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCourse = exports.updateCourse = exports.createCourse = exports.getCourseById = exports.getAllCourses = void 0;
const services_1 = require("../services");
// Get all courses
const getAllCourses = async (req, res) => {
    try {
        const courses = await services_1.courseService.getAllCourses();
        res.status(200).json({ courses });
    }
    catch (error) {
        console.error('Error fetching courses:', error);
        res.status(500).json({ message: 'Failed to fetch courses' });
    }
};
exports.getAllCourses = getAllCourses;
// Get course by ID
const getCourseById = async (req, res) => {
    try {
        const { id } = req.params;
        const course = await services_1.courseService.getCourseById(id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }
        res.status(200).json({ course });
    }
    catch (error) {
        console.error('Error fetching course:', error);
        res.status(500).json({ message: 'Failed to fetch course' });
    }
};
exports.getCourseById = getCourseById;
// Create a new course
const createCourse = async (req, res) => {
    try {
        const { title, description, price } = req.body;
        const instructorId = req.user?.id; // From auth middleware
        if (!instructorId) {
            throw new Error('User ID is required');
        }
        const course = await services_1.courseService.createCourse({
            title,
            description,
            price: parseFloat(price),
            instructorId
        });
        res.status(201).json({
            message: 'Course created successfully',
            course
        });
    }
    catch (error) {
        console.error('Error creating course:', error);
        res.status(500).json({ message: 'Failed to create course' });
    }
};
exports.createCourse = createCourse;
// Update a course
const updateCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, price } = req.body;
        const instructorId = req.user?.id; // From auth middleware
        if (!instructorId) {
            throw new Error('User ID is required');
        }
        // Check if course exists and belongs to the instructor
        const { exists, authorized, course } = await services_1.courseService.verifyCourseInstructor(id, instructorId);
        if (!exists) {
            return res.status(404).json({ message: 'Course not found' });
        }
        if (!authorized) {
            return res.status(403).json({ message: 'You are not authorized to update this course' });
        }
        const updatedCourse = await services_1.courseService.updateCourse(id, {
            ...(title && { title }),
            ...(description && { description }),
            ...(price && { price: parseFloat(price) })
        });
        res.status(200).json({
            message: 'Course updated successfully',
            course: updatedCourse
        });
    }
    catch (error) {
        console.error('Error updating course:', error);
        res.status(500).json({ message: 'Failed to update course' });
    }
};
exports.updateCourse = updateCourse;
// Delete a course
const deleteCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const instructorId = req.user?.id; // From auth middleware
        if (!instructorId) {
            throw new Error('User ID is required');
        }
        // Check if course exists and belongs to the instructor
        const { exists, authorized } = await services_1.courseService.verifyCourseInstructor(id, instructorId);
        if (!exists) {
            return res.status(404).json({ message: 'Course not found' });
        }
        if (!authorized) {
            return res.status(403).json({ message: 'You are not authorized to delete this course' });
        }
        await services_1.courseService.deleteCourse(id);
        res.status(200).json({ message: 'Course deleted successfully' });
    }
    catch (error) {
        console.error('Error deleting course:', error);
        res.status(500).json({ message: 'Failed to delete course' });
    }
};
exports.deleteCourse = deleteCourse;
//# sourceMappingURL=course.controller.js.map