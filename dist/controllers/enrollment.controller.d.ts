import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
export declare const getUserEnrollments: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getCourseEnrollments: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const enrollInCourse: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const unenrollFromCourse: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=enrollment.controller.d.ts.map