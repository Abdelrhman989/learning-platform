"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.notFound = exports.logger = void 0;
const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
};
exports.logger = logger;
const notFound = (req, res) => {
    res.status(404).json({ message: 'Route not found' });
};
exports.notFound = notFound;
const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=index.js.map