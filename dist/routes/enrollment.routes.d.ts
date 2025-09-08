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
declare const router: import("express-serve-static-core").Router;
export default router;
//# sourceMappingURL=enrollment.routes.d.ts.map