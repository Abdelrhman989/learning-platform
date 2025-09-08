"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const zod_1 = require("zod");
dotenv_1.default.config();
const EnvSchema = zod_1.z.object({
    NODE_ENV: zod_1.z.enum(["development", "test", "production"]).default("development"),
    PORT: zod_1.z.coerce.number().int().positive().default(3000),
    ENABLE_HELMET: zod_1.z.coerce.boolean().default(true),
    ENABLE_CORS: zod_1.z.coerce.boolean().default(true),
    CORS_ORIGIN: zod_1.z.string().default("*"),
    DATABASE_URL: zod_1.z.string().url().optional(),
    JWT_SECRET: zod_1.z.string().min(16).optional(),
});
const parsed = EnvSchema.safeParse(process.env);
if (!parsed.success) {
    console.error("Invalid environment variables:", parsed.error.flatten().fieldErrors);
    process.exit(1);
}
exports.env = parsed.data;
//# sourceMappingURL=env.js.map