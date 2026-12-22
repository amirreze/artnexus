"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateArtistStatus = exports.getAllArtists = exports.reviewApplication = exports.getAllApplications = exports.getDashboardStats = void 0;
const application_model_1 = __importDefault(require("../models/application.model"));
const Artist_1 = require("../models/Artist");
const errorHandler_1 = require("../middleware/errorHandler");
const server_1 = require("../server");
exports.getDashboardStats = (0, errorHandler_1.catchAsync)(async (req, res) => {
    const [totalApplications, pendingApplications, totalArtists, activeArtists] = await Promise.all([
        application_model_1.default.countDocuments(),
        application_model_1.default.countDocuments({ status: 'pending' }),
        Artist_1.Artist.countDocuments(),
        Artist_1.Artist.countDocuments({ status: 'active' })
    ]);
    const recentApplications = await application_model_1.default.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('name email status score createdAt');
    res.status(200).json({
        success: true,
        data: {
            stats: {
                totalApplications,
                pendingApplications,
                totalArtists,
                activeArtists,
                acceptanceRate: totalApplications > 0
                    ? Math.round(((totalApplications - pendingApplications) / totalApplications) * 100)
                    : 0
            },
            recentApplications
        }
    });
});
exports.getAllApplications = (0, errorHandler_1.catchAsync)(async (req, res) => {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status && ['pending', 'reviewed', 'accepted', 'rejected'].includes(status)) {
        filter.status = status;
    }
    const applications = await application_model_1.default.find(filter)
        .sort({ createdAt: -1 })
        .skip((Number(page) - 1) * Number(limit))
        .limit(Number(limit))
        .populate('reviewedBy', 'name email');
    const total = await application_model_1.default.countDocuments(filter);
    res.status(200).json({
        success: true,
        data: {
            applications,
            pagination: {
                page: Number(page),
                limit: Number(limit),
                total,
                pages: Math.ceil(total / Number(limit))
            }
        }
    });
});
exports.reviewApplication = (0, errorHandler_1.catchAsync)(async (req, res) => {
    const { id } = req.params;
    const { status, notes, score } = req.body;
    const application = await application_model_1.default.findById(id);
    if (!application) {
        return res.status(404).json({ success: false, message: 'Application not found' });
    }
    application.status = status;
    application.notes = notes;
    application.score = score;
    application.reviewedBy = req.user?.id;
    application.reviewedAt = new Date();
    await application.save();
    server_1.logger.info(`Application ${id} reviewed by ${req.user?.email} - Status: ${status}`);
    res.status(200).json({
        success: true,
        message: 'Application reviewed successfully',
        data: application
    });
});
exports.getAllArtists = (0, errorHandler_1.catchAsync)(async (req, res) => {
    const artists = await Artist_1.Artist.find()
        .sort({ createdAt: -1 })
        .populate('user', 'name email lastLogin');
    res.status(200).json({
        success: true,
        data: { artists }
    });
});
exports.updateArtistStatus = (0, errorHandler_1.catchAsync)(async (req, res) => {
    const { id } = req.params;
    const { status, notes } = req.body;
    const artist = await Artist_1.Artist.findByIdAndUpdate(id, { status, notes }, { new: true, runValidators: true });
    if (!artist) {
        return res.status(404).json({ success: false, message: 'Artist not found' });
    }
    res.status(200).json({
        success: true,
        message: 'Artist status updated',
        data: artist
    });
});
