import prisma from '../config/database';

export class LessonService {
  /**
   * Get all lessons for a course
   */
  async getLessonsByCourse(courseId: string) {
    try {
      return await prisma.lesson.findMany({
        where: { courseId },
        orderBy: { order: 'asc' }
      });
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to fetch lessons: ${error.message}`);
      }
      throw new Error('Failed to fetch lessons: Unknown error occurred');
    }
  }

  /**
   * Get lesson by ID
   */
  async getLessonById(id: string) {
    try {
      return await prisma.lesson.findUnique({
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
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to fetch lesson: ${error.message}`);
      }
      throw new Error('Failed to fetch lesson: Unknown error occurred');
    }
  }

  /**
   * Create a new lesson
   */
  async createLesson(data: { title: string; content: string; courseId: string; order?: number }) {
    try {
      // Get the highest order if not provided
      let lessonOrder = data.order;
      if (!lessonOrder) {
        const highestOrderLesson = await prisma.lesson.findFirst({
          where: { courseId: data.courseId },
          orderBy: { order: 'desc' }
        });
        lessonOrder = highestOrderLesson ? highestOrderLesson.order + 1 : 1;
      }

      return await prisma.lesson.create({
        data: {
          title: data.title,
          content: data.content,
          courseId: data.courseId,
          order: lessonOrder
        }
      });
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to create lesson: ${error.message}`);
      }
      throw new Error('Failed to create lesson: Unknown error occurred');
    }
  }

  /**
   * Update an existing lesson
   */
  async updateLesson(id: string, data: { title?: string; content?: string; order?: number }) {
    try {
      return await prisma.lesson.update({
        where: { id },
        data
      });
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to update lesson: ${error.message}`);
      }
      throw new Error('Failed to update lesson: Unknown error occurred');
    }
  }

  /**
   * Delete a lesson
   */
  async deleteLesson(id: string) {
    try {
      return await prisma.lesson.delete({
        where: { id }
      });
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to delete lesson: ${error.message}`);
      }
      throw new Error('Failed to delete lesson: Unknown error occurred');
    }
  }

  /**
   * Reorder lessons
   */
  async reorderLessons(courseId: string, lessonOrder: { id: string; order: number }[]) {
    try {
      const updatePromises = lessonOrder.map(({ id, order }) => {
        return prisma.lesson.update({
          where: { id },
          data: { order }
        });
      });

      return await Promise.all(updatePromises);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to reorder lessons: ${error.message}`);
      }
      throw new Error('Failed to reorder lessons: Unknown error occurred');
    }
  }

  /**
   * Check if a lesson exists and belongs to a course owned by an instructor
   */
  async verifyLessonInstructor(lessonId: string, instructorId: string) {
    try {
      const lesson = await prisma.lesson.findUnique({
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
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to verify lesson instructor: ${error.message}`);
      }
      throw new Error('Failed to verify lesson instructor: Unknown error occurred');
    }
  }
}