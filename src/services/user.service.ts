import prisma from '../config/database';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';



export class UserService {
  /**
   * Register a new user
   */
  async register(data: { name: string; email: string; password: string }) {
    try {
      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email: data.email }
      });

      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(data.password, salt);

      // Create user
      const user = await prisma.user.create({
        data: {
          name: data.name,
          email: data.email,
          password: hashedPassword,
          role: 'STUDENT' // Default role
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true
        }
      });

      // Generate token
      const token = this.generateToken(user.id, user.role);

      return { user, token };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Registration failed: ${error.message}`);
      }
      throw new Error('Registration failed: Unknown error occurred');
    }
  }

  /**
   * Login a user
   */
  async login(email: string, password: string) {
    try {
      // Find user
      const user = await prisma.user.findUnique({
        where: { email }
      });

      if (!user) {
        throw new Error('Invalid credentials');
      }

      // Check password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        throw new Error('Invalid credentials');
      }

      // Generate token
      const token = this.generateToken(user.id, user.role);

      return {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token
      };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Login failed: ${error.message}`);
      }
      throw new Error('Login failed: Unknown error occurred');
    }
  }

  /**
   * Get user by ID
   */
  async getUserById(id: string) {
    try {
      const user = await prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
          _count: {
            select: {
              enrollments: true,
              courses: true
            }
          }
        }
      });

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to fetch user: ${error.message}`);
      }
      throw new Error('Failed to fetch user: Unknown error occurred');
    }
  }

  /**
   * Update user profile
   */
  async updateProfile(id: string, data: { name?: string; email?: string }) {
    try {
      // Check if email is taken if trying to update email
      if (data.email) {
        const existingUser = await prisma.user.findUnique({
          where: { email: data.email }
        });

        if (existingUser && existingUser.id !== id) {
          throw new Error('Email is already taken');
        }
      }

      return await prisma.user.update({
        where: { id },
        data,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true
        }
      });
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to update profile: ${error.message}`);
      }
      throw new Error('Failed to update profile: Unknown error occurred');
    }
  }

  /**
   * Change password
   */
  async changePassword(id: string, currentPassword: string, newPassword: string) {
    try {
      // Find user
      const user = await prisma.user.findUnique({
        where: { id }
      });

      if (!user) {
        throw new Error('User not found');
      }

      // Verify current password
      const isMatch = await bcrypt.compare(currentPassword, user.password);
      if (!isMatch) {
        throw new Error('Current password is incorrect');
      }

      // Hash new password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      // Update password
      await prisma.user.update({
        where: { id },
        data: { password: hashedPassword }
      });

      return { success: true, message: 'Password updated successfully' };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to change password: ${error.message}`);
      }
      throw new Error('Failed to change password: Unknown error occurred');
    }
  }

  /**
   * Generate JWT token
   */
  private generateToken(userId: string, role: string) {
    return jwt.sign(
      { id: userId, role },
      process.env.JWT_SECRET as string,
      { expiresIn: '30d' }
    );
  }
}