"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = exports.EnrollmentService = exports.LessonService = exports.CourseService = exports.userService = exports.enrollmentService = exports.lessonService = exports.courseService = void 0;
const course_service_1 = require("./course.service");
Object.defineProperty(exports, "CourseService", { enumerable: true, get: function () { return course_service_1.CourseService; } });
const lesson_service_1 = require("./lesson.service");
Object.defineProperty(exports, "LessonService", { enumerable: true, get: function () { return lesson_service_1.LessonService; } });
const enrollment_service_1 = require("./enrollment.service");
Object.defineProperty(exports, "EnrollmentService", { enumerable: true, get: function () { return enrollment_service_1.EnrollmentService; } });
const user_service_1 = require("./user.service");
Object.defineProperty(exports, "UserService", { enumerable: true, get: function () { return user_service_1.UserService; } });
// Create instances of services
exports.courseService = new course_service_1.CourseService();
exports.lessonService = new lesson_service_1.LessonService();
exports.enrollmentService = new enrollment_service_1.EnrollmentService();
exports.userService = new user_service_1.UserService();
//# sourceMappingURL=index.js.map