"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnrollmentService = void 0;
const database_1 = __importDefault(require("../config/database"));
class EnrollmentService {
    /**
     * Get all enrollments for a user
     */
    async getUserEnrollments(userId) {
        try {
            return await database_1.default.enrollment.findMany({
                where: { userId },
                include: {
                    course: {
                        include: {
                            instructor: {
                                select: {
                                    id: true,
                                    name: true,
                                    email: true
                                }
                            },
                            _count: {
                                select: { lessons: true }
                            }
                        }
                    }
                }
            });
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to fetch enrollments: ${error.message}`);
            }
            throw new Error('Failed to fetch enrollments: Unknown error occurred');
        }
    }
    /**
     * Get all enrollments for a course
     */
    async getCourseEnrollments(courseId) {
        try {
            return await database_1.default.enrollment.findMany({
                where: { courseId },
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    }
                }
            });
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to fetch course enrollments: ${error.message}`);
            }
            throw new Error('Failed to fetch course enrollments: Unknown error occurred');
        }
    }
    /**
     * Enroll a user in a course
     */
    async enrollInCourse(userId, courseId) {
        try {
            // Check if already enrolled
            const existingEnrollment = await database_1.default.enrollment.findUnique({
                where: {
                    userId_courseId: {
                        userId,
                        courseId
                    }
                }
            });
            if (existingEnrollment) {
                throw new Error('User is already enrolled in this course');
            }
            return await database_1.default.enrollment.create({
                data: {
                    userId,
                    courseId
                },
                include: {
                    course: {
                        select: {
                            title: true
                        }
                    }
                }
            });
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to enroll in course: ${error.message}`);
            }
            throw new Error('Failed to enroll in course: Unknown error occurred');
        }
    }
    /**
     * Unenroll a user from a course
     */
    async unenrollFromCourse(userId, courseId) {
        try {
            // Check if enrollment exists
            const enrollment = await database_1.default.enrollment.findUnique({
                where: {
                    userId_courseId: {
                        userId,
                        courseId
                    }
                }
            });
            if (!enrollment) {
                throw new Error('Enrollment not found');
            }
            return await database_1.default.enrollment.delete({
                where: {
                    userId_courseId: {
                        userId,
                        courseId
                    }
                }
            });
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to unenroll from course: ${error.message}`);
            }
            throw new Error('Failed to unenroll from course: Unknown error occurred');
        }
    }
    /**
     * Check if a course exists
     */
    async checkCourseExists(courseId) {
        try {
            const course = await database_1.default.course.findUnique({
                where: { id: courseId }
            });
            return !!course;
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to check course existence: ${error.message}`);
            }
            throw new Error('Failed to check course existence: Unknown error occurred');
        }
    }
}
exports.EnrollmentService = EnrollmentService;
//# sourceMappingURL=enrollment.service.js.map