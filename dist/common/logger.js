"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const pino_1 = __importDefault(require("pino"));
const isDev = process.env.NODE_ENV !== "production";
const level = process.env.LOG_LEVEL || (isDev ? "debug" : "info");
exports.logger = isDev
    ? (0, pino_1.default)({ level }, pino_1.default.transport({
        target: "pino-pretty",
        options: { colorize: true, translateTime: "SYS:standard" },
    }))
    : (0, pino_1.default)({ level });
//# sourceMappingURL=logger.js.map