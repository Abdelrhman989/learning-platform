import { Router } from 'express';
import {
  getLessonsByCourse,
  getLessonById,
  createLesson,
  updateLesson,
  deleteLesson,
  reorderLessons
} from '../controllers/lesson.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

/**
 * @swagger
 * components:
 *   schemas:
 *     Lesson:
 *       type: object
 *       required:
 *         - title
 *         - content
 *         - courseId
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the lesson
 *         title:
 *           type: string
 *           description: The title of the lesson
 *         content:
 *           type: string
 *           description: The lesson content
 *         order:
 *           type: integer
 *           description: The order of the lesson in the course
 *         courseId:
 *           type: string
 *           description: The id of the course this lesson belongs to
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: The date the lesson was created
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: The date the lesson was last updated
 *       example:
 *         id: d5fE_asz
 *         title: Introduction to Variables
 *         content: Variables are used to store data values
 *         order: 1
 *         courseId: a1b2c3d4
 *         createdAt: 2023-01-01T00:00:00.000Z
 *         updatedAt: 2023-01-01T00:00:00.000Z
 */

const router = Router();

/**
 * @swagger
 * /lessons/course/{courseId}:
 *   get:
 *     summary: Get all lessons for a course
 *     tags: [Lessons]
 *     parameters:
 *       - in: path
 *         name: courseId
 *         schema:
 *           type: string
 *         required: true
 *         description: The course id
 *     responses:
 *       200:
 *         description: The list of lessons for the course
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 lessons:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Lesson'
 *       404:
 *         description: The course was not found
 */
router.get('/course/:courseId', getLessonsByCourse);

/**
 * @swagger
 * /lessons/{id}:
 *   get:
 *     summary: Get a lesson by id
 *     tags: [Lessons]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The lesson id
 *     responses:
 *       200:
 *         description: The lesson description by id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Lesson'
 *       404:
 *         description: The lesson was not found
 */
router.get('/:id', getLessonById);

/**
 * @swagger
 * /lessons:
 *   post:
 *     summary: Create a new lesson
 *     tags: [Lessons]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *               - courseId
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               courseId:
 *                 type: string
 *     responses:
 *       201:
 *         description: The lesson was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Lesson'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not the course instructor
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */
router.post('/', authenticateToken, createLesson);

/**
 * @swagger
 * /lessons/{id}:
 *   put:
 *     summary: Update a lesson by id
 *     tags: [Lessons]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The lesson id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: The lesson was updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Lesson'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not the course instructor
 *       404:
 *         description: Lesson not found
 *       500:
 *         description: Server error
 */
router.put('/:id', authenticateToken, updateLesson);

/**
 * @swagger
 * /lessons/{id}:
 *   delete:
 *     summary: Delete a lesson by id
 *     tags: [Lessons]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The lesson id
 *     responses:
 *       200:
 *         description: The lesson was deleted
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not the course instructor
 *       404:
 *         description: Lesson not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', authenticateToken, deleteLesson);

/**
 * @swagger
 * /lessons/course/{courseId}/reorder:
 *   post:
 *     summary: Reorder lessons in a course
 *     tags: [Lessons]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         schema:
 *           type: string
 *         required: true
 *         description: The course id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - lessonOrder
 *             properties:
 *               lessonOrder:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - id
 *                     - order
 *                   properties:
 *                     id:
 *                       type: string
 *                       description: Lesson ID
 *                     order:
 *                       type: integer
 *                       description: New order position
 *     responses:
 *       200:
 *         description: Lessons reordered successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not the course instructor
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */
router.post('/course/:courseId/reorder', authenticateToken, reorderLessons);

export default router;