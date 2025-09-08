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
declare const router: import("express-serve-static-core").Router;
export default router;
//# sourceMappingURL=lesson.routes.d.ts.map