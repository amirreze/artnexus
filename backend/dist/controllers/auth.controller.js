"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.getMe = exports.login = exports.register = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = require("../models/User");
const errorHandler_1 = require("../middleware/errorHandler");
const server_1 = require("../server");
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
const signToken = (id, email, role) => {
    if (!JWT_SECRET) {
        throw new Error('JWT_SECRET environment variable is not defined');
    }
    const payload = { id, email, role };
    return jsonwebtoken_1.default.sign(payload, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN
    });
};
exports.register = (0, errorHandler_1.catchAsync)(async (req, res) => {
    const { name, email, password, role = 'artist' } = req.body;
    const existingUser = await User_1.User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: 'User already exists with this email'
        });
    }
    const user = await User_1.User.create({
        name,
        email,
        password,
        role: role === 'admin' ? 'director' : role // prevent direct admin creation
    });
    const token = signToken(user._id.toString(), user.email, user.role);
    res.status(201).json({
        success: true,
        message: 'Account created successfully',
        data: {
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            token
        }
    });
});
exports.login = (0, errorHandler_1.catchAsync)(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Please provide email and password'
        });
    }
    const user = await User_1.User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({
            success: false,
            message: 'Invalid email or password'
        });
    }
    if (!user.isActive) {
        return res.status(403).json({
            success: false,
            message: 'Account has been deactivated'
        });
    }
    // Update last login
    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });
    const token = signToken(user._id.toString(), user.email, user.role);
    server_1.logger.info(`User logged in: ${email} (${user.role})`);
    res.status(200).json({
        success: true,
        data: {
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            token
        }
    });
});
exports.getMe = (0, errorHandler_1.catchAsync)(async (req, res) => {
    const user = await User_1.User.findById(req.user?.id).select('-password');
    res.status(200).json({
        success: true,
        data: { user }
    });
});
const logout = (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Logged out successfully'
    });
};
exports.logout = logout;
