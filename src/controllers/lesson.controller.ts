import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import { lessonService, courseService } from '../services';

// Get all lessons for a course
export const getLessonsByCourse = async (req: AuthRequest, res: Response) => {
  try {
    const { courseId } = req.params;

    const lessons = await lessonService.getLessonsByCourse(courseId as string);

    res.status(200).json({ lessons });
  } catch (error) {
    console.error('Error fetching lessons:', error);
    res.status(500).json({ message: 'Failed to fetch lessons' });
  }
};

// Get lesson by ID
export const getLessonById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const lesson = await lessonService.getLessonById(id as string);

    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    res.status(200).json({ lesson });
  } catch (error) {
    console.error('Error fetching lesson:', error);
    res.status(500).json({ message: 'Failed to fetch lesson' });
  }
};

// Create a new lesson
export const createLesson = async (req: AuthRequest, res: Response) => {
  try {
    const { title, content, courseId, order } = req.body;
    const instructorId = req.user?.id; // From auth middleware
    if (!instructorId) {
      return res.status(401).json({ message: 'Unauthorized - User ID not found' });
    }

    // Check if the course exists and belongs to the instructor
    const { exists, authorized } = await courseService.verifyCourseInstructor(courseId, instructorId);

    if (!exists) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (!authorized) {
      return res.status(403).json({ message: 'You are not authorized to add lessons to this course' });
    }

    const lesson = await lessonService.createLesson({
      title,
      content,
      courseId,
      order
    });

    res.status(201).json({ 
      message: 'Lesson created successfully',
      lesson 
    });
  } catch (error) {
    console.error('Error creating lesson:', error);
    res.status(500).json({ message: 'Failed to create lesson' });
  }
};

// Update a lesson
export const updateLesson = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, content, order } = req.body;
    const instructorId = req.user?.id; // From auth middleware
    if (!instructorId) {
      return res.status(401).json({ message: 'Unauthorized - User ID not found' });
    }

    // Check if lesson exists and belongs to the instructor
    const { exists, authorized } = await lessonService.verifyLessonInstructor(id as string, instructorId);

    if (!exists) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    if (!authorized) {
      return res.status(403).json({ message: 'You are not authorized to update this lesson' });
    }

    const updatedLesson = await lessonService.updateLesson(id as string, {
      title,
      content,
      order
    });

    res.status(200).json({ 
      message: 'Lesson updated successfully',
      lesson: updatedLesson 
    });
  } catch (error) {
    console.error('Error updating lesson:', error);
    res.status(500).json({ message: 'Failed to update lesson' });
  }
};

// Delete a lesson
export const deleteLesson = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const instructorId = req.user?.id; // From auth middleware
    if (!instructorId) {
      return res.status(401).json({ message: 'Unauthorized - User ID not found' });
    }

    // Check if lesson exists and belongs to the instructor
    const { exists, authorized } = await lessonService.verifyLessonInstructor(id as string, instructorId);

    if (!exists) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    if (!authorized) {
      return res.status(403).json({ message: 'You are not authorized to delete this lesson' });
    }

    await lessonService.deleteLesson(id as string);

    res.status(200).json({ message: 'Lesson deleted successfully' });
  } catch (error) {
    console.error('Error deleting lesson:', error);
    res.status(500).json({ message: 'Failed to delete lesson' });
  }
};

// Reorder lessons
export const reorderLessons = async (req: AuthRequest, res: Response) => {
  try {
    const { courseId } = req.params;
    const { lessonOrder } = req.body; // Array of { id, order }
    const instructorId = req.user?.id; // From auth middleware
    if (!instructorId) {
      return res.status(401).json({ message: 'Unauthorized - User ID not found' });
    }

    // Check if the course exists and belongs to the instructor
    const { exists, authorized } = await courseService.verifyCourseInstructor(courseId as string, instructorId);

    if (!exists) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (!authorized) {
      return res.status(403).json({ message: 'You are not authorized to reorder lessons for this course' });
    }

    await lessonService.reorderLessons(courseId as string, lessonOrder);

    res.status(200).json({ message: 'Lessons reordered successfully' });
  } catch (error) {
    console.error('Error reordering lessons:', error);
    res.status(500).json({ message: 'Failed to reorder lessons' });
  }
};