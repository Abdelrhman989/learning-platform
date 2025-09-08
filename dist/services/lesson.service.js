"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LessonService = void 0;
const database_1 = __importDefault(require("../config/database"));
class LessonService {
    /**
     * Get all lessons for a course
     */
    async getLessonsByCourse(courseId) {
        try {
            return await database_1.default.lesson.findMany({
                where: { courseId },
                orderBy: { order: 'asc' }
            });
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to fetch lessons: ${error.message}`);
            }
            throw new Error('Failed to fetch lessons: Unknown error occurred');
        }
    }
    /**
     * Get lesson by ID
     */
    async getLessonById(id) {
        try {
            return await database_1.default.lesson.findUnique({
                where: { id },
                include: {
                    course: {
                        select: {
                            id: true,
                            title: true,
                            instructorId: true
                        }
                    }
                }
            });
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to fetch lesson: ${error.message}`);
            }
            throw new Error('Failed to fetch lesson: Unknown error occurred');
        }
    }
    /**
     * Create a new lesson
     */
    async createLesson(data) {
        try {
            // Get the highest order if not provided
            let lessonOrder = data.order;
            if (!lessonOrder) {
                const highestOrderLesson = await database_1.default.lesson.findFirst({
                    where: { courseId: data.courseId },
                    orderBy: { order: 'desc' }
                });
                lessonOrder = highestOrderLesson ? highestOrderLesson.order + 1 : 1;
            }
            return await database_1.default.lesson.create({
                data: {
                    title: data.title,
                    content: data.content,
                    courseId: data.courseId,
                    order: lessonOrder
                }
            });
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to create lesson: ${error.message}`);
            }
            throw new Error('Failed to create lesson: Unknown error occurred');
        }
    }
    /**
     * Update an existing lesson
     */
    async updateLesson(id, data) {
        try {
            return await database_1.default.lesson.update({
                where: { id },
                data
            });
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to update lesson: ${error.message}`);
            }
            throw new Error('Failed to update lesson: Unknown error occurred');
        }
    }
    /**
     * Delete a lesson
     */
    async deleteLesson(id) {
        try {
            return await database_1.default.lesson.delete({
                where: { id }
            });
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to delete lesson: ${error.message}`);
            }
            throw new Error('Failed to delete lesson: Unknown error occurred');
        }
    }
    /**
     * Reorder lessons
     */
    async reorderLessons(courseId, lessonOrder) {
        try {
            const updatePromises = lessonOrder.map(({ id, order }) => {
                return database_1.default.lesson.update({
                    where: { id },
                    data: { order }
                });
            });
            return await Promise.all(updatePromises);
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to reorder lessons: ${error.message}`);
            }
            throw new Error('Failed to reorder lessons: Unknown error occurred');
        }
    }
    /**
     * Check if a lesson exists and belongs to a course owned by an instructor
     */
    async verifyLessonInstructor(lessonId, instructorId) {
        try {
            const lesson = await database_1.default.lesson.findUnique({
                where: { id: lessonId },
                include: {
                    course: true
                }
            });
            if (!lesson) {
                return { exists: false, authorized: false };
            }
            return {
                exists: true,
                authorized: lesson.course.instructorId === instructorId,
                lesson
            };
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to verify lesson instructor: ${error.message}`);
            }
            throw new Error('Failed to verify lesson instructor: Unknown error occurred');
        }
    }
}
exports.LessonService = LessonService;
//# sourceMappingURL=lesson.service.js.map