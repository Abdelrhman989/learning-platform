export declare class EnrollmentService {
    /**
     * Get all enrollments for a user
     */
    getUserEnrollments(userId: string): Promise<({
        course: {
            _count: {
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
        };
    } & {
        id: string;
        createdAt: Date;
        courseId: string;
        userId: string;
    })[]>;
    /**
     * Get all enrollments for a course
     */
    getCourseEnrollments(courseId: string): Promise<({
        user: {
            name: string;
            email: string;
            id: string;
        };
    } & {
        id: string;
        createdAt: Date;
        courseId: string;
        userId: string;
    })[]>;
    /**
     * Enroll a user in a course
     */
    enrollInCourse(userId: string, courseId: string): Promise<{
        course: {
            title: string;
        };
    } & {
        id: string;
        createdAt: Date;
        courseId: string;
        userId: string;
    }>;
    /**
     * Unenroll a user from a course
     */
    unenrollFromCourse(userId: string, courseId: string): Promise<{
        id: string;
        createdAt: Date;
        courseId: string;
        userId: string;
    }>;
    /**
     * Check if a course exists
     */
    checkCourseExists(courseId: string): Promise<boolean>;
}
//# sourceMappingURL=enrollment.service.d.ts.map