export declare class UserService {
    /**
     * Register a new user
     */
    register(data: {
        name: string;
        email: string;
        password: string;
    }): Promise<{
        user: {
            name: string;
            email: string;
            id: string;
            role: import(".prisma/client").$Enums.Role;
            createdAt: Date;
        };
        token: string;
    }>;
    /**
     * Login a user
     */
    login(email: string, password: string): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
            role: import(".prisma/client").$Enums.Role;
        };
        token: string;
    }>;
    /**
     * Get user by ID
     */
    getUserById(id: string): Promise<{
        name: string;
        email: string;
        id: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        _count: {
            courses: number;
            enrollments: number;
        };
    }>;
    /**
     * Update user profile
     */
    updateProfile(id: string, data: {
        name?: string;
        email?: string;
    }): Promise<{
        name: string;
        email: string;
        id: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
    }>;
    /**
     * Change password
     */
    changePassword(id: string, currentPassword: string, newPassword: string): Promise<{
        success: boolean;
        message: string;
    }>;
    /**
     * Generate JWT token
     */
    private generateToken;
}
//# sourceMappingURL=user.service.d.ts.map