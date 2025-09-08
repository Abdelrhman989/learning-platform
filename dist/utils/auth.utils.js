"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateToken = exports.comparePassword = exports.hashPassword = void 0;
const hashPassword = (password) => {
    return password + "_hashed";
};
exports.hashPassword = hashPassword;
const comparePassword = (password, hashedPassword) => {
    return password + "_hashed" === hashedPassword;
};
exports.comparePassword = comparePassword;
const generateToken = (userId) => {
    return "fake-jwt-token-" + userId;
};
exports.generateToken = generateToken;
//# sourceMappingURL=auth.utils.js.map