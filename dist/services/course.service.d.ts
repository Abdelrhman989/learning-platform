export declare class CourseService {
    /**
     * Get all courses with instructor information
     */
    getAllCourses(): Promise<({
        _count: {
            enrollments: number;
            lessons: number;
        };
        instructor: {
            name: string;
            email: string;
            id: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        price: number;
        instructorId: string;
    })[]>;
    /**
     * Get course by ID with related information
     */
    getCourseById(id: string): Promise<({
        _count: {
            enrollments: number;
        };
        instructor: {
            name: string;
            email: string;
            id: string;
        };
        lessons: {
            id: string;
            createdAt: Date;
            title: string;
            order: number;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        price: number;
        instructorId: string;
    }) | null>;
    /**
     * Create a new course
     */
    createCourse(data: {
        title: string;
        description: string;
        price: number;
        instructorId: string;
    }): Promise<{
        instructor: {
            name: string;
            email: string;
            id: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        price: number;
        instructorId: string;
    }>;
    /**
     * Update an existing course
     */
    updateCourse(id: string, data: {
        title?: string;
        description?: string;
        price?: number;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        price: number;
        instructorId: string;
    }>;
    /**
     * Delete a course
     */
    deleteCourse(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        price: number;
        instructorId: string;
    }>;
    /**
     * Check if a course exists and belongs to an instructor
     */
    verifyCourseInstructor(courseId: string, instructorId: string): Promise<{
        exists: boolean;
        authorized: boolean;
        course?: never;
    } | {
        exists: boolean;
        authorized: boolean;
        course: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            description: string | null;
            price: number;
            instructorId: string;
        };
    }>;
}
//# sourceMappingURL=course.service.d.ts.map