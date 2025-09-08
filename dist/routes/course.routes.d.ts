/**
 * @swagger
 * components:
 *   schemas:
 *     Course:
 *       type: object
 *       required:
 *         - title
 *         - description
 *         - instructorId
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the course
 *         title:
 *           type: string
 *           description: The title of the course
 *         description:
 *           type: string
 *           description: The course description
 *         imageUrl:
 *           type: string
 *           description: URL to the course image
 *         instructorId:
 *           type: string
 *           description: ID of the instructor
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: The date the course was created
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: The date the course was last updated
 *       example:
 *         id: d5fE_asz
 *         title: Introduction to Programming
 *         description: Learn the basics of programming
 *         imageUrl: https://example.com/image.jpg
 *         instructorId: a1b2c3d4
 *         createdAt: 2023-01-01T00:00:00.000Z
 *         updatedAt: 2023-01-01T00:00:00.000Z
 */
declare const router: import("express-serve-static-core").Router;
export default router;
//# sourceMappingURL=course.routes.d.ts.map