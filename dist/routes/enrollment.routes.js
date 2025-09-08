"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const enrollment_controller_1 = require("../controllers/enrollment.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
/**
 * @swagger
 * components:
 *   schemas:
 *     Enrollment:
 *       type: object
 *       required:
 *         - userId
 *         - courseId
 *       properties:
 *         userId:
 *           type: string
 *           description: The id of the enrolled user
 *         courseId:
 *           type: string
 *           description: The id of the course
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: The date the enrollment was created
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: The date the enrollment was last updated
 *         course:
 *           $ref: '#/components/schemas/Course'
 *         user:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *             name:
 *               type: string
 *             email:
 *               type: string
 *       example:
 *         userId: a1b2c3d4
 *         courseId: d5fE_asz
 *         createdAt: 2023-01-01T00:00:00.000Z
 *         updatedAt: 2023-01-01T00:00:00.000Z
 */
const router = (0, express_1.Router)();
/**
 * @swagger
 * /enrollments/my-courses:
 *   get:
 *     summary: Get all courses the user is enrolled in
 *     tags: [Enrollments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user's enrolled courses
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 enrollments:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Enrollment'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/my-courses', auth_middleware_1.authenticateToken, enrollment_controller_1.getUserEnrollments);
/**
 * @swagger
 * /enrollments/course/{courseId}:
 *   get:
 *     summary: Get all users enrolled in a course (instructor only)
 *     tags: [Enrollments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         schema:
 *           type: string
 *         required: true
 *         description: The course id
 *     responses:
 *       200:
 *         description: List of enrollments for the course
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 enrollments:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Enrollment'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not the course instructor
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */
router.get('/course/:courseId', auth_middleware_1.authenticateToken, enrollment_controller_1.getCourseEnrollments);
/**
 * @swagger
 * /enrollments/enroll:
 *   post:
 *     summary: Enroll in a course
 *     tags: [Enrollments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - courseId
 *             properties:
 *               courseId:
 *                 type: string
 *                 description: The id of the course to enroll in
 *     responses:
 *       201:
 *         description: Successfully enrolled in course
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 enrollment:
 *                   $ref: '#/components/schemas/Enrollment'
 *       400:
 *         description: Already enrolled in this course
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */
router.post('/enroll', auth_middleware_1.authenticateToken, enrollment_controller_1.enrollInCourse);
/**
 * @swagger
 * /enrollments/course/{courseId}:
 *   delete:
 *     summary: Unenroll from a course
 *     tags: [Enrollments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         schema:
 *           type: string
 *         required: true
 *         description: The course id
 *     responses:
 *       200:
 *         description: Successfully unenrolled from course
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Server error
 */
router.delete('/course/:courseId', auth_middleware_1.authenticateToken, enrollment_controller_1.unenrollFromCourse);
exports.default = router;
//# sourceMappingURL=enrollment.routes.js.map