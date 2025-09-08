import { CourseService } from './course.service';
import { LessonService } from './lesson.service';
import { EnrollmentService } from './enrollment.service';
import { UserService } from './user.service';

// Create instances of services
export const courseService = new CourseService();
export const lessonService = new LessonService();
export const enrollmentService = new EnrollmentService();
export const userService = new UserService();

// Export service classes
export { CourseService, LessonService, EnrollmentService, UserService };