export declare const generateToken: (payload: {
    userId: string;
    email: string;
    role: string;
}) => string;
export declare const verifyToken: (token: string) => {
    userId: string;
    email: string;
    role: string;
};
//# sourceMappingURL=jwt.utils.d.ts.map