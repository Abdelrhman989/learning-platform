import prisma from '../config/database';

export class CourseService {
  /**
   * Get all courses with instructor information
   */
  async getAllCourses() {
    try {
      return await prisma.course.findMany({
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
    } catch (error) {
      throw new Error(`Failed to fetch courses: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Get course by ID with related information
   */
  async getCourseById(id: string) {
    try {
      return await prisma.course.findUnique({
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
    } catch (error) {
      throw new Error(`Failed to fetch course: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Create a new course
   */
  async createCourse(data: { title: string; description: string; price: number; instructorId: string }) {
    try {
      return await prisma.course.create({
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
    } catch (error) {
      throw new Error(`Failed to create course: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Update an existing course
   */
  async updateCourse(id: string, data: { title?: string; description?: string; price?: number }) {
    try {
      return await prisma.course.update({
        where: { id },
        data,
      });
    } catch (error) {
      throw new Error(`Failed to update course: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Delete a course
   */
  async deleteCourse(id: string) {
    try {
      return await prisma.course.delete({
        where: { id },
      });
    } catch (error) {
      throw new Error(`Failed to delete course: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Check if a course exists and belongs to an instructor
   */
  async verifyCourseInstructor(courseId: string, instructorId: string) {
    try {
      const course = await prisma.course.findUnique({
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
    } catch (error) {
      throw new Error(`Failed to verify course instructor: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}