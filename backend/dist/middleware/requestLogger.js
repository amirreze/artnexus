"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestLogger = void 0;
const server_1 = require("../server");
const requestLogger = (req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        const message = `${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`;
        if (res.statusCode >= 400) {
            server_1.logger.warn(message, {
                ip: req.ip,
                userAgent: req.get('user-agent'),
                body: req.body && Object.keys(req.body).length > 0 ? '[REDACTED]' : undefined
            });
        }
        else {
            server_1.logger.info(message);
        }
    });
    next();
};
exports.requestLogger = requestLogger;
