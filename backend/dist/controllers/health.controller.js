"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoot = exports.getHealth = void 0;
const API_VERSION = process.env.API_VERSION || '1.0.0';
const getHealth = (req, res) => {
    const healthResponse = {
        success: true,
        message: 'Art Nexus API is healthy',
        data: {
            status: 'active',
            timestamp: new Date().toISOString(),
            environment: process.env.NODE_ENV || 'development',
            version: API_VERSION,
            uptime: process.uptime()
        }
    };
    res.status(200).json(healthResponse);
};
exports.getHealth = getHealth;
const getRoot = (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to Art Nexus API',
        data: {
            version: API_VERSION,
            documentation: '/api/v1/health',
            status: 'running'
        }
    });
};
exports.getRoot = getRoot;
