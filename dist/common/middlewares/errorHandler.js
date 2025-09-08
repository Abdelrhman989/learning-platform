"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const httpError_1 = require("../httpError");
const logger_1 = require("../logger");
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function errorHandler(err, req, res, next) {
    if (err instanceof httpError_1.HttpError) {
        return res.status(err.status).json({ message: err.message });
    }
    const message = err instanceof Error ? err.message : "Internal Server Error";
    logger_1.logger.error({ err }, "unhandled_error");
    res.status(500).json({ message });
}
//# sourceMappingURL=errorHandler.js.map