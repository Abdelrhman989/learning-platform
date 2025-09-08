import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import { enrollmentService, courseService } from '../services';

// Get all enrollments for a user
export const getUserEnrollments = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id; // From auth middleware
    if (!userId) {
      throw new Error('User ID is required');
    }

    const enrollments = await enrollmentService.getUserEnrollments(userId);

    res.status(200).json({ enrollments });
  } catch (error) {
    console.error('Error fetching enrollments:', error);
    res.status(500).json({ message: 'Failed to fetch enrollments' });
  }
};

// Get all enrollments for a course (for instructors)
export const getCourseEnrollments = async (req: AuthRequest, res: Response) => {
  try {
    const { courseId } = req.params;
    const instructorId = req.user?.id; // From auth middleware
    if (!instructorId) {
      throw new Error('User ID is required');
    }

    // Check if the course exists and belongs to the instructor
    const { exists, authorized } = await courseService.verifyCourseInstructor(courseId as string, instructorId);

    if (!exists) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (!authorized) {
      return res.status(403).json({ message: 'You are not authorized to view enrollments for this course' });
    }

    const enrollments = await enrollmentService.getCourseEnrollments(courseId as string);

    res.status(200).json({ enrollments });
  } catch (error) {
    console.error('Error fetching course enrollments:', error);
    res.status(500).json({ message: 'Failed to fetch course enrollments' });
  }
};

// Enroll in a course
export const enrollInCourse = async (req: AuthRequest, res: Response) => {
  try {
    const { courseId } = req.body;
    const userId = req.user?.id; // From auth middleware
    if (!userId) {
      throw new Error('User ID is required');
    }

    // Check if the course exists
    const courseExists = await enrollmentService.checkCourseExists(courseId);

    if (!courseExists) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Enroll in the course using the enrollment service
    const enrollment = await enrollmentService.enrollInCourse(userId, courseId);
    
    // If enrollment is null, it means the user is already enrolled
    if (!enrollment) {
      return res.status(400).json({ message: 'You are already enrolled in this course' });
    }

    res.status(201).json({ 
      message: `Successfully enrolled in ${enrollment.course.title}`,
      enrollment 
    });
  } catch (error) {
    console.error('Error enrolling in course:', error);
    res.status(500).json({ message: 'Failed to enroll in course' });
  }
};

// Unenroll from a course
export const unenrollFromCourse = async (req: AuthRequest, res: Response) => {
  try {
    const { courseId } = req.params;
    const userId = req.user?.id; // From auth middleware
    if (!userId) {
      throw new Error('User ID is required');
    }

    // Unenroll from the course using the enrollment service
    const success = await enrollmentService.unenrollFromCourse(userId, courseId || '');

    if (!success) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    res.status(200).json({ message: 'Successfully unenrolled from course' });
  } catch (error) {
    console.error('Error unenrolling from course:', error);
    res.status(500).json({ message: 'Failed to unenroll from course' });
  }
};