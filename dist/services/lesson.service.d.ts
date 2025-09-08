export declare class LessonService {
    /**
     * Get all lessons for a course
     */
    getLessonsByCourse(courseId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        order: number;
        content: string | null;
        courseId: string;
    }[]>;
    /**
     * Get lesson by ID
     */
    getLessonById(id: string): Promise<({
        course: {
            id: string;
            title: string;
            instructorId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        order: number;
        content: string | null;
        courseId: string;
    }) | null>;
    /**
     * Create a new lesson
     */
    createLesson(data: {
        title: string;
        content: string;
        courseId: string;
        order?: number;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        order: number;
        content: string | null;
        courseId: string;
    }>;
    /**
     * Update an existing lesson
     */
    updateLesson(id: string, data: {
        title?: string;
        content?: string;
        order?: number;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        order: number;
        content: string | null;
        courseId: string;
    }>;
    /**
     * Delete a lesson
     */
    deleteLesson(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        order: number;
        content: string | null;
        courseId: string;
    }>;
    /**
     * Reorder lessons
     */
    reorderLessons(courseId: string, lessonOrder: {
        id: string;
        order: number;
    }[]): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        order: number;
        content: string | null;
        courseId: string;
    }[]>;
    /**
     * Check if a lesson exists and belongs to a course owned by an instructor
     */
    verifyLessonInstructor(lessonId: string, instructorId: string): Promise<{
        exists: boolean;
        authorized: boolean;
        lesson?: never;
    } | {
        exists: boolean;
        authorized: boolean;
        lesson: {
            course: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                description: string | null;
                price: number;
                instructorId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            order: number;
            content: string | null;
            courseId: string;
        };
    }>;
}
//# sourceMappingURL=lesson.service.d.ts.map