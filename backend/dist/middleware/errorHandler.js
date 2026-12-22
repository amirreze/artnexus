"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.catchAsync = exports.errorHandler = exports.AppError = void 0;
const server_1 = require("../server");
class AppError extends Error {
    statusCode;
    isOperational;
    constructor(message, statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
const errorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.message = err.message || 'Internal Server Error';
    // Log error
    if (err.statusCode >= 500) {
        server_1.logger.error(`${err.statusCode} - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`);
        server_1.logger.error(err.stack);
    }
    else {
        server_1.logger.warn(`${err.statusCode} - ${err.message} - ${req.originalUrl}`);
    }
    const response = {
        success: false,
        message: err.isOperational ? err.message : 'Something went wrong'
    };
    // Development error response
    if (process.env.NODE_ENV === 'development') {
        response.errors = [{
                stack: err.stack,
                type: err.name
            }];
    }
    res.status(err.statusCode).json(response);
};
exports.errorHandler = errorHandler;
const catchAsync = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
exports.catchAsync = catchAsync;
