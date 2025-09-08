import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
export declare const getLessonsByCourse: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getLessonById: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const createLesson: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateLesson: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteLesson: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const reorderLessons: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=lesson.controller.d.ts.map