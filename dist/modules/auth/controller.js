"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerHandler = registerHandler;
exports.loginHandler = loginHandler;
const httpError_1 = require("../../common/httpError");
const validators_1 = require("./validators");
// Temporary in-memory user store (email -> { name, email, password })
const users = new Map();
async function registerHandler(req, res, next) {
    try {
        const parse = validators_1.registerSchema.safeParse(req.body);
        if (!parse.success) {
            throw new httpError_1.HttpError(400, "Invalid request body");
        }
        const { name, email, password } = parse.data;
        if (users.has(email)) {
            throw new httpError_1.HttpError(409, "User already exists");
        }
        users.set(email, { name, email, password });
        return res.status(201).json({ message: "User registered" });
    }
    catch (err) {
        next(err);
    }
}
async function loginHandler(req, res, next) {
    try {
        const parse = validators_1.loginSchema.safeParse(req.body);
        if (!parse.success) {
            throw new httpError_1.HttpError(400, "Invalid request body");
        }
        const { email, password } = parse.data;
        const user = users.get(email);
        if (!user || user.password !== password) {
            throw new httpError_1.HttpError(401, "Invalid email or password");
        }
        return res.json({ message: "Login successful" });
    }
    catch (err) {
        next(err);
    }
}
//# sourceMappingURL=controller.js.map