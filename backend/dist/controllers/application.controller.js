"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateApplicationStatus = exports.getApplications = void 0;
const application_model_1 = __importDefault(require("../models/application.model"));
const server_1 = require("../server");
// @desc    Get all applications (Admin only)
// @route   GET /api/v1/applications
const getApplications = async (req, res) => {
    try {
        // مرتب‌سازی بر اساس جدیدترین‌ها
        const applications = await application_model_1.default.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });
    }
    catch (error) {
        server_1.logger.error('Error fetching applications:', error);
        res.status(500).json({ success: false, message: 'Server error while fetching applications' });
    }
};
exports.getApplications = getApplications;
// @desc    Update application status
// @route   PUT /api/v1/applications/:id/status
const updateApplicationStatus = async (req, res) => {
    try {
        const { status, notes } = req.body;
        const application = await application_model_1.default.findByIdAndUpdate(req.params.id, { status, notes }, { new: true, runValidators: true });
        if (!application) {
            return res.status(404).json({ success: false, message: 'Application not found' });
        }
        res.status(200).json({ success: true, data: application });
    }
    catch (error) {
        server_1.logger.error('Error updating application:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.updateApplicationStatus = updateApplicationStatus;
