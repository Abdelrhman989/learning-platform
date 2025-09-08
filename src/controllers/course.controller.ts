import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import { courseService } from '../services';

// Get all courses
export const getAllCourses = async (req: AuthRequest, res: Response) => {
  try {
    const courses = await courseService.getAllCourses();
    res.status(200).json({ courses });
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ message: 'Failed to fetch courses' });
  }
};

// Get course by ID
export const getCourseById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const course = await courseService.getCourseById(id as string);
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    
    res.status(200).json({ course });
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).json({ message: 'Failed to fetch course' });
  }
};

// Create a new course
export const createCourse = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, price } = req.body;
    const instructorId = req.user?.id; // From auth middleware
    if (!instructorId) {
      throw new Error('User ID is required');
    }

    const course = await courseService.createCourse({
      title,
      description,
      price: parseFloat(price),
      instructorId
    });

    res.status(201).json({ 
      message: 'Course created successfully',
      course 
    });
  } catch (error) {
    console.error('Error creating course:', error);
    res.status(500).json({ message: 'Failed to create course' });
  }
};

// Update a course
export const updateCourse = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, price } = req.body;
    const instructorId = req.user?.id; // From auth middleware
    if (!instructorId) {
      throw new Error('User ID is required');
    }

    // Check if course exists and belongs to the instructor
    const { exists, authorized, course } = await courseService.verifyCourseInstructor(id as string, instructorId);

    if (!exists) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (!authorized) {
      return res.status(403).json({ message: 'You are not authorized to update this course' });
    }

    const updatedCourse = await courseService.updateCourse(id as string, {
      ...(title && { title }),
      ...(description && { description }),
      ...(price && { price: parseFloat(price) })
    });

    res.status(200).json({ 
      message: 'Course updated successfully',
      course: updatedCourse 
    });
  } catch (error) {
    console.error('Error updating course:', error);
    res.status(500).json({ message: 'Failed to update course' });
  }
};

// Delete a course
export const deleteCourse = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const instructorId = req.user?.id; // From auth middleware
    if (!instructorId) {
      throw new Error('User ID is required');
    }

    // Check if course exists and belongs to the instructor
    const { exists, authorized } = await courseService.verifyCourseInstructor(id as string, instructorId);

    if (!exists) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (!authorized) {
      return res.status(403).json({ message: 'You are not authorized to delete this course' });
    }

    await courseService.deleteCourse(id as string);

    res.status(200).json({ message: 'Course deleted successfully' });
  } catch (error) {
    console.error('Error deleting course:', error);
    res.status(500).json({ message: 'Failed to delete course' });
  }
};