"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CourseService = void 0;
const database_1 = __importDefault(require("../config/database"));
class CourseService {
    /**
     * Get all courses with instructor information
     */
    async getAllCourses() {
        try {
            return await database_1.default.course.findMany({
                include: {
                    instructor: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    },
                    _count: {
                        select: { lessons: true, enrollments: true }
                    }
                }
            });
        }
        catch (error) {
            throw new Error(`Failed to fetch courses: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get course by ID with related information
     */
    async getCourseById(id) {
        try {
            return await database_1.default.course.findUnique({
                where: { id },
                include: {
                    instructor: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    },
                    lessons: {
                        orderBy: { order: 'asc' },
                        select: {
                            id: true,
                            title: true,
                            order: true,
                            createdAt: true
                        }
                    },
                    _count: {
                        select: { enrollments: true }
                    }
                }
            });
        }
        catch (error) {
            throw new Error(`Failed to fetch course: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Create a new course
     */
    async createCourse(data) {
        try {
            return await database_1.default.course.create({
                data: {
                    title: data.title,
                    description: data.description,
                    price: data.price,
                    instructorId: data.instructorId
                },
                include: {
                    instructor: {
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
            throw new Error(`Failed to create course: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Update an existing course
     */
    async updateCourse(id, data) {
        try {
            return await database_1.default.course.update({
                where: { id },
                data,
            });
        }
        catch (error) {
            throw new Error(`Failed to update course: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Delete a course
     */
    async deleteCourse(id) {
        try {
            return await database_1.default.course.delete({
                where: { id },
            });
        }
        catch (error) {
            throw new Error(`Failed to delete course: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Check if a course exists and belongs to an instructor
     */
    async verifyCourseInstructor(courseId, instructorId) {
        try {
            const course = await database_1.default.course.findUnique({
                where: { id: courseId }
            });
            if (!course) {
                return { exists: false, authorized: false };
            }
            return {
                exists: true,
                authorized: course.instructorId === instructorId,
                course
            };
        }
        catch (error) {
            throw new Error(`Failed to verify course instructor: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
}
exports.CourseService = CourseService;
//# sourceMappingURL=course.service.js.map