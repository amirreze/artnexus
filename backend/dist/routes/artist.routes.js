"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const errorHandler_1 = require("../middleware/errorHandler");
const router = (0, express_1.Router)();
// Public route - get featured artists
router.get('/', (0, errorHandler_1.catchAsync)(async (req, res) => {
    // In a real app this would query the Artist model with pagination and filters
    res.json({
        success: true,
        data: {
            message: "Artist directory endpoint - returns public artist profiles",
            note: "Protected routes for full CRM are under /api/admin/artists"
        }
    });
}));
// Get single artist (public)
router.get('/:id', (0, errorHandler_1.catchAsync)(async (req, res) => {
    res.json({
        success: true,
        data: {
            id: req.params.id,
            message: "Single artist public profile"
        }
    });
}));
// Protected artist management (only for admin/director)
router.use(auth_1.adminOrDirector);
// Update artist profile (admin only)
router.put('/:id', (0, errorHandler_1.catchAsync)(async (req, res) => {
    res.json({
        success: true,
        message: `Artist ${req.params.id} profile updated`,
        data: req.body
    });
}));
// Delete artist
router.delete('/:id', (0, errorHandler_1.catchAsync)(async (req, res) => {
    res.json({
        success: true,
        message: `Artist ${req.params.id} has been archived`
    });
}));
exports.default = router;
