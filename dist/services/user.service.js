"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const database_1 = __importDefault(require("../config/database"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class UserService {
    /**
     * Register a new user
     */
    async register(data) {
        try {
            // Check if user already exists
            const existingUser = await database_1.default.user.findUnique({
                where: { email: data.email }
            });
            if (existingUser) {
                throw new Error('User with this email already exists');
            }
            // Hash password
            const salt = await bcryptjs_1.default.genSalt(10);
            const hashedPassword = await bcryptjs_1.default.hash(data.password, salt);
            // Create user
            const user = await database_1.default.user.create({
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
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Registration failed: ${error.message}`);
            }
            throw new Error('Registration failed: Unknown error occurred');
        }
    }
    /**
     * Login a user
     */
    async login(email, password) {
        try {
            // Find user
            const user = await database_1.default.user.findUnique({
                where: { email }
            });
            if (!user) {
                throw new Error('Invalid credentials');
            }
            // Check password
            const isMatch = await bcryptjs_1.default.compare(password, user.password);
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
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Login failed: ${error.message}`);
            }
            throw new Error('Login failed: Unknown error occurred');
        }
    }
    /**
     * Get user by ID
     */
    async getUserById(id) {
        try {
            const user = await database_1.default.user.findUnique({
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
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to fetch user: ${error.message}`);
            }
            throw new Error('Failed to fetch user: Unknown error occurred');
        }
    }
    /**
     * Update user profile
     */
    async updateProfile(id, data) {
        try {
            // Check if email is taken if trying to update email
            if (data.email) {
                const existingUser = await database_1.default.user.findUnique({
                    where: { email: data.email }
                });
                if (existingUser && existingUser.id !== id) {
                    throw new Error('Email is already taken');
                }
            }
            return await database_1.default.user.update({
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
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to update profile: ${error.message}`);
            }
            throw new Error('Failed to update profile: Unknown error occurred');
        }
    }
    /**
     * Change password
     */
    async changePassword(id, currentPassword, newPassword) {
        try {
            // Find user
            const user = await database_1.default.user.findUnique({
                where: { id }
            });
            if (!user) {
                throw new Error('User not found');
            }
            // Verify current password
            const isMatch = await bcryptjs_1.default.compare(currentPassword, user.password);
            if (!isMatch) {
                throw new Error('Current password is incorrect');
            }
            // Hash new password
            const salt = await bcryptjs_1.default.genSalt(10);
            const hashedPassword = await bcryptjs_1.default.hash(newPassword, salt);
            // Update password
            await database_1.default.user.update({
                where: { id },
                data: { password: hashedPassword }
            });
            return { success: true, message: 'Password updated successfully' };
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to change password: ${error.message}`);
            }
            throw new Error('Failed to change password: Unknown error occurred');
        }
    }
    /**
     * Generate JWT token
     */
    generateToken(userId, role) {
        return jsonwebtoken_1.default.sign({ id: userId, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
    }
}
exports.UserService = UserService;
//# sourceMappingURL=user.service.js.map