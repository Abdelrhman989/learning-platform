"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unenrollFromCourse = exports.enrollInCourse = exports.getCourseEnrollments = exports.getUserEnrollments = void 0;
const services_1 = require("../services");
// Get all enrollments for a user
const getUserEnrollments = async (req, res) => {
    try {
        const userId = req.user?.id; // From auth middleware
        if (!userId) {
            throw new Error('User ID is required');
        }
        const enrollments = await services_1.enrollmentService.getUserEnrollments(userId);
        res.status(200).json({ enrollments });
    }
    catch (error) {
        console.error('Error fetching enrollments:', error);
        res.status(500).json({ message: 'Failed to fetch enrollments' });
    }
};
exports.getUserEnrollments = getUserEnrollments;
// Get all enrollments for a course (for instructors)
const getCourseEnrollments = async (req, res) => {
    try {
        const { courseId } = req.params;
        const instructorId = req.user?.id; // From auth middleware
        if (!instructorId) {
            throw new Error('User ID is required');
        }
        // Check if the course exists and belongs to the instructor
        const { exists, authorized } = await services_1.courseService.verifyCourseInstructor(courseId, instructorId);
        if (!exists) {
            return res.status(404).json({ message: 'Course not found' });
        }
        if (!authorized) {
            return res.status(403).json({ message: 'You are not authorized to view enrollments for this course' });
        }
        const enrollments = await services_1.enrollmentService.getCourseEnrollments(courseId);
        res.status(200).json({ enrollments });
    }
    catch (error) {
        console.error('Error fetching course enrollments:', error);
        res.status(500).json({ message: 'Failed to fetch course enrollments' });
    }
};
exports.getCourseEnrollments = getCourseEnrollments;
// Enroll in a course
const enrollInCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        const userId = req.user?.id; // From auth middleware
        if (!userId) {
            throw new Error('User ID is required');
        }
        // Check if the course exists
        const courseExists = await services_1.enrollmentService.checkCourseExists(courseId);
        if (!courseExists) {
            return res.status(404).json({ message: 'Course not found' });
        }
        // Enroll in the course using the enrollment service
        const enrollment = await services_1.enrollmentService.enrollInCourse(userId, courseId);
        // If enrollment is null, it means the user is already enrolled
        if (!enrollment) {
            return res.status(400).json({ message: 'You are already enrolled in this course' });
        }
        res.status(201).json({
            message: `Successfully enrolled in ${enrollment.course.title}`,
            enrollment
        });
    }
    catch (error) {
        console.error('Error enrolling in course:', error);
        res.status(500).json({ message: 'Failed to enroll in course' });
    }
};
exports.enrollInCourse = enrollInCourse;
// Unenroll from a course
const unenrollFromCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const userId = req.user?.id; // From auth middleware
        if (!userId) {
            throw new Error('User ID is required');
        }
        // Unenroll from the course using the enrollment service
        const success = await services_1.enrollmentService.unenrollFromCourse(userId, courseId || '');
        if (!success) {
            return res.status(404).json({ message: 'Enrollment not found' });
        }
        res.status(200).json({ message: 'Successfully unenrolled from course' });
    }
    catch (error) {
        console.error('Error unenrolling from course:', error);
        res.status(500).json({ message: 'Failed to unenroll from course' });
    }
};
exports.unenrollFromCourse = unenrollFromCourse;
//# sourceMappingURL=enrollment.controller.js.map